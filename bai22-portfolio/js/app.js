document.addEventListener("DOMContentLoaded", () => {
    const root = document.documentElement;
    const themeToggle = document.getElementById("theme-toggle");

    // 1. Dark Mode Toggle (lưu vào localStorage)
    const savedTheme = localStorage.getItem("xt-portfolio-theme") || "dark";
    applyTheme(savedTheme);

    function applyTheme(theme) {
        root.setAttribute("data-theme", theme);
        localStorage.setItem("xt-portfolio-theme", theme);
        if (themeToggle) {
            themeToggle.textContent = theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
        }
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
            applyTheme(nextTheme);
        });
    }

    // 2. Animation khi scroll bằng IntersectionObserver
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );

        revealEls.forEach((el) => observer.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add("is-visible"));
    }
});
