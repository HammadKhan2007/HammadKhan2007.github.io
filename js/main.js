/**
 * Main Portfolio Orchestrator
 * Preloader, Lenis, GSAP ScrollTrigger, Cursor, Tilt, Marquee, Hydration,
 * Project Filters, Case-Study Modal, GitHub Sync, Contact Form & Clock.
 */
document.addEventListener("DOMContentLoaded", () => {
  const cfg = window.PORTFOLIO_CONFIG;
  if (!cfg) return;

  const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;

  // =========================================================================
  // 1. TOAST HELPER
  // =========================================================================
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  // =========================================================================
  // 2. HYDRATE CONTENT FROM config.js
  // =========================================================================
  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el && val != null) el.textContent = val;
  };

  setText("hero-availability", cfg.profile.availability.toUpperCase());
  setText("mobile-availability", cfg.profile.availability);
  setText("hero-tagline", cfg.profile.tagline);
  setText("hero-location", cfg.profile.location);
  setText("about-card-name", cfg.profile.name);
  setText("contact-email", cfg.profile.email);
  setText("year", new Date().getFullYear());

  const resumeBtn = document.getElementById("hero-resume-btn");
  if (resumeBtn && cfg.profile.resumeUrl) resumeBtn.href = cfg.profile.resumeUrl;

  const bioBox = document.getElementById("about-bio-container");
  if (bioBox && Array.isArray(cfg.profile.bio)) {
    bioBox.innerHTML = cfg.profile.bio
      .map((p, i) => `<p class="${i === 0 ? "lead-text" : "body-text"}">${p}</p>`)
      .join("");
  }

  // Metrics
  const metricsGrid = document.getElementById("metrics-grid");
  if (metricsGrid) {
    metricsGrid.innerHTML = cfg.metrics
      .map(
        (m) => `
      <div class="metric-tile spotlight-card">
        <div class="metric-num" data-target="${m.value}" data-decimals="${m.decimals || 0}" data-suffix="${m.suffix || ""}">0${m.suffix || ""}</div>
        <div class="metric-label">${m.label}</div>
      </div>`
      )
      .join("");
  }

  // Pipeline
  const pipeTrack = document.getElementById("pipeline-track");
  if (pipeTrack) {
    const laser = pipeTrack.querySelector(".pipeline-laser");
    pipeTrack.innerHTML = "";
    if (laser) pipeTrack.appendChild(laser);
    cfg.pipeline.forEach((p) => {
      const node = document.createElement("div");
      node.className = "pipeline-node";
      node.innerHTML = `
        <div class="pipe-step">${p.step}</div>
        <h4>${p.title}</h4>
        <p>${p.desc}</p>
        <div class="pipe-tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
      `;
      pipeTrack.appendChild(node);
    });
  }

  // Marquee ribbons (tripled for seamless infinite scroll)
  function fillMarquee(id, items) {
    const el = document.getElementById(id);
    if (!el) return;
    const chunk = items
      .map((txt) => `<span class="marquee-item">${txt}<i class="marquee-sep"></i></span>`)
      .join("");
    el.innerHTML = chunk + chunk + chunk;
  }
  fillMarquee("marquee-top", cfg.marqueeTop);
  fillMarquee("marquee-bottom", cfg.marqueeBottom);

  // Projects grid
  const projectsGrid = document.getElementById("projects-grid");
  function renderProjects(filter = "All") {
    if (!projectsGrid) return;
    const list = filter === "All"
      ? cfg.projects
      : cfg.projects.filter((p) => p.category === filter);

    projectsGrid.innerHTML = "";
    list.forEach((p, idx) => {
      const card = document.createElement("article");
      card.className = "project-card spotlight-card tilt-card";
      card.dataset.cursor = "VIEW";
      card.style.animation = `fadeSlideUp 0.48s cubic-bezier(0.22,1,0.36,1) ${idx * 0.06}s both`;
      card.innerHTML = `
        <div class="project-visual">
          <canvas width="460" height="220"></canvas>
          <span class="project-badge mono">${p.badge}</span>
          <span class="project-year mono">${p.year}</span>
        </div>
        <div class="project-body">
          <span class="project-cat mono">${p.category}</span>
          <h3 class="project-title">${p.title}</h3>
          <p class="project-summary">${p.summary}</p>
          <div class="project-metrics">
            ${p.metrics.map((m) => `<div><small>${m.label}</small><strong>${m.value}</strong></div>`).join("")}
          </div>
          <div class="project-stack">${p.stack.slice(0, 4).map((s) => `<span>${s}</span>`).join("")}</div>
          <div class="project-foot">
            <button type="button" class="project-open" data-open="${p.id}">Inspect Architecture →</button>
            <a href="${p.githubUrl}" target="_blank" rel="noopener" class="project-ext" onclick="event.stopPropagation()">GitHub ↗</a>
          </div>
        </div>
      `;
      card.addEventListener("click", () => openProjectModal(p));
      projectsGrid.appendChild(card);

      const canvas = card.querySelector("canvas");
      window.CyberVisuals?.drawProjectVisual(canvas, p.visual, idx + 1);
    });

    bindInteractiveSurfaces();
  }
  renderProjects("All");

  // Filter Bar with sliding pill indicator
  const filterBtns = document.querySelectorAll(".filter-btn");
  const filterPill = document.getElementById("filter-pill");
  function moveFilterPill(btn) {
    if (!filterPill || !btn) return;
    filterPill.style.width = `${btn.offsetWidth}px`;
    filterPill.style.transform = `translateX(${btn.offsetLeft - 5}px)`;
  }
  const initialActive = document.querySelector(".filter-btn.active");
  if (initialActive) {
    requestAnimationFrame(() => moveFilterPill(initialActive));
    window.addEventListener("resize", () => moveFilterPill(document.querySelector(".filter-btn.active")));
  }
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      moveFilterPill(btn);
      renderProjects(btn.dataset.filter);
      window.CyberAudio?.click();
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    });
  });

  // Skills tabs & radial rings
  const skillTabsEl = document.getElementById("skill-tabs");
  const skillsGridEl = document.getElementById("skills-grid");
  function renderSkills(catId) {
    const cat = cfg.skillCategories.find((c) => c.id === catId) || cfg.skillCategories[0];
    if (!cat || !skillsGridEl) return;
    const r = 24;
    const circ = 2 * Math.PI * r;
    skillsGridEl.innerHTML = cat.skills
      .map((s) => {
        const offset = circ - (s.level / 100) * circ;
        return `
        <div class="skill-card spotlight-card">
          <div class="skill-ring">
            <svg viewBox="0 0 58 58">
              <circle cx="29" cy="29" r="${r}" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="4.5"/>
              <circle cx="29" cy="29" r="${r}" fill="none" stroke="url(#skillGrad-${cat.id})" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${offset}"/>
              <defs>
                <linearGradient id="skillGrad-${cat.id}" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#00f0ff"/>
                  <stop offset="100%" stop-color="#7b61ff"/>
                </linearGradient>
              </defs>
            </svg>
            <span>${s.level}%</span>
          </div>
          <div>
            <h4>${s.name}</h4>
            <p>${s.desc}</p>
          </div>
        </div>`;
      })
      .join("");
    bindInteractiveSurfaces();
  }

  if (skillTabsEl) {
    skillTabsEl.innerHTML = cfg.skillCategories
      .map(
        (c, i) =>
          `<button class="skill-tab ${i === 0 ? "active" : ""}" type="button" data-cat="${c.id}">${c.label}</button>`
      )
      .join("");
    skillTabsEl.querySelectorAll(".skill-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        skillTabsEl.querySelectorAll(".skill-tab").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderSkills(btn.dataset.cat);
        window.CyberAudio?.click();
      });
    });
    renderSkills(cfg.skillCategories[0].id);
  }

  // Timeline
  const timelineEl = document.getElementById("timeline");
  if (timelineEl) {
    cfg.timeline.forEach((item) => {
      const node = document.createElement("div");
      node.className = "timeline-item reveal-up";
      node.innerHTML = `
        <span class="timeline-node" aria-hidden="true"></span>
        <div class="timeline-card spotlight-card">
          <span class="tl-period">${item.period}</span>
          <h3>${item.role}</h3>
          <div class="tl-org">${item.org}</div>
          <p>${item.desc}</p>
          <div class="tl-tags">${item.tags.map((t) => `<span>${t}</span>`).join("")}</div>
        </div>
      `;
      timelineEl.appendChild(node);
    });
  }

  // Social icons
  const socialIcons = {
    github: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 007.86 10.92c.58.1.79-.25.79-.56v-2.01c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 015.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.35.78 1.05.78 2.12v3.14c0 .31.21.67.8.56A11.5 11.5 0 0023.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 110 5 2.5 2.5 0 010-5zM3 9h4v12H3V9zm7 0h3.8v1.7h.05c.53-.98 1.83-2 3.77-2 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.3-.02-3-1.83-3s-2.11 1.43-2.11 2.9V21h-4V9z"/></svg>`,
    kaggle: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.82 22.84c-.08.11-.2.16-.36.16h-2.9c-.18 0-.34-.08-.47-.23l-4.53-5.9-1.26 1.2v4.62c0 .18-.13.31-.31.31H6.53c-.18 0-.31-.13-.31-.31V1.31c0-.18.13-.31.31-.31h2.46c.18 0 .31.13.31.31v13.06l5.42-5.49c.14-.14.29-.21.47-.21h2.98c.15 0 .26.07.31.21.05.14.03.26-.08.36l-5.68 5.47 5.95 7.77c.11.14.13.26.05.36z"/></svg>`,
    hf: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="1" fill="currentColor"/><circle cx="15" cy="10" r="1" fill="currentColor"/><path d="M8.5 14.5c1 1.6 6 1.6 7 0" stroke-linecap="round"/></svg>`,
    x: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.24 2.25h3.31l-7.23 8.26L22.8 21.75h-6.66l-5.21-6.82-5.97 6.82H1.65l7.73-8.84L1.2 2.25h6.83l4.71 6.23 5.5-6.23zm-1.16 17.52h1.83L7.02 4.13H5.06l12.02 15.64z"/></svg>`
  };
  const socialDock = document.getElementById("social-dock");
  if (socialDock) {
    socialDock.innerHTML = cfg.socials
      .map(
        (s) =>
          `<a href="${s.url}" target="_blank" rel="noopener" class="social-btn magnetic" aria-label="${s.name}" title="${s.name}" data-cursor="${s.name.toUpperCase()}">${socialIcons[s.icon] || "↗"}</a>`
      )
      .join("");
  }

  // =========================================================================
  // 3. PROJECT CASE-STUDY MODAL
  // =========================================================================
  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");

  function openProjectModal(p) {
    if (!modal) return;
    setText("modal-badge", p.badge);
    setText("modal-cat", `${p.category} · ${p.year}`);
    setText("modal-title", p.title);
    setText("modal-desc", p.description);

    const gh = document.getElementById("modal-github");
    if (gh) gh.href = p.githubUrl;

    const metricsBox = document.getElementById("modal-metrics");
    if (metricsBox) {
      metricsBox.innerHTML = p.metrics
        .map((m) => `<div><small>${m.label}</small><strong>${m.value}</strong></div>`)
        .join("");
    }
    const hlBox = document.getElementById("modal-highlights");
    if (hlBox) hlBox.innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join("");
    const stBox = document.getElementById("modal-stack");
    if (stBox) stBox.innerHTML = p.stack.map((s) => `<span>${s}</span>`).join("");

    const mCanvas = document.getElementById("modal-canvas");
    if (mCanvas) window.CyberVisuals?.drawProjectVisual(mCanvas, p.visual, 2);

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    window.CyberAudio?.click();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.getElementById("modal-demo")?.addEventListener("click", closeModal);
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal?.classList.contains("open")) closeModal();
  });

  // =========================================================================
  // 4. PRELOADER BOOT SEQUENCE
  // =========================================================================
  (function runPreloader() {
    const preloader = document.getElementById("preloader");
    const bar = document.getElementById("preloader-bar");
    const pct = document.getElementById("preloader-pct");
    const log = document.getElementById("preloader-logs");
    if (!preloader) return;

    const logs = [
      "> loading synaptic weights...",
      "> compiling WebGL neural core...",
      "> warming up AI Lab kernels...",
      "> ready. welcome, operator."
    ];

    let progress = 0;
    const step = () => {
      progress = Math.min(100, progress + Math.floor(Math.random() * 14 + 8));
      if (bar) bar.style.width = `${progress}%`;
      if (pct) pct.textContent = `${String(progress).padStart(2, "0")}%`;
      if (log) log.textContent = logs[Math.min(logs.length - 1, Math.floor(progress / 28))];

      if (progress < 100) {
        setTimeout(step, 70);
      } else {
        setTimeout(() => {
          preloader.classList.add("done");
          document.body.classList.remove("is-loading");
          runHeroEntrance();
        }, 220);
      }
    };
    setTimeout(step, 90);
  })();

  // =========================================================================
  // 5. VISUALS, AI LAB, SFX, MOBILE MENU
  // =========================================================================
  window.CyberVisuals?.initHeroWave();
  window.CyberVisuals?.initAvatar();
  window.CyberVisuals?.initConstellation();
  window.initAILab?.();

  const sfxBtn = document.getElementById("sfx-toggle");
  sfxBtn?.addEventListener("click", () => {
    const on = window.CyberAudio?.toggle();
    sfxBtn.classList.toggle("on", !!on);
    showToast(on ? "UI Sound FX: ENABLED" : "UI Sound FX: MUTED");
  });

  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const toggleMenu = (force) => {
    const open = force !== undefined ? force : !mobileMenu.classList.contains("open");
    mobileMenu.classList.toggle("open", open);
    menuToggle.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileMenu.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("menu-open", open);
  };
  menuToggle?.addEventListener("click", () => toggleMenu());
  document.querySelectorAll(".mobile-link").forEach((l) => l.addEventListener("click", () => toggleMenu(false)));

  // =========================================================================
  // 6. CYBER-SCRAMBLE ROLE SWITCHER
  // =========================================================================
  (function initScramble() {
    const el = document.getElementById("role-scramble");
    const roles = cfg.profile.roles || ["AI ENGINEER", "DATA SCIENTIST"];
    if (!el) return;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*";
    let idx = 0;

    function scrambleTo(target) {
      let iter = 0;
      const timer = setInterval(() => {
        el.textContent = target
          .split("")
          .map((ch, i) => (ch === " " ? " " : i < iter ? target[i] : chars[Math.floor(Math.random() * chars.length)]))
          .join("");
        iter += 0.55;
        if (iter >= target.length) {
          el.textContent = target;
          clearInterval(timer);
        }
      }, 34);
    }

    setInterval(() => {
      idx = (idx + 1) % roles.length;
      scrambleTo(roles[idx]);
    }, 3100);
  })();

  // =========================================================================
  // 7. CURSOR, MAGNETIC BUTTONS, 3D TILT & SPOTLIGHT
  // =========================================================================
  const cursorDot = document.getElementById("cursor-dot");
  const cursorRing = document.getElementById("cursor-ring");
  const cursorLabel = document.getElementById("cursor-label");

  if (!isTouch && cursorDot && cursorRing) {
    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let rx = mx, ry = my;

    window.addEventListener("pointermove", (e) => {
      mx = e.clientX; my = e.clientY;
      cursorDot.style.opacity = "1";
      cursorRing.style.opacity = "1";
      cursorDot.style.left = `${mx}px`;
      cursorDot.style.top = `${my}px`;
    }, { passive: true });

    const loopCursor = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      cursorRing.style.left = `${rx}px`;
      cursorRing.style.top = `${ry}px`;
      requestAnimationFrame(loopCursor);
    };
    loopCursor();
  }

  function bindInteractiveSurfaces() {
    // Spotlight glow
    document.querySelectorAll(".spotlight-card").forEach((card) => {
      if (card.dataset.spotBound) return;
      card.dataset.spotBound = "1";
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });

    if (isTouch) return;

    // 3D Tilt
    document.querySelectorAll(".tilt-card").forEach((card) => {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = "1";
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(950px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg) translateY(-4px)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });

    // Magnetic buttons
    document.querySelectorAll(".magnetic").forEach((el) => {
      if (el.dataset.magBound) return;
      el.dataset.magBound = "1";
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.24;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.24;
        el.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      el.addEventListener("pointerleave", () => {
        el.style.transform = "";
      });
      el.addEventListener("pointerenter", () => window.CyberAudio?.hover());
    });

    // Cursor context labels
    document.querySelectorAll("[data-cursor], a, button").forEach((el) => {
      if (el.dataset.curBound) return;
      el.dataset.curBound = "1";
      el.addEventListener("pointerenter", () => {
        const lbl = el.dataset.cursor || "";
        cursorRing?.classList.add("active");
        if (lbl && cursorLabel) {
          cursorLabel.textContent = lbl;
          cursorRing?.classList.add("has-label");
        }
      });
      el.addEventListener("pointerleave", () => {
        cursorRing?.classList.remove("active", "has-label");
        if (cursorLabel) cursorLabel.textContent = "";
      });
    });
  }
  bindInteractiveSurfaces();

  // =========================================================================
  // 8. VELOCITY-REACTIVE MARQUEE
  // =========================================================================
  (function initMarquee() {
    const topTrack = document.getElementById("marquee-top");
    const botTrack = document.getElementById("marquee-bottom");
    if (!topTrack || !botTrack) return;
    let x1 = 0, x2 = 0, scrollVel = 0, lastY = window.scrollY;

    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      scrollVel = Math.max(-18, Math.min(18, (y - lastY) * 0.35));
      lastY = y;
    }, { passive: true });

    function tick() {
      scrollVel *= 0.92;
      const w1 = topTrack.scrollWidth / 3 || 1000;
      const w2 = botTrack.scrollWidth / 3 || 1000;

      x1 -= 0.75 + Math.abs(scrollVel) * 0.45;
      x2 += 0.65 + Math.abs(scrollVel) * 0.4;
      if (x1 <= -w1) x1 += w1;
      if (x2 >= 0) x2 -= w2;

      topTrack.style.transform = `translate3d(${x1}px, 0, 0)`;
      botTrack.style.transform = `translate3d(${x2}px, 0, 0)`;
      requestAnimationFrame(tick);
    }
    tick();
  })();

  // =========================================================================
  // 9. LENIS SMOOTH SCROLL + GSAP SCROLLTRIGGER + PROGRESS
  // =========================================================================
  let lenis = null;
  if (typeof Lenis !== "undefined") {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Smooth anchor links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const id = anchor.getAttribute("href");
        if (id && id.length > 1 && document.querySelector(id)) {
          e.preventDefault();
          lenis.scrollTo(id, { offset: -64 });
        }
      });
    });
  }

  // Global scroll progress, navbar state, back-to-top ring & HUD rail
  const navbar = document.getElementById("navbar");
  const progressBar = document.getElementById("scroll-progress-bar");
  const backTopCircle = document.getElementById("back-top-progress");
  const sections = document.querySelectorAll("section[id]");
  const hudDots = document.querySelectorAll(".hud-dot");
  const navLinks = document.querySelectorAll(".nav-link");

  function onScrollUpdate() {
    const scrollTop = window.scrollY;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(1, Math.max(0, scrollTop / max));

    navbar?.classList.toggle("scrolled", scrollTop > 40);
    if (progressBar) progressBar.style.width = `${pct * 100}%`;
    if (backTopCircle) backTopCircle.style.strokeDashoffset = String(157 - pct * 157);

    // Timeline beam growth
    const tl = document.getElementById("timeline");
    const beam = document.getElementById("timeline-beam");
    if (tl && beam) {
      const rect = tl.getBoundingClientRect();
      const viewMid = window.innerHeight * 0.65;
      const fill = Math.max(0, Math.min(1, (viewMid - rect.top) / rect.height));
      beam.style.height = `${fill * 100}%`;
    }

    // Active section indicator
    let activeId = "hero";
    sections.forEach((sec) => {
      if (scrollTop >= sec.offsetTop - 220) activeId = sec.id;
    });
    hudDots.forEach((d) => d.classList.toggle("active", d.dataset.section === activeId));
    navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${activeId}`));
  }
  window.addEventListener("scroll", onScrollUpdate, { passive: true });
  onScrollUpdate();

  document.getElementById("back-top")?.addEventListener("click", () => {
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
    window.CyberAudio?.click();
  });

  function runHeroEntrance() {
    if (typeof gsap !== "undefined") {
      gsap.from(".title-inner", {
        yPercent: 115,
        duration: 1.05,
        stagger: 0.14,
        ease: "power4.out"
      });
      gsap.from(".reveal-hero", {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        delay: 0.18
      });
      gsap.from(".hud-card", {
        x: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.16,
        ease: "power3.out",
        delay: 0.35
      });
    }
  }

  // Reveal-up + Count-Up Metrics via IntersectionObserver / ScrollTrigger
  const countUp = (el) => {
    if (el.dataset.counted) return;
    el.dataset.counted = "1";
    const target = Number(el.dataset.target);
    const decimals = Number(el.dataset.decimals || 0);
    const suffix = el.dataset.suffix || "";
    const start = performance.now();
    const dur = 1400;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = `${(target * eased).toFixed(decimals)}${suffix}`;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    document.querySelectorAll(".reveal-up").forEach((el) => {
      gsap.from(el, {
        y: 34,
        opacity: 0,
        duration: 0.82,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 86%", once: true }
      });
    });
    document.querySelectorAll(".metric-num").forEach((el) => {
      ScrollTrigger.create({
        trigger: el,
        start: "top 88%",
        once: true,
        onEnter: () => countUp(el)
      });
    });
  } else {
    document.querySelectorAll(".metric-num").forEach(countUp);
  }

  // =========================================================================
  // 10. LIVE GITHUB REPOS SYNC
  // =========================================================================
  (async function syncGitHub() {
    const statusEl = document.getElementById("gh-sync-status");
    const rowEl = document.getElementById("gh-repos-row");
    const user = cfg.profile.githubUsername;
    if (!statusEl || !rowEl || !user) return;

    try {
      const res = await fetch(`https://api.github.com/users/${encodeURIComponent(user)}/repos?sort=updated&per_page=4`);
      if (!res.ok) throw new Error("not found");
      const repos = await res.json();
      const filtered = repos.filter((r) => !r.fork).slice(0, 4);

      if (!filtered.length) {
        statusEl.textContent = "Ready to sync — push public repos to GitHub to display them live here.";
        return;
      }

      statusEl.textContent = `Live sync active · Showing ${filtered.length} latest public repos`;
      rowEl.innerHTML = filtered
        .map(
          (r) => `
        <a href="${r.html_url}" target="_blank" rel="noopener" class="gh-repo-chip">
          <strong>${r.name}</strong>
          <p>${r.description || "Open-source project on GitHub."}</p>
          <div class="gh-repo-meta">
            <span>${r.language || "Code"}</span>
            <span>★ ${r.stargazers_count}</span>
            <span>⑂ ${r.forks_count}</span>
          </div>
        </a>`
        )
        .join("");
    } catch {
      statusEl.textContent = "Public GitHub API ready — repos will populate automatically once online & published.";
    }
  })();

  // =========================================================================
  // 11. COPY EMAIL, CONTACT FORM & LIVE PKT CLOCK
  // =========================================================================
  document.getElementById("copy-email-btn")?.addEventListener("click", async () => {
    const email = cfg.profile.email;
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied ${email} to clipboard`);
      window.CyberAudio?.success();
    } catch {
      showToast(email);
    }
  });

  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const cfBtnText = document.getElementById("cf-btn-text");
  contactForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!contactForm.checkValidity()) {
      formStatus.style.color = "#ff5f7e";
      formStatus.textContent = "Please fill in all required fields with a valid email.";
      return;
    }

    if (cfBtnText) cfBtnText.textContent = "Transmitting...";
    const endpoint = cfg.profile.formspreeEndpoint;

    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          body: new FormData(contactForm),
          headers: { Accept: "application/json" }
        });
        if (!res.ok) throw new Error();
        formStatus.style.color = "#00ff9d";
        formStatus.textContent = "✓ Signal received! I will respond shortly.";
        contactForm.reset();
        window.CyberAudio?.success();
      } catch {
        formStatus.style.color = "#ff5f7e";
        formStatus.textContent = "Transmission error. Please use the direct email button.";
      }
    } else {
      await new Promise((r) => setTimeout(r, 700));
      formStatus.style.color = "#00ff9d";
      formStatus.textContent = "✓ Demo message queued! Add your Formspree endpoint in config.js for live delivery.";
      contactForm.reset();
      showToast("Signal simulated — configure Formspree in config.js");
      window.CyberAudio?.success();
    }
    if (cfBtnText) cfBtnText.textContent = "Transmit Signal";
  });

  // Live Local Clock (PKT)
  const clockEl = document.getElementById("local-clock");
  function updateClock() {
    if (!clockEl) return;
    try {
      const fmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: cfg.profile.timezone || "Asia/Karachi",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      }).format(new Date());
      clockEl.textContent = `${fmt} PKT`;
    } catch {
      clockEl.textContent = new Date().toLocaleTimeString();
    }
  }
  updateClock();
  setInterval(updateClock, 1000);
});
