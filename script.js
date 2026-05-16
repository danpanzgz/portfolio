const hero = document.getElementById("hero");
const overlayBg = document.getElementById("overlayBg");
const mobileMenu = document.getElementById("mobileMenu");
const navLinks = document.querySelectorAll("[data-id]");
const panels = document.querySelectorAll(".panel");
const skillBars = document.querySelectorAll(".hs-fill");

let currentPanel = null;

function openSection(id) {
  document.body.classList.add("no-scroll");
  const panel = document.getElementById(`panel-${id}`);
  if (!panel) return;

  panels.forEach((p) => p.classList.remove("open"));
  navLinks.forEach((link) => link.classList.remove("active"));

  panel.classList.add("open");
  overlayBg.classList.add("visible");
  hero.classList.add("hidden");

  const activeLink = document.querySelector(`[data-id="${id}"]`);
  if (activeLink) {
    activeLink.classList.add("active");
  }

  currentPanel = panel;

  animateSkillBars();
}

function closeAll() {
  document.body.classList.remove("no-scroll");
  panels.forEach((p) => p.classList.remove("open"));
  navLinks.forEach((link) => link.classList.remove("active"));

  overlayBg.classList.remove("visible");
  hero.classList.remove("hidden");

  currentPanel = null;
}

function toggleMenu() {
  if (!mobileMenu) return;
  mobileMenu.classList.toggle("open");
}

function animateSkillBars() {
  skillBars.forEach((bar) => {
    bar.classList.remove("animate");

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        bar.classList.add("animate");
      });
    });
  });
}

function cleanText(text) {
  return text.replace(/\s+/g, ' ').trim();
}

function downloadPDF() {
  const overlay = document.getElementById("pdfOverlay");
  if (overlay) overlay.style.display = "flex";

  const getText = (selector) => {
    const el = document.querySelector(selector);
    return el ? el.textContent.trim() : "";
  };

  const getList = (selector) => {
    return [...document.querySelectorAll(selector)]
      .map((el) => `<li>${el.textContent.trim()}</li>`)
      .join("");
  };

  const about = [...document.querySelectorAll("#panel-sobre-mi .about-text-col p")]
    .map((p) => `<p>${p.textContent.trim()}</p>`)
    .join("");

  const skills = [...document.querySelectorAll("#panel-sobre-mi .hs-name")]
    .map((el) => `<li>${el.textContent.trim()}</li>`)
    .join("");

  const projects = [...document.querySelectorAll("#panel-proyectos .proj-card")]
    .map((card) => {
      const name = card.querySelector(".proj-name")?.textContent.trim() || "";
      const desc = card.querySelector(".proj-desc")?.textContent.trim() || "";
      return `<li><strong>${name}</strong><br>${desc}</li>`;
    })
    .join("");

  const contact = [...document.querySelectorAll("#panel-contacto .ct-card")]
    .map((card) => {
      const label = card.querySelector(".ct-label")?.textContent.trim() || "";

      if (!label || label === "Descargar") return "";

      const values = [...card.querySelectorAll(".ct-val")]
        .map((el) => el.textContent.trim())
        .filter(Boolean)
        .join(" · ");

      return `<li><strong>${label}:</strong> ${values}</li>`;
    })
    .join("");

  const html = `
  <html>
  <head>
    <meta charset="UTF-8">
    <title>Curriculum Dan Bolocan</title>
    <style>
      body{
        font-family: Arial, sans-serif;
        max-width: 820px;
        margin: 40px auto;
        padding: 0 20px;
        color: #222;
        line-height: 1.6;
        font-size: 14px;
      }
      h1{
        font-size: 32px;
        margin-bottom: 4px;
      }
      .role{
        color: #666;
        margin-bottom: 24px;
      }
      h2{
        font-size: 18px;
        margin-top: 28px;
        margin-bottom: 10px;
        border-bottom: 1px solid #ddd;
        padding-bottom: 4px;
      }
      p{
        margin: 0 0 10px 0;
      }
      ul{
        padding-left: 20px;
        margin: 0;
      }
      li{
        margin-bottom: 8px;
      }
      strong{
        color: #111;
      }
    </style>
  </head>
  <body>

    <h1>${getText(".hero-name")}</h1>
    <div class="role">${getText(".hero-role")}</div>

    <h2>Sobre mí</h2>
    ${about}

    <h2>Skills</h2>
    <ul>${skills}</ul>

    <h2>Experiencia</h2>
    <ul>${getList("#panel-experiencia .exp-ul li")}</ul>

    <h2>Formación</h2>
    <ul>${getList("#panel-formacion .edu-ul li")}</ul>

    <h2>Proyectos</h2>
    <ul>${projects}</ul>

    <h2>Contacto</h2>
    <ul>${contact}</ul>

  </body>
  </html>
  `;

  const win = window.open("", "_blank");
  win.document.open();
  win.document.write(html);
  win.document.close();

  setTimeout(() => {
    win.print();
    if (overlay) overlay.style.display = "none";
  }, 400);
}


document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeAll();
  }
});

document.addEventListener("click", (event) => {
  if (!currentPanel) return;

  const insidePanel = currentPanel.contains(event.target);
  const clickedButton = event.target.closest(".hg-btn");
  const clickedNav = event.target.closest(".topbar-links a");
  const clickedMobile = event.target.closest(".mobile-menu a");

  if (!insidePanel && !clickedButton && !clickedNav && !clickedMobile && !overlayBg.contains(event.target)) {
    closeAll();
  }
});

window.addEventListener("load", () => {
  const eyebrow = document.querySelector(".hero-eyebrow");

  if (eyebrow) {
    const year = new Date().getFullYear();
    eyebrow.innerHTML = `
      <span class="eyebrow-line"></span>
      Curriculum Vitae · ${year}
      <span class="eyebrow-line"></span>
    `;
  }
});

window.openSection = openSection;
window.closeAll = closeAll;
window.toggleMenu = toggleMenu;
window.downloadPDF = downloadPDF;
window.downloadCV = downloadPDF;

const cursor = document.createElement("div");
cursor.className = "custom-cursor";
document.body.appendChild(cursor);

let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateCursor() {
  cursorX += (mouseX - cursorX) * 0.14;
  cursorY += (mouseY - cursorY) * 0.14;

  cursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`;

  requestAnimationFrame(animateCursor);
}

animateCursor();

document.querySelectorAll("a, button, .proj-card, .ct-card, .hg-btn").forEach((el) => {
  el.addEventListener("mouseenter", () => {
    cursor.classList.add("cursor-hover");
  });

  el.addEventListener("mouseleave", () => {
    cursor.classList.remove("cursor-hover");
  });
});