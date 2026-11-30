
document.addEventListener("DOMContentLoaded", function () {

    const pageLoader = document.getElementById("pageLoader");

    if (pageLoader) {

        const startTime = Date.now();
        const minimumLoadingTime = 500;
        let loaderFinished = false;

        function hidePageLoader() {
            if (loaderFinished) return;

            loaderFinished = true;

            const elapsedTime = Date.now() - startTime;
            const remainingTime = Math.max(0, minimumLoadingTime - elapsedTime);

            setTimeout(function () {

                pageLoader.classList.add("is-hidden");

                setTimeout(function () {
                    pageLoader.remove();
                }, 600);

            }, remainingTime);
        }

        if (document.readyState === "complete") {
            hidePageLoader();
        } else {
            window.addEventListener("load", hidePageLoader, { once: true });
        }

    }

    const menuToggle = document.getElementById("menuToggle");
    const siteNav = document.getElementById("siteNav");

    if (menuToggle && siteNav) {

        function closeMenu() {
            menuToggle.classList.remove("active");
            siteNav.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");

            document.body.classList.remove("menu-open");
        }

        menuToggle.addEventListener("click", function () {
            const isOpen = !siteNav.classList.contains("active");

            siteNav.classList.toggle("active", isOpen);
            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute("aria-expanded", isOpen);
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

            document.body.classList.toggle("menu-open", isOpen);
        });

        siteNav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 500) {
                closeMenu();
            }
        });
    }

    const servicesGrid = document.querySelector(".auto-scroll");

    if (servicesGrid) {

        let scrollSpeed = 0.7;
        let isPaused = false;

        const originalCards = Array.from(servicesGrid.children);

        originalCards.forEach(card => {
            servicesGrid.appendChild(card.cloneNode(true));
        });

        function autoScroll() {

            if (!isPaused) {
                servicesGrid.scrollLeft += scrollSpeed;

                if (servicesGrid.scrollLeft >= servicesGrid.scrollWidth / 2) {
                    servicesGrid.scrollLeft = 0;
                }
            }

            requestAnimationFrame(autoScroll);
        }

        servicesGrid.addEventListener("mouseenter", function () {
            isPaused = true;
        });

        servicesGrid.addEventListener("mouseleave", function () {
            isPaused = false;
        });

        servicesGrid.addEventListener("touchstart", function () {
            isPaused = true;
        });

        servicesGrid.addEventListener("touchend", function () {
            isPaused = false;
        });

        autoScroll();
    }

    document.querySelectorAll(".service-details summary").forEach(summary => {

        summary.addEventListener("click", function (event) {

            event.preventDefault();

            const card = summary.closest(".service-card");

            if (!card) return;

            const title = card.querySelector("h3");
            const description = card.querySelector(".service-details p");
            const serviceImage = card.querySelector("img");

            if (!title || !description || !serviceImage) return;

            const modal = document.createElement("dialog");
            modal.className = "service-modal";

            modal.innerHTML = `
                <button class="service-modal-close"
                    aria-label="Close details">&times;</button>
                <img class="service-modal-image" alt="">
                <h2></h2>
                <p></p>
                <a href="booking.html" class="btn">Book This Service</a>
            `;

            modal.querySelector("img").src = serviceImage.src;
            modal.querySelector("img").alt =
                serviceImage.alt || title.textContent;

            modal.querySelector("h2").textContent = title.textContent;
            modal.querySelector("p").textContent = description.textContent;

            document.body.appendChild(modal);

            const closeModal = function () {

                if (modal.classList.contains("closing")) return;

                modal.classList.add("closing");

                setTimeout(function () {
                    if (modal.open) {
                        modal.close();
                    }

                    modal.remove();
                }, 300);
            };

            modal.querySelector(".service-modal-close")
                .addEventListener("click", closeModal);

            modal.addEventListener("click", function (event) {
                if (event.target === modal) {
                    closeModal();
                }
            });

            modal.addEventListener("cancel", function (event) {
                event.preventDefault();
                closeModal();
            });

            modal.showModal();
        });
    });

});
