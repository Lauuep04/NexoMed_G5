const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  const submitButton = contactForm.querySelector('button[type="submit"]');

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    window.location.href = "gracias.html";
  });

  if (submitButton) {
    submitButton.disabled = false;
  }
}
