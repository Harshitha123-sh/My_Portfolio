/* =========================================================
   HARSHITHA S — PORTFOLIO
   script.js — vanilla JS, modular, no dependencies
   ========================================================= */
(function () {
  "use strict";

  /* ---------------------------------------------------------
     0. Loading screen
  --------------------------------------------------------- */
  function initLoader() {
    const loader = document.getElementById("loading-screen");
    if (!loader) return;
    window.addEventListener("load", () => {
      setTimeout(() => loader.classList.add("hidden"), 350);
    });
    // Safety fallback in case load event is delayed
    setTimeout(() => loader.classList.add("hidden"), 2500);
  }

  /* ---------------------------------------------------------
     1. Custom cursor
  --------------------------------------------------------- */
  function initCustomCursor() {
    if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
    const dot = document.querySelector(".cursor-dot");
    const ring = document.querySelector(".cursor-ring");
    if (!dot || !ring) return;

    let dotX = 0, dotY = 0, ringX = 0, ringY = 0;
    let mouseX = 0, mouseY = 0;

    document.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function raf() {
      dotX += (mouseX - dotX) * 0.9;
      dotY += (mouseY - dotY) * 0.9;
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      dot.style.transform = `translate(${dotX}px, ${dotY}px) translate(-50%,-50%)`;
      ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%,-50%)`;
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    const interactive = "a, button, input, textarea, .btn, .skill-card, .project-card, .cert-card, .achieve-card";
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest(interactive)) ring.classList.add("active");
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest(interactive)) ring.classList.remove("active");
    });
  }

  /* ---------------------------------------------------------
     2. Mouse glow effect
  --------------------------------------------------------- */
  function initMouseGlow() {
    const glow = document.querySelector(".mouse-glow");
    if (!glow) return;
    document.addEventListener("mousemove", (e) => {
      glow.style.setProperty("--mx", e.clientX + "px");
      glow.style.setProperty("--my", e.clientY + "px");
    });
  }

  /* ---------------------------------------------------------
     3. Particle background (canvas)
  --------------------------------------------------------- */
  function initParticles() {
    const canvas = document.getElementById("particle-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w, h, particles;
    const COLORS = ["56,189,248", "99,102,241"];

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    function makeParticles() {
      const count = Math.min(70, Math.floor((w * h) / 22000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.6 + 0.6,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        c: COLORS[Math.floor(Math.random() * COLORS.length)],
      }));
    }
    function step() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.c},0.55)`;
        ctx.fill();
      });
      // connecting lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(56,189,248,${0.12 * (1 - dist / 120)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(step);
    }

    resize();
    makeParticles();
    requestAnimationFrame(step);
    window.addEventListener("resize", () => {
      resize();
      makeParticles();
    });
  }

  /* ---------------------------------------------------------
     4. Sticky navbar + scroll progress + scroll spy
  --------------------------------------------------------- */
  function initScrollUI() {
    const navbar = document.querySelector(".navbar");
    const progress = document.getElementById("scroll-progress");
    const backToTop = document.getElementById("back-to-top");
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-links a");

    function onScroll() {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;

      if (navbar) navbar.classList.toggle("scrolled", scrollY > 40);
      if (progress) progress.style.width = pct + "%";
      if (backToTop) backToTop.classList.toggle("show", scrollY > 500);

      let current = "";
      sections.forEach((sec) => {
        const top = sec.offsetTop - 140;
        if (scrollY >= top) current = sec.getAttribute("id");
      });
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + current);
      });
    }

    document.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backToTop) {
      backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* ---------------------------------------------------------
     5. Mobile nav toggle + smooth anchor navigation
  --------------------------------------------------------- */
  function initNavToggle() {
    const toggle = document.getElementById("nav-toggle");
    const links = document.querySelector(".nav-links");
    if (!toggle || !links) return;
    toggle.addEventListener("click", () => {
      toggle.classList.toggle("open");
      links.classList.toggle("open");
    });
    links.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        toggle.classList.remove("open");
        links.classList.remove("open");
      });
    });
  }

  function initSmoothAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        const id = a.getAttribute("href");
        if (id.length < 2) return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        const navH = document.querySelector(".navbar").offsetHeight;
        const top = target.getBoundingClientRect().top + window.scrollY - navH + 1;
        window.scrollTo({ top, behavior: "smooth" });
      });
    });
  }

  /* ---------------------------------------------------------
     6. Typing animation (hero role)
  --------------------------------------------------------- */
  function initTyping() {
    const el = document.getElementById("typing-target");
    if (!el) return;
    const phrases = [
      "Python Developer",
      "Data Analytics Intern",
      "Django Web Developer",
      "Building data-driven applications",
    ];
    let phraseIndex = 0, charIndex = 0, deleting = false;

    function tick() {
      const current = phrases[phraseIndex];
      if (!deleting) {
        charIndex++;
        el.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          setTimeout(tick, 1400);
          return;
        }
      } else {
        charIndex--;
        el.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
        }
      }
      setTimeout(tick, deleting ? 35 : 65);
    }
    tick();
  }

  /* ---------------------------------------------------------
     7. Reveal-on-scroll (IntersectionObserver)
  --------------------------------------------------------- */
  function initReveal() {
    const items = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .stagger");
    if (!items.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    items.forEach((item) => io.observe(item));
  }

  /* ---------------------------------------------------------
     8. Animated skill bars (fill when visible)
  --------------------------------------------------------- */
  function initSkillBars() {
    const bars = document.querySelectorAll(".skill-bar-fill");
    if (!bars.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const fill = entry.target;
            fill.style.width = fill.dataset.pct + "%";
            io.unobserve(fill);
          }
        });
      },
      { threshold: 0.4 }
    );
    bars.forEach((bar) => io.observe(bar));
  }

  /* ---------------------------------------------------------
     9. Counter animation (stats / achievements)
  --------------------------------------------------------- */
  function initCounters() {
    const counters = document.querySelectorAll("[data-counter]");
    if (!counters.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseFloat(el.dataset.counter);
          const suffix = el.dataset.suffix || "";
          const duration = 1400;
          const start = performance.now();
          function frame(now) {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            const val = target * eased;
            el.textContent = (Number.isInteger(target) ? Math.floor(val) : val.toFixed(1)) + suffix;
            if (p < 1) requestAnimationFrame(frame);
            else el.textContent = target + suffix;
          }
          requestAnimationFrame(frame);
          io.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((c) => io.observe(c));
  }

  /* ---------------------------------------------------------
     10. Skill category tabs
  --------------------------------------------------------- */
  function initSkillTabs() {
    const tabs = document.querySelectorAll(".skill-tab");
    const panels = document.querySelectorAll(".skill-panel");
    if (!tabs.length) return;
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => t.classList.remove("active"));
        panels.forEach((p) => p.classList.remove("active"));
        tab.classList.add("active");
        const target = document.getElementById(tab.dataset.target);
        if (target) target.classList.add("active");
        // re-trigger bar animation for newly shown panel
        target.querySelectorAll(".skill-bar-fill").forEach((fill) => {
          fill.style.width = "0%";
          requestAnimationFrame(() => {
            requestAnimationFrame(() => (fill.style.width = fill.dataset.pct + "%"));
          });
        });
      });
    });
  }

  /* ---------------------------------------------------------
     11. Project filter
  --------------------------------------------------------- */
  function initProjectFilter() {
    const filters = document.querySelectorAll(".filter-chip");
    const cards = document.querySelectorAll(".project-card");
    if (!filters.length) return;
    filters.forEach((btn) => {
      btn.addEventListener("click", () => {
        filters.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const filter = btn.dataset.filter;
        cards.forEach((card) => {
          const match = filter === "all" || card.dataset.tags.includes(filter);
          card.style.display = match ? "" : "none";
        });
      });
    });
  }

  /* ---------------------------------------------------------
     12. Contact form validation (client-side only)
  --------------------------------------------------------- */
  function initForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;
    const status = document.getElementById("form-status");

    function setError(field, msg) {
      const wrap = field.closest(".field");
      wrap.classList.toggle("error", !!msg);
      const errEl = wrap.querySelector(".err-msg");
      if (errEl) errEl.textContent = msg || "";
    }

    function validEmail(val) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.querySelector("#f-name");
      const email = form.querySelector("#f-email");
      const message = form.querySelector("#f-message");
      let ok = true;

      if (!name.value.trim()) { setError(name, "Please enter your name."); ok = false; }
      else setError(name, "");

      if (!email.value.trim()) { setError(email, "Please enter your email."); ok = false; }
      else if (!validEmail(email.value.trim())) { setError(email, "Please enter a valid email."); ok = false; }
      else setError(email, "");

      if (!message.value.trim()) { setError(message, "Please enter a message."); ok = false; }
      else setError(message, "");

      if (!ok) {
        status.textContent = "Please fix the highlighted fields.";
        status.className = "form-status bad";
        return;
      }

      status.textContent = "Message ready — connect a backend or mail service to send it.";
      status.className = "form-status ok";
      form.reset();
    });
  }

  /* ---------------------------------------------------------
     13. Init
  --------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("year").textContent = new Date().getFullYear();
    initLoader();
    initCustomCursor();
    initMouseGlow();
    initParticles();
    initScrollUI();
    initNavToggle();
    initSmoothAnchors();
    initTyping();
    initReveal();
    initSkillBars();
    initCounters();
    initSkillTabs();
    initProjectFilter();
    initForm();
  });
})();
