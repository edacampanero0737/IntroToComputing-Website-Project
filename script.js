// HEADER
// === NAV TOGGLE ===
const toggle = document.querySelector(".mobile-nav");
const menu = document.querySelector(".nav-list-container");
toggle.addEventListener("click", () =>
{
    menu.classList.toggle("open");
});

// === ANIMATED SEARCH BUTTON ===
const searchInput = document.querySelector("#anim-search");
const clearBtn = document.querySelector(".search-clear");

clearBtn.addEventListener("mousedown", (event) =>
{
    event.preventDefault();
});
clearBtn.addEventListener("click", () =>
{
    searchInput.value = "";
    searchInput.focus();
});
searchInput.addEventListener("blur", () =>
{
    searchInput.value = "";
});

// SECTION
// === VIDEO HOVER LOGO+VIDEO TRANSITION AND PLAY ===
document.querySelectorAll(".game-icon").forEach((gameIcon) =>
{
    const video = gameIcon.querySelector("video");
    gameIcon.addEventListener("pointerenter", (event) =>
    {
        if (event.pointerType === "mouse") video.play();
    });
    gameIcon.addEventListener("pointerleave", (event) =>
    {
        if (event.pointerType !== "mouse") return;
        video.pause();
        gameIcon.classList.remove("playing");
    });
    gameIcon.addEventListener("pointerup", (event) =>
    {
        if (event.pointerType === "mouse") return;

        if (video.paused)
        {
            video.play();
            gameIcon.classList.add("playing");
        }
        else
        {
            video.pause();
            gameIcon.classList.remove("playing");
        }
    });
});
document.addEventListener("pointerdown", (event) =>
{
    if (event.pointerType === "mouse") return;

    document.querySelectorAll(".game-icon").forEach((gameIcon) =>
    {
        if (gameIcon.contains(event.target)) return;
        gameIcon.querySelector("video").pause();
        gameIcon.classList.remove("playing");
    });
});

// === SLIDESHOW ===
const slidesWrapper = document.querySelector(".slides-wrapper");
document.querySelector(".next").addEventListener("click", () =>
{
    slidesWrapper.scrollBy({ left: slidesWrapper.clientWidth });
});
document.querySelector(".prev").addEventListener("click", () =>
{
    slidesWrapper.scrollBy({ left: -slidesWrapper.clientWidth });
});

// === SLIDE DOTS ===
const dotsBox = document.querySelector(".dots-wrapper");
const slideCount = document.querySelectorAll(".slide-container").length;
for (let i = 0; i < slideCount; i++)
{
    const dot = document.createElement("button");
    dot.className = "dot";
    dot.addEventListener("click", () =>
    {
        slidesWrapper.scrollTo({ left: i * slidesWrapper.clientWidth });
    });
    dotsBox.appendChild(dot);
}
function updateDots()
{
    const current = Math.round(slidesWrapper.scrollLeft / slidesWrapper.clientWidth);

    [...dotsBox.children].forEach((dot, i) =>
    {
        dot.classList.toggle("active", i === current);
    });
}
slidesWrapper.addEventListener("scroll", updateDots);
updateDots();

// FOOTER
// === SKELETON ANIMATION ===
const skeleton = document.querySelector(".skel");
let hovering = false;
skeleton.addEventListener("pointerenter", () =>
{
    hovering = true;
    if (skeleton.classList.contains("reviving")) return;
    if (skeleton.classList.contains("dying")) return;
    skeleton.classList.remove("dying");
    skeleton.classList.add("reviving");
});
skeleton.addEventListener("pointerleave", () =>
{
    hovering = false;
    if (skeleton.classList.contains("reviving") &&
        !skeleton.classList.contains("revived")) return;
    startDying();
});
skeleton.addEventListener("animationend", (event) =>
{
    if (event.animationName === "skel-revive")
    {
        skeleton.classList.add("revived");
        if (!hovering) startDying();
    }
    if (event.animationName === "skel-die")
    {
        skeleton.classList.remove("dying", "reviving", "revived");
        if (hovering)
        {
            skeleton.classList.add("reviving");
        }
    }
});
function startDying()
{
    skeleton.classList.remove("reviving", "revived");
    skeleton.classList.add("dying");
}

// === SOCIAL MEDIA BUTTON ===
document.querySelectorAll(".social-container a").forEach((link) =>
{
    const icon = link.querySelector("i");

    link.addEventListener("pointerenter", () =>
    {
        link.classList.add("bouncing");
    });

    icon.addEventListener("animationend", () =>
    {
        link.classList.remove("bouncing");
    });
});

// === ENTRY TABS ===
const tabButtons = document.querySelectorAll(".tab-button");
const entryPanels = document.querySelectorAll(".entries-panel");

tabButtons.forEach((tab) =>
{
    tab.addEventListener("click", () =>
    {
        tabButtons.forEach((t) =>
        {
            const isActive = t === tab;
            t.classList.toggle("active", isActive);
            t.setAttribute("aria-selected", isActive);
        });

        entryPanels.forEach((panel) =>
        {
            panel.hidden = panel.id !== tab.dataset.target;
        });
    });
});
