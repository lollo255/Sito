const DATA_URL = "data/edizioni.json";

const elements = {
  archiveButton: document.querySelector("#archive-button"),
  archivePanel: document.querySelector("#archive-panel"),
  closeArchive: document.querySelector("#close-archive"),
  archiveList: document.querySelector("#archive-list"),
  editionDate: document.querySelector("#edition-date"),
  newsGrid: document.querySelector("#news-grid"),
  newsCount: document.querySelector("#news-count"),
  template: document.querySelector("#news-card-template"),
  year: document.querySelector("#year")
};

let editions = [];
let currentEdition = null;

function formatDate(date) {
  return new Intl.DateTimeFormat("it-IT", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date(`${date}T12:00:00`));
}

function openArchive(open) {
  elements.archivePanel.hidden = !open;
  elements.archiveButton.setAttribute("aria-expanded", String(open));
  if (open) elements.archivePanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function renderArchive() {
  elements.archiveList.replaceChildren();
  editions.forEach((edition) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = `archive-item${edition.data === currentEdition.data ? " is-active" : ""}`;
    item.textContent = formatDate(edition.data);
    item.addEventListener("click", () => {
      currentEdition = edition;
      renderEdition();
      openArchive(false);
      document.querySelector("#notizie").scrollIntoView({ behavior: "smooth" });
    });
    elements.archiveList.append(item);
  });
}

function renderEdition() {
  const { data, notizie } = currentEdition;
  const total = notizie.length;
  elements.editionDate.textContent = `Edizione di ${formatDate(data)}`;
  elements.newsCount.textContent = `${total} ${total === 1 ? "notizia" : "notizie"}`;
  elements.newsGrid.replaceChildren();

  notizie.forEach((news, index) => {
    const card = elements.template.content.cloneNode(true);
    card.querySelector(".card-number").textContent = String(index + 1).padStart(2, "0");
    card.querySelector(".card-category").textContent = news.categoria;
    card.querySelector(".card-title").textContent = news.titolo;
    card.querySelector(".card-summary").textContent = news.testo;
    const link = card.querySelector(".card-link");
    link.href = news.fonte.url;
    link.setAttribute("aria-label", `Leggi la fonte: ${news.fonte.nome}`);
    link.firstChild.textContent = `${news.fonte.nome} `;
    elements.newsGrid.append(card);
  });
  renderArchive();
}

async function loadEditions() {
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) throw new Error("Impossibile caricare le edizioni");
    const content = await response.json();
    editions = content.edizioni.sort((a, b) => b.data.localeCompare(a.data));
    if (!editions.length) throw new Error("Nessuna edizione disponibile");
    currentEdition = editions[0];
    renderEdition();
  } catch (error) {
    elements.newsGrid.innerHTML = '<p class="empty-state">Le notizie non sono disponibili in questo momento. Riprova più tardi.</p>';
    console.error(error);
  }
}

elements.archiveButton.addEventListener("click", () => openArchive(elements.archivePanel.hidden));
elements.closeArchive.addEventListener("click", () => openArchive(false));
elements.year.textContent = new Date().getFullYear();
loadEditions();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.error("Impossibile attivare la modalità offline", error);
    });
  });
}


let deferredPrompt;

const installButton = document.querySelector("#install-button");

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();

  deferredPrompt = event;
  installButton.hidden = false;
});

installButton.addEventListener("click", async () => {
  if (!deferredPrompt) return;

  deferredPrompt.prompt();

  const choice = await deferredPrompt.userChoice;

  if (choice.outcome === "accepted") {
    installButton.hidden = true;
  }

  deferredPrompt = null;
});

window.addEventListener("appinstalled", () => {
  installButton.hidden = true;
});