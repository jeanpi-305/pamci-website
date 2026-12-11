/* =========================================================
   PAMCI — shared script for every page.
   The header, footer and language switch are written here ONCE,
   so to change the menu or footer you only edit this file.
   ========================================================= */

const NAV = [
  { href: "index.html",        es: "Inicio",              en: "Home" },
  { href: "history.html",      es: "Historia",            en: "History" },
  { href: "team.html",         es: "Equipo",              en: "Team" },
  { href: "publications.html", es: "Publicaciones",       en: "Publications" },
  { href: "gallery.html",      es: "Galería",             en: "Photo Gallery" },
  { href: "archive.html",      es: "Mapa",                en: "Map" },
  { href: "blog.html",         es: "Bitácora",            en: "Field Notes" },
  { href: "social.html",       es: "Redes",               en: "Social" },
];

// Replace these with the real profile addresses.
const SOCIAL = {
  instagram: "https://www.instagram.com/pamcicornislands/",
  facebook:  "https://www.facebook.com/profile.php?id=61577209346079",
  email:     "pamcicornislands@gmail.com",
};

// Collaborators shown at the bottom of every page.
// Add `url` when an institution has a website; leave it out to show plain text.
const COLLABORATORS = [
  { es: "La Biblioteca Virtual de Corn Island", en: "The Corn Islands Virtual Library", url: "https://www.cornislandslibrary.org/", logo: "images/partners/virtual-library.png" },
  { es: "El Museo Virtual de Corn Island", en: "The Corn Islands Virtual Museum", url: "https://www.cornislandsmuseum.org/", logo: "images/partners/virtual-museum.png" },
  { es: "Alcaldía Municipal de Corn Island", en: "Alcaldía Municipal de Corn Island", url: "http://www.cornisland.gob.ni/", gloss: { en: "(Municipal Government of Corn Island)" }, logo: "images/partners/alcaldia.png" },
  { es: "Casa de Cultura y Creatividad “Charles Hodgson Downs” de Corn Island", en: "Casa de Cultura y Creatividad “Charles Hodgson Downs” de Corn Island", url: "https://www.facebook.com/profile.php?id=61571041882635", gloss: { en: "(“Charles Hodgson Downs” House of Culture and Creativity of Corn Island)" }, logo: "images/partners/casa-de-cultura.png" },
  { es: "Little Corn Island Community Center", en: "Little Corn Island Community Center", gloss: { es: "(Centro Comunitario de Little Corn Island)" }, logo: "images/islands/little-corn.png" },
  { es: "Centro de Investigación y Documentación de la Costa Caribe-Atlántica de Bluefields Indian and Caribbean University (CIDCCA-BICU)", en: "Centro de Investigación y Documentación de la Costa Caribe-Atlántica de Bluefields Indian and Caribbean University (CIDCCA-BICU)", gloss: { en: "(Center for Research and Documentation of the Caribbean-Atlantic Coast of Bluefields Indian and Caribbean University)" }, logo: "images/partners/cidcca.png" },
  { es: "Museo Histórico Cultural de la Costa Caribe del CIDCCA-BICU", en: "Museo Histórico Cultural de la Costa Caribe del CIDCCA-BICU", url: "https://www.facebook.com/MuseoBICU/", gloss: { en: "(Historical and Cultural Museum of the Caribbean Coast of CIDCCA-BICU)" }, logo: "images/partners/museo-bicu.png" },
  { es: "Center for Latin American, Caribbean, and Latinx Studies (CLACX), Vanderbilt University", en: "Center for Latin American, Caribbean, and Latinx Studies (CLACX), Vanderbilt University", url: "https://as.vanderbilt.edu/clacx/", gloss: { es: "(Centro de Estudios Latinoamericanos, Caribeños y Latinx)" }, logo: "images/funders/clacx.png" },
  { es: "Department of Anthropology, Vanderbilt University", en: "Department of Anthropology, Vanderbilt University", url: "https://as.vanderbilt.edu/anthropology/", gloss: { es: "(Departamento de Antropología)" }, logo: "images/funders/vanderbilt-anthropology.png" },
];

