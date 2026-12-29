console.info("[Vanessa Motta] Build carregado: v2026.12.29-v6"); // Confirma a versão no Console

const navLinks = document.querySelectorAll(".glass-nav-link"); // Links do menu transparente
navLinks.forEach((link) => { // Percorre cada link
  link.addEventListener("click", () => { // Ao clicar
    navLinks.forEach((item) => item.classList.remove("active")); // Limpa anterior
    link.classList.add("active"); // Marca o atual
  }); // Fim clique
}); // Fim loop

const filterButtons = document.querySelectorAll(".filter-btn"); // Botões de filtro
const projectCards = document.querySelectorAll(".project-glass-card"); // Cards de projeto

filterButtons.forEach((btn) => { // Percorre filtros
  btn.addEventListener("click", () => { // Ao clicar
    filterButtons.forEach((b) => b.classList.remove("active")); // Remove ativo
    btn.classList.add("active"); // Marca clicado
    const filter = btn.dataset.filter; // Lê categoria
    projectCards.forEach((card) => { // Filtra cards
      const match = filter === "todos" || card.dataset.category === filter; // Testa filtro
      card.style.display = match ? "block" : "none"; // Mostra/oculta
    }); // Fim loop cards
  }); // Fim clique
}); // Fim loop filtros

const contactForm = document.getElementById("contactForm"); // Formulário de contato
contactForm?.addEventListener("submit", (e) => { // Intercepta envio
  e.preventDefault(); // Evita recarregar
  const name = document.getElementById("clientName").value.trim(); // Nome
  const type = document.getElementById("projectType").value; // Tipo
  const message = document.getElementById("clientMessage").value.trim(); // Mensagem
  const text = `Olá Vanessa! Meu nome é ${name}. Tenho interesse em *${type}*. Detalhes: ${message}`; // Texto WhatsApp
  window.open(`https://wa.me/5521992900706?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer"); // Abre WhatsApp
}); // Fim envio