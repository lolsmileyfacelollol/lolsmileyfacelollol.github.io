const categories = [
    "Idles",
    "Combat",
    "Walk Cycles",
    "Extra"
];

const portfolio = document.getElementById("portfolio");

const supportedFormats = ["mp4", "webm", "mov"];

async function getCategoryVideos(category) {
    const videos = [];

    for (let i = 1; i <= 50; i++) {
        let foundVideo = false;

        for (const extension of supportedFormats) {
            const path = `Videos/${category}/${i}.${extension}`;

            try {
                const response = await fetch(path, { method: "HEAD" });

                if (response.ok) {
                    videos.push({
                        name: `${category} ${i}`,
                        path
                    });

                    foundVideo = true;
                    break;
                }
            } catch {}
        }

        if (!foundVideo) {
            continue;
        }
    }

    return videos;
}

function createCategorySection(category, videos) {
    if (videos.length === 0) return;

    const section = document.createElement("section");
    section.className = "category";

    section.innerHTML = `
        <h2 class="category-title">${category}</h2>

        <div class="slider-wrapper">
            <button class="arrow arrow-left">‹</button>

            <div class="video-row"></div>

            <button class="arrow arrow-right">›</button>
        </div>
    `;

    const row = section.querySelector(".video-row");

    videos.forEach(videoData => {
        const card = document.createElement("div");
        card.className = "video-card";

        card.innerHTML = `
            <video muted loop playsinline preload="metadata">
                <source src="${videoData.path}">
            </video>

            <div class="video-name">${videoData.name}</div>
        `;

        const video = card.querySelector("video");

        video.addEventListener("mouseenter", () => {
            video.play();
        });

        video.addEventListener("mouseleave", () => {
            video.pause();
            video.currentTime = 0;
        });

        card.addEventListener("click", () => {
            openModal(videoData.path);
        });

        row.appendChild(card);
    });

    const leftButton = section.querySelector(".arrow-left");
    const rightButton = section.querySelector(".arrow-right");

    leftButton.addEventListener("click", () => {
        row.scrollBy({ left: -700, behavior: "smooth" });
    });

    rightButton.addEventListener("click", () => {
        row.scrollBy({ left: 700, behavior: "smooth" });
    });

    portfolio.appendChild(section);
}

const modal = document.getElementById("videoModal");
const modalVideo = document.getElementById("modalVideo");
const modalBackground = document.querySelector(".modal-background");

function openModal(path) {
    modal.classList.remove("hidden");

    modalVideo.src = path;
    modalVideo.play();
}

function closeModal() {
    modal.classList.add("hidden");

    modalVideo.pause();
    modalVideo.src = "";
}

modalBackground.addEventListener("click", closeModal);

window.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeModal();
    }
});

async function loadPortfolio() {
    for (const category of categories) {
        const videos = await getCategoryVideos(category);

        if (videos.length > 0) {
            createCategorySection(category, videos);
        }
    }
}

loadPortfolio();