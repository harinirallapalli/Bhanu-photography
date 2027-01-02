document.addEventListener("DOMContentLoaded", async () => {

    const API =
        "https://bhanu-photography.onrender.com/api/gallery";

    const grid = document.querySelector(
        ".gallery-page .gallery-grid"
    );

    if (!grid) return;

    const categories = [

        "wedding",
        "prewedding",
        "birthday",
        "baby",
        "portrait",
        "saree",
        "frames"

    ];

    const filters = document.querySelectorAll(".filter-btn");

    function applyFilter() {

        const active = document.querySelector(".filter-btn.active");

        const filter = active?.dataset.filter || "all";

        grid.querySelectorAll(".gallery-item").forEach(item => {

            item.style.display =
                filter === "all" ||
                item.classList.contains(filter)
                    ? ""
                    : "none";

        });

    }

    filters.forEach(button => {

        button.addEventListener("click", () => {

            filters.forEach(btn =>
                btn.classList.remove("active")
            );

            button.classList.add("active");

            applyFilter();

        });

    });

    try {

        const response = await fetch(API, {

            cache: "no-store"

        });

        if (!response.ok) {
            throw new Error("Gallery unavailable");
        }

        const data = await response.json();

        if (!Array.isArray(data.photos)) return;

        data.photos.forEach(photo => {

            if (
                !categories.includes(photo.category) ||
                !/^[1-9][0-9]{0,17}$/.test(String(photo.id))
            ) return;

            const card = document.createElement("div");

            card.classList.add(
                "gallery-item",
                photo.category
            );

            const image = new Image();

            image.src = API + "/" + photo.id + "/image";
            image.alt = photo.title;
            image.loading = "lazy";

            const overlay = document.createElement("div");

            overlay.className = "overlay";

            const info = document.createElement("div");

            const title = document.createElement("h3");

            title.textContent = photo.title;

            info.appendChild(title);
            overlay.appendChild(info);

            card.append(image, overlay);

            grid.appendChild(card);

        });

        applyFilter();

    } catch (error) {

        console.error("Gallery error:", error);

    }

});