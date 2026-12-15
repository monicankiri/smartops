// SmartOps starter configuration.
// Replace this with the agency's real WhatsApp number in international format,
// without "+" or spaces. Example for a Nigerian number: 2348012345678.
const SMARTOPS_WHATSAPP_NUMBER = "2347059083946";

function whatsappUrl(message) {
  return `https://wa.me/${SMARTOPS_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

document.querySelectorAll(".whatsapp-link").forEach((link) => {
  link.href = whatsappUrl("Hello SmartOps, I'd like to ask about your digital solutions.");
  link.target = "_blank";
  link.rel = "noopener";
});

const form = document.getElementById("quote-form");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const message = [
    "Hello SmartOps, I'd like to make a project enquiry.",
    "",
    `Name: ${data.get("name")}`,
    `Business: ${data.get("business")}`,
    `Service: ${data.get("service")}`,
    `Details: ${data.get("message") || "I'd like to discuss my requirements."}`
  ].join("\n");
  window.open(whatsappUrl(message), "_blank", "noopener");
});

document.getElementById("year").textContent = new Date().getFullYear();

const toggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
  toggle.textContent = isOpen ? "×" : "☰";
});
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = "☰";
  });
});
