/* =========================================
   NETHAJI DATA ANALYST PORTFOLIO
   SCRIPT.JS
========================================= */


/* =========================================
   1. PROJECT FILTER
========================================= */

const filterButtons = document.querySelectorAll(".filter");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const selectedFilter = button.getAttribute("data-filter");

        projectCards.forEach(card => {

            const projectType = card.getAttribute("data-type");

            if (selectedFilter === "all" || projectType.includes(selectedFilter)) {

                card.classList.remove("hidden");

                card.style.opacity = "0";
                card.style.transform = "translateY(15px)";

                setTimeout(() => {
                    card.style.opacity = "1";
                    card.style.transform = "translateY(0)";
                }, 50);

            } else {

                card.classList.add("hidden");

            }

        });

    });

});


/* =========================================
   2. SCROLL REVEAL ANIMATION
========================================= */

const revealElements = document.querySelectorAll(
    ".skill-card, .project-card, .timeline-item, .analytics-card, .kpi-box, .insight-card, .reco"
);

const revealObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");
                revealObserver.unobserve(entry.target);

            }

        });

    },

    { threshold: 0.05 }

);

revealElements.forEach((element, index) => {

    element.classList.add("reveal");

    // small stagger for the insight pieces only
    if (element.matches(".kpi-box, .insight-card, .reco")) {
        element.style.transitionDelay = `${(index % 3) * 80}ms`;
    }

    revealObserver.observe(element);

});


/* =========================================
   3. SKILL BAR ANIMATION
========================================= */

const progressBars = document.querySelectorAll(".progress div");

const progressObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const originalWidth = entry.target.style.width;

                entry.target.style.width = "0";

                setTimeout(() => {
                    entry.target.style.width = originalWidth;
                }, 200);

                progressObserver.unobserve(entry.target);

            }

        });

    },

    { threshold: 0.5 }

);

progressBars.forEach(bar => progressObserver.observe(bar));


/* =========================================
   4. SMOOTH NAVIGATION
========================================= */

const navLinks = document.querySelectorAll('a[href^="#"]');

navLinks.forEach(link => {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);

        if (!target) return;

        event.preventDefault();

        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});


/* =========================================
   5. MOUSE PARALLAX EFFECT
========================================= */

const analyticsCard = document.querySelector(".analytics-card");

if (analyticsCard) {

    analyticsCard.addEventListener("mousemove", (event) => {

        const rect = analyticsCard.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -3;
        const rotateY = ((x - centerX) / centerX) * 3;

        analyticsCard.style.transform =
            `perspective(1000px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-5px)`;

    });

    analyticsCard.addEventListener("mouseleave", () => {

        analyticsCard.style.transform =
            "perspective(1000px) rotateX(0) rotateY(0) translateY(0)";

    });

}


/* =========================================
   6. PROJECT CARD HOVER
========================================= */

projectCards.forEach(card => {

    card.addEventListener("mouseenter", () => {
        card.style.zIndex = "5";
    });

    card.addEventListener("mouseleave", () => {
        card.style.zIndex = "1";
    });

});


/* =========================================
   7. DASHBOARD IMAGE LIGHTBOX
========================================= */

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

function closeLightbox() {

    if (!lightbox) return;

    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

}

document.querySelectorAll(".dash-item").forEach(item => {

    item.addEventListener("click", () => {

        const img = item.querySelector("img");
        const caption = item.querySelector("figcaption");

        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = caption ? caption.textContent : "";

        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";

    });

});

if (lightbox) {

    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) closeLightbox();
    });

    lightboxClose.addEventListener("click", closeLightbox);

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeLightbox();
    });

}


/* =========================================
   8. CURRENT YEAR
========================================= */

const footerYear = document.querySelector("footer span:first-child");

if (footerYear) {

    footerYear.textContent = `© ${new Date().getFullYear()} Nethaji S`;

}


/* =========================================
   9. CONSOLE MESSAGE
========================================= */

console.log(
    "%c NETHAJI S | DATA ANALYST ",
    "background:#8cff66;color:#071007;padding:8px;font-weight:bold;"
);

console.log("Portfolio loaded successfully 🚀");
