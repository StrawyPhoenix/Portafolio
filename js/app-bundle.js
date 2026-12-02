/**
 * STRAWY PHOENIX — Core Application Architecture
 */

const API_CONFIG = {
  USE_MOCK_DATA: true,
  BASE_URL: "https://api.strawyphoenix.example.com/v1",
  ENDPOINTS: {
    SITE_CONFIG: "/site-config",
    LOGO: "/site-config/logo",
    PROJECTS: "/projects"
  },
  MOCK_PATHS: {
    SITE_CONFIG: "./data/site-config.json",
    PROJECTS: "./data/projects.json"
  }
};

const FALLBACK_SITE_CONFIG = {"brand": {"name": "STRAWY PHOENIX", "logoUrl": "./assets/placeholders/logo-mark.svg", "logoSvg": "<svg class='brand-logo-svg' width='26' height='26' viewBox='0 0 32 32' fill='none' xmlns='http://www.w3.org/2000/svg'><rect x='1.5' y='1.5' width='29' height='29' fill='#FFFFFF' stroke='#FFFFFF' stroke-width='1.5'/><path d='M8 24L16 8L24 24H19.5L16 16.5L12.5 24H8Z' fill='#0A0A0A'/><circle cx='16' cy='22.5' r='2' fill='#0A0A0A'/></svg>"}, "web3forms": {"accessKey": "e3a9a07e-9f9a-4fb3-9ed5-d539337c17a1"}, "hero": {"title": "PORTFOLIO", "subtitle": "CONCEPT ARTIST // VISUAL DEVELOPMENT"}, "about": {"heading": "BEHIND THE VISUALS", "avatarUrl": "./assets/placeholders/avatar-concept.svg", "bio": "Concept Artist multidisciplinario enfocado en narrativa visual, diseño de entornos, personajes y desarrollo gráfico. Mi flujo de trabajo integra bloqueo 3D, pintura digital 2D, pixel art y motion graphics para dar vida a mundos con identidad propia.", "contactQuick": ["Email: contact@strawyphoenix.art", "Location: Remote / Worldwide"], "education": ["B.A. in Digital Art & Concept Design", "Specialized Workshop: Environment & Lighting"], "skills": ["Environment Concept Art", "Character & Prop Design", "3D Blockout & Hard-Surface", "Pixel Art & Sprite Animation", "Motion Graphics & Branding"], "software": ["BLENDER", "PHOTOSHOP", "ASEPRITE", "AFTER EFFECTS", "ILLUSTRATOR", "ZBRUSH"], "achievements": [{"title": "FEATURED ARTIST", "detail": "Concept Art Showcase 2025"}, {"title": "INDIE GAME CREDITS", "detail": "Lead Visual Developer"}, {"title": "ARTBOOK SELECTION", "detail": "Monochrome Worlds Vol. II"}], "experience": [{"role": "LEAD CONCEPT ARTIST — FREELANCE", "period": "2023 — PRESENT", "summary": "Desarrollo de key frames, diseño de personajes, escenarios y sistemas visuales para estudios independientes y proyectos audiovisuales."}, {"role": "VISUAL DEVELOPER & MOTION DESIGNER", "period": "2021 — 2023", "summary": "Creación de piezas de arte conceptual 2D/3D, animaciones HUD y dirección gráfica."}]}, "contact": {"subtitle": "Disponible para proyectos de Concept Art, ilustración, pixel art, motion graphics y diseño gráfico.", "email": "contact@strawyphoenix.art"}, "socials": [{"label": "ARTSTATION", "url": "https://www.artstation.com"}, {"label": "BEHANCE", "url": "https://www.behance.net"}, {"label": "INSTAGRAM", "url": "https://www.instagram.com"}, {"label": "LINKEDIN", "url": "https://www.linkedin.com"}]};
const FALLBACK_PROJECTS_DATA = {"projects": [{"id": "3d-01", "category": "3D ART", "row": 1, "mediaType": "image", "title": "CHARACTER SCULPT & LOOKDEV STUDY", "year": "2026", "dimensions": "760x400px", "tools": ["Blender", "ZBrush", "Cycles"], "description": "Estudio de expresión facial, iluminación cinematográfica y shaders estilizados en 3D.", "imageUrl": "./assets/placeholders/3d-character-reel.svg"}, {"id": "3d-02a", "category": "3D ART", "row": 2, "mediaType": "image", "title": "FINAL VALUE PASS", "year": "2026", "dimensions": "374x360px", "tools": ["Blender", "Octane"], "description": "Pase de iluminación atmosférica final en escala de grises.", "imageUrl": "./assets/placeholders/split-final-value.svg"}, {"id": "3d-02b", "category": "3D ART", "row": 2, "mediaType": "image", "title": "CLAY BLOCKOUT", "year": "2026", "dimensions": "374x360px", "tools": ["Blender"], "description": "Geometría base en arcilla gris sin texturas.", "imageUrl": "./assets/placeholders/split-clay-blockout.svg"}, {"id": "3d-03", "category": "3D ART", "row": 3, "mediaType": "image", "title": "INTERIOR STUDIO // SCALING EFFORTLESSLY", "year": "2025", "dimensions": "760x380px", "tools": ["Blender", "Photoshop"], "description": "Composición arquitectónica interior con enfoque en escala modular y narrativa ambiental.", "imageUrl": "./assets/placeholders/3d-interior-study.svg"}, {"id": "2d-01a", "category": "2D ART", "row": 1, "mediaType": "image", "title": "URBAN DUSK // VALUE STUDY", "year": "2026", "dimensions": "374x360px", "tools": ["Photoshop"], "description": "Estudio tonal de fachada urbana.", "imageUrl": "./assets/placeholders/split-final-value.svg"}, {"id": "2d-01b", "category": "2D ART", "row": 1, "mediaType": "image", "title": "URBAN DUSK // LINE & STRUCTURE", "year": "2026", "dimensions": "374x360px", "tools": ["Photoshop"], "description": "Construcción estructural y valores claros.", "imageUrl": "./assets/placeholders/split-clay-blockout.svg"}, {"id": "2d-02", "category": "2D ART", "row": 2, "mediaType": "image", "title": "ATELIER CONCEPT // SCALING EFFORTLESSLY", "year": "2026", "dimensions": "760x380px", "tools": ["Photoshop"], "description": "Diseño de entorno interior con perspectiva de dos puntos.", "imageUrl": "./assets/placeholders/2d-atelier-concept.svg"}, {"id": "2d-03", "category": "2D ART", "row": 3, "mediaType": "image", "title": "CHARACTER & PROPS TURNAROUND", "year": "2025", "dimensions": "760x420px", "tools": ["Photoshop"], "description": "Hoja de personaje y accesorios ocupando el ancho proporcional completo.", "imageUrl": "./assets/placeholders/2d-character-sheet.svg"}, {"id": "mg-01", "category": "MOTION GRAPHICS", "row": 1, "mediaType": "video", "videoType": "mp4", "videoUrl": "./assets/videos/sample-motion-01.mp4", "posterUrl": "./assets/placeholders/mg-reel-01.svg", "imageUrl": "./assets/placeholders/mg-reel-01.svg", "title": "CHARACTER ANIMATION TEST 01", "year": "2026", "dimensions": "1920x1080 // 60FPS", "tools": ["After Effects", "Blender"], "description": "Prueba de actuación facial, timing y cámara dinámica."}, {"id": "mg-02", "category": "MOTION GRAPHICS", "row": 2, "mediaType": "video", "videoType": "mp4", "videoUrl": "./assets/videos/sample-motion-02.mp4", "posterUrl": "./assets/placeholders/mg-reel-02.svg", "imageUrl": "./assets/placeholders/mg-reel-02.svg", "title": "KINETIC TYPOGRAPHY & HUD LOOP", "year": "2026", "dimensions": "1920x1080 // LOOP", "tools": ["After Effects", "Illustrator"], "description": "Secuencia de gráficos en movimiento y retículas técnicas."}, {"id": "mg-03", "category": "MOTION GRAPHICS", "row": 3, "mediaType": "video", "videoType": "youtube", "videoUrl": "https://www.youtube.com/embed/aqz-KE-bpKQ", "posterUrl": "./assets/placeholders/mg-parallax.svg", "imageUrl": "./assets/placeholders/mg-parallax.svg", "title": "PARALLAX ENVIRONMENT MOTION REEL", "year": "2025", "dimensions": "1920x1080 // YOUTUBE", "tools": ["After Effects", "Photoshop"], "description": "Proyección 2.5D de arte conceptual con partículas atmosféricas."}, {"id": "gd-01a", "category": "GRAPHIC DESIGN", "row": 1, "mediaType": "image", "title": "EDITORIAL GRID // DARK", "year": "2026", "dimensions": "374x360px", "tools": ["Illustrator", "InDesign"], "description": "Sistema editorial sobre fondo oscuro.", "imageUrl": "./assets/placeholders/split-final-value.svg"}, {"id": "gd-01b", "category": "GRAPHIC DESIGN", "row": 1, "mediaType": "image", "title": "EDITORIAL GRID // LIGHT", "year": "2026", "dimensions": "374x360px", "tools": ["Illustrator", "InDesign"], "description": "Sistema editorial sobre fondo claro.", "imageUrl": "./assets/placeholders/split-clay-blockout.svg"}, {"id": "gd-02", "category": "GRAPHIC DESIGN", "row": 2, "mediaType": "image", "title": "SCALING EFFORTLESSLY // POSTER", "year": "2026", "dimensions": "760x380px", "tools": ["Illustrator", "Photoshop"], "description": "Cartel tipográfico y dirección visual para campaña de estudio.", "imageUrl": "./assets/placeholders/gd-poster-02.svg"}, {"id": "gd-03", "category": "GRAPHIC DESIGN", "row": 3, "mediaType": "image", "title": "STRAWY PHOENIX IDENTITY SPECIMEN", "year": "2025", "dimensions": "760x420px", "tools": ["Illustrator"], "description": "Construcción geométrica de logotipo y sistema monocromático.", "imageUrl": "./assets/placeholders/gd-identity-03.svg"}, {"id": "px-banner-01", "category": "PIXEL ART", "row": 1, "layoutRole": "banner", "mediaType": "gif", "title": "LOFT SANCTUARY // ANIMATED PIXEL SCENE", "year": "2026", "dimensions": "760x360px // GIF", "tools": ["Aseprite"], "description": "Escenario pixel art animado en bucle continuo.", "imageUrl": "./assets/gifs/px-banner.gif"}, {"id": "px-main-01", "category": "PIXEL ART", "row": 2, "layoutRole": "pixel-featured", "mediaType": "gif", "title": "PIXEL FACADE LOOP 01", "year": "2026", "dimensions": "374x374px // GIF", "tools": ["Aseprite"], "description": "Pieza principal animada en GIF alineada al bloque 3x3.", "imageUrl": "./assets/gifs/px-main-01.gif"}, {"id": "px-mini-01", "category": "PIXEL ART", "row": 2, "layoutRole": "pixel-mini", "mediaType": "gif", "title": "ANIMATED SPRITE TILE 01", "year": "2026", "dimensions": "120x120px // GIF", "tools": ["Aseprite"], "description": "Módulo sprite GIF animado #01 en cuadrícula 3x3.", "imageUrl": "./assets/gifs/px-mini-01.gif"}, {"id": "px-mini-02", "category": "PIXEL ART", "row": 2, "layoutRole": "pixel-mini", "mediaType": "gif", "title": "ANIMATED SPRITE TILE 02", "year": "2026", "dimensions": "120x120px // GIF", "tools": ["Aseprite"], "description": "Módulo sprite GIF animado #02 en cuadrícula 3x3.", "imageUrl": "./assets/gifs/px-mini-02.gif"}, {"id": "px-mini-03", "category": "PIXEL ART", "row": 2, "layoutRole": "pixel-mini", "mediaType": "gif", "title": "ANIMATED SPRITE TILE 03", "year": "2026", "dimensions": "120x120px // GIF", "tools": ["Aseprite"], "description": "Módulo sprite GIF animado #03 en cuadrícula 3x3.", "imageUrl": "./assets/gifs/px-mini-03.gif"}, {"id": "px-mini-04", "category": "PIXEL ART", "row": 2, "layoutRole": "pixel-mini", "mediaType": "gif", "title": "ANIMATED SPRITE TILE 04", "year": "2026", "dimensions": "120x120px // GIF", "tools": ["Aseprite"], "description": "Módulo sprite GIF animado #04 en cuadrícula 3x3.", "imageUrl": "./assets/gifs/px-mini-04.gif"}, {"id": "px-mini-05", "category": "PIXEL ART", "row": 2, "layoutRole": "pixel-mini", "mediaType": "gif", "title": "ANIMATED SPRITE TILE 05", "year": "2026", "dimensions": "120x120px // GIF", "tools": ["Aseprite"], "description": "Módulo sprite GIF animado #05 en cuadrícula 3x3.", "imageUrl": "./assets/gifs/px-mini-05.gif"}, {"id": "px-mini-06", "category": "PIXEL ART", "row": 2, "layoutRole": "pixel-mini", "mediaType": "gif", "title": "ANIMATED SPRITE TILE 06", "year": "2026", "dimensions": "120x120px // GIF", "tools": ["Aseprite"], "description": "Módulo sprite GIF animado #06 en cuadrícula 3x3.", "imageUrl": "./assets/gifs/px-mini-06.gif"}, {"id": "px-mini-07", "category": "PIXEL ART", "row": 2, "layoutRole": "pixel-mini", "mediaType": "gif", "title": "ANIMATED SPRITE TILE 07", "year": "2026", "dimensions": "120x120px // GIF", "tools": ["Aseprite"], "description": "Módulo sprite GIF animado #07 en cuadrícula 3x3.", "imageUrl": "./assets/gifs/px-mini-07.gif"}, {"id": "px-mini-08", "category": "PIXEL ART", "row": 2, "layoutRole": "pixel-mini", "mediaType": "gif", "title": "ANIMATED SPRITE TILE 08", "year": "2026", "dimensions": "120x120px // GIF", "tools": ["Aseprite"], "description": "Módulo sprite GIF animado #08 en cuadrícula 3x3.", "imageUrl": "./assets/gifs/px-mini-08.gif"}, {"id": "px-mini-09", "category": "PIXEL ART", "row": 2, "layoutRole": "pixel-mini", "mediaType": "gif", "title": "ANIMATED SPRITE TILE 09", "year": "2026", "dimensions": "120x120px // GIF", "tools": ["Aseprite"], "description": "Módulo sprite GIF animado #09 en cuadrícula 3x3.", "imageUrl": "./assets/gifs/px-mini-09.gif"}, {"id": "px-main-02", "category": "PIXEL ART", "row": 3, "layoutRole": "pixel-featured", "mediaType": "gif", "title": "PIXEL FACADE LOOP 02", "year": "2026", "dimensions": "374x374px // GIF", "tools": ["Aseprite"], "description": "Pieza principal animada en GIF alineada al bloque 3x3.", "imageUrl": "./assets/gifs/px-main-02.gif"}, {"id": "px-mini-10", "category": "PIXEL ART", "row": 3, "layoutRole": "pixel-mini", "mediaType": "gif", "title": "ANIMATED SPRITE TILE 10", "year": "2026", "dimensions": "120x120px // GIF", "tools": ["Aseprite"], "description": "Módulo sprite GIF animado #10 en cuadrícula 3x3.", "imageUrl": "./assets/gifs/px-mini-10.gif"}, {"id": "px-mini-11", "category": "PIXEL ART", "row": 3, "layoutRole": "pixel-mini", "mediaType": "gif", "title": "ANIMATED SPRITE TILE 11", "year": "2026", "dimensions": "120x120px // GIF", "tools": ["Aseprite"], "description": "Módulo sprite GIF animado #11 en cuadrícula 3x3.", "imageUrl": "./assets/gifs/px-mini-11.gif"}, {"id": "px-mini-12", "category": "PIXEL ART", "row": 3, "layoutRole": "pixel-mini", "mediaType": "gif", "title": "ANIMATED SPRITE TILE 12", "year": "2026", "dimensions": "120x120px // GIF", "tools": ["Aseprite"], "description": "Módulo sprite GIF animado #12 en cuadrícula 3x3.", "imageUrl": "./assets/gifs/px-mini-12.gif"}, {"id": "px-mini-13", "category": "PIXEL ART", "row": 3, "layoutRole": "pixel-mini", "mediaType": "gif", "title": "ANIMATED SPRITE TILE 13", "year": "2026", "dimensions": "120x120px // GIF", "tools": ["Aseprite"], "description": "Módulo sprite GIF animado #13 en cuadrícula 3x3.", "imageUrl": "./assets/gifs/px-mini-13.gif"}, {"id": "px-mini-14", "category": "PIXEL ART", "row": 3, "layoutRole": "pixel-mini", "mediaType": "gif", "title": "ANIMATED SPRITE TILE 14", "year": "2026", "dimensions": "120x120px // GIF", "tools": ["Aseprite"], "description": "Módulo sprite GIF animado #14 en cuadrícula 3x3.", "imageUrl": "./assets/gifs/px-mini-14.gif"}, {"id": "px-mini-15", "category": "PIXEL ART", "row": 3, "layoutRole": "pixel-mini", "mediaType": "gif", "title": "ANIMATED SPRITE TILE 15", "year": "2026", "dimensions": "120x120px // GIF", "tools": ["Aseprite"], "description": "Módulo sprite GIF animado #15 en cuadrícula 3x3.", "imageUrl": "./assets/gifs/px-mini-15.gif"}, {"id": "px-mini-16", "category": "PIXEL ART", "row": 3, "layoutRole": "pixel-mini", "mediaType": "gif", "title": "ANIMATED SPRITE TILE 16", "year": "2026", "dimensions": "120x120px // GIF", "tools": ["Aseprite"], "description": "Módulo sprite GIF animado #16 en cuadrícula 3x3.", "imageUrl": "./assets/gifs/px-mini-16.gif"}, {"id": "px-mini-17", "category": "PIXEL ART", "row": 3, "layoutRole": "pixel-mini", "mediaType": "gif", "title": "ANIMATED SPRITE TILE 17", "year": "2026", "dimensions": "120x120px // GIF", "tools": ["Aseprite"], "description": "Módulo sprite GIF animado #17 en cuadrícula 3x3.", "imageUrl": "./assets/gifs/px-mini-17.gif"}, {"id": "px-mini-18", "category": "PIXEL ART", "row": 3, "layoutRole": "pixel-mini", "mediaType": "gif", "title": "ANIMATED SPRITE TILE 18", "year": "2026", "dimensions": "120x120px // GIF", "tools": ["Aseprite"], "description": "Módulo sprite GIF animado #18 en cuadrícula 3x3.", "imageUrl": "./assets/gifs/px-mini-18.gif"}]};

