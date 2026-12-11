// ==========================================================================
// PROVAS SOCIAIS — PESSOAS E PACIENTES (apenas fotos, sem textos em baixo)
// Para adicionar mais fotos depois, basta inserir um novo objeto neste array.
// ==========================================================================
const PEOPLE_GALLERY = [
  {
    src: "https://i.imgur.com/ajwVcIb.png",
    alt: "Dra. Felis Liberalino com paciente em tratamento ortodôntico",
  },
  {
    src: "https://i.imgur.com/JrKIk2p.png",
    alt: "Dra. Felis Liberalino com paciente após acompanhamento do sorriso",
  },
  {
    src: "https://i.imgur.com/IUQf3fu.png",
    alt: "Dra. Felis Liberalino com paciente na Liber Clinic",
  },
  {
    src: "https://i.imgur.com/7g5K5cu.png",
    alt: "Dra. Felis Liberalino em acompanhamento de ortodontia infantil",
  },
  {
    src: "https://i.imgur.com/wMQh3O9.png",
    alt: "Dra. Felis Liberalino com paciente jovem em consulta",
  },
  {
    src: "https://i.imgur.com/I4PRLqB.png",
    alt: "Dra. Felis Liberalino com paciente adulto após avaliação",
  },
];

// ==========================================================================
// PROVAS SOCIAIS — SÓ DOS DENTES & SORRISO
// Quando tiver os links de fotos focadas apenas nos dentes/antes e depois,
// adicione objetos { src: "https://...", alt: "..." } neste array.
// Enquanto estiver vazio, exibe os pilares clínicos de estética dentária.
// ==========================================================================
const TEETH_GALLERY = [];

