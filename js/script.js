// =========================================================
// ECB INSTALADORA - JS
// - Ano automático
// - Menu mobile
// - Tema claro/escuro com persistência (localStorage)
// =========================================================

// Ano automático no rodapé
document.getElementById("year").textContent = new Date().getFullYear();

// -----------------------
// Menu mobile
// -----------------------
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("isOpen");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
});

// Fechar menu ao clicar em um link
nav.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => {
    nav.classList.remove("isOpen");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// -----------------------
// Tema (claro/escuro)
// -----------------------
const themeBtn = document.getElementById("themeBtn");
const themeLabel = document.getElementById("themeLabel");

// Tema padrão: escuro
function setTheme(theme) {
  if (theme === "light") {
    document.body.setAttribute("data-theme", "light");
    if (themeLabel) themeLabel.textContent = "Modo escuro";
  } else {
    document.body.removeAttribute("data-theme");
    if (themeLabel) themeLabel.textContent = "Modo claro";
  }
  localStorage.setItem("ecb_theme", theme);
}

// Carregar tema salvo
const saved = localStorage.getItem("ecb_theme");
if (saved) setTheme(saved);

// Toggle ao clicar
if(themeBtn) themeBtn.addEventListener("click", () => {
  const isLight = document.body.getAttribute("data-theme") === "light";
  setTheme(isLight ? "dark" : "light");
});


// -----------------------
// Scrollspy (destacar seção atual no menu)
// -----------------------
const navLinks = Array.from(document.querySelectorAll('#nav a[href^="#"]'))
  .filter(a => a.getAttribute("href") !== "#topo");

const sections = navLinks
  .map(a => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

function setActiveLink(id){
  navLinks.forEach(a => {
    const href = a.getAttribute("href");
    a.classList.toggle("active", href === `#${id}`);
  });
}

// Usa IntersectionObserver para performance e precisão
if ("IntersectionObserver" in window && sections.length){
  const io = new IntersectionObserver((entries) => {
    // pega a entrada com maior interseção
    const visible = entries
      .filter(e => e.isIntersecting)
      .sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (visible && visible.target && visible.target.id){
      setActiveLink(visible.target.id);
    }
  }, { rootMargin: "-35% 0px -55% 0px", threshold: [0.08, 0.15, 0.25, 0.4] });

  sections.forEach(sec => io.observe(sec));
}

// -----------------------
// Voltar ao topo (garantir que funcione sempre)
// -----------------------
document.querySelectorAll('a[href="#topo"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    history.replaceState(null, "", "#topo");
  });
});
