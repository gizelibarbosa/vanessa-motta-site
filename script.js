console.info("[Vanessa Motta] Build carregado: v2026.12.29-app-glass"); // Confirma o build no Console

const featuredSlides = [ // Itens do carrossel de destaque
  {
    title: "Ateliê Mármore & Luz",
    desc: "Mesa orgânica em mármore natural, marcenaria verde-sálvia e luminária escultural suspensa.",
    img: "assets/curadoria-forma.jpg",
    counter: "01 / 03"
  },
  {
    title: "Execução & Infraestrutura",
    desc: "Compatibilização técnica de elétrica, drywall e pontos luminotécnicos com acompanhamento presencial.",
    img: "assets/hero-bg.jpg",
    counter: "02 / 03"
  },
  {
    title: "Levantamento & Croqui",
    desc: "Medição a laser e estudo milimétrico de planta baixa para marcenaria sob medida.",
    img: "assets/croqui-obra.jpg",
    counter: "03 / 03"
  }
];

let currentSlide = 0; // Slide ativo

const featuredImg = document.getElementById("featuredImg");
const featuredTitle = document.getElementById("featuredTitle");
const featuredDesc = document.getElementById("featuredDesc");
const featuredCounter = document.getElementById("featuredCounter");

function renderFeaturedSlide(index) { // Atualiza card de destaque
  const item = featuredSlides[index];
  if (!item) return;
  featuredImg.src = item.img;
  featuredImg.alt = item.title;
  featuredTitle.textContent = item.title;
  featuredDesc.textContent = item.desc;
  featuredCounter.textContent = item.counter;
}

document.getElementById("prevFeatured")?.addEventListener("click", () => {
  currentSlide = (currentSlide - 1 + featuredSlides.length) % featuredSlides.length;
  renderFeaturedSlide(currentSlide);
});

document.getElementById("nextFeatured")?.addEventListener("click", () => {
  currentSlide = (currentSlide + 1) % featuredSlides.length;
  renderFeaturedSlide(currentSlide);
});

const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileDropdown = document.getElementById("mobileDropdown");

mobileMenuBtn?.addEventListener("click", () => {
  mobileDropdown?.classList.toggle("open");
});

document.querySelectorAll(".mobile-nav-link").forEach((link) => {
  link.addEventListener("click", () => mobileDropdown?.classList.remove("open"));
});

const dockItems = document.querySelectorAll(".dock-item[data-dock]"); // Atualiza ícone ativo no dock
dockItems.forEach((item) => {
  item.addEventListener("click", () => {
    dockItems.forEach((d) => d.classList.remove("active"));
    item.classList.add("active");
  });
});

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    projectCards.forEach((card) => {
      const match = filter === "todos" || card.dataset.category === filter;
      card.style.display = match ? "block" : "none";
    });
  });
});

const contactForm = document.getElementById("contactForm");
contactForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("clientName").value.trim();
  const type = document.getElementById("projectType").value;
  const message = document.getElementById("clientMessage").value.trim();
  const text = `Olá Vanessa! Meu nome é ${name}. Tenho interesse em *${type}*. Detalhes: ${message}`;
  window.open(`https://wa.me/5521992900706?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
});

const searchModal = document.getElementById("searchModal");
const openSearchBtn = document.getElementById("openSearchBtn");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

openSearchBtn?.addEventListener("click", () => {
  searchModal.classList.add("open");
  searchModal.setAttribute("aria-hidden", "false");
  searchInput?.focus();
});

document.querySelectorAll("[data-close]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = document.getElementById(btn.dataset.close);
    target?.classList.remove("open");
    target?.setAttribute("aria-hidden", "true");
  });
});

searchInput?.addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase().trim();
  searchResults.innerHTML = "";
  if (!query) return;
  featuredSlides
    .filter((s) => s.title.toLowerCase().includes(query) || s.desc.toLowerCase().includes(query))
    .forEach((match) => {
      const link = document.createElement("a");
      link.href = "#projetos";
      link.style.padding = "10px 14px";
      link.style.borderRadius = "12px";
      link.style.background = "#EFECE6";
      link.innerHTML = `<strong>${match.title}</strong><br><small>${match.desc}</small>`;
      link.addEventListener("click", () => searchModal.classList.remove("open"));
      searchResults.appendChild(link);
    });
});

document.getElementById("openBriefingBtn")?.addEventListener("click", () => {
  document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" });
});

document.getElementById("openProcessModal")?.addEventListener("click", () => {
  document.getElementById("sobre")?.scrollIntoView({ behavior: "smooth" });
});