console.info("[Vanessa Motta] Build carregado: v2026.12.29-v7"); // Confirma versão ativa

const contactForm = document.getElementById("contactForm"); // Formulário underline
contactForm?.addEventListener("submit", (event) => { // Envia dados formatados ao WhatsApp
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