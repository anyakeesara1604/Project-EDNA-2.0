

const residents = document.getElementById("residents")
const tori = document.getElementById("tori")
const cost = document.getElementById("cost")
const exploreBtn = document.getElementById("exploreBtn")

exploreBtn.addEventListener("click", () => {
    document.getElementById("mission").scrollIntoView()
})
function countResidents() {
    let current = 0
    const target = 35000
    const increment = target / 100

    const timer = setInterval(() => {

        current = current + increment
        residents.textContent = current
        if (current >= 35000) {
            clearInterval(timer);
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
        cost.textContent = current.toFixed(1)

        if (current >= target) {
            current = target
            cost.textContent = current.toFixed(1)
            clearInterval(timer)
        }
    }, 20);
}

countResidents()
countTori()
countCost()


const constructionStages = [
    {
        image: "phase-1.jpg",
        number: "01 / 05",
        title: "THE CENTRAL CYLINDER",
        description: "Your description for stage 1"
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

    visual.classList.remove("slide-in");
    info.classList.remove("slide-in");

    const stage = constructionStages[index];

    stageImage.src = stage.image;
    stageNumber.textContent = stage.number;
    stageTitle.textContent = stage.title;
    stageDescription.textContent = stage.description;

    indicators.forEach(function (indicator, i) {
        indicator.classList.toggle("active", i === index);
    });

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


