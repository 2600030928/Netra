
const themeToggle = document.getElementById("themeToggle");

const root = document.documentElement;

themeToggle.addEventListener("click", () => {

    const isDark = root.getAttribute("data-theme") === "dark";

    root.setAttribute("data-theme", isDark ? "light" : "dark");

    themeToggle.textContent = isDark ? "■ Dark Mode" : "■■ Light Mode";

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to dark mode" : "Switch to light mode"
    );

});
