(() => {
  "use strict";

  const CATEGORY_ALIASES = new Map([
    ["all", "all"],
    ["todos", "all"],
    ["todo", "all"],
    ["todas", "all"],
    ["security", "security"],
    ["seguridad", "security"],
    ["cifrado", "security"],
    ["seguridad & cifrado", "security"],
    ["seguridad y cifrado", "security"],
    ["seguridad/cifrado", "security"],
    ["desktop", "desktop"],
    ["desktop & os", "desktop"],
    ["desktop y os", "desktop"],
    ["desktop app", "desktop"],
    ["desktop apps", "desktop"],
    ["escritorio", "desktop"],
    ["windows", "desktop"],
    ["os", "desktop"],
    ["web", "web"],
    ["web & media", "web"],
    ["web y media", "web"],
    ["web & browsers", "web"],
    ["web and browsers", "web"],
    ["web browsers", "web"],
    ["browser", "web"],
    ["browsers", "web"],
    ["navegador", "web"],
    ["navegadores", "web"],
    ["media", "web"],
    ["multimedia", "web"],
    ["utilities", "utilities"],
    ["utility", "utilities"],
    ["utilidad", "utilities"],
    ["utilidades", "utilities"],
    ["tool", "utilities"],
    ["tools", "utilities"],
  ]);

  const PROJECTS = {
    "zarage-notes": {
      title: "ZarageNotes",
      category: "Seguridad & Cifrado",
      tagline: "Notas y secretos de conocimiento cero.",
      stack: ["Rust", "Tauri", "TypeScript", "XChaCha20-Poly1305", "Argon2id", "Windows", "Android"],
      summary:
        "Bloc de notas y gestor de secretos zero-knowledge en Tauri (Rust + TS) para Windows y Android. Bóveda local, sincronización con Google Drive y desbloqueo rápido (PIN/patrón/biometría).",
      architecture:
        "Cifrado: XChaCha20-Poly1305 (AEAD, nonce 24 bytes, clave 256 bits, AAD). Derivación de claves: Argon2id (64 MiB, 3 iteraciones, 4 hilos, salt 16 bytes) para KEK/DEK. Recuperación: SHA-256 + Crockford Base32. Vinculación QR con X25519. Almacén seguro: DPAPI en Windows.",
      points: [
        "Bóveda local con cifrado de conocimiento cero: solo tú puedes abrir tus datos.",
        "Sincronización con Google Drive sin entregar texto plano ni claves.",
        "Desbloqueo rápido con PIN, patrón o biometría.",
        "Vinculación de dispositivos mediante QR con intercambio X25519 y DPAPI en Windows.",
      ],
    },
    "zarage-elesi": {
      title: "ZarageElesi",
      category: "Utilidades",
      tagline: "Plataforma de firmas digitales multiparte.",
      stack: ["Rust", "Tauri", "PDF", "Firmas digitales"],
      summary:
        "Plataforma de firmas digitales multiparte para subir documentos, posicionar firmas, enviar enlaces individuales por firmante y consolidar un único PDF firmado.",
      architecture:
        "Flujo multiparte con carga del documento, posicionamiento de campos de firma, envío de enlaces individuales por firmante y consolidación final en un único PDF firmado.",
      points: [
        "Sube el documento y define visualmente cada campo de firma.",
        "Cada firmante recibe un enlace individual para firmar a su ritmo.",
        "Al completarse todas las firmas se consolida un único PDF final.",
      ],
    },
    "zarage-datalinker": {
      title: "ZarageDatalinker",
      category: "Desktop & OS",
      tagline: "Mueve carpetas sin romper rutas.",
      stack: ["PowerShell", "WPF", "mklink /J", "Windows"],
      summary:
        "Herramienta PowerShell (WPF) con interfaz negro y dorado que mueve carpetas pesadas a otro disco y deja un enlace de unión (mklink /J) transparente para los programas.",
      architecture:
        "Interfaz WPF en PowerShell con tema negro y dorado. Traslada carpetas pesadas a otro disco y crea un enlace de unión con mklink /J en la ruta original para conservar la compatibilidad de las aplicaciones.",
      points: [
        "Mueve carpetas pesadas a otro disco sin reinstalar programas.",
        "Crea el enlace de unión mklink /J en la ubicación original.",
        "Interfaz WPF cómoda con estética negro y dorado.",
      ],
    },
    "zarage-yt": {
      title: "ZarageYT",
      category: "Web & Media",
      tagline: "Descargas en cualquier calidad.",
      stack: ["yt-dlp", "FFmpeg", "MP4", "MP3", "Web"],
      summary:
        "Gestor multimedia basado en yt-dlp con interfaz negro/dorado para descargar videos en cualquier calidad (MP4) o audio (MP3) con metadatos, miniaturas y subtítulos.",
      architecture:
        "Interfaz negro/dorado construida sobre yt-dlp y FFmpeg. Resuelve descargas de videos de YouTube y otras plataformas en cualquier calidad (MP4) o extrae audio (MP3) con metadatos, miniaturas y subtítulos.",
      points: [
        "Descarga videos en cualquier calidad disponible, incluido MP4.",
        "Extrae audio en MP3 con metadatos, portada y miniaturas.",
        "Incluye subtítulos cuando la plataforma los ofrece.",
      ],
    },
    "zarage-calendar": {
      title: "ZarageCalendar",
      category: "Desktop & OS",
      tagline: "Tu tiempo, organizado y cifrado.",
      stack: ["Rust", "Tauri", "SQLite", "Google Drive", "Multiplataforma"],
      summary:
        "Calendario multiplataforma en Rust y Tauri con grupos temáticos, vistas rápidas, temas oscuros personalizables y sincronización cifrada en Google Drive.",
      architecture:
        "Aplicación multiplataforma en Rust y Tauri con almacenamiento local, grupos temáticos, vistas rápidas, temas oscuros personalizables y sincronización cifrada con Google Drive.",
      points: [
        "Grupos temáticos y vistas rápidas para organizar tu agenda.",
        "Temas oscuros personalizables y rendimiento nativo con Rust + Tauri.",
        "Sincronización cifrada en Google Drive entre equipos.",
      ],
    },
    "zarage-webbrowser": {
      title: "ZarageWebBrowser",
      category: "Web & Media",
      tagline: "Navegar sin anuncios ni rastro.",
      stack: ["Rust", "WebView", "adblock-rust", "Privacidad"],
      summary:
        "Navegador personalizado en Rust con bloqueo de anuncios integrado (adblock-rust), módulos de control de medios, menús contextuales y esquinas redondeadas.",
      architecture:
        "Navegador construido en Rust con adblock-rust integrado, módulos de control de medios, menús contextuales propios y una capa visual con esquinas redondeadas.",
      points: [
        "Bloqueo de anuncios integrado con adblock-rust.",
        "Módulos de control de medios y menús contextuales personalizados.",
        "Interfaz limpia con esquinas redondeadas y base nativa en Rust.",
      ],
    },
    "zarage-pdf": {
      title: "ZaragePDF",
      category: "Desktop & OS",
      tagline: "Documentos listos, sin salir del equipo.",
      stack: ["Rust", "Tauri", "PDF", "Word"],
      summary:
        "Utilidad en Rust y Tauri para convertir Word a PDF y comprimir lotes de hasta 20 PDFs en archivos individuales, con interfaz negro/dorado y opción verde militar.",
      architecture:
        "Utilidad de escritorio en Rust y Tauri para conversión de Word a PDF y compresión por lotes de hasta 20 PDFs en archivos individuales, con tema negro/dorado y opción verde militar.",
      points: [
        "Convierte documentos Word a PDF con lote por lotes.",
        "Comprime hasta 20 PDFs a la vez generando archivos individuales.",
        "Interfaz negro/dorado con opción de tema verde militar.",
      ],
    },
    "zarage-installer": {
      title: "ZarageInstaller",
      category: "Desktop & OS",
      tagline: "Despliegue ordenado para cada app.",
      stack: ["PowerShell", "Rust", "Windows", "Deploy"],
      summary:
        "Empaquetador y flujo de despliegue/instalación para distribuciones de escritorio del ecosistema Zarage.",
      architecture:
        "Empaquetador y flujo de despliegue/instalación para distribuciones de escritorio del ecosistema Zarage, con pasos guiados y preparación del entorno en Windows.",
      points: [
        "Empaqueta las aplicaciones de escritorio del ecosistema Zarage.",
        "Guía el despliegue e instalación paso a paso.",
        "Prepara el entorno de Windows para una instalación limpia.",
      ],
    },
    "socio-heart-link": {
      title: "Socio Heart Link",
      category: "Web & Media",
      tagline: "Conexiones que cobran vida en la web.",
      stack: ["Web", "Lovable", "Responsive"],
      summary:
        "Aplicación web publicada en Lovable para conectar personas y compartir información desde cualquier navegador, sin instalaciones.",
      architecture:
        "Aplicación web desplegada en Lovable y accesible mediante navegador; interfaz responsive y sin dependencia de instalación local.",
      points: [
        "Acceso directo desde cualquier navegador.",
        "Interfaz adaptable a escritorio y móvil.",
        "Desplegada y lista para usar en Lovable.",
      ],
      url: "https://socio-heart-link.lovable.app",
      urlLabel: "Visitar Socio Heart Link",
    },
  };

  const PROJECT_LOOKUP = new Map(
    Object.keys(PROJECTS).map((key) => [key.replace(/[\s_-]+/g, ""), key])
  );

  function normalizeProjectId(value) {
    const raw = String(value ?? "").trim().toLowerCase();
    if (!raw) return "";
    if (PROJECTS[raw]) return raw;
    const compact = raw.replace(/[\s_-]+/g, "");
    return PROJECT_LOOKUP.get(compact) || raw;
  }

  function normalizeCategory(value) {
    const normalized = String(value ?? "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ");
    return CATEGORY_ALIASES.get(normalized) || normalized;
  }

  function getCategoryTokens(value) {
    const raw = String(value ?? "").trim().toLowerCase();
    const tokens = new Set();
    if (!raw) return tokens;
    tokens.add(normalizeCategory(raw));
    raw
      .split(/[\s,/&+]+/)
      .filter(Boolean)
      .forEach((token) => tokens.add(normalizeCategory(token)));
    return tokens;
  }

  function matchesCategory(category, filter) {
    if (filter === "all") return true;
    return getCategoryTokens(category).has(filter);
  }

  function isElement(node) {
    return node instanceof Element;
  }

  function setupNav() {
    const toggle = document.querySelector(".nav-toggle");
    if (!isElement(toggle)) return;

    const controls = toggle.getAttribute("aria-controls");
    const links = controls ? document.getElementById(controls) : document.querySelector(".nav-links");
    if (!isElement(links)) return;

    const setOpen = (open, restoreFocus = false) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar menú de navegación" : "Abrir menú de navegación");
      links.classList.toggle("is-open", open);
      if (!open && restoreFocus && typeof toggle.focus === "function") {
        toggle.focus({ preventScroll: true });
      }
    };

    toggle.addEventListener("click", () => {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    links.addEventListener("click", (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (target && target.closest("a")) setOpen(false);
    });

    document.addEventListener("click", (event) => {
      if (toggle.getAttribute("aria-expanded") !== "true") return;
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (!links.contains(target) && !toggle.contains(target)) setOpen(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || toggle.getAttribute("aria-expanded") !== "true") return;
      setOpen(false, true);
    });

    if (typeof window.matchMedia === "function") {
      const desktopQuery = window.matchMedia("(min-width: 861px)");
      const handleBreakpoint = (event) => {
        if (event.matches) setOpen(false);
      };
      if (typeof desktopQuery.addEventListener === "function") {
        desktopQuery.addEventListener("change", handleBreakpoint);
      } else if (typeof desktopQuery.addListener === "function") {
        desktopQuery.addListener(handleBreakpoint);
      }
    }
  }

  function setupNavbarScroll() {
    const navbar = document.querySelector(".navbar");
    if (!isElement(navbar)) return;

    let ticking = false;
    const update = () => {
      navbar.classList.toggle("is-scrolled", window.scrollY > 12);
      ticking = false;
    };
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", handleScroll, { passive: true });
  }

  function setupSpotlight() {
    const supportsFinePointer =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!supportsFinePointer) return;

    const cards = Array.from(document.querySelectorAll(".glass-card")).filter(isElement);
    if (!cards.length) return;

    cards.forEach((card) => {
      let rect = card.getBoundingClientRect();
      let frame = 0;
      let pointerX = 0;
      let pointerY = 0;

      const measure = () => {
        rect = card.getBoundingClientRect();
      };

      const apply = () => {
        frame = 0;
        if (!rect.width || !rect.height) return;
        card.style.setProperty("--mouse-x", `${pointerX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${pointerY - rect.top}px`);
      };

      const handleMove = (event) => {
        pointerX = event.clientX;
        pointerY = event.clientY;
        if (frame) return;
        frame = window.requestAnimationFrame(apply);
      };

      card.addEventListener(
        "pointerenter",
        (event) => {
          measure();
          handleMove(event);
        },
        { passive: true }
      );
      card.addEventListener("pointermove", handleMove, { passive: true });
      card.addEventListener("pointerleave", () => {
        if (frame) {
          window.cancelAnimationFrame(frame);
          frame = 0;
        }
        card.style.removeProperty("--mouse-x");
        card.style.removeProperty("--mouse-y");
      });
      window.addEventListener("resize", measure, { passive: true });
    });
  }

  function setupReveal() {
    const elements = Array.from(document.querySelectorAll(".reveal, [data-reveal]")).filter(isElement);
    if (!elements.length) return;

    const reduceMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobileOrTouch =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(max-width: 768px), (hover: none)").matches;

    if (reduceMotion || mobileOrTouch || !("IntersectionObserver" in window)) {
      elements.forEach((element) => {
        element.classList.add("is-visible");
        element.style.removeProperty("--reveal-delay");
        element.style.willChange = "auto";
      });
      return;
    }

    const cleanup = (element) => {
      const handleEnd = (event) => {
        if (event.target !== element) return;
        element.removeEventListener("transitionend", handleEnd);
        element.style.removeProperty("--reveal-delay");
        element.style.willChange = "auto";
      };
      element.addEventListener("transitionend", handleEnd);
    };

    elements.forEach((element, index) => {
      if (!element.style.getPropertyValue("--reveal-delay")) {
        element.style.setProperty("--reveal-delay", `${Math.min(index * 55, 330)}ms`);
      }
      cleanup(element);
    });

    const observer = new IntersectionObserver(
      (entries, instance) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || !isElement(entry.target)) return;
          entry.target.classList.add("is-visible");
          instance.unobserve(entry.target);
        });
      },
      { threshold: 0.02, rootMargin: "0px 0px -20px 0px" }
    );

    elements.forEach((element) => observer.observe(element));
  }

  function setupFilters() {
    const buttons = Array.from(document.querySelectorAll("[data-filter]")).filter(isElement);
    if (!buttons.length) return;

    const grid = document.getElementById("projects-grid");
    let cards = isElement(grid)
      ? Array.from(grid.querySelectorAll("[data-category]")).filter(isElement)
      : Array.from(document.querySelectorAll("[data-category]")).filter(isElement);
    if (!cards.length) return;

    const emptyState = document.getElementById("projects-empty");
    if (isElement(grid)) {
      buttons.forEach((button) => {
        if (!button.hasAttribute("aria-controls")) button.setAttribute("aria-controls", grid.id);
      });
    }

    const activate = (rawFilter, activeButton) => {
      const filter = normalizeCategory(rawFilter || "all") || "all";

      buttons.forEach((button) => {
        const isActive = button === activeButton;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
        if (button.classList.contains("btn--primary") || button.classList.contains("btn--ghost")) {
          button.classList.toggle("btn--primary", isActive);
          button.classList.toggle("btn--ghost", !isActive);
        }
      });

      let visibleCount = 0;
      cards.forEach((card) => {
        const show = matchesCategory(card.getAttribute("data-category"), filter);
        card.hidden = !show;
        if (show) visibleCount += 1;
      });

      if (isElement(emptyState)) emptyState.hidden = cards.length === 0 || visibleCount > 0;
    };

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        activate(button.getAttribute("data-filter") || "all", button);
      });
    });

    const initialButton =
      buttons.find(
        (button) =>
          button.classList.contains("is-active") || button.getAttribute("aria-pressed") === "true"
      ) || buttons[0];
    activate(initialButton.getAttribute("data-filter") || "all", initialButton);
  }

  function setModalText(modal, selector, text) {
    const element = modal.querySelector(selector);
    if (!isElement(element)) return null;
    element.textContent = text || "";
    element.hidden = !text;
    return element;
  }

  function ensurePointsList(modal) {
    const content = modal.querySelector("#modal-content, .modal__content");
    if (!isElement(content)) return null;

    let list = content.querySelector("#modal-points, [data-modal-points]");
    if (isElement(list)) return list;

    const section = document.createElement("div");
    section.className = "modal__section";
    const heading = document.createElement("h3");
    heading.className = "modal__section-title";
    heading.textContent = "Puntos clave";
    list = document.createElement("ul");
    list.id = "modal-points";
    list.className = "modal__points";
    section.append(heading, list);

    const description = content.querySelector("#modal-description, [data-modal-description]");
    if (isElement(description)) {
      description.insertAdjacentElement("afterend", section);
    } else {
      content.append(section);
    }
    return list;
  }

  function ensureExternalLink(modal) {
    const footer = modal.querySelector(".modal__footer");
    if (!isElement(footer)) return null;

    let link = footer.querySelector("#modal-external-link, [data-modal-external-link]");
    if (isElement(link)) return link;

    link = document.createElement("a");
    link.id = "modal-external-link";
    link.setAttribute("data-modal-external-link", "");
    link.className = "btn btn--ghost";
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    const contactLink = footer.querySelector("#modal-link, [data-modal-link]");
    if (isElement(contactLink) && contactLink.parentElement === footer) {
      footer.insertBefore(link, contactLink);
    } else {
      footer.append(link);
    }
    return link;
  }

  function populateModal(modal, data, projectId) {
    if (!isElement(modal)) return;
    modal.dataset.project = projectId;

    setModalText(modal, "#modal-eyebrow, [data-modal-category]", data.category);
    setModalText(modal, "#modal-title, [data-modal-title]", data.title);
    setModalText(modal, "#modal-subtitle, [data-modal-tagline]", data.tagline);

    const description = modal.querySelector("#modal-description, [data-modal-description]");
    if (isElement(description)) {
      description.textContent = data.summary || "";
      description.hidden = !data.summary;
    }

    const architectureText = modal.querySelector("#modal-architecture, [data-modal-architecture]");
    const architectureSection =
      modal.querySelector("#modal-architecture-section, [data-modal-architecture-section]") ||
      (isElement(architectureText) ? architectureText.closest(".modal__section") : null);
    const hasArchitecture = Boolean(data.architecture && String(data.architecture).trim());
    if (isElement(architectureText)) {
      architectureText.textContent = hasArchitecture ? String(data.architecture).trim() : "";
      architectureText.hidden = !hasArchitecture;
    }
    if (isElement(architectureSection)) architectureSection.hidden = !hasArchitecture;

    const tags = modal.querySelector("#modal-tags, [data-modal-stack]");
    if (isElement(tags)) {
      const stack = (Array.isArray(data.stack) ? data.stack : []).filter(Boolean);
      tags.replaceChildren(
        ...stack.map((item) => {
          const tag = document.createElement("span");
          tag.className = "tech-tag";
          tag.textContent = item;
          return tag;
        })
      );
      tags.hidden = stack.length === 0;
    }

    const meta = modal.querySelector("#modal-meta, [data-modal-meta]");
    if (isElement(meta)) {
      const parts = [];
      if (data.category) parts.push(`Categoría: ${data.category}`);
      if (Array.isArray(data.stack) && data.stack.length) parts.push(`Stack: ${data.stack.join(" + ")}`);
      meta.replaceChildren(
        ...parts.map((text) => {
          const item = document.createElement("span");
          item.textContent = text;
          return item;
        })
      );
      meta.hidden = parts.length === 0;
    }

    const points = ensurePointsList(modal);
    if (isElement(points)) {
      const section = points.closest(".modal__section");
      const items = (Array.isArray(data.points) ? data.points : []).filter(Boolean);
      points.replaceChildren(
        ...items.map((point) => {
          const item = document.createElement("li");
          item.className = "modal__point";
          item.textContent = point;
          return item;
        })
      );
      points.hidden = items.length === 0;
      if (isElement(section)) section.hidden = items.length === 0;
    }

    const externalUrl = typeof data.url === "string" ? data.url.trim() : "";
    let externalLink = modal.querySelector("#modal-external-link, [data-modal-external-link]");
    if (externalUrl) {
      externalLink = ensureExternalLink(modal);
      if (isElement(externalLink)) {
        externalLink.href = externalUrl;
        externalLink.hidden = false;
        externalLink.textContent = data.urlLabel || "Visitar sitio";
        externalLink.setAttribute("aria-label", data.urlLabel || `Abrir ${data.title || "proyecto"} en una nueva pestaña`);
      }
    } else if (isElement(externalLink)) {
      externalLink.hidden = true;
      externalLink.removeAttribute("href");
    }

    const link = modal.querySelector("#modal-link, [data-modal-link]");
    if (isElement(link)) {
      const inViews = /\/vistas\/?/i.test(window.location.pathname);
      link.setAttribute("href", inViews ? "../index.html#contacto" : "#contacto");
    }
  }

  function setupModal() {
    const modals = Array.from(document.querySelectorAll(".modal")).filter(isElement);
    if (!modals.length) return;

    const returnFocusTargets = new WeakMap();
    const closeTimers = new WeakMap();
    let activeModal = null;

    document.querySelectorAll(".card[data-project], .project-card[data-project]").forEach((card) => {
      if (isElement(card)) card.classList.add("card--interactive");
    });

    const getFocusableElements = (root) => {
      if (!isElement(root)) return [];
      return Array.from(
        root.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter(
        (element) =>
          isElement(element) &&
          !element.hidden &&
          element.getAttribute("aria-hidden") !== "true" &&
          element.getClientRects().length > 0
      );
    };

    const findProjectCard = (projectId, trigger) => {
      const canonicalId = normalizeProjectId(projectId);
      const byId = document.getElementById(canonicalId) || document.getElementById(projectId);
      if (isElement(byId) && byId.matches("[data-project]")) return byId;
      return (
        Array.from(document.querySelectorAll("[data-project]")).find((element) => {
          if (!isElement(element) || element === trigger) return false;
          return normalizeProjectId(element.getAttribute("data-project")) === canonicalId;
        }) || null
      );
    };

    const getProjectData = (projectId, trigger) => {
      const canonicalId = normalizeProjectId(projectId);
      if (PROJECTS[canonicalId]) return PROJECTS[canonicalId];

      const card = findProjectCard(projectId, trigger);
      const titleFromCard = isElement(card) ? card.querySelector(".card__title") : null;
      const categoryFromCard = isElement(card) ? card.querySelector(".card__badge") : null;
      const summaryFromCard = isElement(card) ? card.querySelector(".card__text") : null;
      const stack = isElement(card)
        ? Array.from(card.querySelectorAll(".tech-tag"))
            .map((tag) => tag.textContent.trim())
            .filter(Boolean)
        : [];
      const fallbackTitle = String(canonicalId || "Proyecto")
        .replace(/[-_]+/g, " ")
        .replace(/\b\w/g, (character) => character.toUpperCase());

      return {
        title: (isElement(titleFromCard) && titleFromCard.textContent.trim()) || fallbackTitle,
        category: (isElement(categoryFromCard) && categoryFromCard.textContent.trim()) || "Proyecto",
        tagline: "",
        stack,
        summary: (isElement(summaryFromCard) && summaryFromCard.textContent.trim()) || "",
        architecture: (isElement(card) && card.getAttribute("data-architecture")) || "",
        points: [],
      };
    };

    const cancelPendingClose = (modal) => {
      if (!isElement(modal)) return;
      const timer = closeTimers.get(modal);
      if (!timer) return;
      window.clearTimeout(timer);
      closeTimers.delete(modal);
    };

    const closeModal = (modal = activeModal) => {
      if (!isElement(modal) || modal.hidden) return;

      cancelPendingClose(modal);
      modal.classList.remove("is-visible", "is-open");
      modal.setAttribute("aria-hidden", "true");
      if (activeModal === modal) activeModal = null;
      if (!document.querySelector(".modal.is-visible, .modal.is-open")) {
        document.body.classList.remove("modal-open");
      }

      const focusTarget = returnFocusTargets.get(modal);
      const timer = window.setTimeout(() => {
        closeTimers.delete(modal);
        if (modal.classList.contains("is-visible") || modal.classList.contains("is-open")) return;
        modal.hidden = true;
        modal.removeAttribute("aria-hidden");
      }, 320);
      closeTimers.set(modal, timer);

      if (isElement(focusTarget) && focusTarget.isConnected) {
        window.requestAnimationFrame(() => focusTarget.focus({ preventScroll: true }));
      }
    };

    const openModal = (modal, projectId, trigger) => {
      if (!isElement(modal)) return;
      if (activeModal && activeModal !== modal) closeModal(activeModal);
      cancelPendingClose(modal);

      const canonicalId = normalizeProjectId(projectId);
      const data = getProjectData(canonicalId, trigger);
      populateModal(modal, data, canonicalId);

      const focusSource =
        isElement(trigger) && trigger.matches("button, a[href], [tabindex]")
          ? trigger
          : isElement(trigger)
            ? trigger.querySelector("[data-open-modal], button, a[href]")
            : null;
      const fallbackFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      returnFocusTargets.set(modal, isElement(focusSource) ? focusSource : fallbackFocus);

      modal.hidden = false;
      modal.removeAttribute("aria-hidden");
      document.body.classList.add("modal-open");
      activeModal = modal;

      void modal.offsetWidth;
      modal.classList.add("is-visible");

      window.setTimeout(() => {
        if (activeModal !== modal) return;
        const dialog = modal.querySelector(".modal__dialog, [role='document']");
        const focusable = isElement(dialog) ? getFocusableElements(dialog) : [];
        const initialFocus =
          modal.querySelector(".modal__close, #modal-close, button[data-modal-close]") ||
          focusable[0] ||
          dialog;
        if (isElement(initialFocus) && typeof initialFocus.focus === "function") {
          initialFocus.focus({ preventScroll: true });
        }
      }, 80);
    };

    document.addEventListener("click", (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;

      const closer = target.closest("[data-modal-close]");
      if (closer) {
        const modal = closer.closest(".modal");
        if (isElement(modal)) closeModal(modal);
        return;
      }

      const openModalElement = document.querySelector(".modal.is-visible, .modal.is-open");
      if (isElement(openModalElement)) {
        const dialog = openModalElement.querySelector(".modal__dialog, [role='document']");
        if (!isElement(dialog) || !dialog.contains(target)) {
          closeModal(openModalElement);
          return;
        }
      }

      const opener = target.closest("[data-open-modal], [data-project]");
      if (!isElement(opener)) return;

      const interactive = target.closest("a, button, input, textarea, select, label, summary");
      if (isElement(interactive) && !interactive.matches("[data-open-modal], [data-project]")) return;

      const explicitTrigger = opener.matches("[data-open-modal], button, a[href]");
      const selection = window.getSelection ? String(window.getSelection()).trim() : "";
      if (!explicitTrigger && selection) return;

      const projectId = (
        opener.getAttribute("data-project") ||
        (isElement(opener.closest("[data-project]")) &&
          opener.closest("[data-project]").getAttribute("data-project")) ||
        ""
      )
        .trim()
        .toLowerCase();
      if (!projectId) return;

      const modalId = (opener.getAttribute("data-open-modal") || "").trim();
      const modal =
        (modalId && document.getElementById(modalId)) ||
        opener.closest(".modal") ||
        document.getElementById("project-modal");
      if (!isElement(modal)) return;

      event.preventDefault();
      openModal(modal, projectId, opener);
    });

    document.addEventListener("keydown", (event) => {
      const modal = activeModal;
      if (!isElement(modal)) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeModal(modal);
        return;
      }

      if (event.key !== "Tab") return;
      const dialog = modal.querySelector(".modal__dialog, [role='document']");
      if (!isElement(dialog)) return;

      const focusable = getFocusableElements(dialog);
      if (!focusable.length) {
        event.preventDefault();
        if (typeof dialog.focus === "function") dialog.focus({ preventScroll: true });
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement;
      const outside = !dialog.contains(current) || current === null || current === dialog;

      if (event.shiftKey) {
        if (outside || current === first) {
          event.preventDefault();
          last.focus();
        }
      } else if (outside || current === last) {
        event.preventDefault();
        first.focus();
      }
    });

    document.addEventListener("focusin", (event) => {
      if (!isElement(activeModal)) return;
      const target = event.target;
      if (!(target instanceof Node) || activeModal.contains(target)) return;

      const dialog = activeModal.querySelector(".modal__dialog, [role='document']");
      const focusable = isElement(dialog) ? getFocusableElements(dialog) : [];
      const fallback = focusable[0] || dialog;
      if (isElement(fallback) && typeof fallback.focus === "function") {
        fallback.focus({ preventScroll: true });
      }
    });
  }

  async function copyToClipboard(text) {
    if (
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === "function" &&
      window.isSecureContext
    ) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        return fallbackCopy(text);
      }
    }
    return fallbackCopy(text);
  }

  function fallbackCopy(text) {
    const textarea = document.createElement("textarea");
    const activeElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.setAttribute("aria-hidden", "true");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "-9999px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus({ preventScroll: true });
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);

    let succeeded = false;
    try {
      succeeded = document.execCommand("copy");
    } catch {
      succeeded = false;
    }

    textarea.remove();
    if (isElement(activeElement) && activeElement.isConnected) activeElement.focus({ preventScroll: true });
    return succeeded;
  }

  function setupCopyButtons() {
    const buttons = Array.from(document.querySelectorAll("[data-copy]")).filter(isElement);
    if (!buttons.length) return;

    const status = document.getElementById("copy-status");
    const announce = (message) => {
      if (!isElement(status)) return;
      status.textContent = "";
      window.requestAnimationFrame(() => {
        status.textContent = message;
      });
    };

    buttons.forEach((button) => {
      if (!isElement(button)) return;
      const originalMarkup = button.innerHTML;
      let resetTimer = null;

      const showFeedback = (message, state) => {
        if (resetTimer) window.clearTimeout(resetTimer);
        button.textContent = message;
        button.classList.toggle("is-copied", state === "copied");
        button.classList.toggle("is-copy-error", state === "error");
        resetTimer = window.setTimeout(() => {
          button.innerHTML = originalMarkup;
          button.classList.remove("is-copied", "is-copy-error");
          resetTimer = null;
        }, 1900);
      };

      button.addEventListener("click", async () => {
        const text = button.getAttribute("data-copy") || "";
        if (!text) {
          announce("No hay texto para copiar.");
          showFeedback("Nada que copiar", "error");
          return;
        }

        let copied = false;
        try {
          copied = await copyToClipboard(text);
        } catch {
          copied = false;
        }

        if (copied) {
          const label = (button.getAttribute("data-copy-label") || "Texto").trim();
          announce(`${label.charAt(0).toUpperCase()}${label.slice(1)} copiado al portapapeles.`);
          showFeedback("Copiado", "copied");
        } else {
          announce("No se pudo copiar. Selecciona el texto manualmente.");
          showFeedback("No se pudo copiar", "error");
        }
      });
    });
  }

  function init() {
    setupNav();
    setupNavbarScroll();
    setupSpotlight();
    setupReveal();
    setupFilters();
    setupModal();
    setupCopyButtons();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
