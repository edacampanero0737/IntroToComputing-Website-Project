// const gameIcon = document.querySelector(".game-icon");
// const video = gameIcon.querySelector("video");
//
// // FOR MOUSE HOVER MOUSEENTER AND LEAVE
// gameIcon.addEventListener("pointerenter", (event) =>
// {
//     if (event.pointerType === "mouse") video.play();
// });
// gameIcon.addEventListener("pointerleave", (event) =>
// {
//     if (event.pointerType === "mouse") video.pause();
// });
//
// // FOR TOUCH / PEN
// gameIcon.addEventListener("pointerup", (event) =>
// {
//     if (event.pointerType === "mouse") return;
//     if (video.paused)
//     {
//         video.play();
//         gameIcon.classList.add("playing");
//     }
//     else
//     {
//         video.pause();
//         gameIcon.classList.remove("playing");
//     }
// })
// // FOR TOUCH / PEN: TAPPING OUTSIDE STOPS THE VIDEO FROM PLAYING
// document.addEventListener("pointerdown", (event) =>
// {
//     if (event.pointerType === "mouse") return;
//     if (gameIcon.contains(event.target)) return;
//
//     video.pause();
//     gameIcon.classList.remove("playing");
// })
//
// const toggle = document.querySelector('.toggleNav');
// const menu = document.querySelector('header nav ul');
//
// toggle.addEventListener('click', () =>
// {
//     menu.classList.toggle('open');
// });


// ===== VIDEO (works for every slide) =====
document.querySelectorAll(".game-icon").forEach((gameIcon) =>
{
    const video = gameIcon.querySelector("video");

    // mouse: hover plays, leaving pauses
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

    // touch / pen: tap toggles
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

// touch / pen: tapping outside a video stops it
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

// ===== SLIDESHOW =====
const slides = document.querySelector(".slides");

document.querySelector(".next").addEventListener("click", () =>
{
    slides.scrollBy({ left: slides.clientWidth });
});

document.querySelector(".prev").addEventListener("click", () =>
{
    slides.scrollBy({ left: -slides.clientWidth });
});

// dots
const dotsBox = document.querySelector(".dots");
const slideCount = document.querySelectorAll(".slide").length;

for (let i = 0; i < slideCount; i++)
{
    const dot = document.createElement("button");
    dot.className = "dot";
    dot.addEventListener("click", () =>
    {
        slides.scrollTo({ left: i * slides.clientWidth });
    });
    dotsBox.appendChild(dot);
}

function updateDots()
{
    const current = Math.round(slides.scrollLeft / slides.clientWidth);

    [...dotsBox.children].forEach((dot, i) =>
    {
        dot.classList.toggle("active", i === current);
    });
}

slides.addEventListener("scroll", updateDots);
updateDots();

// ===== NAV TOGGLE =====
const toggle = document.querySelector(".toggleNav");
const menu = document.querySelector("header nav ul");

toggle.addEventListener("click", () =>
{
    menu.classList.toggle("open");
});
