
document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // NAVBAR - MOBILE MENU
    // =========================

    const menuButtons = document.querySelectorAll(
        ".menu-toggle, .menu-btn"
    );

    menuButtons.forEach(function (button) {

        const header = button.closest(
            ".navbar-wrapper, header.navbar"
        );

        if (!header) return;

        const menu = header.querySelector(
            ".nav-links, #navMenu"
        );

        if (!menu) return;

        const icon = button.querySelector("i");

        button.setAttribute("aria-expanded", "false");

        button.addEventListener("click", function () {

            const isOpen = menu.classList.toggle("show");

            button.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            button.setAttribute(
                "aria-label",
                isOpen ? "Close menu" : "Open menu"
            );

            if (icon) {
                icon.classList.toggle("fa-bars", !isOpen);
                icon.classList.toggle("fa-xmark", isOpen);
            }

        });

        menu.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                menu.classList.remove("show");

                button.setAttribute("aria-expanded", "false");
                button.setAttribute("aria-label", "Open menu");

                if (icon) {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }

            });

        });

    });


    // =========================
    // COUNTER ANIMATION
    // =========================

    const counters = document.querySelectorAll(".count");

    if ("IntersectionObserver" in window) {

        const counterObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (!entry.isIntersecting) return;

                    const counter = entry.target;
                    const target = Number(
                        counter.getAttribute("data-target")
                    );

                    if (!Number.isFinite(target)) return;

                    const duration = 1500;
                    const startTime = performance.now();

                    function updateCounter(currentTime) {

                        const progress = Math.min(
                            (currentTime - startTime) / duration,
                            1
                        );

                        const currentValue = Math.floor(
                            progress * target
                        );

                        counter.textContent = currentValue;

                        if (progress < 1) {
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target + "+";
                        }

                    }

                    requestAnimationFrame(updateCounter);
                    observer.unobserve(counter);

                });

            },
            { threshold: 0.5 }
        );

        counters.forEach(function (counter) {
            counterObserver.observe(counter);
        });

    }


    // =========================
    // BACK TO TOP BUTTON
    // =========================

    const topBtn = document.getElementById("topBtn");

    if (topBtn) {

        function updateTopButton() {
            topBtn.style.display =
                window.scrollY > 300 ? "block" : "none";
        }

        window.addEventListener("scroll", updateTopButton);

        updateTopButton();

        topBtn.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // =========================
    // TESTIMONIAL SLIDER
    // =========================

    const testimonials = document.querySelectorAll(".testimonial");

    if (testimonials.length > 0) {

        let currentTestimonial = 0;

        function showTestimonial() {

            testimonials.forEach(function (item) {
                item.classList.remove("active");
            });

            testimonials[currentTestimonial].classList.add("active");

            currentTestimonial++;

            if (currentTestimonial >= testimonials.length) {
                currentTestimonial = 0;
            }

        }

        showTestimonial();

        if (testimonials.length > 1) {
            setInterval(showTestimonial, 4000);
        }

    }


    // =========================
    // HERO SLIDER
    // =========================

    const slides = document.querySelectorAll(".slide");

    if (slides.length > 0) {

        let currentSlide = 0;

        function showSlide() {

            slides.forEach(function (slide) {
                slide.classList.remove("active");
            });

            slides[currentSlide].classList.add("active");

            currentSlide++;

            if (currentSlide >= slides.length) {
                currentSlide = 0;
            }

        }

        showSlide();

        if (slides.length > 1) {
            setInterval(showSlide, 5000);
        }

    }


    // =========================
    // GALLERY PHOTO VIEWER
    // =========================

    const photoViewer = document.getElementById("photoViewer");
    const largePhoto = document.getElementById("largePhoto");
    const closeViewer = document.getElementById("closeViewer");
    const galleryGrid = document.querySelector(".gallery-grid");

    if (
        photoViewer &&
        largePhoto &&
        closeViewer &&
        galleryGrid
    ) {

        galleryGrid.addEventListener("click", function (event) {

            const galleryItem = event.target.closest(".gallery-item");
            const image = galleryItem ? galleryItem.querySelector("img") : null;

            if (!image) return;

            largePhoto.src = image.src;
            largePhoto.alt = image.alt || "Gallery photograph";

            photoViewer.classList.add("show");

        });

        closeViewer.addEventListener("click", function () {
            photoViewer.classList.remove("show");
        });

        photoViewer.addEventListener("click", function (event) {

            if (event.target === photoViewer) {
                photoViewer.classList.remove("show");
            }

        });

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {
                photoViewer.classList.remove("show");
            }

        });

    }


    // =========================
    // GALLERY FILTERS
    // =========================

    const filterButtons = document.querySelectorAll(".filter-btn");
    const galleryItems = document.querySelectorAll(".gallery-item");

    if (filterButtons.length > 0 && galleryItems.length > 0) {

        filterButtons.forEach(function (button) {

            button.addEventListener("click", function () {

                const filter = button.getAttribute("data-filter");

                filterButtons.forEach(function (item) {
                    item.classList.remove("active");
                });

                button.classList.add("active");

                galleryItems.forEach(function (item) {

                    const shouldShow =
                        filter === "all" ||
                        item.classList.contains(filter);

                    item.style.display = shouldShow ? "" : "none";

                });

            });

        });

    }


    // =========================
    // WEBSITE LOADER
    // =========================

    const loader = document.getElementById("loader");

    if (loader) {

        window.addEventListener("load", function () {

            loader.style.opacity = "0";

            setTimeout(function () {
                loader.style.display = "none";
            }, 800);

        });

    }

});


