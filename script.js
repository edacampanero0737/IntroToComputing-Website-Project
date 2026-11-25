const gameIcon = document.querySelector(".game-icon");
const video = gameIcon.querySelector("video");

// FOR MOUSE HOVER MOUSEENTER AND LEAVE
gameIcon.addEventListener("pointerenter", (event) =>
{
    if (event.pointerType === "mouse") video.play();
});
gameIcon.addEventListener("pointerleave", (event) =>
{
    if (event.pointerType === "mouse") video.pause();
});

// FOR TOUCH / PEN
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
})
// FOR TOUCH / PEN: TAPPING OUTSIDE STOPS THE VIDEO FROM PLAYING
document.addEventListener("pointerdown", (event) =>
{
    if (event.pointerType === "mouse") return;
    if (gameIcon.contains(event.target)) return;

    video.pause();
    gameIcon.classList.remove("playing");
})

const toggle = document.querySelector('.toggleNav');
const menu = document.querySelector('header nav ul');

toggle.addEventListener('click', () =>
{
    menu.classList.toggle('open');
});
