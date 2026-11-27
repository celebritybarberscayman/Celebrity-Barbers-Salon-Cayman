const servicesGrid = document.querySelector(".auto-scroll");

if (servicesGrid) {
    let scrollSpeed = 1.2;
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