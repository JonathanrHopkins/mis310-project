const button = document.querySelector("#tip-button");
const tip = document.querySelector("#tip-text");

button.addEventListener("click", function () {
tip.classList.toggle("hidden");
console.console.log("Tip button clicked");
});