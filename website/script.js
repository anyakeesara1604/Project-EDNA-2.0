// ==========================================
// MOBILE NAVIGATION MENU TOGGLE
// ==========================================
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        navToggle.setAttribute("aria-expanded", String(isOpen));
        navToggle.textContent = isOpen ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            navToggle.setAttribute("aria-expanded", "false");
            navToggle.textContent = "☰";
        });
    });
}


// ==========================================
// HERO — EXPLORE SCROLL & STAT COUNTERS
// ==========================================
const residents = document.getElementById("residents")
const tori = document.getElementById("tori")
const cost = document.getElementById("cost")
const exploreBtn = document.getElementById("exploreBtn")

// Smooth-scroll to the Mission section when clicking "Explore EDNA"
exploreBtn.addEventListener("click", () => {
    document.getElementById("mission").scrollIntoView()
})

// Animates a number up from 0 to target using setInterval, then stops with clearInterval
function countResidents() {
    let current = 0
    const target = 35000
    const increment = target / 100

    const timer = setInterval(() => {

        current = current + increment
        if (current >= target) {
            current = target
            residents.textContent = current.toLocaleString()
            clearInterval(timer);
        } else {
            residents.textContent = Math.round(current).toLocaleString()
        }

    }, 20);
}

function countTori() {
    let current = 0

    const timer = setInterval(() => {
        current = current + 1
        tori.textContent = current
        if (current >= 7) {
            clearInterval(timer);
        }

    }, 150);

}

function countCost() {
    let current = 0
    const target = 971.7
    const increment = target / 100

    const timer = setInterval(() => {
        current = current + increment
        cost.textContent = `$${current.toFixed(1)}B`

        if (current >= target) {
            current = target
            cost.textContent = `$${current.toFixed(1)}B`
            clearInterval(timer)
        }
    }, 20);
}

countResidents()
countTori()
countCost()


// ==========================================
// SECTION 04 — CONSTRUCTION SLIDESHOW
// ==========================================
const constructionStages = [
    {
        image: "phase-1.jpg",
        number: "01 / 05",
        title: "THE CENTRAL CYLINDER",
        description: "The construction of EDNA begins with its central cylindrical structure, forming the foundation for the settlement."
    },
    {
        image: "phase-2.jpg",
        number: "02 / 05",
        title: "SPHERE & DOCKING PORTS",
        description: "The central operations sphere is mounted at the core, while dual docking ports are secured at both ends for arriving spacecraft and cargo."
    },
    {
        image: "phase-3.jpg",
        number: "03 / 05",
        title: "THE RADIAL SPOKES",
        description: "Structural radial spokes extend outward from the spine and central sphere, forming the support framework and transit corridors for the tori."
    },
    {
        image: "phase-4.jpg",
        number: "04 / 05",
        title: "THE INNER TORI",
        description: "Six inner rotating tori are mounted onto the radial spokes, adding residential, agricultural, industrial, and solar-power rings to the settlement."
    },
    {
        image: "phase-5.jpg",
        number: "05 / 05",
        title: "THE COMPLETED SETTLEMENT",
        description: "The massive outer torus is locked onto the central spokes, completing EDNA 2.0 as a self-sustaining orbital home for 35,000 residents."
    }
];

const stageImage = document.getElementById("stage-image");
const stageNumber = document.getElementById("stage-number");
const stageTitle = document.getElementById("stage-title");
const stageDescription = document.getElementById("stage-description");

const prevButton = document.getElementById("prev-stage");
const nextButton = document.getElementById("next-stage");

let currentStage = 0;

function showStage(index) {

    const visual = document.querySelector(".construction-visual");
    const info = document.querySelector(".stage-info");

    // Remove the animation class first so we can replay it for the new stage
    visual.classList.remove("slide-in");
    info.classList.remove("slide-in");

    const stage = constructionStages[index];

    stageImage.src = stage.image;
    stageNumber.textContent = stage.number;
    stageTitle.textContent = stage.title;
    stageDescription.textContent = stage.description;

    // Highlight only the dot that matches the active stage index
    indicators.forEach(function (indicator, i) {
        indicator.classList.toggle("active", i === index);
    });

    // Reading offsetWidth forces a browser reflow so removing + re-adding .slide-in restarts the CSS animation
    void visual.offsetWidth;

    visual.classList.add("slide-in");
    info.classList.add("slide-in");
}

nextButton.addEventListener("click", function () {
    currentStage++;

    if (currentStage >= constructionStages.length) {
        currentStage = 0;
    }

    showStage(currentStage);
});

prevButton.addEventListener("click", function () {
    currentStage--;

    if (currentStage < 0) {
        currentStage = constructionStages.length - 1;
    }

    showStage(currentStage);
});

const indicators = document.querySelectorAll(".stage-indicator");

indicators.forEach(function (indicator) {
    indicator.addEventListener("click", function () {
        currentStage = Number(indicator.dataset.stage);
        showStage(currentStage);
    });
});


// ==========================================
// SECTION 05 — SUSTAINING LIFE (FLIP GRID ANIMATION)
// FLIP = First, Last, Invert, Play: lets CSS Grid layout changes animate smoothly.
// ==========================================
const lifeGrid = document.querySelector(".life-support-grid");
const lifeCards = Array.from(document.querySelectorAll(".life-card"));

