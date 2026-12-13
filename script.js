const articles = [
  {id:"ARS-2026-001",year:"2026",volume:"1",issue:"1",title:"A Review of Evidence-Informed Approaches to Adolescent Wellbeing",authors:"Editorial sample record",keywords:"adolescent wellbeing, health research, review",abstract:"This demonstration abstract illustrates the format used for a journal article page.",pdf:"pdfs/demo-article-001.pdf"},
  {id:"ARS-2026-002",year:"2026",volume:"1",issue:"1",title:"Community Perspectives on Preventive Health Education",authors:"Sample Author A; Sample Author B",keywords:"community health, prevention, education",abstract:"This placeholder demonstrates how an article abstract will appear.",pdf:"pdfs/demo-article-002.pdf"},
  {id:"ARS-2025-001",year:"2025",volume:"1",issue:"1",title:"Digital Information and Health Literacy: A Research Overview",authors:"Sample Author C",keywords:"digital health, health literacy, information",abstract:"This is sample content for website preview purposes.",pdf:"pdfs/demo-article-003.pdf"},
  {id:"ARS-2026-004",year:"2026",volume:"21",issue:"9s",title:"Fuzzy Logic-Based Queuing Models for Uncertain and Imprecise Queueing Environments",authors:"Ravi Siwach; Pawan; Vinod Kumar",keywords:"Fuzzy logic, fuzzy queuing model, uncertainty",abstract:"Classical queueing models typically assume precise arrival and service parameters. This study develops a fuzzy logic-based queueing framework for uncertain arrival and service rates.",citation:"Adolescencia e Saude, Volume 21, Issue 9s, pages 1065–1074.",pdf:"Fuzzy Logic Paper1.pdf",demo:false},
  {id:"ARS-2026-005",year:"2026",volume:"21",issue:"9s",title:"Fuzzy-Based Analysis and Performance Evaluation of Classical Queuing Models under Uncertain Arrival and Service Rates",authors:"Pawan; Ravi Siwach; Vinod Kumar",keywords:"fuzzy queueing, triangular fuzzy numbers, alpha-cuts",abstract:"This study represents uncertain arrival and service rates by triangular fuzzy numbers and evaluates standard queueing performance measures.",citation:"Adolescencia e Saude, Volume 21, Issue 9s, pages 1115–1128.",pdf:"Fuzzy-Based Analysis and performace evaluation.pdf",demo:false},
  {id:"ARS-2026-006",year:"2026",volume:"21",issue:"9s",title:"Structural and Spectral Properties of Coprime Order Graphs of Finite Groups: An Order-Class Framework",authors:"Naveen Kumar; Dr. Dalip Singh",keywords:"finite groups, coprime order graph, adjacency spectrum, Laplacian spectrum",abstract:"In this paper, the strict coprime order graph C(G) of a finite group G is studied. By partitioning the vertex set according to element orders, an order-class representation is obtained. This framework yields formulas for vertex degrees and edges, together with results on connectivity, colouring and spectral properties.",citation:"Adolescencia e Saude, Volume 21, Issue 9s, pages 1165–1184.",pdf:"naveen-coprime-order-graphs.pdf",demo:false}
];const grid = document.getElementById("articleGrid");
const search = document.getElementById("searchInput");
const yearFilter = document.getElementById("yearFilter");
const empty = document.getElementById("emptyState");

function card(a) {
  return `<article class="article-card">
    <div class="card-meta">
      <span>Vol. ${a.volume} · Issue ${a.issue}</span>
      <span>${a.year}</span>
    </div>
    <h3>${a.title}</h3>
    <p class="authors">${a.authors}</p>
    <p class="excerpt">${a.abstract.slice(0,145)}…</p>
    <div class="card-bottom">
      <span class="article-id">${a.id}</span>
      <button class="view-article" data-id="${a.id}">Read article →</button>
    </div>
  </article>`;
}

function render() {
  const q = search.value.trim().toLowerCase();
  const y = yearFilter.value;

  const filtered = articles.filter(a =>
    (y === "all" || a.year === y) &&
    [a.title,a.authors,a.id,a.keywords,a.abstract]
      .join(" ").toLowerCase().includes(q)
  );

  grid.innerHTML = filtered.map(card).join("");
  empty.hidden = filtered.length > 0;
}

function openArticle(id) {
  const a = articles.find(x => x.id === id);
  if (!a) return;

  document.getElementById("modalMeta").textContent =
    `Volume ${a.volume} · Issue ${a.issue} · ${a.year}`;

  document.getElementById("modalTitle").textContent = a.title;
  document.getElementById("modalAuthors").textContent = a.authors;
  document.getElementById("modalAbstract").textContent = a.abstract;
  document.getElementById("modalKeywords").textContent = a.keywords;
  document.getElementById("modalId").textContent = a.id;

  document.getElementById("modalCitation").textContent =
    a.citation || "";

  document.getElementById("modalCitationLine").hidden = !a.citation;

  document.getElementById("modalWarning").textContent =
    "Please verify publication permissions and bibliographic details before public release.";

  document.getElementById("modalPdf").href = a.pdf;

  const modal = document.getElementById("articleModal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeArticle() {
  const modal = document.getElementById("articleModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

grid.addEventListener("click", e => {
  const b = e.target.closest("[data-id]");
  if (b) openArticle(b.dataset.id);
});

search.addEventListener("input", render);
yearFilter.addEventListener("change", render);

document.getElementById("modalClose")
  .addEventListener("click", closeArticle);

document.getElementById("modalBackdrop")
  .addEventListener("click", closeArticle);

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeArticle();
});

document.querySelectorAll("[data-archive-year]")
  .forEach(b => b.addEventListener("click", () => {
    yearFilter.value = b.dataset.archiveYear;
    render();
    document.getElementById("current")
      .scrollIntoView({behavior:"smooth"});
  }));

document.getElementById("menuToggle")
  .addEventListener("click", () => {
    document.getElementById("mainNav").classList.toggle("open");
  });

document.querySelectorAll("#mainNav a")
  .forEach(a => a.addEventListener("click", () => {
    document.getElementById("mainNav").classList.remove("open");
  }));

document.getElementById("yearNow").textContent =
  new Date().getFullYear();

render();
