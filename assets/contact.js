"use strict";
const form = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");
if (form && feedback) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (!name || !email || !subject || !message) {
      feedback.textContent = "Please complete all the fields.";
      return;
    }
    const body = message + "\n\nFrom: " + name + "\nEmail: " + email;
    feedback.textContent = "Your email app should open. Send the prepared draft to complete your message, or email us directly.";
    window.location.href = "mailto:adamadley55@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  });
}