// Funding sources. Shown on the home page and at the bottom of every page.
// To add one, copy a line. `logo` is optional.
const FUNDERS = [
  { es: "National Science Foundation, Graduate Research Fellowship Program (NSF-GRFP)", en: "National Science Foundation Graduate Research Fellowship Program (NSF-GRFP)", logo: "images/funders/nsf-grfp.png" },
  { es: "Simon Collier Travel Award, Center for Latin American, Caribbean, and Latinx Studies (CLACX), Vanderbilt University", en: "Simon Collier Travel Award, Center for Latin American, Caribbean, and Latinx Studies (CLACX), Vanderbilt University", logo: "images/funders/clacx.png" },
  { es: "Graduate Summer Development Award, Departamento de Antropología, Vanderbilt University", en: "Graduate Summer Development Award, Department of Anthropology, Vanderbilt University", logo: "images/funders/vanderbilt-anthropology.png" },
  { es: "Vanderbilt Award for Doctoral Discovery (VADD), College of Arts and Science, Vanderbilt University", en: "Vanderbilt Award for Doctoral Discovery (VADD), College of Arts and Science, Vanderbilt University", logo: "images/funders/vanderbilt-arts-science.png" },
  { es: "Russell G. Hamilton Scholarship, Vanderbilt University", en: "Russell G. Hamilton Scholarship, Vanderbilt University", logo: "images/funders/vanderbilt-arts-science.png" },
  { es: "Tarkington Family Scholarship, Vanderbilt University", en: "Tarkington Family Scholarship, Vanderbilt University", logo: "images/funders/vanderbilt-arts-science.png" },
  { es: "AMNH Collection Study Grant Program, Richard Gilder Graduate School, American Museum of Natural History", en: "AMNH Collection Study Grant Program, Richard Gilder Graduate School, American Museum of Natural History", logo: "images/funders/amnh.png" },
];

// Turns a list (COLLABORATORS or FUNDERS) into logo + name items.
const logoList = (list, glosses = false) => list.map(c => {
  const gloss = glosses && c.gloss ? `<span class="gloss">${both(c.gloss.es || "", c.gloss.en || "")}</span>` : "";
  const inner = `${c.logo ? `<img src="${c.logo}" alt="">` : `<span class="logo-blank" aria-hidden="true"></span>`}<span>${both(c.es, c.en)}${gloss}</span>`;
  return `<li>${c.url ? `<a href="${c.url}" target="_blank" rel="noopener">${inner}</a>` : inner}</li>`;
}).join("");

// Writes the same text in both languages; CSS shows only the chosen one.
const both = (es, en) => `<span data-lang="es">${es}</span><span data-lang="en">${en}</span>`;

/* ---------- Language: saved choice, else the visitor's browser language ---------- */
function setLanguage(lang) {
  document.documentElement.dataset.ui = lang;
  document.documentElement.lang = lang;
  localStorage.setItem("pamci-lang", lang);
  document.querySelectorAll(".lang-switch button").forEach(b =>
    b.setAttribute("aria-pressed", b.dataset.set === lang));
  // Page titles: <title data-es="..." data-en="..."> on each page
  const t = document.querySelector("title");
  if (t && t.dataset[lang]) document.title = t.dataset[lang];
}
const initialLang = localStorage.getItem("pamci-lang")
  || ((navigator.language || "es").toLowerCase().startsWith("es") ? "es" : "en");

