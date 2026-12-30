
/* ==========================================================
   HODARI ENERGY
   COMPLETE WEBSITE INTERACTIONS
   File: script.js
   ========================================================== */


/* ==========================================================
   01. WEBSITE CONFIGURATION
========================================================== */

"use strict";


const HODARI = {

    company: "Hodari Energy",

    whatsapp: "211922033739",

    website: "Hodari Energy | Reliable Fuel & Energy Solutions"

};


/* ==========================================================
   02. SELECT WEBSITE ELEMENTS
========================================================== */

const menuToggle =
    document.getElementById("menuToggle");

const navLinks =
    document.getElementById("navLinks");

const navItems =
    document.querySelectorAll(".nav-link, .nav-cta");

const header =
    document.querySelector(".site-header");

const backTop =
    document.getElementById("backTop");

const quoteForm =
    document.getElementById("quoteForm");

const formStatus =
    document.getElementById("formStatus");

const yearElement =
    document.getElementById("year");


/* ==========================================================
   03. COPYRIGHT YEAR
========================================================== */

function updateCopyrightYear() {

    if (!yearElement) return;

    yearElement.textContent =
        new Date().getFullYear();

}

updateCopyrightYear();


/* ==========================================================
   04. MOBILE NAVIGATION
========================================================== */

function openMobileMenu() {

    if (!menuToggle || !navLinks) return;

    navLinks.classList.add("open");

    menuToggle.classList.add("open");

    menuToggle.setAttribute(
        "aria-expanded",
        "true"
    );

    menuToggle.setAttribute(
        "aria-label",
        "Close navigation"
    );

}


function closeMobileMenu() {

    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("open");

    menuToggle.classList.remove("open");

    menuToggle.setAttribute(
        "aria-expanded",
        "false"
    );

    menuToggle.setAttribute(
        "aria-label",
        "Open navigation"
    );

}


function toggleMobileMenu() {

    if (!navLinks) return;

    if (navLinks.classList.contains("open")) {

        closeMobileMenu();

    } else {

        openMobileMenu();

    }

}


if (menuToggle) {

    menuToggle.addEventListener(
        "click",
        toggleMobileMenu
    );

}


/* CLOSE AFTER NAVIGATION */

navItems.forEach((link) => {

    link.addEventListener("click", () => {

        closeMobileMenu();

    });

});


/* CLOSE WHEN CLICKING OUTSIDE */

document.addEventListener("click", (event) => {

    if (!navLinks || !menuToggle) return;

    const clickedMenu =
        navLinks.contains(event.target);

    const clickedButton =
        menuToggle.contains(event.target);

    if (!clickedMenu && !clickedButton) {

        closeMobileMenu();

    }

});


/* ESCAPE KEY */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        closeMobileMenu();

    }

});


/* CLOSE WHEN RESIZING TO DESKTOP */

window.addEventListener("resize", () => {

    if (window.innerWidth > 760) {

        closeMobileMenu();

    }

});


/* ==========================================================
   05. HEADER SCROLL EFFECT
========================================================== */

function updateHeader() {

    if (!header) return;

    if (window.scrollY > 40) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

}


window.addEventListener(
    "scroll",
    updateHeader,
    { passive: true }
);

updateHeader();


/* ==========================================================
   06. BACK TO TOP
========================================================== */

function updateBackTop() {

    if (!backTop) return;

    if (window.scrollY > 550) {

        backTop.classList.add("show");

    } else {

        backTop.classList.remove("show");

    }

}


window.addEventListener(
    "scroll",
    updateBackTop,
    { passive: true }
);


if (backTop) {

    backTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}


/* ==========================================================
   07. SCROLL REVEAL ANIMATIONS
========================================================== */

const revealElements =
    document.querySelectorAll(".reveal");


