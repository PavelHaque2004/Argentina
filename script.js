/*==============================
    STICKY HEADER
==============================*/

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.classList.add("sticky");
    } else {
        header.classList.remove("sticky");
    }
});


/*==============================
    MOBILE MENU
==============================*/

const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");

if (navToggle && navMenu) {

    navToggle.addEventListener("click", () => {

        navMenu.classList.toggle("show");

        const icon = navToggle.querySelector("i");

        if (navMenu.classList.contains("show")) {
            icon.classList.remove("ri-menu-line");
            icon.classList.add("ri-close-line");
        } else {
            icon.classList.remove("ri-close-line");
            icon.classList.add("ri-menu-line");
        }

    });

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("show");

            const icon = navToggle.querySelector("i");
            icon.classList.remove("ri-close-line");
            icon.classList.add("ri-menu-line");

        });

    });

}


/*==============================
    ACTIVE NAV LINK
==============================*/

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 150;
        const height = section.offsetHeight;

        if (window.scrollY >= top && window.scrollY < top + height) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active-link");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active-link");
        }

    });

});


/*==============================
    SMOOTH SCROLL
==============================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });

    });

});


/*==============================
    SCROLL REVEAL
==============================*/

const revealElements = document.querySelectorAll(".section");

function reveal() {

    revealElements.forEach(el => {

        if (el.getBoundingClientRect().top < window.innerHeight - 120) {
            el.classList.add("show");
        }

    });

}

window.addEventListener("scroll", reveal);
reveal();


/*==============================
    TYPING EFFECT
==============================*/

const typingText = document.querySelector(".hero h2");

const words = [
    "Full Stack Developer",
    "Frontend Developer",
    "Backend Developer",
    "React Developer",
    "Node.js Developer"
];

let word = 0;
let letter = 0;
let deleting = false;

function typing() {

    if (!typingText) return;

    const current = words[word];

    typingText.textContent = current.substring(0, letter);

    if (!deleting) {

        letter++;

        if (letter > current.length) {
            deleting = true;
            setTimeout(typing, 1200);
            return;
        }

    } else {

        letter--;

        if (letter === 0) {
            deleting = false;
            word++;

            if (word === words.length) word = 0;
        }

    }

    setTimeout(typing, deleting ? 60 : 120);

}

typing();


/*==============================
    PROJECT CARD HOVER
==============================*/

document.querySelectorAll(".project-card").forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        card.style.setProperty("--x", (e.clientX - rect.left) + "px");
        card.style.setProperty("--y", (e.clientY - rect.top) + "px");

    });

});


/*==============================
    SCROLL TO TOP
==============================*/

const topBtn = document.createElement("div");

topBtn.className = "scroll-top";
topBtn.innerHTML = '<i class="ri-arrow-up-line"></i>';

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {
        topBtn.classList.add("show-top");
    } else {
        topBtn.classList.remove("show-top");
    }

});

topBtn.onclick = () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

};


/*==============================
    CONTACT FORM
==============================*/

const form = document.querySelector(".contact-form");

if (form) {

    form.addEventListener("submit", (e) => {

        e.preventDefault();

        alert("✅ Thank you! Your message has been sent.");

        form.reset();

    });

}


/*==============================
    CURRENT YEAR
==============================*/

const copy = document.querySelector(".copy");

if (copy) {
    copy.innerHTML = `© ${new Date().getFullYear()} Pavel Haque. All Rights Reserved.`;
}