
/* ==================================================
   CELEBRITY BARBERS & SALON
   JAVASCRIPT V2.3
================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* MOBILE NAVIGATION */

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
            if (event.key === "Escape") closeMenu();
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 500) closeMenu();
        });
    }

    /* ORIGINAL SERVICES AUTO-SCROLL */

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

        servicesGrid.addEventListener("mouseenter", () => isPaused = true);
        servicesGrid.addEventListener("mouseleave", () => isPaused = false);
        servicesGrid.addEventListener("touchstart", () => isPaused = true);
        servicesGrid.addEventListener("touchend", () => isPaused = false);

        autoScroll();
    }

});
