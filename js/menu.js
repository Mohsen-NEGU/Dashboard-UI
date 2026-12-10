document.querySelectorAll(".menu-list").forEach((menu) => {
    const pill = menu.querySelector(".active-pill");
    const items = [...menu.querySelectorAll(".menu-item")];
    const activeItem = menu.querySelector(".menu-item.this-page");

    if (!pill || !activeItem) return;

    function movePill(item) {
        const link = item.querySelector("a");
        if (!link) return;

        const menuRect = menu.getBoundingClientRect();
        const linkRect = link.getBoundingClientRect();

        pill.style.left = `${linkRect.left - menuRect.left + menu.scrollLeft}px`;
        pill.style.top = `${linkRect.top - menuRect.top + menu.scrollTop}px`;
        pill.style.width = `${linkRect.width}px`;
        pill.style.height = `${linkRect.height}px`;
        pill.style.opacity = "1";
    }

    function returnToActive() {
        movePill(activeItem);
    }

    items.forEach((item) => {
        item.addEventListener("mouseenter", () => movePill(item));
        item.addEventListener("focusin", () => movePill(item));
    });

    menu.addEventListener("mouseleave", returnToActive);

    menu.addEventListener("focusout", (event) => {
        if (!menu.contains(event.relatedTarget)) {
            returnToActive();
        }
    });

    window.addEventListener("resize", returnToActive);

    if (document.fonts?.ready) {
        document.fonts.ready.then(returnToActive);
    } else {
        requestAnimationFrame(returnToActive);
    }
});
