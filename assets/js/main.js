/* ==========================================================================
   Ismael Felix — Portfólio
   Interações em JavaScript puro, sem dependências.
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     Links de contato
     Preencha "linkedin" e/ou "email" abaixo para exibir os botões extras
     automaticamente no contato e no rodapé. O GitHub já está configurado.
     ------------------------------------------------------------------------ */
  const PROFILE_LINKS = {
    github: "https://github.com/IsmaelFelix1",
    linkedin: "https://www.linkedin.com/in/ismael-felix-075b74173/", // ex.: "https://www.linkedin.com/in/seu-perfil"
    email: "ismael.duarte017@gmail.com", // ex.: "voce@email.com"
  };

  const root = document.documentElement;
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const MOTION_STORAGE_KEY = "portfolio:motion";

  let storedMotionPreference = "";
  try {
    storedMotionPreference = window.localStorage.getItem(MOTION_STORAGE_KEY) || "";
  } catch (error) {
    // Armazenamento indisponível (ex.: navegação privada): usa o padrão do sistema.
  }
  if (storedMotionPreference === "on") root.classList.add("motion-allowed");

  const prefersReducedMotion =
    reducedMotionQuery.matches && !root.classList.contains("motion-allowed");

  /* ------------------------------------------------------------------------
     Ano atual e links de perfil
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  Object.entries(PROFILE_LINKS).forEach(([key, rawValue]) => {
    const value = String(rawValue || "").trim();
    document.querySelectorAll(`[data-profile-link="${key}"]`).forEach((link) => {
      if (!value) {
        if (key !== "github") {
          link.hidden = true;
          link.removeAttribute("href");
        }
        return;
      }

      link.href = key === "email" && !/^mailto:/i.test(value) ? `mailto:${value}` : value;
      link.hidden = false;
    });
  });

  /* ------------------------------------------------------------------------
     Header, progresso de leitura e link ativo
     ------------------------------------------------------------------------ */
  const header = document.getElementById("siteHeader");
  const progressBar = document.getElementById("scrollProgress");
  const navLinks = Array.from(document.querySelectorAll(".nav__link"));
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.nav))
    .filter(Boolean);

  let scrollTicking = false;
  let currentSectionId = "";

  function updateScrollUI() {
    scrollTicking = false;
    if (!header) return;

    const scrollY = window.scrollY || window.pageYOffset;
    header.classList.toggle("is-scrolled", scrollY > 20);

    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? Math.min(Math.max(scrollY / scrollable, 0), 1) : 0;
    if (progressBar) progressBar.style.transform = `scaleX(${progress})`;

    if (!sections.length) return;

    const marker = scrollY + window.innerHeight * 0.34;
    let activeId = "";

    sections.forEach((section) => {
      const top = section.getBoundingClientRect().top + scrollY;
      if (marker >= top) activeId = section.id;
    });

    if (scrollable > 0 && scrollY >= scrollable - 4) {
      activeId = sections[sections.length - 1].id;
    }

    if (activeId !== currentSectionId) {
      currentSectionId = activeId;
      navLinks.forEach((link) => {
        if (link.dataset.nav === activeId) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }
  }

  function requestScrollUpdate() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(updateScrollUI);
  }

  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate);
  updateScrollUI();

  /* ------------------------------------------------------------------------
     Menu móvel
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const brandLink = document.querySelector(".site-header .brand");
  const pageContent = document.getElementById("conteudo");
  const pageFooter = document.querySelector(".site-footer");
  const skipLink = document.querySelector(".skip-link");
  const mobileLinks = mobileMenu
    ? Array.from(mobileMenu.querySelectorAll("a[href]"))
    : [];

  let menuIsOpen = false;
  let focusBeforeMenu = null;
  let focusMenuTimer = 0;

  function setMenu(open, restoreFocus = true) {
    if (!menuToggle || !mobileMenu || !header) return;
    const wasOpen = menuIsOpen;
    if (wasOpen === open) return;
    menuIsOpen = open;

    window.clearTimeout(focusMenuTimer);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    header.classList.toggle("is-menu-open", open);
    mobileMenu.classList.toggle("is-open", open);
    mobileMenu.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("menu-open", open);

    if (open) {
      focusBeforeMenu = document.activeElement instanceof HTMLElement ? document.activeElement : menuToggle;
      const scrollbarWidth = Math.max(0, window.innerWidth - document.documentElement.clientWidth);
      root.style.setProperty("--menu-scrollbar", `${scrollbarWidth}px`);
      [pageContent, pageFooter, skipLink].forEach((element) => {
        if (element) element.setAttribute("inert", "");
      });
      mobileMenu.removeAttribute("inert");
      focusMenuTimer = window.setTimeout(() => {
        if (!menuIsOpen) return;
        const firstLink = mobileMenu.querySelector(".mobile-menu__link");
        if (firstLink) firstLink.focus({ preventScroll: true });
      }, 90);
    } else {
      mobileMenu.setAttribute("inert", "");
      root.style.removeProperty("--menu-scrollbar");
      [pageContent, pageFooter, skipLink].forEach((element) => {
        if (element) element.removeAttribute("inert");
      });
      if (wasOpen && restoreFocus) {
        const target =
          focusBeforeMenu instanceof HTMLElement && document.contains(focusBeforeMenu) && focusBeforeMenu.getClientRects().length
            ? focusBeforeMenu
            : menuToggle;
        target.focus({ preventScroll: true });
      }
    }
  }

  if (menuToggle && mobileMenu && header) {
    menuToggle.addEventListener("click", () => setMenu(!menuIsOpen));

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => setMenu(false, false));
    });

    if (brandLink) {
      brandLink.addEventListener("click", () => {
        if (menuIsOpen) setMenu(false, false);
      });
    }

    document.addEventListener("keydown", (event) => {
      if (!menuIsOpen) return;

      if (event.key === "Escape") {
        event.preventDefault();
        setMenu(false, true);
        return;
      }

      if (event.key !== "Tab") return;

      const headerFocusables = Array.from(header.querySelectorAll("a[href], button:not([disabled])"));
      const focusable = [...headerFocusables, ...mobileLinks].filter(
        (element) =>
          element &&
          !element.hasAttribute("hidden") &&
          !element.closest("[inert]") &&
          element.getClientRects().length > 0
      );

      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !focusable.includes(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !focusable.includes(active)) {
        event.preventDefault();
        first.focus();
      }
    });

    const desktopQuery = window.matchMedia("(min-width: 1025px)");
    const handleDesktopChange = (event) => {
      if (event.matches && menuIsOpen) setMenu(false, false);
    };

    if (typeof desktopQuery.addEventListener === "function") {
      desktopQuery.addEventListener("change", handleDesktopChange);
    } else if (typeof desktopQuery.addListener === "function") {
      desktopQuery.addListener(handleDesktopChange);
    }
  }

  /* ------------------------------------------------------------------------
     Ativar animações manualmente quando o aparelho pede movimento reduzido
     ------------------------------------------------------------------------ */
  const motionToggle = document.getElementById("motionToggle");
  const motionToggleLabel = motionToggle ? motionToggle.querySelector("span") : null;

  function syncMotionToggle() {
    if (!motionToggle) return;
    const reduced = reducedMotionQuery.matches;
    const allowed = root.classList.contains("motion-allowed");
    motionToggle.hidden = !reduced;
    motionToggle.setAttribute("aria-pressed", String(reduced && allowed));
    if (motionToggleLabel) {
      motionToggleLabel.textContent = allowed ? "Pausar animações" : "Ativar animações";
    }
  }

  if (motionToggle) {
    syncMotionToggle();

    motionToggle.addEventListener("click", () => {
      const allowed = root.classList.toggle("motion-allowed");
      try {
        window.localStorage.setItem(MOTION_STORAGE_KEY, allowed ? "on" : "off");
      } catch (error) {
        // Sem armazenamento disponível: a escolha vale só para esta visita.
      }
      syncMotionToggle();
    });

    const handleReducedMotionChange = () => syncMotionToggle();
    if (typeof reducedMotionQuery.addEventListener === "function") {
      reducedMotionQuery.addEventListener("change", handleReducedMotionChange);
    } else if (typeof reducedMotionQuery.addListener === "function") {
      reducedMotionQuery.addListener(handleReducedMotionChange);
    }
  }

  /* ------------------------------------------------------------------------
     Animações de entrada ao rolar
     ------------------------------------------------------------------------ */
  const revealElements = Array.from(document.querySelectorAll(".reveal"));

  if ("IntersectionObserver" in window && !prefersReducedMotion && revealElements.length) {
    root.classList.add("reveal-ready");

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        rootMargin: "0px 0px -7% 0px",
        threshold: 0.06,
      }
    );

    revealElements.forEach((element) => revealObserver.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------------
     Pausa animações contínuas de seções fora da tela
     Economiza CPU/GPU no celular sem interromper o que está visível.
     ------------------------------------------------------------------------ */
  const animatedSections = Array.from(
    document.querySelectorAll(".hero, .about, .experience, .projects, .education, .contact, .site-footer")
  );

  if ("IntersectionObserver" in window && animatedSections.length) {
    const sectionMotionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-motion-paused", !entry.isIntersecting);
        });
      },
      { rootMargin: "80px 0px" }
    );

    animatedSections.forEach((section) => sectionMotionObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     Luz que acompanha o cursor nos cartões
     ------------------------------------------------------------------------ */
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const spotlightCards = Array.from(document.querySelectorAll("[data-spotlight]"));

  if (!prefersReducedMotion && finePointer.matches && spotlightCards.length) {
    spotlightCards.forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        if (event.pointerType === "touch") return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        card.style.setProperty("--my", `${event.clientY - rect.top}px`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Copiar link do portfólio
     ------------------------------------------------------------------------ */
  const copyButton = document.getElementById("copyLinkBtn");
  const toast = document.getElementById("toast");
  let toastTimer = 0;
  let copyFeedbackTimer = 0;

  function showToast(message) {
    if (!toast) return;
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("is-visible");
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 3000);
  }

  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (error) {
        // Alguns navegadores bloqueiam a API de clipboard em file:// ou sem permissão.
      }
    }

    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.top = "-1000px";
    helper.style.left = "-1000px";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.focus();
    helper.select();
    helper.setSelectionRange(0, helper.value.length);

    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (error) {
      copied = false;
    }

    helper.remove();
    return copied;
  }

  function flashCopyLabel(button, text) {
    const label = button.querySelector("span");
    if (!label) return;
    window.clearTimeout(copyFeedbackTimer);
    if (!button.dataset.originalLabel) button.dataset.originalLabel = label.textContent;
    label.textContent = text;
    copyFeedbackTimer = window.setTimeout(() => {
      label.textContent = button.dataset.originalLabel;
    }, 2600);
  }

  if (copyButton) {
    copyButton.addEventListener("click", async () => {
      const canonicalUrl =
        window.location.origin && window.location.origin !== "null"
          ? `${window.location.origin}${window.location.pathname}`
          : window.location.href.split("#")[0];
      const copied = await copyToClipboard(canonicalUrl);
      if (copied) {
        flashCopyLabel(copyButton, "Link copiado!");
        showToast("Link do portfólio copiado para a área de transferência.");
      } else {
        flashCopyLabel(copyButton, "Copie pela barra de endereço");
        showToast("Não foi possível copiar automaticamente. Copie o endereço pela barra do navegador.");
      }
    });
  }
})();
