/**
 * ============================================================================
 * Merin George — Personal Portfolio Script
 * Pure Vanilla JavaScript (ES6+)
 * ============================================================================
 */

/* ----------------------------------------------------------------------------
   1. EASY-TO-UPDATE SKILLS CONFIGURATION
   To add, edit, or remove skills, simply update the `SKILLS_DATA` array below.
   Each group accepts:
     - id:    Unique category slug matching the filter button `data-filter`
     - title: Display heading for the card
     - icon:  Key from CATEGORY_ICONS ("code" | "layers" | "wrench")
     - items: Array of { name: string, tag: string }
   ---------------------------------------------------------------------------- */
const SKILLS_DATA = [
  {
    id: "programming",
    title: "Programming",
    icon: "code",
    items: [
      { name: "Python", tag: "Core" },
      { name: "JavaScript", tag: "ES6+" },
      { name: "HTML", tag: "HTML5" },
      { name: "CSS", tag: "CSS3" }
    ]
  },
  {
    id: "technologies",
    title: "Technologies",
    icon: "layers",
    items: [
      { name: "Machine Learning", tag: "Scikit-learn" },
      { name: "FastAPI", tag: "APIs" },
      { name: "MongoDB", tag: "NoSQL" }
    ]
  },
  {
    id: "tools",
    title: "Tools",
    icon: "wrench",
    items: [
      { name: "VS Code", tag: "Editor" },
      { name: "Git", tag: "VCS" },
      { name: "GitHub", tag: "Collaboration" }
    ]
  }
];

