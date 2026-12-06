import {generateMnemonic} from "https://cdn.jsdelivr.net/npm/@scure/bip39@1.5.4/+esm";
import {wordlist} from "https://cdn.jsdelivr.net/npm/@scure/bip39@1.5.4/wordlists/english/+esm";

/*=====VIEWS=====*/
const views =
{
    welcome: document.querySelector("#view-welcome"),
    signin:  document.querySelector("#view-signin"),
    create:  document.querySelector("#view-create"),
};

function showView(name)
{
    for (const key in views) views[key].hidden = key !== name;
}

document.querySelector("#show-signin").addEventListener("click", () => showView("signin"));
document.querySelector("#signin-back").addEventListener("click", () => showView("welcome"));

document.querySelector("#create-account").addEventListener("click", () =>
{
    startSignup();
    showView("create");
});

document.querySelector("#discord-signin").addEventListener("click", () =>
{
    // TODO: start Discord login through your backend (for example Supabase)
});

/*=====SIGN IN=====*/
const signinForm    = document.querySelector("#signin-form");
const usernameInput = document.querySelector("#username");
const phraseInput   = document.querySelector("#phrase");
const wordCount     = document.querySelector("#word-count");
const signinButton  = document.querySelector("#signin-button");

function updateSignin()
{
    const count = phraseInput.value.trim().split(/\s+/).filter(Boolean).length;
    wordCount.textContent = `${count} of 12 words`;
    signinButton.disabled = !(count === 12 && usernameInput.value.trim() !== "");
}

phraseInput.addEventListener("input", updateSignin);
usernameInput.addEventListener("input", updateSignin);

signinForm.addEventListener("submit", (event) =>
{
    event.preventDefault();
    // TODO: prove you hold the phrase with a signature and send only that proof
    // and the username to your backend. Never send the words themselves.
});

/*=====CREATE ACCOUNT=====*/
const steps = [...document.querySelectorAll("#view-create .step")];
const bars  = [...document.querySelectorAll("#view-create .bar")];

let currentStep  = 1;
let words        = [];   // lives in memory only: never saved to storage or sent anywhere
let checkIndexes = [];   // which 3 word positions step 4 asks for

function goToStep(n)
{
    currentStep = n;
    steps.forEach((step, i) => (step.hidden = i + 1 !== n));
    bars.forEach((bar, i) => bar.classList.toggle("done", i < n));
}

steps.forEach((step) =>
{
    step.querySelector("[data-back]")?.addEventListener("click", () =>
    {
        if (currentStep === 1) showView("welcome");
        else goToStep(currentStep - 1);
    });

    step.querySelector("[data-next]")?.addEventListener("click", () =>
    {
        if (currentStep === 2) generateWords();
        if (currentStep === 3) buildCheck();
        goToStep(currentStep + 1);
    });
});

function startSignup()
{
    words = [];
    document.querySelector("#rules-ok").checked = false;
    document.querySelector("#saved-ok").checked = false;
    newUsername.value = "";
    spinner.hidden = true;
    hint.classList.remove("error");
    hint.textContent = defaultHint;
    steps.forEach((step) =>
    {
        const next = step.querySelector("[data-next]");
        if (next) next.disabled = true;
    });
    goToStep(1);
}

/* step 1: rules */
const rulesOk = document.querySelector("#rules-ok");

rulesOk.addEventListener("change", () =>
{
    steps[0].querySelector("[data-next]").disabled = !rulesOk.checked;
});

/* step 2: username */
const newUsername   = document.querySelector("#new-username");
const spinner       = document.querySelector("#username-spinner");
const hint          = document.querySelector("#username-hint");
const next2         = steps[1].querySelector("[data-next]");
const usernameRule  = /^[a-z0-9_]{3,20}$/;
const defaultHint   = hint.textContent;
let usernameTimer;

async function isUsernameFree(name)
{
    // TODO: ask your backend whether this name is taken
    return new Promise((resolve) => setTimeout(() => resolve(true), 400));
}

