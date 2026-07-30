const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
const navigationLinks = document.querySelectorAll(".main-nav a");
const inquiryForm = document.getElementById("inquiryForm");

window.addEventListener("scroll", () => {
    if (!header) {
        return;
    }

    header.classList.toggle("scrolled", window.scrollY > 30);
});

if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
        const menuIsOpen = navigation.classList.toggle("open");

        menuButton.classList.toggle("active", menuIsOpen);

        menuButton.setAttribute(
            "aria-expanded",
            String(menuIsOpen)
        );

        document.body.classList.toggle(
            "menu-open",
            menuIsOpen
        );
    });
}

navigationLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navigation?.classList.remove("open");
        menuButton?.classList.remove("active");

        menuButton?.setAttribute(
            "aria-expanded",
            "false"
        );

        document.body.classList.remove("menu-open");
    });
});

const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }

            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        });
    },
    {
        threshold: 0.12
    }
);

document.querySelectorAll(".reveal").forEach((element) => {
    revealObserver.observe(element);
});

if (inquiryForm) {
    inquiryForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const formData = new FormData(inquiryForm);

        const name = formData.get("name");
        const business = formData.get("business");
        const email = formData.get("email");
        const phone = formData.get("phone");
        const service = formData.get("service");
        const message = formData.get("message");

        const subject = encodeURIComponent(
            `Daula Consulting Inquiry - ${service}`
        );

        const emailBody = encodeURIComponent(
            `Name: ${name}\n` +
            `Business: ${business || "Not provided"}\n` +
            `Email: ${email}\n` +
            `Phone: ${phone || "Not provided"}\n` +
            `Service: ${service}\n\n` +
            `Project Details:\n${message}`
        );

        window.location.href =
            `mailto:info@daulaconsulting.ca?subject=${subject}&body=${emailBody}`;
    });
}