const TEETH_CLINICAL_PILLARS = [
  {
    title: "Alinhamento Ortodôntico",
    description:
      "Correção da posição dentária e da mordida com planeamento digital para um sorriso simétrico e saudável.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4c-2.2 0-3.5 1.8-3.5 4.2 0 2.7 1.1 5.3 1.9 8.1.4 1.4 1.1 3.7 2.4 3.7 1.1 0 1.4-2.1 2.2-4.2.5-1.2 1.2-1.8 2-1.8s1.5.6 2 1.8c.8 2.1 1.1 4.2 2.2 4.2 1.3 0 2-2.3 2.4-3.7.8-2.8 1.9-5.4 1.9-8.1C20.5 5.8 19.2 4 17 4c-1.8 0-3.1.9-5 .9S8.8 4 7 4z"/></svg>`,
  },
  {
    title: "Proporção e Estética Dentária",
    description:
      "Ajuste fino da forma, luminosidade e harmonia dos dentes respeitando o formato do seu rosto.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11c2.5 3.5 5 5 8 5s5.5-1.5 8-5"/><path d="M6 12.5c1.8 1.8 3.8 2.5 6 2.5s4.2-.7 6-2.5"/><circle cx="12" cy="12" r="9"/></svg>`,
  },
  {
    title: "Equilíbrio Sorriso & Lábios",
    description:
      "Integração entre ortodontia e harmonização orofacial para um sorriso natural em movimento e em repouso.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.3L19 10l-5.1 1.7L12 17l-1.9-5.3L5 10l5.1-1.7L12 3z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"/></svg>`,
  },
];

// ==========================================================================
// MENU DE 3 LINHAS NO TOPO (LISTA DE TÓPICOS)
// ==========================================================================
const topicMenuBtn = document.getElementById("topic-menu-toggle");
const topicMenuPanel = document.getElementById("topic-menu-panel");
const topbarEl = document.querySelector(".topbar");

function setTopicMenuOpen(isOpen) {
  if (!topicMenuBtn || !topicMenuPanel) return;
  topicMenuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  topicMenuBtn.setAttribute(
    "aria-label",
    isOpen ? "Fechar lista de tópicos" : "Abrir lista de tópicos"
  );
  topicMenuPanel.hidden = !isOpen;
}

if (topicMenuBtn && topicMenuPanel) {
  topicMenuBtn.addEventListener("click", () => {
    const isCurrentlyOpen = topicMenuBtn.getAttribute("aria-expanded") === "true";
    setTopicMenuOpen(!isCurrentlyOpen);
  });

  topicMenuPanel.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      setTopicMenuOpen(false);
    });
  });

  document.addEventListener("click", (event) => {
    if (
      topicMenuBtn.getAttribute("aria-expanded") === "true" &&
      topbarEl &&
      event.target instanceof Node &&
      !topbarEl.contains(event.target)
    ) {
      setTopicMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      topicMenuBtn.getAttribute("aria-expanded") === "true"
    ) {
      setTopicMenuOpen(false);
      topicMenuBtn.focus();
    }
  });
}

// ==========================================================================
// FALLBACK DE IMAGENS (Zero imagens quebradas)
// ==========================================================================
function attachImageFallback(imgElement, wrapperElement) {
  if (!imgElement || !wrapperElement) return;
  imgElement.addEventListener("error", () => {
    wrapperElement.classList.add("is-broken");
  });
}

document.querySelectorAll(".media-frame").forEach((frame) => {
  const img = frame.querySelector("img");
  attachImageFallback(img, frame);
});

// ==========================================================================
// RENDERIZAÇÃO DAS PROVAS SOCIAIS (Somente fotos, sem textos em baixo)
// ==========================================================================
const resultsGrid = document.getElementById("results-grid");
const teethGrid = document.getElementById("teeth-grid");

function createPhotoOnlyCard(item, index, gallery) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "photo-only-card";
  button.setAttribute("role", "listitem");
  button.setAttribute("aria-label", `Ampliar fotografia ${index + 1}`);

  const img = document.createElement("img");
  img.src = item.src;
  img.alt = item.alt;
  img.referrerPolicy = "no-referrer";
  img.loading = "lazy";
  img.decoding = "async";
  attachImageFallback(img, button);

  button.appendChild(img);
  button.addEventListener("click", () => {
    openLightbox(gallery, index, button);
  });

  return button;
}

function renderPeopleGallery() {
  if (!resultsGrid) return;
  resultsGrid.innerHTML = "";
  PEOPLE_GALLERY.forEach((item, index) => {
    resultsGrid.appendChild(createPhotoOnlyCard(item, index, PEOPLE_GALLERY));
  });
}

function renderTeethSection() {
  if (!teethGrid) return;
  teethGrid.innerHTML = "";

  if (TEETH_GALLERY.length > 0) {
    teethGrid.className = "results-grid";
    teethGrid.setAttribute("role", "list");
    TEETH_GALLERY.forEach((item, index) => {
      teethGrid.appendChild(createPhotoOnlyCard(item, index, TEETH_GALLERY));
    });
    return;
  }

  teethGrid.className = "teeth-grid";
  TEETH_CLINICAL_PILLARS.forEach((pillar) => {
    const card = document.createElement("article");
    card.className = "teeth-clinical-card";
    card.innerHTML = `
      <div class="teeth-illustration" aria-hidden="true">${pillar.icon}</div>
      <h3>${pillar.title}</h3>
      <p>${pillar.description}</p>
    `;
    teethGrid.appendChild(card);
  });
}

// ==========================================================================
// ABAS DE PROVAS SOCIAIS (Pessoas vs Só dos Dentes)
// ==========================================================================
const proofTabs = document.querySelectorAll("[data-proof-filter]");
const panelPessoas = document.getElementById("proof-panel-pessoas");
const panelDentes = document.getElementById("proof-panel-dentes");

proofTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.getAttribute("data-proof-filter");
    proofTabs.forEach((btn) => {
      const active = btn === tab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    if (panelPessoas && panelDentes) {
      const showPeople = target === "pessoas";
      panelPessoas.hidden = !showPeople;
      panelDentes.hidden = showPeople;
    }
  });
});

// ==========================================================================
// LIGHTBOX SIMPLES EM TELA CHEIA (Apenas foto)
// ==========================================================================
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCounter = document.getElementById("lightbox-counter");
const lightboxCloseBtn = document.getElementById("lightbox-close");
const lightboxPrevBtn = document.getElementById("lightbox-prev");
const lightboxNextBtn = document.getElementById("lightbox-next");

let activeGallery = PEOPLE_GALLERY;
let activeLightboxIndex = 0;
let lastFocusedElement = null;

function renderLightboxFrame() {
  const item = activeGallery[activeLightboxIndex];
  if (!item || !(lightboxImg instanceof HTMLImageElement)) return;

  lightboxImg.src = item.src;
  lightboxImg.alt = item.alt;
  if (lightboxCounter) {
    lightboxCounter.textContent = `${activeLightboxIndex + 1} / ${activeGallery.length}`;
  }
}

function openLightbox(gallery, index, triggerElement) {
  if (!lightbox) return;
  activeGallery = gallery;
  activeLightboxIndex = index;
  lastFocusedElement = triggerElement || document.activeElement;

  renderLightboxFrame();
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  if (lightboxCloseBtn) {
    lightboxCloseBtn.focus();
  }
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";

  if (lastFocusedElement instanceof HTMLElement) {
    lastFocusedElement.focus();
  }
}

function stepLightbox(direction) {
  const total = activeGallery.length;
  if (!total) return;
  activeLightboxIndex = (activeLightboxIndex + direction + total) % total;
  renderLightboxFrame();
}

if (lightboxCloseBtn) {
  lightboxCloseBtn.addEventListener("click", closeLightbox);
}

if (lightboxPrevBtn) {
  lightboxPrevBtn.addEventListener("click", () => stepLightbox(-1));
}

if (lightboxNextBtn) {
  lightboxNextBtn.addEventListener("click", () => stepLightbox(1));
}

document.querySelectorAll("[data-lightbox-close]").forEach((el) => {
  el.addEventListener("click", closeLightbox);
});

document.addEventListener("keydown", (event) => {
  if (!lightbox || !lightbox.classList.contains("is-open")) return;
  if (event.key === "Escape") {
    closeLightbox();
  } else if (event.key === "ArrowLeft") {
    stepLightbox(-1);
  } else if (event.key === "ArrowRight") {
    stepLightbox(1);
  }
});

if (lightbox) {
  let touchStartX = 0;
  lightbox.addEventListener(
    "touchstart",
    (event) => {
      touchStartX = event.changedTouches[0]?.clientX ?? 0;
    },
    { passive: true }
  );

  lightbox.addEventListener(
    "touchend",
    (event) => {
      const touchEndX = event.changedTouches[0]?.clientX ?? 0;
      const deltaX = touchEndX - touchStartX;
      if (Math.abs(deltaX) > 48) {
        stepLightbox(deltaX > 0 ? -1 : 1);
      }
    },
    { passive: true }
  );
}

// ==========================================================================
// ANO ATUAL NO RODAPÉ E INICIALIZAÇÃO
// ==========================================================================
const yearEl = document.getElementById("current-year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

renderPeopleGallery();
renderTeethSection();
