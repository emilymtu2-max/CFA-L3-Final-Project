const button = document.querySelector("#learnMore");

button.addEventListener("click", () => {
  window.open("https://google.com", "_blank", "noopener,noreferrer");
});

const assessmentButton = document.querySelector("#careForYou1");

assessmentButton.addEventListener("click", () => {
  window.open("form/form.html");
});

