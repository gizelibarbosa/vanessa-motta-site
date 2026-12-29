console.info("[Vanessa Motta] Build carregado: v2026.12.29-v5"); // Confirma no Console a versão ativa

const portfolioItems = [ // Lista de projetos usada na busca rápida
  { // Item 1
    title: "Ateliê Mármore & Luz", // Título
    desc: "Mesa orgânica em mármore natural, marcenaria verde-sálvia e luminária escultural." // Descrição
  }, // Fim item 1
  { // Item 2
    title: "Reforma & Luminotécnico", // Título
    desc: "Compatibilização de drywall, quadro elétrico, pontos luminotécnicos e acabamentos." // Descrição
  }, // Fim item 2
  { // Item 3
    title: "Layout & Marcenaria", // Título
    desc: "Levantamento arquitetônico detalhado para otimização de circulação e mobiliário sob medida." // Descrição
  } // Fim item 3
]; // Fim da lista

const dockItems = document.querySelectorAll(".dock-item[data-dock]"); // Seleciona os ícones da cápsula lateral glass
dockItems.forEach((item) => { // Percorre cada ícone
  item.addEventListener("click", () => { // Ao tocar em um ícone
    dockItems.forEach((d) => d.classList.remove("active")); // Remove destaque do anterior
    item.classList.add("active"); // Destaca o ícone atual
  }); // Fim do clique
}); // Fim do loop dock

const portfolioTrack = document.getElementById("portfolioTrack"); // Captura a trilha do carrossel do portfólio
document.getElementById("carouselPrev")?.addEventListener("click", () => { // Seta esquerda (<)
  portfolioTrack?.scrollBy({ left: -240, behavior: "smooth" }); // Desliza para a esquerda suavemente
}); // Fim seta esquerda

document.getElementById("carouselNext")?.addEventListener("click", () => { // Seta direita (>)
  portfolioTrack?.scrollBy({ left: 240, behavior: "smooth" }); // Desliza para a direita suavemente
}); // Fim seta direita

const filterButtons = document.querySelectorAll(".filter-btn"); // Botões de filtro (Todos, Residencial, Comercial)
const slideCards = document.querySelectorAll(".portfolio-slide-card"); // Cards do carrossel

filterButtons.forEach((btn) => { // Percorre cada botão de filtro
  btn.addEventListener("click", () => { // Ao clicar no filtro
    filterButtons.forEach((b) => b.classList.remove("active")); // Limpa o botão ativo anterior
    btn.classList.add("active"); // Marca o botão clicado
    const filter = btn.dataset.filter; // Lê a categoria do botão
    slideCards.forEach((card) => { // Filtra os cards
      const match = filter === "todos" || card.dataset.category === filter; // Verifica correspondência
      card.style.display = match ? "block" : "none"; // Mostra ou esconde o card
    }); // Fim loop cards
  }); // Fim clique filtro
}); // Fim loop filtros

const contactForm = document.getElementById("contactForm"); // Captura o formulário de contato
contactForm?.addEventListener("submit", (e) => { // Ao enviar o formulário
  e.preventDefault(); // Evita recarregar a página
  const name = document.getElementById("clientName").value.trim(); // Lê o nome
  const type = document.getElementById("projectType").value; // Lê o tipo de projeto
  const message = document.getElementById("clientMessage").value.trim(); // Lê a descrição
  const text = `Olá Vanessa! Meu nome é ${name}. Tenho interesse em *${type}*. Detalhes: ${message}`; // Monta mensagem
  window.open(`https://wa.me/5521992900706?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer"); // Abre WhatsApp
}); // Fim envio formulário

const searchModal = document.getElementById("searchModal"); // Modal de busca
const openSearchBtn = document.getElementById("openSearchBtn"); // Botão lupa
const searchInput = document.getElementById("searchInput"); // Campo de digitação
const searchResults = document.getElementById("searchResults"); // Lista de resultados

openSearchBtn?.addEventListener("click", () => { // Abre modal ao clicar na lupa
  searchModal.classList.add("open"); // Mostra modal
  searchModal.setAttribute("aria-hidden", "false"); // Acessibilidade
  searchInput?.focus(); // Foca no campo de texto
}); // Fim clique lupa

document.querySelectorAll("[data-close]").forEach((btn) => { // Botões fechar modal
  btn.addEventListener("click", () => { // Ao clicar no X
    const target = document.getElementById(btn.dataset.close); // Localiza modal
    target?.classList.remove("open"); // Esconde modal
    target?.setAttribute("aria-hidden", "true"); // Acessibilidade
  }); // Fim clique fechar
}); // Fim loop fechar

searchInput?.addEventListener("input", (e) => { // Busca dinâmica enquanto digita
  const query = e.target.value.toLowerCase().trim(); // Texto em minúsculas
  searchResults.innerHTML = ""; // Limpa lista anterior
  if (!query) return; // Não exibe nada se vazio
  portfolioItems // Filtra itens
    .filter((item) => item.title.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query)) // Busca termo
    .forEach((match) => { // Cria resultado clicável
      const link = document.createElement("a"); // Elemento link
      link.href = "#projetos"; // Leva até o portfólio
      link.style.padding = "10px 12px"; // Espaçamento
      link.style.borderRadius = "12px"; // Cantos arredondados
      link.style.background = "#EFECE6"; // Fundo claro
      link.innerHTML = `<strong>${match.title}</strong><br><small>${match.desc}</small>`; // Conteúdo
      link.addEventListener("click", () => searchModal.classList.remove("open")); // Fecha modal ao clicar
      searchResults.appendChild(link); // Adiciona na lista
    }); // Fim criação itens
}); // Fim busca