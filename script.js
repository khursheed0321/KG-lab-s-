/* ======================================
   KHURSHEED GALKALA
   script.js
====================================== */

"use strict";

/* Welcome Message */
window.addEventListener("load", () => {
    console.log("Welcome to KHURSHEED GALKALA Website");
});

/* Smooth Navbar Active Link */
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});

/* Scroll Animation */

const cards = document.querySelectorAll(".card");

function revealCards() {

    const trigger = window.innerHeight - 100;

    cards.forEach(card => {

        const top = card.getBoundingClientRect().top;

        if (top < trigger) {

            card.style.opacity = "1";
            card.style.transform = "translateY(0)";

        }

    });

}

cards.forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = ".6s";

});

window.addEventListener("scroll", revealCards);
revealCards();

/* Contact Form */

const form = document.querySelector("form");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("Thank you! Your message has been received.");

        form.reset();

    });

}

/* Footer Year */

const year = new Date().getFullYear();

const footer = document.querySelector("footer p.text-secondary");

if (footer) {
    footer.innerHTML = `© ${year} KHURSHEED GALKALA. All Rights Reserved.`;
}