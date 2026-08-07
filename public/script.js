// =====================================
// HEADER SCROLL
// =====================================

const header =
    document.querySelector(".site-header");

window.addEventListener("scroll", () => {
    if (!header) return;

    header.classList.toggle(
        "scrolled",
        window.scrollY > 30
    );
});


// =====================================
// MOBILE MENU
// =====================================

const menuButton =
    document.querySelector(".menu-toggle");

const navigation =
    document.querySelector(".main-nav");

const navigationLinks =
    document.querySelectorAll(".main-nav a");

if (menuButton && navigation) {

    menuButton.addEventListener(
        "click",
        () => {

            const isOpen =
                navigation.classList.toggle("open");

            menuButton.classList.toggle(
                "active",
                isOpen
            );

            menuButton.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            document.body.classList.toggle(
                "menu-open",
                isOpen
            );
        }
    );

}


navigationLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navigation?.classList.remove("open");

        menuButton?.classList.remove(
            "active"
        );

        menuButton?.setAttribute(
            "aria-expanded",
            "false"
        );

        document.body.classList.remove(
            "menu-open"
        );

    });

});


// =====================================
// INTERACTIVE SERVICES
// =====================================

const serviceRows =
    document.querySelectorAll(
        ".service-row"
    );

const previewTitle =
    document.getElementById(
        "servicePreviewTitle"
    );

const previewDescription =
    document.getElementById(
        "servicePreviewDescription"
    );

const previewVisual =
    document.getElementById(
        "servicePreviewVisual"
    );


serviceRows.forEach((row) => {

    const updateService = () => {

        serviceRows.forEach((item) => {
            item.classList.remove("active");
        });

        row.classList.add("active");

        if (previewTitle) {
            previewTitle.textContent =
                row.dataset.title;
        }

        if (previewDescription) {
            previewDescription.textContent =
                row.dataset.description;
        }

        if (previewVisual) {

            const initials =
                row.dataset.title
                    .split(" ")
                    .filter(word =>
                        word.length > 2
                    )
                    .map(word =>
                        word[0]
                    )
                    .join("")
                    .substring(0, 2)
                    .toUpperCase();

            previewVisual.textContent =
                initials || "DC";
        }

    };


    row.addEventListener(
        "mouseenter",
        updateService
    );

    row.addEventListener(
        "click",
        updateService
    );

});


// =====================================
// SMOOTH ANCHOR SCROLLING
// =====================================

document
    .querySelectorAll(
        'a[href^="#"]'
    )
    .forEach((link) => {

        link.addEventListener(
            "click",
            function (event) {

                const targetId =
                    this.getAttribute("href");

                if (
                    !targetId ||
                    targetId === "#"
                ) {
                    return;
                }

                const target =
                    document.querySelector(
                        targetId
                    );

                if (!target) return;

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }
        );

    });