const registrationForm = document.querySelector("#registration-form");
const formMessage = document.querySelector("#form-message");

registrationForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!registrationForm.reportValidity()) return;

  formMessage.textContent =
    "Thanks for your interest! This is a design demo, so your details were not sent and no payment was made.";
  registrationForm.querySelector("button[type='submit']")?.setAttribute("aria-label", "Demo form submitted");
});