class HttpClient {
  static async get(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP GET ${response.status}`);
    return response.json();
  }
}

class SiteService {
  static async getSiteConfig() {
    const url = API_CONFIG.USE_MOCK_DATA
      ? API_CONFIG.MOCK_PATHS.SITE_CONFIG
      : `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.SITE_CONFIG}`;
    try {
      return await HttpClient.get(url);
    } catch (e) {
      return FALLBACK_SITE_CONFIG;
    }
  }

  static async getLogo() {
    if (!API_CONFIG.USE_MOCK_DATA) {
      try {
        return await HttpClient.get(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.LOGO}`);
      } catch (e) { /* fallback */ }
    }
    const cfg = await this.getSiteConfig();
    return cfg.brand;
  }
}

class ProjectsService {
  static async getAllProjects() {
    const url = API_CONFIG.USE_MOCK_DATA
      ? API_CONFIG.MOCK_PATHS.PROJECTS
      : `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.PROJECTS}`;
    try {
      const data = await HttpClient.get(url);
      return Array.isArray(data.projects) ? data.projects : data;
    } catch (e) {
      return FALLBACK_PROJECTS_DATA.projects;
    }
  }

  static async getProjectsByCategory(categoryName) {
    const all = await this.getAllProjects();
    return all.filter((p) => p.category.toUpperCase() === categoryName.toUpperCase());
  }
}

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789//_-#";
function scrambleText(el, finalStr, duration = 380) {
  if (!el) return;
  const target = finalStr || el.dataset.scramble || el.textContent;
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const revealed = Math.floor(progress * target.length);
    let out = "";
    for (let i = 0; i < target.length; i++) {
      if (target[i] === " ") out += " ";
      else if (i < revealed) out += target[i];
      else out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
    }
    el.textContent = out;
    if (progress < 1) requestAnimationFrame(tick);
    else el.textContent = target;
  }
  requestAnimationFrame(tick);
}

