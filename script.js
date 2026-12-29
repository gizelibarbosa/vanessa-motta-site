console.info("[Vanessa Motta] Build carregado: v2026.12.29-v4"); // Exibe no Console do navegador a versão ativa

const featuredSlides = [ // Lista com os 3 projetos do carrossel inferior
  { // Objeto do slide 1
    title: "Ateliê Mármore & Luz", // Título do projeto 1
    desc: "Mesa orgânica em mármore natural, marcenaria verde-sálvia e luminária escultural suspensa.", // Descrição do projeto 1
    img: "assets/curadoria-forma.jpg", // Caminho da foto 1
    counter: "01 / 03" // Numeração exibida no topo do card
  }, // Fim do slide 1
  { // Objeto do slide 2
    title: "Execução & Infraestrutura", // Título do projeto 2
    desc: "Compatibilização técnica de elétrica, drywall e pontos luminotécnicos com acompanhamento presencial.", // Descrição do projeto 2
    img: "assets/hero-bg.jpg", // Caminho da foto 2
    counter: "02 / 03" // Numeração exibida
  }, // Fim do slide 2
  { // Objeto do slide 3
    title: "Levantamento & Croqui", // Título do projeto 3
    desc: "Medição a laser e estudo milimétrico de planta baixa para marcenaria sob medida.", // Descrição do projeto 3
    img: "assets/croqui-obra.jpg", // Caminho da foto 3
    counter: "03 / 03" // Numeração exibida
  } // Fim do slide 3
]; // Fim da lista de slides

let currentSlide = 0; // Guarda o número do slide atual (0 = primeiro)

const featuredImg = document.getElementById("featuredImg"); // Captura a tag <img> do card destaque
const featuredTitle = document.getElementById("featuredTitle"); // Captura o título do card destaque
const featuredDesc = document.getElementById("featuredDesc"); // Captura a descrição do card destaque
const featuredCounter = document.getElementById("featuredCounter"); // Captura o contador 01 / 03

function renderFeaturedSlide(index) { // Função que troca a foto e textos do card destaque
  const item = featuredSlides[index]; // Busca os dados do slide escolhido
  if (!item) return; // Interrompe se o índice não existir
  featuredImg.src = item.img; // Troca o arquivo da imagem
  featuredImg.alt = item.title; // Atualiza a descrição acessível da imagem
  featuredTitle.textContent = item.title; // Troca o texto do título
  featuredDesc.textContent = item.desc; // Troca o texto da descrição
  featuredCounter.textContent = item.counter; // Atualiza o contador
} // Fim da função renderFeaturedSlide

document.getElementById("prevFeatured")?.addEventListener("click", () => { // Clique na seta esquerda (←)
  currentSlide = (currentSlide - 1 + featuredSlides.length) % featuredSlides.length; // Volta 1 slide em loop
  renderFeaturedSlide(currentSlide); // Atualiza o card na tela
}); // Fim do evento voltar

document.getElementById("nextFeatured")?.addEventListener("click", () => { // Clique na seta direita (→)
  currentSlide = (currentSlide + 1) % featuredSlides.length; // Avança 1 slide em loop
  renderFeaturedSlide(currentSlide); // Atualiza o card na tela
}); // Fim do evento avançar

const navLinks = document.querySelectorAll(".nav-pill-link"); // Seleciona todos os links da pílula central
navLinks.forEach((link) => { // Percorre cada link da pílula
  link.addEventListener("click", () => { // Quando clicar em um link
    navLinks.forEach((item) => item.classList.remove("active")); // Remove a bolinha escura do anterior
    link.classList.add("active"); // Coloca a bolinha escura no link clicado
  }); // Fim do clique
}); // Fim do loop navLinks

const dockItems = document.querySelectorAll(".dock-item[data-dock]"); // Seleciona os ícones da cápsula lateral de vidro
dockItems.forEach((item) => { // Percorre cada ícone
  item.addEventListener("click", () => { // Quando clicar no ícone
    dockItems.forEach((d) => d.classList.remove("active")); // Desmarca o ícone anterior
    item.classList.add("active"); // Marca o ícone clicado com fundo escuro
  }); // Fim do clique
}); // Fim do loop dockItems

const filterButtons = document.querySelectorAll(".filter-btn"); // Seleciona os botões de filtro do portfólio
const projectCards = document.querySelectorAll(".project-card"); // Seleciona os cards de projeto

