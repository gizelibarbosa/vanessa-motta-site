console.info("[Vanessa Motta] Build carregado: v2026.12.29-v10");

const contactForm = document.getElementById("contactForm");
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("clientName")?.value.trim() || "";
  const email = document.getElementById("clientEmail")?.value.trim() || "";
  const type = document.getElementById("projectType")?.value || "";
  const message = document.getElementById("clientMessage")?.value.trim() || "";

  const text =
    `Olá Vanessa! Meu nome é ${name} (${email}). ` +
    `Gostaria de iniciar um projeto: *${type}*. ` +
    `Detalhes: ${message}`;

  const url = `https://wa.me/5521992900706?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});