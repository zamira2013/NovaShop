// Contact form demo validation — no backend is connected
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const message = document.getElementById("form-message");
  if (!form) return;
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const name = form.elements.name.value.trim();
    message.textContent = `Rahmat, ${name}! Xabaringiz demo rejimida qabul qilindi.`;
    form.reset();
  });
});