(function buildHeaderFooter() {
  const page = location.pathname.split("/").pop() || "index.html";
  const here = page.startsWith("team-") ? "team.html" : page;

  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="wrap">
      <a class="brand" href="index.html" aria-label="PAMCI">
        <img class="brand-mark" src="images/logo.png" alt="">
        <span class="brand-text">PAMCI</span>
      </a>
      <div class="header-right">
        <nav class="nav" id="site-nav">
          ${NAV.map(n => `<a href="${n.href}"${n.href === here ? ' aria-current="page"' : ""}>${both(n.es, n.en)}</a>`).join("")}
        </nav>
        <div class="lang-switch" role="group" aria-label="Idioma / Language">
          <button data-set="es" lang="es">ES</button>
          <button data-set="en" lang="en">EN</button>
        </div>
        <button class="nav-toggle" aria-expanded="false" aria-controls="site-nav">${both("Menú", "Menu")}</button>
      </div>
    </div>`;
  document.body.prepend(header);

  const toggle = header.querySelector(".nav-toggle");
  const nav = header.querySelector(".nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  header.querySelectorAll(".lang-switch button").forEach(b =>
    b.addEventListener("click", () => setLanguage(b.dataset.set)));

  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="wrap partners">
      <h2>${both("Colaboradores", "Collaborators")}</h2>
      <ul>${logoList(COLLABORATORS)}</ul>
      <h2 style="margin-top:2rem">${both("Financiamiento", "Funding")}</h2>
      <ul>${logoList(FUNDERS)}</ul>
    </div>
    <div class="wrap footer-bottom">
      <div>
        <strong>Proyecto Arqueológico del Municipio de Corn Island (PAMCI)</strong><br>
        ${"Corn Islands"}, Región Autónoma de la Costa Caribe Sur (RACCS), Nicaragua
      </div>
      <div class="social-links">
        <a href="${SOCIAL.instagram}" target="_blank" rel="noopener">Instagram</a> ·
        <a href="${SOCIAL.facebook}" target="_blank" rel="noopener">Facebook</a> ·
        <a href="mailto:${SOCIAL.email}">${SOCIAL.email}</a><br>
        © ${new Date().getFullYear()} PAMCI
      </div>
    </div>`;
  document.body.append(footer);

  // Big logo grid on the home page: <ul class="logo-grid" data-list="funders"> or data-list="collaborators"
  document.querySelectorAll(".logo-grid[data-list]").forEach(ul => {
    ul.innerHTML = logoList(ul.dataset.list === "funders" ? FUNDERS : COLLABORATORS, "gloss" in ul.dataset);
  });

  // Fill in any social links placed on a page with data-social="instagram" etc.
  document.querySelectorAll("[data-social]").forEach(a => {
    a.href = SOCIAL[a.dataset.social];
  });

  setLanguage(initialLang);
})();

/* ---------- Publications filter ---------- */
(function pubFilter() {
  const bar = document.querySelector(".filters");
  if (!bar) return;
  bar.addEventListener("click", e => {
    const btn = e.target.closest("button");
    if (!btn) return;
    bar.querySelectorAll("button").forEach(b => b.classList.toggle("active", b === btn));
    const type = btn.dataset.filter;
    document.querySelectorAll(".pub").forEach(p => {
      p.classList.toggle("hidden", type !== "all" && p.dataset.type !== type);
    });
  });
})();

/* ---------- Blog post photos ----------
   <div class="gallery post-photos" data-folder="images/blog/2025-09-01" data-count="6"></div>
   shows 1.jpg … 6.jpg from that folder. */
document.querySelectorAll(".post-photos[data-folder]").forEach(g => {
  const n = parseInt(g.dataset.count || "1", 10);
  for (let i = 1; i <= n; i++) {
    const f = document.createElement("figure");
    f.innerHTML = `<img src="${g.dataset.folder}/${i}.jpg" alt="${g.dataset.alt || ""}" loading="lazy">`;
    g.append(f);
  }
});

/* ---------- Gallery lightbox ---------- */
(function lightbox() {
  const figures = document.querySelectorAll(".gallery figure");
  if (!figures.length) return;
  const box = document.createElement("div");
  box.className = "lightbox";
  box.innerHTML = `<button aria-label="Cerrar / Close">×</button><figure><img alt=""><figcaption></figcaption></figure>`;
  document.body.append(box);
  const img = box.querySelector("img"), cap = box.querySelector("figcaption");
  figures.forEach(f => {
    const i = f.querySelector("img");
    if (!i) return; // placeholder tiles have no image yet
    f.addEventListener("click", () => {
      img.src = i.src; img.alt = i.alt;
      // Copy the caption in both languages; CSS shows the right one.
      cap.innerHTML = f.querySelector("figcaption")?.innerHTML || "";
      box.classList.add("open");
    });
  });
  box.addEventListener("click", e => { if (e.target !== img) box.classList.remove("open"); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") box.classList.remove("open"); });
})();