function bindScrambleTriggers(root = document) {
  root.querySelectorAll("[data-scramble]").forEach((el) => {
    el.addEventListener("mouseenter", () => scrambleText(el, el.dataset.scramble, 320));
  });
}

function initAmbientBackground(canvasId = "ambient-bg-canvas") {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w = 0, h = 0, t = 0;
  const mouse = { x: -1000, y: -1000 };

  const nodes = Array.from({ length: 42 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 2.2 + 1.0,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
    alpha: Math.random() * 0.22 + 0.10
  }));

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  resize();

  function render() {
    t += 0.016;
    ctx.clearRect(0, 0, w, h);

    const lines = 14;
    const stepY = h / (lines + 1);
    ctx.lineWidth = 1.25;
    for (let i = 1; i <= lines; i++) {
      const baseY = i * stepY;
      ctx.beginPath();
      ctx.strokeStyle = `rgba(10, 10, 10, ${0.08 + (i % 3) * 0.025})`;
      for (let x = 0; x <= w; x += 24) {
        const w1 = Math.sin(x * 0.0032 + t * 0.55 + i * 0.6) * 24;
        const w2 = Math.cos(x * 0.0065 - t * 0.38 + i) * 12;
        const dx = x - mouse.x;
        const dy = baseY - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const pull = dist < 240 ? (1 - dist / 240) * 18 : 0;
        const y = baseY + w1 + w2 + pull;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    for (let i = 0; i < nodes.length; i++) {
      const p = nodes[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = w;
      if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h;
      if (p.y > h) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(10, 10, 10, ${p.alpha})`;
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const q = nodes[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 135) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(10, 10, 10, ${(1 - d / 135) * 0.12})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(render);
  }
  render();
}

async function renderNavbar(activePage = "home") {
  const container = document.getElementById("global-navbar");
  if (!container) return;
  const brand = await SiteService.getLogo();
  const logoHtml = brand.logoSvg
    ? brand.logoSvg
    : `<img src="${brand.logoUrl}" alt="${brand.name}" class="brand-logo-svg" />`;

  container.innerHTML = `
    <div class="navbar-inner">
      <a href="index.html" class="brand-link">
        ${logoHtml}
        <span>${brand.name}</span>
      </a>
      <nav class="nav-links" aria-label="Navegación principal">
        <a href="index.html" class="nav-link ${activePage === "home" ? "active" : ""}">HOME</a>
        <a href="about.html" class="nav-link ${activePage === "about" ? "active" : ""}">ABOUT ME</a>
        <a href="contact.html" class="nav-link ${activePage === "contact" ? "active" : ""}">CONTACT</a>
      </nav>
    </div>
  `;
}

async function renderFooter() {
  const container = document.getElementById("global-footer");
  if (!container) return;
  const cfg = await SiteService.getSiteConfig();
  const socials = (cfg.socials || [])
    .map((s) => `<a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.label}</a>`)
    .join("");
  container.innerHTML = `
    <div class="footer-inner">
      <span>&copy; ${new Date().getFullYear()} ${cfg.brand.name}</span>
      <div class="footer-socials">${socials}</div>
    </div>
  `;
}

/**
 * Renders:
 * - MOTION GRAPHICS (mediaType === 'video'): video preview + play icon
 * - PIXEL ART (mediaType === 'gif' or image): crisp animated GIFs (no video play icon)
 * - 3D ART / 2D ART / GRAPHIC DESIGN: static images (no video play icon)
 */
function createProjectCard(project, onSelect, extraClass = "") {
  const card = document.createElement("article");
  card.className = `project-card ${extraClass}`.trim();
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `Ver ${project.title}`);

  const categoryUpper = project.category.toUpperCase();
  const isPixel = categoryUpper === "PIXEL ART";
  const isMotionVideo = categoryUpper === "MOTION GRAPHICS" && project.mediaType === "video";

  let mediaContentHtml = "";

  if (isMotionVideo && project.videoType === "mp4" && project.videoUrl) {
    mediaContentHtml = `
      <video
        class="project-video-preview"
        src="${project.videoUrl}"
        poster="${project.posterUrl || project.imageUrl}"
        muted
        loop
        playsinline
        preload="metadata"
      ></video>
      <span class="play-indicator" aria-hidden="true">&#9654;</span>
      <span class="video-badge-tag">VIDEO</span>
    `;
  } else if (isMotionVideo) {
    mediaContentHtml = `
      <img
        src="${project.posterUrl || project.imageUrl}"
        alt="${project.title}"
        class="project-image"
      />
      <span class="play-indicator" aria-hidden="true">&#9654;</span>
      <span class="video-badge-tag">${(project.videoType || "VIDEO").toUpperCase()}</span>
    `;
  } else {
    mediaContentHtml = `
      <img
        src="${project.imageUrl}"
        alt="${project.title}"
        class="project-image ${isPixel ? "pixel-crisp" : ""}"
      />
    `;
  }

  card.innerHTML = `<div class="project-media-wrap">${mediaContentHtml}</div>`;

  if (isMotionVideo && project.videoType === "mp4") {
    const videoEl = card.querySelector("video");
    if (videoEl) {
      card.addEventListener("mouseenter", () => {
        videoEl.play().catch(() => {});
      });
      card.addEventListener("mouseleave", () => {
        videoEl.pause();
        videoEl.currentTime = 0;
      });
    }
  }

  const openFn = () => onSelect(project);
  card.addEventListener("click", openFn);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openFn();
    }
  });
  return card;
}

class LightboxModal {
  constructor(id = "project-modal") {
    this.modal = document.getElementById(id);
    if (!this.modal) return;
    this.modal.addEventListener("click", (e) => {
      if (e.target === this.modal) this.close();
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.modal.classList.contains("open")) this.close();
    });
  }

  open(project) {
    if (!this.modal) return;
    const categoryUpper = project.category.toUpperCase();
    const isPixel = categoryUpper === "PIXEL ART";
    const isMotionVideo = categoryUpper === "MOTION GRAPHICS" && project.mediaType === "video";
    const tools = Array.isArray(project.tools) ? project.tools.join(" / ") : "";

    let viewerHtml = "";
    if (isMotionVideo && project.videoType === "mp4" && project.videoUrl) {
      viewerHtml = `
        <video
          src="${project.videoUrl}"
          poster="${project.posterUrl || project.imageUrl}"
          class="modal-artwork"
          controls
          autoplay
          loop
          playsinline
        ></video>
      `;
    } else if (isMotionVideo && (project.videoType === "youtube" || project.videoType === "vimeo") && project.videoUrl) {
      viewerHtml = `
        <div class="modal-video-embed-wrap">
          <iframe
            src="${project.videoUrl}"
            title="${project.title}"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
      `;
    } else {
      viewerHtml = `
        <img src="${project.imageUrl}" alt="${project.title}" class="modal-artwork ${isPixel ? "pixel-crisp" : ""}" />
      `;
    }

    this.modal.innerHTML = `
      <div class="modal-dialog">
        <div class="modal-topbar">
          <span>[${project.category} // ${project.year}]</span>
          <button type="button" class="modal-close" id="modal-close-btn">CLOSE [ESC]</button>
        </div>
        <div class="modal-body">
          ${viewerHtml}
          <div class="modal-details">
            <div>
              <h2 class="modal-title">${project.title}</h2>
              <p class="modal-desc">${project.description || ""}</p>
            </div>
            <div class="modal-specs">
              <div>SPECS: ${project.dimensions || "INTRINSIC"}</div>
              <div>TOOLS: ${tools}</div>
            </div>
          </div>
        </div>
      </div>
    `;
    this.modal.classList.add("open");
    this.modal.setAttribute("aria-hidden", "false");
    document.getElementById("modal-close-btn").addEventListener("click", () => this.close());
  }

  close() {
    if (!this.modal) return;
    this.modal.querySelectorAll("video").forEach((v) => v.pause());
    this.modal.querySelectorAll("iframe").forEach((f) => { f.src = ""; });
    this.modal.classList.remove("open");
    this.modal.setAttribute("aria-hidden", "true");
  }
}