if (lifeGrid && lifeCards.length > 0) {
    let activeCard = null;       // Currently expanded card (null = 2x2 grid)
    let isAnimating = false;     // Blocks accidental switches mid-slide
    let animTimer = null;
    let lastTriggerPos = null;   // Cursor position when the last switch happened
    const mobileLifeQuery = window.matchMedia("(max-width: 900px)");

    function flipTo(nextActiveCard) {
        if (nextActiveCard === activeCard) return;

        // On tablet/mobile (single-column stack), toggle active state smoothly without 2D FLIP scaling
        if (mobileLifeQuery.matches) {
            activeCard = nextActiveCard;
            lifeGrid.classList.toggle("is-expanded", Boolean(activeCard));
            lifeCards.forEach((card) => {
                card.classList.toggle("is-active", card === activeCard);
            });
            return;
        }

        // 1. FIRST: measure each card's current on-screen position BEFORE turning off transitions
        const firstRects = new Map();
        lifeCards.forEach((card) => {
            firstRects.set(card, card.getBoundingClientRect());
        });
        lifeCards.forEach((card) => {
            card.style.transition = "none";
        });

        // Switch CSS classes to move the cards into their new CSS Grid layout
        activeCard = nextActiveCard;
        if (activeCard) {
            lifeGrid.classList.add("is-expanded");
            lifeCards.forEach((card) => {
                card.classList.toggle("is-active", card === activeCard);
            });
        } else {
            lifeGrid.classList.remove("is-expanded");
            lifeCards.forEach((card) => {
                card.classList.remove("is-active");
            });
        }

        // 2. LAST & INVERT: measure new positions and pull cards back to their old positions via transform
        lifeCards.forEach((card) => {
            const first = firstRects.get(card);
            const last = card.getBoundingClientRect();

            const dx = first.left - last.left;
            const dy = first.top - last.top;
            const sx = first.width / last.width;
            const sy = first.height / last.height;

            card.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
        });

        // Force browser reflow so the starting inverted frame is painted before animating
        void lifeGrid.offsetHeight;

        // 3. PLAY: animate transform back to "none" so every card glides smoothly to its target slot
        isAnimating = true;
        clearTimeout(animTimer);

        lifeCards.forEach((card) => {
            card.style.transition = "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.5s ease, border-color 0.5s ease";
            card.style.transform = "none";
        });

        // Clean up inline styles after the 700ms animation completes
        animTimer = setTimeout(() => {
            isAnimating = false;
            lifeCards.forEach((card) => {
                card.style.transition = "";
                card.style.transform = "";
            });
        }, 720);
    }

    // Trigger expansion when hovering/moving onto a card (desktop only)
    lifeCards.forEach((card) => {
        card.addEventListener("mouseenter", (event) => {
            if (mobileLifeQuery.matches || isAnimating || card === activeCard) return;
            lastTriggerPos = { x: event.clientX, y: event.clientY };
            flipTo(card);
        });

        // Allows exploring the 3 stacked cards on the right once the mouse intentionally moves (>= 16px),
        // preventing another card that slid under a stationary cursor from stealing focus.
        card.addEventListener("mousemove", (event) => {
            if (mobileLifeQuery.matches || isAnimating || card === activeCard) return;

            if (lastTriggerPos) {
                const movedDist = Math.hypot(
                    event.clientX - lastTriggerPos.x,
                    event.clientY - lastTriggerPos.y
                );
                if (movedDist < 16) return;
            }

            lastTriggerPos = { x: event.clientX, y: event.clientY };
            flipTo(card);
        });

        // Touch / click fallback for mobile or trackpad taps
        card.addEventListener("click", () => {
            lastTriggerPos = null;
            flipTo(card === activeCard ? null : card);
        });
    });

    // Leaving the entire grid always resets cleanly back to 2x2 on desktop
    lifeGrid.addEventListener("mouseleave", () => {
        if (mobileLifeQuery.matches) return;
        lastTriggerPos = null;
        flipTo(null);
    });
}


// ==========================================
// SCROLL FADE-IN REVEAL (IntersectionObserver)
// Watches elements as you scroll and fades them in smoothly once they enter the screen.
// ==========================================
const revealTargets = document.querySelectorAll([
    ".section-heading",
    ".sections > .section-label",
    ".sections > h2",
    ".sections > .section-subtitle",
    ".mission-intro",
    ".reason",
    ".earth",
    ".settlement-descrip",
    ".settlement-diagram",
    ".gravity-card",
    ".zone-card",
    ".psyche-visual",
    ".explain",
    ".sirius-layout",
    ".section-intro",
    ".construction-showcase",
    ".material-card",
    ".life-intro",
    ".life-support-grid",
    ".operation-block",
    ".human-factors-container",
    ".economics-total",
    ".economics-column",
    ".conclusion-card"
].join(", "));

if (revealTargets.length > 0 && "IntersectionObserver" in window) {
    revealTargets.forEach((el) => {
        el.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            const el = entry.target;
            el.classList.add("is-visible");
            observer.unobserve(el);

            // Clean up reveal classes after the 700ms animation finishes so card hover transforms work freely
            setTimeout(() => {
                el.classList.remove("reveal", "is-visible");
            }, 750);
        });
    }, {
        threshold: 0.08,
        rootMargin: "0px 0px -70px 0px"
    });

    // Wait one animation frame so browsers paint opacity: 0 before observing elements near the fold
    requestAnimationFrame(() => {
        revealTargets.forEach((el) => revealObserver.observe(el));
    });
}


