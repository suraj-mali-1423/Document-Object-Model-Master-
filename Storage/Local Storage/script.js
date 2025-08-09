function setDarkLight() {
    // Only apply system preference if no user-selected theme
    if (!localStorage.getItem("theme")) {
        if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
            document.body.classList.add("dark");
            document.body.classList.remove("light");
        } else {
            document.body.classList.add("light");
            document.body.classList.remove("dark");
        }
    }
}

// Apply saved user theme or fallback to system theme
if (localStorage.getItem("theme")) {
    document.body.classList.add(localStorage.getItem("theme"));
    document.body.classList.remove(localStorage.getItem("theme") === "dark" ? "light" : "dark");
} else {
    setDarkLight();
}

// Button to toggle theme
let btn = document.querySelector("button");
btn.addEventListener("click", function () {
    if (document.body.classList.contains("dark")) {
        document.body.classList.remove("dark");
        document.body.classList.add("light");
        localStorage.setItem("theme", "light");
    } else {
        document.body.classList.remove("light");
        document.body.classList.add("dark");
        localStorage.setItem("theme", "dark");
    }
});

// Listen to system theme changes (only if no user theme is saved)
window.matchMedia('(prefers-color-scheme: dark)').addEventListener("change", function () {
    if (!localStorage.getItem("theme")) {
        setDarkLight();
    }
});
