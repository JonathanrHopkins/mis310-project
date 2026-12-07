const tips = [
    "Hover over a link to check where it really goes before you click it.",
    "Check the sender's email address carefully. Scammers use addresses that look almost right.",
    "Be suspicious of messages that create urgency, like 'Your account will be closed today!'",
    "Never enter your password on a page you reached from an email link.",
    "Your bank will never ask for your password or PIN by email or text.",
    "Don't open attachments you weren't expecting, even from people you know."
]

const button = document.querySelector("#tip-button");
const tip = document.querySelector("#tip-text");

let lastIndex = -1;

button.addEventListener("click", function () {
    let randomIndex = Math.floor(Math.random() * tips.length);

    while (randomIndex === lastIndex) {
        randomIndex = Math.floor(Math.random() * tips.lenght);
    }

    lastIndex = randomIndex;
    tip.textContent = tips[randomIndex];
    console.log("Tip shown", tips[randomIndex]);
});