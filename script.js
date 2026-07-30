const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
const navLinks = document.querySelectorAll(".main-nav a");

window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 30);
});

menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menuButton.classList.toggle("active", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("menu-open", isOpen);
});

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuButton.classList.remove("active");
        menuButton.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-open");
    });
});

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.13
    }
);

document.querySelectorAll(".reveal").forEach((element) => {
    observer.observe(element);
});

document.getElementById("year").textContent =
    new Date().getFullYear();

document
    .getElementById("inquiryForm")
    .addEventListener("submit", (event) => {
        event.preventDefault();

        const form = new FormData(event.currentTarget);

        const subject = encodeURIComponent(
            `Daula Consulting Inquiry - ${form.get("service")}`
        );

        const body = encodeURIComponent(
            `Name: ${form.get("name")}\n` +
            `Business: ${form.get("business") || "Not provided"}\n` +
            `Email: ${form.get("email")}\n` +
            `Phone: ${form.get("phone") || "Not provided"}\n` +
            `Service: ${form.get("service")}\n\n` +
            `Project Details:\n${form.get("message")}`
        );

        window.location.href =
            `mailto:info@daulaconsulting.ca?subject=${subject}&body=${body}`;
    });