if ("IntersectionObserver" in window) {

    const revealObserver =
        new IntersectionObserver(

            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {

                threshold: 0.12,

                rootMargin: "0px 0px -35px 0px"

            }

        );


    revealElements.forEach((element) => {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach((element) => {

        element.classList.add("visible");

    });

}


/* ==========================================================
   08. ACTIVE NAVIGATION
========================================================== */

const pageSections =
    document.querySelectorAll("main section[id]");


if ("IntersectionObserver" in window) {

    const navigationObserver =
        new IntersectionObserver(

            (entries) => {

                entries.forEach((entry) => {

                    if (!entry.isIntersecting) return;

                    const currentSection =
                        entry.target.id;

                    navItems.forEach((link) => {

                        const target =
                            link.getAttribute("href");

                        link.classList.toggle(

                            "active",

                            target === "#" + currentSection

                        );

                    });

                });

            },

            {

                rootMargin: "-35% 0px -55% 0px",

                threshold: 0

            }

        );


    pageSections.forEach((section) => {

        navigationObserver.observe(section);

    });

}


/* ==========================================================
   09. FAQ ACCORDION
========================================================== */

const faqItems =
    document.querySelectorAll(".faq-list details");


faqItems.forEach((item) => {

    item.addEventListener("toggle", () => {

        if (!item.open) return;

        faqItems.forEach((otherItem) => {

            if (otherItem !== item) {

                otherItem.open = false;

            }

        });

    });

});


/* ==========================================================
   10. FORM HELPERS
========================================================== */

function cleanFormValue(value) {

    if (typeof value !== "string") {

        return "Not provided";

    }

    const cleaned = value.trim();

    return cleaned.length
        ? cleaned
        : "Not provided";

}


function readFormValue(formData, name) {

    return cleanFormValue(
        formData.get(name)
    );

}


/* ==========================================================
   11. BUILD WHATSAPP MESSAGE
========================================================== */

function buildWhatsAppMessage(formData) {

    const name =
        readFormValue(formData, "name");

    const company =
        readFormValue(formData, "company");

    const phone =
        readFormValue(formData, "phone");

    const email =
        readFormValue(formData, "email");

    const service =
        readFormValue(formData, "service");

    const product =
        readFormValue(formData, "product");

    const quantity =
        readFormValue(formData, "quantity");

    const location =
        readFormValue(formData, "location");

    const message =
        readFormValue(formData, "message");


    return `HODARI ENERGY
NEW WEBSITE ENQUIRY

Hello Hodari Energy Team,

I would like to make an enquiry.

================================

CUSTOMER INFORMATION

Full name:
${name}

Company / Organisation:
${company}

Phone number:
${phone}

Email address:
${email}


================================

ENQUIRY DETAILS

Type of enquiry:
${service}

Product required:
${product}

Estimated quantity / frequency:
${quantity}

Location:
${location}


================================

ADDITIONAL REQUIREMENTS

${message}


================================

I submitted this enquiry through the
official Hodari Energy website.

Thank you.`;

}


/* ==========================================================
   12. WHATSAPP FORM SUBMISSION
========================================================== */

if (quoteForm) {

    quoteForm.addEventListener("submit", (event) => {

        event.preventDefault();


        if (!quoteForm.reportValidity()) {

            return;

        }


        const formData =
            new FormData(quoteForm);


        const consent =
            quoteForm.querySelector(
                '[name="consent"]'
            );


        if (!consent || !consent.checked) {

            if (formStatus) {

                formStatus.textContent =
                    "Please agree before submitting your enquiry.";

            }

            return;

        }


        const message =
            buildWhatsAppMessage(formData);


        const encodedMessage =
            encodeURIComponent(message);


        const whatsappURL =
            `https://wa.me/${HODARI.whatsapp}?text=${encodedMessage}`;


        if (formStatus) {

            formStatus.textContent =
                "Opening WhatsApp. Please review your enquiry.";

        }


        const newWindow =
            window.open(

                whatsappURL,

                "_blank"

            );


        if (!newWindow) {

            if (formStatus) {

                formStatus.textContent =
                    "WhatsApp could not open in a new tab. Opening it here instead.";

            }

            window.location.href =
                whatsappURL;

            return;

        }


        newWindow.opener = null;


        if (formStatus) {

            formStatus.textContent =
                "WhatsApp opened. Press Send in WhatsApp to submit your enquiry.";

        }

    });

}


/* ==========================================================
   13. FORM INPUT EXPERIENCE
========================================================== */

const formInputs =
    document.querySelectorAll(
        ".quote-form input, .quote-form textarea, .quote-form select"
    );


formInputs.forEach((input) => {

    input.addEventListener("input", () => {

        input.setCustomValidity("");

    });

});


/* ==========================================================
   14. IMAGE LOADING
========================================================== */

const websiteImages =
    document.querySelectorAll("img");


websiteImages.forEach((image) => {

    if (!image.hasAttribute("loading")) {

        image.setAttribute("loading", "lazy");

    }


    image.addEventListener("error", () => {

        console.warn(

            "Hodari Energy image could not load:",

            image.src

        );

        image.classList.add("image-error");

    });

});


/* ==========================================================
   15. SMOOTH INTERNAL LINKS
========================================================== */

document.querySelectorAll('a[href^="#"]').forEach((link) => {

    link.addEventListener("click", (event) => {

        const targetID =
            link.getAttribute("href");

        if (!targetID || targetID === "#") {

            return;

        }


        const target =
            document.querySelector(targetID);


        if (!target) {

            return;

        }


        event.preventDefault();


        closeMobileMenu();


        target.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    });

});


/* ==========================================================
   16. GALLERY IMAGE ACCESSIBILITY
========================================================== */

const galleryItems =
    document.querySelectorAll(".gallery-item");


galleryItems.forEach((item) => {

    item.setAttribute("aria-label", "Open gallery image");

});


/* ==========================================================
   17. INITIALISE WEBSITE
========================================================== */

function initialiseHodariWebsite() {

    updateCopyrightYear();

    updateHeader();

    updateBackTop();

    console.log(
        "HODARI ENERGY WEBSITE INITIALISED"
    );

    console.log(
        "Company:",
        HODARI.company
    );

    console.log(
        "WhatsApp:",
        HODARI.whatsapp
    );

    console.log(
        "All main website sections are ready."
    );

}


if (document.readyState === "loading") {

    document.addEventListener(

        "DOMContentLoaded",

        initialiseHodariWebsite

    );

} else {

    initialiseHodariWebsite();

}


/* ==========================================================
   END OF HODARI ENERGY WEBSITE JAVASCRIPT
========================================================== */
