function changeText() {
    document.getElementById("title").innerText =
        "Welcome to the Future 🚀";

    document.getElementById("subtitle").innerText =
        "Professional UI + Dark Mode + Animations";
}

/* DARK MODE */

function toggleTheme() {
    document.body.classList.toggle("light-mode");
}

/* SCROLL REVEAL */

function revealOnScroll() {
    const reveals = document.querySelectorAll(".reveal");

    reveals.forEach((element) => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            element.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);