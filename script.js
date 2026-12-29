const featuredSlides = [ // Lista de ambientes exibidos no carrossel do hero
  {
    title: "Ateliê Mármore & Luz", // Título do slide 1
    desc: "Mesa orgânica em mármore natural, marcenaria verde-sálvia e luminária escultural suspensa.", // Descrição
    img: "assets/curadoria-forma.jpg", // Caminho da imagem
    counter: "01 / 03" // Contador exibido no card
  },
  {
    title: "Execução & Infraestrutura", // Título do slide 2
    desc: "Compatibilização técnica de elétrica, drywall e pontos luminotécnicos com acompanhamento presencial.",
    img: "assets/hero-bg.jpg",
    counter: "02 / 03"
  },
  {
    title: "Levantamento & Croqui", // Título do slide 3
    desc: "Medição a laser e estudo milimétrico de planta baixa para marcenaria sob medida.",
    img: "assets/croqui-obra.jpg",
    counter: "03 / 03"
  }
];

let currentSlide = 0; // Índice do slide ativo (começa no 0)

const featuredImg = document.getElementById("featuredImg"); // Elemento <img> do card
const featuredTitle = document.getElementById("featuredTitle"); // Elemento <h2> do card
const featuredDesc = document.getElementById("featuredDesc"); // Elemento <p> do card
const featuredCounter = document.getElementById("featuredCounter"); // Contador 01 / 03

function renderFeaturedSlide(index) { // Atualiza a tela com o slide escolhido
  const item = featuredSlides[index]; // Busca o objeto do slide
  if (!item) return; // Sai com segurança se não existir
  featuredImg.src = item.img; // Troca a foto
  featuredImg.alt = item.title; // Atualiza o texto alternativo
  featuredTitle.textContent = item.title; // Atualiza o título
  featuredDesc.textContent = item.desc; // Atualiza a descrição
  featuredCounter.textContent = item.counter; // Atualiza o contador
}

document.getElementById("prevFeatured")?.addEventListener("click", () => { // Botão anterior
  currentSlide = (currentSlide - 1 + featuredSlides.length) % featuredSlides.length; // Volta circularmente
  renderFeaturedSlide(currentSlide); // Re-renderiza
});

document.getElementById("nextFeatured")?.addEventListener("click", () => { // Botão próximo
  currentSlide = (currentSlide + 1) % featuredSlides.length; // Avança circularmente
  renderFeaturedSlide(currentSlide); // Re-renderiza
});

const mobileMenuBtn = document.getElementById("mobileMenuBtn"); // Botão hambúrguer
const mobileDropdown = document.getElementById("mobileDropdown"); // Caixa do menu mobile

mobileMenuBtn?.addEventListener("click", () => { // Abre ou fecha o menu no celular
  mobileDropdown?.classList.toggle("open");
});

document.querySelectorAll(".mobile-nav-link").forEach((link) => { // Fecha ao clicar em um link
  link.addEventListener("click", () => {
    mobileDropdown?.classList.remove("open");
  });
});

const filterButtons = document.querySelectorAll(".filter-btn"); // Botões de categoria
const projectCards = document.querySelectorAll(".project-card"); // Cards do portfólio

filterButtons.forEach((btn) => { // Associa clique em cada filtro
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active")); // Limpa destaque anterior
    btn.classList.add("active"); // Destaca o botão clicado

    const filter = btn.dataset.filter; // Lê data-filter="..."
    projectCards.forEach((card) => { // Mostra ou esconde cada card
      const match = filter === "todos" || card.dataset.category === filter;
      card.style.display = match ? "block" : "none";
    });
  });
});

const contactForm = document.getElementById("contactForm"); // Formulário de contato
contactForm?.addEventListener("submit", (e) => { // Intercepta o envio padrão
  e.preventDefault(); // Evita recarregar a página
  const name = document.getElementById("clientName").value.trim(); // Nome do cliente
  const type = document.getElementById("projectType").value; // Tipo escolhido
  const message = document.getElementById("clientMessage").value.trim(); // Detalhes

  const text = `Olá Vanessa! Meu nome é ${name}. Tenho interesse em *${type}*. Detalhes: ${message}`; // Mensagem pronta
  const whatsappUrl = `https://wa.me/5521992900706?text=${encodeURIComponent(text)}`; // Monta link codificado
  window.open(whatsappUrl, "_blank", "noopener,noreferrer"); // Abre o WhatsApp em nova aba
});

const searchModal = document.getElementById("searchModal"); // Modal de busca
const openSearchBtn = document.getElementById("openSearchBtn"); // Botão lupa
const searchInput = document.getElementById("searchInput"); // Campo de digitação
const searchResults = document.getElementById("searchResults"); // Lista de resultados

openSearchBtn?.addEventListener("click", () => { // Abre o modal
  searchModal.classList.add("open");
  searchModal.setAttribute("aria-hidden", "false");
  searchInput?.focus();
});

document.querySelectorAll("[data-close]").forEach((btn) => { // Botões de fechar modal
  btn.addEventListener("click", () => {
    const target = document.getElementById(btn.dataset.close);
    target?.classList.remove("open");
    target?.setAttribute("aria-hidden", "true");
  });
});

searchInput?.addEventListener("input", (e) => { // Filtra conforme digita
  const query = e.target.value.toLowerCase().trim();
  searchResults.innerHTML = ""; // Limpa resultados antigos
  if (!query) return; // Não mostra nada se vazio

  featuredSlides
    .filter((s) => s.title.toLowerCase().includes(query) || s.desc.toLowerCase().includes(query))
    .forEach((match) => {
      const link = document.createElement("a"); // Cria item clicável
      link.href = "#projetos";
      link.style.padding = "10px 14px";
      link.style.borderRadius = "12px";
      link.style.background = "#EFECE6";
      link.innerHTML = `<strong>${match.title}</strong><br><small>${match.desc}</small>`;
      link.addEventListener("click", () => searchModal.classList.remove("open"));
      searchResults.appendChild(link);
    });
});

document.getElementById("openBriefingBtn")?.addEventListener("click", () => { // Rola até contato
  document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" });
});

document.getElementById("openProcessModal")?.addEventListener("click", () => { // Rola até sobre
  document.getElementById("sobre")?.scrollIntoView({ behavior: "smooth" });
});