/* MOBILE NAVBAR SCROLL HIDE AND SHOW */

document.addEventListener("DOMContentLoaded", function () {

    const navbar = document.querySelector(
        "header.navbar-wrapper, header.navbar"
    );

    if (!navbar) return;

    let lastScroll = Math.max(0, window.scrollY);

    window.addEventListener("scroll", function () {

        const currentScroll = Math.max(0, window.scrollY);

        // Desktop layout unchanged
        if (window.innerWidth > 768) {
            navbar.classList.remove("mobile-nav-hidden");
            lastScroll = currentScroll;
            return;
        }

        // Keep navbar visible when menu is open
        const menuOpen = navbar.querySelector(
            ".nav-links.show, #navMenu.show"
        );

        if (menuOpen || currentScroll <= 80) {
            navbar.classList.remove("mobile-nav-hidden");
            lastScroll = currentScroll;
            return;
        }

        // Ignore small scroll movements
        if (Math.abs(currentScroll - lastScroll) < 8) {
            return;
        }

        // Scroll Down - Hide Navbar
        if (currentScroll > lastScroll) {
            navbar.classList.add("mobile-nav-hidden");
        }

        // Scroll Up - Show Navbar
        else {
            navbar.classList.remove("mobile-nav-hidden");
        }

        lastScroll = currentScroll;

    }, { passive: true });

    window.addEventListener("resize", function () {
        navbar.classList.remove("mobile-nav-hidden");
        lastScroll = Math.max(0, window.scrollY);
    });

});

/* TRANSPARENT NAVBAR SCROLL EFFECT */

document.addEventListener("DOMContentLoaded", function () {

    const navbar = document.querySelector(
        "header.navbar-wrapper, header.navbar"
    );

    if (!navbar) return;

    function updateNavbar() {

        navbar.classList.toggle(
            "scrolled",
            window.scrollY > 50
        );

    }

    window.addEventListener("scroll", updateNavbar, {
        passive: true
    });

    updateNavbar();

});

document.addEventListener("DOMContentLoaded", () => {

    if (!document.getElementById("homeHero")) return;

    const servicePhotos = [
        ["wedding photography", "images/wedding01.jpg"],
        ["pre-wedding", "images/pre wedding.jpg"],
        ["birthday", "images/birthday.jpg"],
        ["baby", "images/baby.jpeg"],
        ["portrait", "images/portrait.jpg"],
        ["maturity", "images/maturity.jpg"],
        ["saree", "images/maturity.jpg"],
        ["custom photo frames", "images/photo-frame.jpg"]
    ];

    document.querySelectorAll(".services .service-grid > .service-card")
    .forEach(card => {

        const title = card.querySelector("h3")
            ?.textContent.trim().toLowerCase() || "";

        const photo = servicePhotos.find(
            ([name]) => title.startsWith(name)
        );

        if (!photo) return;

        let img = card.querySelector(
            "img.bp-service-photo, img.home-service-photo"
        );

        const isNew = !img;

        if (!img) img = document.createElement("img");

        img.classList.add("home-service-photo");
        img.alt = "";
        img.loading = "lazy";

        const showPhoto = () => {
            img.hidden = false;
            card.classList.add("home-photo-ready");
        };

        const showIcon = () => {
            img.hidden = true;
            card.classList.remove("home-photo-ready");
        };

        img.addEventListener("load", showPhoto);
        img.addEventListener("error", showIcon);

        if (isNew) {
            img.src = photo[1];
            card.prepend(img);
        } else if (img.complete) {
            img.naturalWidth > 0 ? showPhoto() : showIcon();
        }

        const link = card.querySelector("a");

        const sectionMap = {
            "wedding photography": "wedding",
            "pre-wedding": "pre-wedding",
            "birthday": "birthday",
            "baby": "baby",
            "portrait": "portrait",
            "maturity": "maturity-ceremony",
            "saree": "maturity-ceremony"
        };

        if (
            link &&
            sectionMap[photo[0]] &&
            link.getAttribute("href") === "services.html"
        ) {
            link.href = "services.html#" + sectionMap[photo[0]];
        }
    });

    const cta = document.querySelector(".booking-cta h2");

    if (cta) {
        cta.innerHTML =
            "Let's Capture Your <span>Beautiful Story</span>";
    }

    const whatsapp = document.querySelector("a.whatsapp");

    if (whatsapp) {
        whatsapp.setAttribute(
            "aria-label",
            "Chat with Bhanu Photography on WhatsApp"
        );

        whatsapp.setAttribute(
            "rel",
            "noopener noreferrer"
        );
    }
});


document.addEventListener("DOMContentLoaded", function () {

    const service = document.getElementById("service");
    const frameGroup = document.getElementById("frameSizeGroup");
    const frameSize = document.getElementById("frameSize");

    if (!service || !frameGroup || !frameSize) return;

    function showFrameSizes() {

        const isFrame = service.value === "Custom Photo Frames";

        frameGroup.style.display = isFrame ? "block" : "none";

        frameSize.required = isFrame;
        frameSize.disabled = !isFrame;

        const message = document.querySelector("#contactForm #message");
        if (message) message.required = !isFrame;

        if (!isFrame) {
            frameSize.value = "";
        }
    }

    service.addEventListener("change", showFrameSizes);

    showFrameSizes();

});


let lastScroll = window.scrollY;
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.innerWidth >= 1024 && navbar) {
        let currentScroll = window.scrollY;

        if (currentScroll > lastScroll && currentScroll > 100) {
            navbar.classList.add("nav-hidden");
        } else {
            navbar.classList.remove("nav-hidden");
        }

        lastScroll = currentScroll;
    }
});