/* =========================================
   MICE COMPUTER CENTRE
   JAVASCRIPT
========================================= */


/* =========================================
   MOBILE MENU
========================================= */

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function () {

    navbar.classList.toggle("active");

});


/* Close menu after clicking a link */

const navLinks = document.querySelectorAll("#navbar a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navbar.classList.remove("active");

    });

});


/* =========================================
   CURRENT YEAR
========================================= */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* =========================================
   CONTACT FORM → WHATSAPP
========================================= */

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name =
        document.getElementById("name").value.trim();

    const phone =
        document.getElementById("phone").value.trim();

    const course =
        document.getElementById("course").value;

    const message =
        document.getElementById("message").value.trim();


    if (!name || !phone || !course) {

        alert("Please fill all required details.");

        return;

    }


    const whatsappNumber = "917463925598";


    const whatsappMessage =
        "Hello MICE Computer Centre,%0A%0A" +
        "I want information about admission.%0A%0A" +
        "Name: " + encodeURIComponent(name) + "%0A" +
        "Mobile: " + encodeURIComponent(phone) + "%0A" +
        "Course: " + encodeURIComponent(course) + "%0A" +
        "Message: " + encodeURIComponent(message);


    const whatsappURL =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        whatsappMessage;


    window.open(whatsappURL, "_blank");


    contactForm.reset();

});


/* =========================================
   SCROLL ANIMATION
========================================= */

const cards = document.querySelectorAll(
    ".course-card, .why-card, .about-box, .contact-box"
);


const observer = new IntersectionObserver(

    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";

                entry.target.style.transform =
                    "translateY(0)";

            }

        });

    },

    {
        threshold: 0.12
    }

);


cards.forEach(function (card) {

    card.style.opacity = "0";

    card.style.transform = "translateY(25px)";

    card.style.transition =
        "opacity 0.6s ease, transform 0.6s ease";

    observer.observe(card);

});