newUsername.addEventListener("input", () =>
{
    clearTimeout(usernameTimer);
    next2.disabled = true;
    hint.classList.remove("error");

    const name = newUsername.value;

    if (!usernameRule.test(name))
    {
        spinner.hidden = true;
        hint.textContent = defaultHint;
        return;
    }

    spinner.hidden = false;
    usernameTimer = setTimeout(async () =>
    {
        const free = await isUsernameFree(name);
        if (name !== newUsername.value) return;   // they kept typing

        spinner.hidden = true;
        next2.disabled = !free;
        hint.classList.toggle("error", !free);
        hint.textContent = free ? "That name is available." : "That name is taken.";
    }, 400);
});

/* step 3: save the words */
const wordGrid = document.querySelector("#word-grid");
const savedOk  = document.querySelector("#saved-ok");
const next3    = steps[2].querySelector("[data-next]");

function generateWords()
{
    words = generateMnemonic(wordlist, 128).split(" ");   // 128 bits = 12 words

    wordGrid.innerHTML = "";
    words.forEach((word, i) =>
    {
        const item = document.createElement("li");

        const num = document.createElement("span");
        num.className = "num";
        num.textContent = i + 1;

        const text = document.createElement("span");
        text.textContent = word;

        item.append(num, text);
        wordGrid.appendChild(item);
    });

    savedOk.checked = false;
    next3.disabled = true;
}

savedOk.addEventListener("change", () =>
{
    next3.disabled = !savedOk.checked;
});

document.querySelector("#copy-words").addEventListener("click", async (event) =>
{
    const button = event.currentTarget;
    const original = button.innerHTML;

    try
    {
        await navigator.clipboard.writeText(words.join(" "));
        button.textContent = "Copied";
    }
    catch
    {
        button.textContent = "Copy failed";
    }

    setTimeout(() => (button.innerHTML = original), 1500);
});

document.querySelector("#save-words").addEventListener("click", () =>
{
    const file = new Blob(
        [`NERDCorp recovery phrase\n${words.join(" ")}\n`],
        {type: "text/plain"}
    );
    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = "nerdcorp-recovery-phrase.txt";
    link.click();
    URL.revokeObjectURL(link.href);
});

/* step 4: check */
const checkGrid   = document.querySelector("#check-grid");
const checkButton = document.querySelector("#check-button");
const checkError  = document.querySelector("#check-error");

function buildCheck()
{
    const pool = [...words.keys()];
    checkIndexes = [];

    while (checkIndexes.length < 3)
    {
        const pick = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
        checkIndexes.push(pick);
    }
    checkIndexes.sort((a, b) => a - b);

    checkGrid.innerHTML = "";
    checkIndexes.forEach((index, i) =>
    {
        const wrap  = document.createElement("div");
        const label = document.createElement("label");
        const input = document.createElement("input");

        label.textContent = `Word #${index + 1}`;
        label.htmlFor = `check-word-${i}`;
        input.id = `check-word-${i}`;
        input.type = "text";
        input.autocomplete = "off";
        input.spellcheck = false;

        wrap.append(label, input);
        checkGrid.appendChild(wrap);
    });

    checkButton.disabled = true;
    checkError.hidden = true;
}

checkGrid.addEventListener("input", () =>
{
    const inputs = [...checkGrid.querySelectorAll("input")];
    checkButton.disabled = inputs.some((input) => input.value.trim() === "");
    checkError.hidden = true;
});

document.querySelector("#show-again").addEventListener("click", () => goToStep(3));

checkButton.addEventListener("click", () =>
{
    const inputs = [...checkGrid.querySelectorAll("input")];
    const ok = inputs.every((input, i) =>
        input.value.trim().toLowerCase() === words[checkIndexes[i]]);

    if (!ok)
    {
        checkError.hidden = false;
        return;
    }

    // TODO: derive a key pair from the phrase in the browser and send ONLY the
    // public key and the username to your backend. Never send the words.
    words = [];
});
