/* TACA says: Aye Chan Aung Thwin portfolio — all interactions (vanilla JS, no dependencies) */
(() => {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Theme (dark by default, choice kept for the tab session) ---------- */
  const initTheme = () => {
    const body = document.body;

    /* TACA says: storage can throw in strict privacy modes — a failed save must never break boot or the toggle */
    const apply = (theme) => {
      body.dataset.theme = theme === "light" ? "light" : "dark";
      try { sessionStorage.setItem("acat-theme", body.dataset.theme); } catch (err) { /* TACA says: ignore */ }
    };

    let saved = null;
    try { saved = sessionStorage.getItem("acat-theme"); } catch (err) { saved = null; }
    apply(saved === "light" ? "light" : "dark");

    $("#themeToggle").addEventListener("click", () => {
      apply(body.dataset.theme === "light" ? "dark" : "light");
    });
  };

  /* ---------- 2. Sticky header + scroll progress bar ---------- */
  const initScrollHeader = () => {
    const header = $("#siteHeader");
    const bar = $("#scrollProgressBar");
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = max > 0 ? `${(window.scrollY / max) * 100}%` : "0%";
    };
    document.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  };

  /* ---------- 3. Mobile menu ---------- */
  const initMobileMenu = () => {
    const toggle = $("#navToggle");
    const menu = $("#mobileMenu");
    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("is-open");
      toggle.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      // TACA says: freeze the page while the menu is open — otherwise the content keeps
      // scrolling under the fixed header/menu and the two UIs visually overlap
      document.body.classList.toggle("nav-locked", open);
    });
    $$("a", menu).forEach((link) =>
      link.addEventListener("click", () => {
        menu.classList.remove("is-open");
        toggle.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("nav-locked");
      })
    );
  };

  /* ---------- 4. Scroll-spy nav highlighting ---------- */
  const initScrollSpy = () => {
    const links = $$(".nav__link");
    const sections = links
      .map((l) => $(l.getAttribute("href")))
      .filter(Boolean);
    const spy = () => {
      const probe = window.scrollY + window.innerHeight * 0.35;
      let current = sections[0];
      sections.forEach((s) => { if (s.offsetTop <= probe) current = s; });
      links.forEach((l) =>
        l.classList.toggle("is-active", current && l.getAttribute("href") === `#${current.id}`)
      );
    };
    document.addEventListener("scroll", spy, { passive: true });
    spy();
  };

  /* ---------- 5. Reveal-on-scroll (IntersectionObserver) ---------- */
  const initReveal = () => {
    const items = $$(".reveal");
    if (reducedMotion) { items.forEach((el) => el.classList.add("is-visible")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach((el) => io.observe(el));
  };

  /* ---------- 6. Typewriter in the hero ---------- */
  const initTypewriter = () => {
    const el = $("#typewriter");
    if (!el) return;
    let words = [];
    try { words = JSON.parse(el.dataset.words || "[]"); } catch { words = []; }
    if (!words.length || reducedMotion) { el.textContent = words[0] || ""; return; }
    let w = 0, i = 0, deleting = false;
    const tick = () => {
      const word = words[w];
      i += deleting ? -1 : 1;
      el.textContent = word.slice(0, i);
      let delay = deleting ? 40 : 85;
      if (!deleting && i === word.length) { delay = 1600; deleting = true; }
      else if (deleting && i === 0) { deleting = false; w = (w + 1) % words.length; delay = 350; }
      setTimeout(tick, delay);
    };
    tick();
  };

  /* ---------- 7. Animated counters in hero stats ---------- */
  const initCounters = () => {
    const nums = $$(".stat-num");
    if (!nums.length) return;
    if (reducedMotion) { nums.forEach((n) => (n.textContent = n.dataset.count)); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        io.unobserve(el);
        const target = parseInt(el.dataset.count, 10) || 0;
        const dur = 1600;
        const start = performance.now();
        const step = (now) => {
          const p = Math.min((now - start) / dur, 1);
          el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.6 });
    nums.forEach((n) => io.observe(n));
  };

  /* ---------- 8. Skill bars fill when visible ---------- */
  const initSkills = () => {
    const bars = $$(".skill__bar span[data-level]");
    if (!bars.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.style.width = `${e.target.dataset.level}%`;
        io.unobserve(e.target);
      });
    }, { threshold: 0.4 });
    bars.forEach((b) => io.observe(b));
  };

  /* ---------- 9. Card cursor glow + subtle 3D tilt ---------- */
  const initTilt = () => {
    if (reducedMotion) return;
    $$(".tilt-card").forEach((card) => {
      card.addEventListener("pointermove", (ev) => {
        const r = card.getBoundingClientRect();
        const x = ev.clientX - r.left;
        const y = ev.clientY - r.top;
        card.style.setProperty("--mx", `${x}px`);
        card.style.setProperty("--my", `${y}px`);
        const rx = ((y / r.height) - 0.5) * -6;
        const ry = ((x / r.width) - 0.5) * 6;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      });
      card.addEventListener("pointerleave", () => { card.style.transform = ""; });
    });
  };

  /* ---------- 10. Custom cursor (fine pointers only) ---------- */
  const initCursor = () => {
    const dot = $("#cursorDot");
    const ring = $("#cursorRing");
    if (!dot || !ring) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine || reducedMotion) { dot.remove(); ring.remove(); return; }
    let rx = 0, ry = 0, tx = 0, ty = 0;
    document.addEventListener("pointermove", (e) => {
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
      tx = e.clientX; ty = e.clientY;
      document.body.classList.add("cursor-live");
    });
    const loop = () => {
      rx += (tx - rx) * 0.16;
      ry += (ty - ry) * 0.16;
      ring.style.left = `${rx}px`;
      ring.style.top = `${ry}px`;
      requestAnimationFrame(loop);
    };
    loop();
    document.addEventListener("mouseleave", () => document.body.classList.remove("cursor-live"));
    const hoverSel = "a, button, .work-card, .service-card, .chip";
    document.addEventListener("pointerover", (e) => {
      if (e.target.closest(hoverSel)) document.body.classList.add("cursor-hover");
    });
    document.addEventListener("pointerout", (e) => {
      if (e.target.closest(hoverSel)) document.body.classList.remove("cursor-hover");
    });
  };

  /* ---------- 11. Portfolio filtering + copy button ---------- */
  const initWork = () => {
    const chips = $$("#workFilters .chip");
    const cards = $$("#workGrid .work-card");
    const empty = $("#workEmpty");
    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        chips.forEach((c) => c.classList.remove("is-active"));
        chip.classList.add("is-active");
        const f = chip.dataset.filter;
        let visible = 0;
        cards.forEach((card) => {
          const show = f === "all" || (card.dataset.cat || "").split(" ").includes(f);
          card.classList.toggle("is-hidden", !show);
          if (show) visible += 1;
        });
        if (empty) empty.hidden = visible !== 0;
      });
    });

    const btn = $(".copy-btn");
    if (!btn) return;
    const fallbackCopy = (text) => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (err) { /* TACA says: no-op */ }
      ta.remove();
    };
    btn.addEventListener("click", (event) => {
      // TACA says: the button sits inside the taca-cli work-card anchor (target="_blank") —
      // swallow the click so pressing Copy never opens the GitHub repo; it must only copy
      event.preventDefault();
      event.stopPropagation();
      const src = document.getElementById(btn.dataset.copyTarget);
      const text = src ? src.textContent.trim() : "";
      if (!text) return;
      const done = () => {
        const old = btn.textContent;
        btn.textContent = "Copied!";
        btn.classList.add("is-copied");
        setTimeout(() => {
          btn.textContent = old;
          btn.classList.remove("is-copied");
        }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(() => { fallbackCopy(text); done(); });
      } else {
        fallbackCopy(text);
        done();
      }
    });
  };

  /* ---------- 12. Profile video: silent, rounded, loops forever ---------- */
  const initProfileVideo = () => {
    const video = $("#profileVideo");
    if (!video) return;

    /* TACA says: belt-and-braces muting — muted attribute can be dropped by innerHTML round-trips, so force the property */
    video.muted = true;
    video.defaultMuted = true;
    video.volume = 0;
    video.controls = false;
    video.removeAttribute("controls");
    video.removeAttribute("crossorigin");

    /* TACA says: `loop` handles repeating, but some browsers drop it — restart explicitly on ended */
    const restart = () => {
      try {
        video.currentTime = 0;
        const p = video.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      } catch (err) {
        /* TACA says: play() can throw during autoplay-policy hiccups; looping still recovers on next user gesture */
      }
    };
    video.addEventListener("ended", restart);

    /* TACA says: autoplay can be blocked until first interaction — retry muted playback on any user gesture */
    const kickstart = () => {
      video.muted = true;
      const p = video.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    };
    ["pointerdown", "keydown", "touchstart", "click"].forEach((evt) => {
      document.addEventListener(evt, kickstart, { once: true, passive: true });
    });

    /* TACA says: if the video file is missing, fall back to the still portrait instead of a broken player */
    video.addEventListener("error", () => {
      const frame = video.parentElement;
      if (!frame) return;
      const img = document.createElement("img");
      img.src = "img/aye-chan-01.png";
      img.alt = "Aye Chan looking straight ahead";
      img.className = "hero__img";
      video.replaceWith(img);
    });
  };

  /* ---------- 13. Age: birth-year based (currentYear - birthYear), self-updating at midnight ---------- */
  const initAge = () => {
    const el = $("#ageText");
    if (!el) return;

    const render = () => {
      /* TACA says: year-only calculation per the owner's spec — age = currentYear - data-birth-year;
         no month/day precision. Falls back to a bare year inside data-birth if that is all that exists. */
      const year = parseInt(el.dataset.birthYear || el.dataset.birth || "", 10);
      if (!year || year < 1900 || year > new Date().getFullYear()) { el.textContent = ""; return; }
      el.textContent = `, ${new Date().getFullYear() - year} years old`;
    };

    render();

    /* TACA says: re-render just after midnight so a long-open tab rolls over on Jan 1 automatically */
    const scheduleMidnight = () => {
      const now = new Date();
      const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 5);
      setTimeout(() => { render(); scheduleMidnight(); }, next - now);
    };
    scheduleMidnight();
  };

  /* ---------- 14. Footer year ---------- */
  const initYear = () => {
    const y = $("#year");
    if (y) y.textContent = String(new Date().getFullYear());
  };

  /* ---------- 15. 3D skills sphere (TagCloud.js port from the user's 3d-skills build) ---------- */
  const initSkillSphere = () => {
    const stage = $(".skill-sphere");
    if (!stage || typeof TagCloud !== "function") return;
    let items = [];
    try { items = JSON.parse(stage.dataset.languages || "[]"); } catch (err) { items = []; }
    if (!items.length) return;
    // TACA says: reduced motion gets a static inline word cloud — same languages, no rotation
    if (reducedMotion) {
      stage.classList.add("is-static");
      stage.innerHTML = "<div class=\"tagcloud\">" +
        items.map((x) => "<span class=\"tagcloud--item\">" + x + "</span>").join("") +
        "</div>";
      return;
    }
    // TACA says: demo speeds tuned down one notch so the labels stay readable beside the copy;
    // radius scales with the stage so phone screens (S25+ ~384px) never clip edge labels —
    // TagCloud positions absolutely, so a fixed 220px radius overflows a narrow stage
    const radius = Math.min(220, Math.max(130, Math.floor(stage.clientWidth * 0.38)));
    TagCloud(stage, items, {
      radius: radius,
      maxSpeed: "normal",
      initSpeed: "normal",
      direction: 135,
      keep: true
    });
  };

  /* ---------- boot ---------- */
  const boot = () => {
    initTheme();
    initScrollHeader();
    initMobileMenu();
    initScrollSpy();
    initReveal();
    initTypewriter();
    initCounters();
    initSkills();
    initSkillSphere();
    initTilt();
    initCursor();
    initWork();
    initProfileVideo();
    initAge();
    initYear();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
