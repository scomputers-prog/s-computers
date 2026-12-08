const WHATSAPP_NUMBER = "918858303450";

const serviceSelect = document.getElementById("serviceSelect");
const customerName = document.getElementById("customerName");
const customerNote = document.getElementById("customerNote");
const whatsappBtn = document.getElementById("whatsappBtn");
const yearEl = document.getElementById("year");
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

if (yearEl) yearEl.textContent = new Date().getFullYear();

function updateWhatsAppLink() {
  const service = serviceSelect ? serviceSelect.value : "Service";
  const name = customerName && customerName.value.trim() ? `Naam: ${customerName.value.trim()}\n` : "";
  const note = customerNote && customerNote.value.trim() ? `Detail: ${customerNote.value.trim()}\n` : "";
  const message = `Namaste S COMPUTERS,\n${name}Service: ${service}\n${note}Mujhe iske baare mein jaankari chahiye.`;
  if (whatsappBtn) whatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

document.querySelectorAll(".choose-service").forEach((btn) => {
  btn.addEventListener("click", () => {
    const selected = btn.getAttribute("data-service");
    if (serviceSelect && selected) {
      const option = Array.from(serviceSelect.options).find(o => o.text.trim() === selected);
      if (option) serviceSelect.value = option.value;
      updateWhatsAppLink();
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }
  });
});
[serviceSelect, customerName, customerNote].forEach((el) => {
  el?.addEventListener("input", updateWhatsAppLink);
  el?.addEventListener("change", updateWhatsAppLink);
});
if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));
}
updateWhatsAppLink();
