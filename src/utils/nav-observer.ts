document.addEventListener("DOMContentLoaded", () => {
    const links = document.querySelectorAll(".nav-link");
    const sections = [...document.querySelectorAll("section[id]")];

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", (e) => {
        const href = link.getAttribute("href");
        if (href!.length <= 1) return;

        e.preventDefault();
        const id = href!.substring(1);
        const section = document.getElementById(id);
        if (!section) return;

        window.scrollTo({
            top: section.offsetTop - 70,
            behavior: "smooth",
        });

        links.forEach(navLink => {
            navLink.classList.toggle("active", navLink.getAttribute("href") === `#${id}`);
        });
        });
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.id;

            links.forEach(link => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
        }
        });
    }, {
        rootMargin: "-40% 0px -40% 0px"
    });

    sections.forEach(section => observer.observe(section));
});
