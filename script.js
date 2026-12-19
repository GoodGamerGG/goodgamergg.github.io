/* =========================================
   GOODGAMER - INTERACTIVE ELEMENTS
========================================= */

// COSMIC PARTICLES

const particleContainer = document.getElementById("particles");

const particleCount = 45;

for (let i = 0; i < particleCount; i++) {

    const particle = document.createElement("span");

    particle.classList.add("particle");

    // Random horizontal position
    particle.style.left = Math.random() * 100 + "%";

    // Random starting position
    particle.style.top = Math.random() * 100 + "%";

    // Random animation speed
    particle.style.animationDuration =
        (12 + Math.random() * 20) + "s";

    // Random animation delay
    particle.style.animationDelay =
        (Math.random() * 15) + "s";

    // Random particle size
    const size = 1 + Math.random() * 2;

    particle.style.width = size + "px";
    particle.style.height = size + "px";

    particleContainer.appendChild(particle);
}


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// CLOSE MENU AFTER CLICKING A LINK

const navigationLinks = document.querySelectorAll(".nav-link");

navigationLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// NAVIGATION ACTIVE STATE

navigationLinks.forEach(link => {

    link.addEventListener("click", () => {

        navigationLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


// COPY EMAIL & SHOW FEEDBACK

const emailContactBtn = document.getElementById("emailContactBtn");

if (emailContactBtn) {
    const emailLabel = emailContactBtn.querySelector(".contact-btn-label");
    const defaultLabel = emailLabel ? emailLabel.textContent : "Email";
    const emailAddress = emailContactBtn.dataset.email || "goodgamergg.14@gmail.com";
    let copyResetTimer;

    function copyEmailToClipboard(text) {
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
        }
        return Promise.resolve(fallbackCopy(text));
    }

    function fallbackCopy(text) {
        const tempInput = document.createElement("textarea");
        tempInput.value = text;
        tempInput.setAttribute("readonly", "");
        tempInput.style.position = "fixed";
        tempInput.style.opacity = "0";
        document.body.appendChild(tempInput);
        tempInput.select();
        try {
            document.execCommand("copy");
        } catch (_) {
            // Ignore clipboard fallback errors
        }
        document.body.removeChild(tempInput);
    }

    emailContactBtn.addEventListener("click", () => {
        copyEmailToClipboard(emailAddress);

        if (emailLabel) {
            emailLabel.textContent = "Address copied!";
        }
        emailContactBtn.classList.add("copied");

        clearTimeout(copyResetTimer);
        copyResetTimer = setTimeout(() => {
            if (emailLabel) {
                emailLabel.textContent = defaultLabel;
            }
            emailContactBtn.classList.remove("copied");
        }, 2200);
    });
}


console.log("GOODGAMER - Cosmic atmosphere initialized.");


/* =========================================
   POLISH & MICRO-INTERACTIONS
========================================= */

// Navbar changes when scrolling

const navbar = document.querySelector(".navbar");

function updateNavbar() {
    if (!navbar) return;

    navbar.classList.toggle("scrolled", window.scrollY > 30);
}

window.addEventListener("scroll", updateNavbar, { passive: true });
updateNavbar();


// Reveal elements when they enter the screen

const revealElements = document.querySelectorAll(
    ".hero-content, .hero-visual, .intro-section, .project-card, .contact-section, footer"
);

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    revealElements.forEach((element) => {
        element.classList.add("reveal");
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach((element) => {
        element.classList.add("is-visible");
    });
}


// Ambient glow follows the mouse on desktop

const cosmicBackground = document.querySelector(".cosmic-background");

if (
    cosmicBackground &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
) {
    window.addEventListener("mousemove", (event) => {
        cosmicBackground.style.setProperty("--glow-x", `${event.clientX}px`);
        cosmicBackground.style.setProperty("--glow-y", `${event.clientY}px`);
    }, { passive: true });
}


// Automatically highlight the active navigation link

const pageSections = document.querySelectorAll("main section[id]");
const sectionNavLinks = document.querySelectorAll(
    '.nav-links a[href^="#"]'
);

if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                const currentId = entry.target.id;

                sectionNavLinks.forEach((link) => {
                    const isActive = link.getAttribute("href") === `#${currentId}`;

                    link.classList.toggle("active", isActive);
                });
            });
        },
        {
            threshold: 0,
            rootMargin: "-30% 0px -55% 0px"
        }
    );

    pageSections.forEach((section) => {
        sectionObserver.observe(section);
    });
}
