const express = require("express");
const crypto = require("crypto");

const CATEGORIES = new Set([
    "wedding", "prewedding", "birthday", "baby", "portrait", "saree", "frames"
]);
const MAX_BYTES = 500 * 1024;
const MAX_PHOTOS = 100;
const hash = value => crypto.createHash("sha256").update(value).digest();

module.exports = function createGalleryRouter(pool) {
    const router = express.Router();
    let tableReady;

    function ensureTable() {
        if (!tableReady) {
            tableReady = pool.query(`
                CREATE TABLE IF NOT EXISTS gallery_photos (
                    id BIGSERIAL PRIMARY KEY,
                    title VARCHAR(140) NOT NULL,
                    category VARCHAR(30) NOT NULL CHECK (
                        category IN ('wedding','prewedding','birthday','baby','portrait','saree','frames')
                    ),
                    image_bytes BYTEA NOT NULL CHECK (octet_length(image_bytes) <= 512000),
                    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
                )
            `).catch(error => {
                tableReady = undefined;
                throw error;
            });
        }
        return tableReady;
    }

    function asyncRoute(handler) {
        return (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
    }

    function requireAdmin(req, res, next) {
        const secret = process.env.GALLERY_ADMIN_KEY;
        if (!secret || secret.length < 24) {
            return res.status(503).json({ message: "Gallery admin key is not configured on the server." });
        }
        const supplied = req.get("Authorization") || "";
        if (!supplied.startsWith("Bearer ") ||
            !crypto.timingSafeEqual(hash(supplied.slice(7)), hash(secret))) {
            return res.status(401).json({ message: "Invalid gallery admin key." });
        }
        next();
    }

    function photoDetails(body = {}) {
        const title = typeof body.title === "string" ? body.title.trim() : "";
        const category = body.category;
        if (!title || title.length > 140 || !CATEGORIES.has(category)) return null;
        return { title, category };
    }

    function validId(id) {
        return /^[1-9][0-9]{0,17}$/.test(id);
    }

    router.use((req, res, next) => {
        res.set("Cache-Control", "no-store");
        res.set("X-Content-Type-Options", "nosniff");
        next();
    });

    // The public list contains metadata only, not the image bytes.
    router.get("/", asyncRoute(async (req, res) => {
        await ensureTable();
        const result = await pool.query(
            "SELECT id::text, title, category, created_at FROM gallery_photos ORDER BY id DESC"
        );
        res.json({ photos: result.rows, maxPhotos: MAX_PHOTOS });
    }));

    // Direct image URL for the public gallery.
    router.get("/:id/image", asyncRoute(async (req, res) => {
        if (!validId(req.params.id)) return res.sendStatus(404);
        await ensureTable();
        const result = await pool.query(
            "SELECT image_bytes FROM gallery_photos WHERE id = $1", [req.params.id]
        );
        if (!result.rows.length) return res.sendStatus(404);
        res.type("jpeg").send(result.rows[0].image_bytes);
    }));

    // Verify the key without changing anything.
    router.get("/admin/check", requireAdmin, (req, res) => res.json({ ok: true }));

    const jsonBody = express.json({ limit: "750kb" });

    router.post("/", requireAdmin, jsonBody, asyncRoute(async (req, res) => {
        const details = photoDetails(req.body);
        const encoded = req.body && req.body.image_base64;
        if (!details || typeof encoded !== "string" ||
            encoded.length > Math.ceil(MAX_BYTES / 3) * 4 ||
            !/^[A-Za-z0-9+/]+={0,2}$/.test(encoded)) {
            return res.status(400).json({ message: "Enter a valid title, category and JPEG image." });
        }
        const bytes = Buffer.from(encoded, "base64");
        if (bytes.length < 5 || bytes.length > MAX_BYTES ||
            bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff ||
            bytes[bytes.length - 2] !== 0xff || bytes[bytes.length - 1] !== 0xd9) {
            return res.status(400).json({ message: "Only JPEG images up to 500 KiB are accepted." });
        }

        await ensureTable();
        const client = await pool.connect();
        try {
            await client.query("BEGIN");
            await client.query("LOCK TABLE gallery_photos IN SHARE ROW EXCLUSIVE MODE");
            const count = await client.query("SELECT COUNT(*)::int AS total FROM gallery_photos");
            if (count.rows[0].total >= MAX_PHOTOS) {
                await client.query("ROLLBACK");
                return res.status(409).json({ message: "Gallery is full (100 managed photos)." });
            }
            const result = await client.query(
                `INSERT INTO gallery_photos (title, category, image_bytes)
                 VALUES ($1, $2, $3)
                 RETURNING id::text, title, category, created_at`,
                [details.title, details.category, bytes]
            );
            await client.query("COMMIT");
            return res.status(201).json({ photo: result.rows[0] });
        } catch (error) {
            await client.query("ROLLBACK").catch(() => {});
            throw error;
        } finally {
            client.release();
        }
    }));

    router.patch("/:id", requireAdmin, jsonBody, asyncRoute(async (req, res) => {
        if (!validId(req.params.id)) return res.sendStatus(404);
        const details = photoDetails(req.body);
        if (!details) return res.status(400).json({ message: "Enter a valid title and category." });
        await ensureTable();
        const result = await pool.query(
            `UPDATE gallery_photos SET title = $1, category = $2 WHERE id = $3
             RETURNING id::text, title, category, created_at`,
            [details.title, details.category, req.params.id]
        );
        if (!result.rows.length) return res.status(404).json({ message: "Photo not found." });
        res.json({ photo: result.rows[0] });
    }));

    router.delete("/:id", requireAdmin, asyncRoute(async (req, res) => {
        if (!validId(req.params.id)) return res.sendStatus(404);
        await ensureTable();
        const result = await pool.query("DELETE FROM gallery_photos WHERE id = $1", [req.params.id]);
        if (!result.rowCount) return res.status(404).json({ message: "Photo not found." });
        res.json({ message: "Photo deleted." });
    }));

    router.use((error, req, res, next) => {
        if (res.headersSent) return next(error);
        if (error.type === "entity.too.large") return res.status(413).json({ message: "Image upload is too large." });
        if (error.type === "entity.parse.failed") return res.status(400).json({ message: "Invalid upload data." });
        console.error("Gallery API:", error.message);
        res.status(500).json({ message: "Gallery database or server error. Check the Render logs." });
    });

    return router;
};
