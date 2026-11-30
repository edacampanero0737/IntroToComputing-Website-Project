const usernameInput = document.querySelector("#username");
const usernameClear = document.querySelector(".username-clear");
usernameClear.addEventListener("mousedown", (event) =>
{
    event.preventDefault();
});
usernameClear.addEventListener("click", () =>
{
    usernameInput.value = "";
    usernameInput.focus();
});

const passwordInput = document.querySelector("#password");
const passwordClear = document.querySelector(".password-clear");
passwordClear.addEventListener("mousedown", (event) =>
{
    event.preventDefault();
});
passwordClear.addEventListener("click", () =>
{
    passwordInput.value = "";
    passwordInput.focus();
});