const CATEGORY_ICONS = {
  code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path stroke-linecap="round" stroke-linejoin="round" d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
  </svg>`,
  layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 12 12 17 22 12" />
    <polyline points="2 17 12 22 22 17" />
  </svg>`,
  wrench: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path stroke-linecap="round" stroke-linejoin="round" d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  </svg>`
};

/* ----------------------------------------------------------------------------
   2. RENDER & FILTER SKILLS
   ---------------------------------------------------------------------------- */
function renderSkills() {
  const grid = document.getElementById("skills-grid");
  if (!grid) return;

  grid.innerHTML = "";

  SKILLS_DATA.forEach((group, index) => {
    const card = document.createElement("article");
    card.className = "card skill-group reveal";
    card.dataset.category = group.id;
    if (index > 0) {
      card.style.transitionDelay = `${index * 0.08}s`;
    }

    // Header
    const header = document.createElement("div");
    header.className = "skill-group__header";

    const titleWrap = document.createElement("div");
    titleWrap.className = "skill-group__title-wrap";

    const iconBox = document.createElement("span");
    iconBox.className = "skill-group__icon";
    iconBox.innerHTML = CATEGORY_ICONS[group.icon] || CATEGORY_ICONS.code;

    const heading = document.createElement("h3");
    heading.className = "skill-group__title";
    heading.textContent = group.title;

    titleWrap.append(iconBox, heading);

    const count = document.createElement("span");
    count.className = "skill-group__count";
    count.textContent = `${group.items.length} skills`;

    header.append(titleWrap, count);

    // Skill list
    const list = document.createElement("ul");
    list.className = "skill-items";
    list.setAttribute("aria-label", `${group.title} skills`);

    group.items.forEach((skill) => {
      const item = document.createElement("li");
      item.className = "skill-item";

      const nameWrap = document.createElement("span");
      nameWrap.className = "skill-item__name";

      const dot = document.createElement("span");
      dot.className = "skill-dot";
      dot.setAttribute("aria-hidden", "true");

      const nameText = document.createElement("span");
      nameText.textContent = skill.name;

      nameWrap.append(dot, nameText);

      const badge = document.createElement("span");
      badge.className = "skill-item__badge";
      badge.textContent = skill.tag;

      item.append(nameWrap, badge);
      list.appendChild(item);
    });

    card.append(header, list);
    grid.appendChild(card);
  });
}

function initSkillFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const skillCards = document.querySelectorAll(".skill-group");
  if (!filterButtons.length || !skillCards.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((button) => {
        const isActive = button === btn;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-selected", String(isActive));
      });

      skillCards.forEach((card) => {
        const shouldShow = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !shouldShow);
        if (shouldShow) {
          card.classList.add("is-revealed");
        }
      });
    });
  });
}

/* ----------------------------------------------------------------------------
   3. MOBILE NAVIGATION MENU
   ---------------------------------------------------------------------------- */
function initMobileNav() {
  const toggleBtn = document.getElementById("nav-toggle");
  const nav = document.getElementById("primary-nav");
  const navLinks = document.querySelectorAll(".nav-link");
  if (!toggleBtn || !nav) return;

  function closeMenu() {
    nav.classList.remove("is-open");
    toggleBtn.classList.remove("is-open");
    toggleBtn.setAttribute("aria-expanded", "false");
  }

  toggleBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggleBtn.classList.toggle("is-open", isOpen);
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      closeMenu();
      toggleBtn.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (
      nav.classList.contains("is-open") &&
      !nav.contains(event.target) &&
      !toggleBtn.contains(event.target)
    ) {
      closeMenu();
    }
  });
}

/* ----------------------------------------------------------------------------
   4. STICKY HEADER, ACTIVE NAV HIGHLIGHTING & BACK-TO-TOP
   ---------------------------------------------------------------------------- */
function initScrollNavigation() {
  const header = document.getElementById("site-header");
  const backToTopBtn = document.getElementById("back-to-top");
  const navLinks = Array.from(document.querySelectorAll(".nav-link[data-section]"));
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  function updateOnScroll() {
    const scrollY = window.scrollY || window.pageYOffset;

    if (header) {
      header.classList.toggle("is-scrolled", scrollY > 24);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle("is-visible", scrollY > 420);
    }

    // Highlight active section in navigation
    const headerOffset = header ? header.offsetHeight + 80 : 140;
    const reachedBottom =
      window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24;

    let activeId = "";
    if (reachedBottom && sections.length) {
      activeId = sections[sections.length - 1].id;
    } else {
      for (const section of sections) {
        const top = section.offsetTop - headerOffset;
        const bottom = top + section.offsetHeight;
        if (scrollY >= top && scrollY < bottom) {
          activeId = section.id;
          break;
        }
      }
    }

    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.section === activeId);
    });
  }

  window.addEventListener("scroll", updateOnScroll, { passive: true });
  window.addEventListener("resize", updateOnScroll, { passive: true });
  updateOnScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

/* ----------------------------------------------------------------------------
   5. SCROLL REVEAL ANIMATIONS
   ---------------------------------------------------------------------------- */
function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal");
  if (!revealElements.length) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-revealed"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* ----------------------------------------------------------------------------
   6. COPY EMAIL BUTTON
   ---------------------------------------------------------------------------- */
function initCopyEmail() {
  const copyBtn = document.getElementById("copy-email-btn");
  if (!copyBtn) return;

  let resetTimer = null;

  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.dataset.email || "merin.george@example.com";

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        // Fallback for file:// or non-secure contexts
        const tempInput = document.createElement("input");
        tempInput.value = email;
        tempInput.setAttribute("readonly", "");
        tempInput.style.position = "absolute";
        tempInput.style.left = "-9999px";
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }

      copyBtn.textContent = "Copied!";
      copyBtn.classList.add("is-copied");
    } catch {
      copyBtn.textContent = "Copy failed";
    }

    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      copyBtn.textContent = "Copy";
      copyBtn.classList.remove("is-copied");
    }, 2200);
  });
}

/* ----------------------------------------------------------------------------
   7. SUBTLE HERO CONSTELLATION CANVAS
   ---------------------------------------------------------------------------- */
function initHeroCanvas() {
  const canvas = document.getElementById("hero-canvas");
  if (!canvas) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let animationFrameId = null;

  const NODE_COUNT = 22;
  const MAX_DIST = 115;

  const nodes = Array.from({ length: NODE_COUNT }, () => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.00055,
    vy: (Math.random() - 0.5) * 0.00055,
    radius: 1.4 + Math.random() * 1.6
  }));

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    nodes.forEach((node) => {
      node.x += node.vx;
      node.y += node.vy;

      if (node.x <= 0.05 || node.x >= 0.95) node.vx *= -1;
      if (node.y <= 0.05 || node.y >= 0.95) node.vy *= -1;
    });

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      const ax = a.x * width;
      const ay = a.y * height;

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const bx = b.x * width;
        const by = b.y * height;
        const dist = Math.hypot(ax - bx, ay - by);

        if (dist < MAX_DIST) {
          const alpha = (1 - dist / MAX_DIST) * 0.22;
          ctx.strokeStyle = `rgba(167, 139, 250, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(bx, by);
          ctx.stroke();
        }
      }

      ctx.fillStyle = "rgba(196, 181, 253, 0.55)";
      ctx.beginPath();
      ctx.arc(ax, ay, a.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    animationFrameId = window.requestAnimationFrame(draw);
  }

  resize();
  draw();

  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && animationFrameId) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    } else if (!document.hidden && !animationFrameId) {
      draw();
    }
  });
}

/* ----------------------------------------------------------------------------
   8. BOOTSTRAP APPLICATION
   ---------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  renderSkills();
  initSkillFilters();
  initMobileNav();
  initScrollNavigation();
  initScrollReveal();
  initCopyEmail();
  initHeroCanvas();
});