filterButtons.forEach((btn) => { // Percorre cada botão de filtro
  btn.addEventListener("click", () => { // Quando clicar em um filtro
    filterButtons.forEach((b) => b.classList.remove("active")); // Tira o destaque escuro dos outros
    btn.classList.add("active"); // Destaca o botão atual
    const filter = btn.dataset.filter; // Lê a categoria escolhida (todos, residencial, comercial, consultoria)
    projectCards.forEach((card) => { // Verifica cada card de projeto
      const match = filter === "todos" || card.dataset.category === filter; // Testa se combina com o filtro
      card.style.display = match ? "block" : "none"; // Mostra se combinar, esconde se não combinar
    }); // Fim do loop de cards
  }); // Fim do clique
}); // Fim do loop de filtros

const contactForm = document.getElementById("contactForm"); // Captura o formulário de contato
contactForm?.addEventListener("submit", (e) => { // Intercepta o envio do formulário
  e.preventDefault(); // Impede a página de recarregar
  const name = document.getElementById("clientName").value.trim(); // Pega o nome digitado
  const type = document.getElementById("projectType").value; // Pega o tipo de projeto escolhido
  const message = document.getElementById("clientMessage").value.trim(); // Pega a descrição do espaço
  const text = `Olá Vanessa! Meu nome é ${name}. Tenho interesse em *${type}*. Detalhes: ${message}`; // Monta a frase pronta
  window.open(`https://wa.me/5521992900706?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer"); // Abre o WhatsApp com a mensagem
}); // Fim do envio do formulário

const searchModal = document.getElementById("searchModal"); // Captura o fundo do modal de busca
const openSearchBtn = document.getElementById("openSearchBtn"); // Captura o botão da lupa
const searchInput = document.getElementById("searchInput"); // Captura o campo de digitação da busca
const searchResults = document.getElementById("searchResults"); // Captura a lista onde aparecem os resultados

openSearchBtn?.addEventListener("click", () => { // Abre a janela de busca ao clicar na lupa
  searchModal.classList.add("open"); // Torna o modal visível
  searchModal.setAttribute("aria-hidden", "false"); // Atualiza acessibilidade
  searchInput?.focus(); // Coloca o cursor pronto para digitar
}); // Fim do clique na lupa

document.querySelectorAll("[data-close]").forEach((btn) => { // Seleciona botões com atributo data-close
  btn.addEventListener("click", () => { // Ao clicar no X
    const target = document.getElementById(btn.dataset.close); // Localiza o modal correspondente
    target?.classList.remove("open"); // Esconde o modal
    target?.setAttribute("aria-hidden", "true"); // Atualiza acessibilidade
  }); // Fim do clique fechar
}); // Fim do loop fechar

searchInput?.addEventListener("input", (e) => { // Executa a busca em tempo real enquanto digita
  const query = e.target.value.toLowerCase().trim(); // Converte o texto digitado para minúsculas
  searchResults.innerHTML = ""; // Limpa os resultados anteriores
  if (!query) return; // Se o campo estiver vazio, não exibe nada
  featuredSlides // Filtra a lista de projetos
    .filter((s) => s.title.toLowerCase().includes(query) || s.desc.toLowerCase().includes(query)) // Procura no título ou descrição
    .forEach((match) => { // Cria um cartão clicável para cada resultado encontrado
      const link = document.createElement("a"); // Cria elemento de link
      link.href = "#projetos"; // Aponta para a seção de projetos
      link.style.padding = "10px 14px"; // Espaçamento interno
      link.style.borderRadius = "12px"; // Cantos arredondados
      link.style.background = "#EFECE6"; // Cor de fundo suave
      link.innerHTML = `<strong>${match.title}</strong><br><small>${match.desc}</small>`; // Preenche título e resumo
      link.addEventListener("click", () => searchModal.classList.remove("open")); // Fecha o modal ao clicar
      searchResults.appendChild(link); // Adiciona o resultado na tela
    }); // Fim da criação de resultados
}); // Fim da busca em tempo real

document.getElementById("openBriefingBtn")?.addEventListener("click", () => { // Clique em "Iniciar Projeto"
  document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" }); // Rola suavemente até o formulário
}); // Fim do botão Iniciar Projeto

document.getElementById("openProcessModal")?.addEventListener("click", () => { // Clique em "Como Trabalho"
  document.getElementById("sobre")?.scrollIntoView({ behavior: "smooth" }); // Rola suavemente até a seção Sobre
}); // Fim do botão Como Trabalho