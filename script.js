const WHATSAPP_NUMBER = "918858303450";

const serviceSelect = document.getElementById("serviceSelect");
const customerName = document.getElementById("customerName");
const customerNote = document.getElementById("customerNote");
const whatsappBtn = document.getElementById("whatsappBtn");
const yearEl = document.getElementById("year");

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

function updateWhatsAppLink() {
  const service = serviceSelect ? serviceSelect.value : "Service";
  const name = customerName && customerName.value.trim() ? `Naam: ${customerName.value.trim()}\n` : "";
  const note = customerNote && customerNote.value.trim() ? `Detail: ${customerNote.value.trim()}\n` : "";

  const message = `Namaste S COMPUTERS,\n${name}Service: ${service}\n${note}Mujhe iske baare mein jaankari chahiye.`;
  if (whatsappBtn) {
    whatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }
}

document.querySelectorAll(".choose-service").forEach((btn) => {
  btn.addEventListener("click", () => {
    const selected = btn.getAttribute("data-service");
    if (serviceSelect && selected) {
      serviceSelect.value = selected;
      updateWhatsAppLink();
      document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth" });
    }
  });
});

[serviceSelect, customerName, customerNote].forEach((el) => {
  el?.addEventListener("input", updateWhatsAppLink);
  el?.addEventListener("change", updateWhatsAppLink);
});

updateWhatsAppLink();
