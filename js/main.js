/* =====================================================================
   kasapdev — Developer Portfolio · main.js (classic script, no modules)
   Depends on window.WUS from assets/js/core.js (theme + shortcuts + store).
   Handles: project/skill rendering, mobile drawer, navbar scroll state,
   scroll-reveal, active-nav highlighting, smooth scroll, back-to-top, help.
   ===================================================================== */
(function () {
  "use strict";

  var GH = "https://github.com/kasapdev";
  var PAGES = "https://kasapdev.github.io";

  /* ---------- Data ---------- */
  // Each project: name, repo (used for Live + Code URLs), description, tags, icon (inline SVG paths).
  var PROJECTS = [
    {
      name: "Password Generator Pro", repo: "password-generator-pro",
      desc: "Cryptographically-secure passwords with live strength & entropy analysis.",
      tags: ["Security", "Crypto"],
      icon: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'
    },
    {
      name: "QR Generator Pro", repo: "qr-generator-pro",
      desc: "QR codes for URL, WiFi, email, phone & SMS — PNG & SVG export.",
      tags: ["QR", "Export"],
      icon: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3M21 14v7M14 21h3"/>'
    },
    {
      name: "JSON Formatter Pro", repo: "json-formatter-pro",
      desc: "Beautify, minify, validate & inspect JSON with syntax highlighting.",
      tags: ["JSON", "DevTool"],
      icon: '<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1"/><path d="M16 3h1a2 2 0 0 1 2 2v5a2 2 0 0 0 2 2 2 2 0 0 0-2 2v5a2 2 0 0 1-2 2h-1"/>'
    },
    {
      name: "Discord Embed Builder Pro", repo: "discord-embed-builder-pro",
      desc: "Design rich Discord embeds visually with live preview & webhook JSON.",
      tags: ["Discord", "Builder"],
      icon: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'
    },
    {
      name: "Color Palette Generator Pro", repo: "color-palette-generator-pro",
      desc: "Generate HEX / RGB / HSL palettes with harmony modes.",
      tags: ["Color", "Design"],
      icon: '<circle cx="13.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="10.5" r="2.5"/><circle cx="8.5" cy="7.5" r="2.5"/><circle cx="6.5" cy="12.5" r="2.5"/><path d="M12 22a10 10 0 1 1 0-20 8 8 0 0 1 0 16h-1.5a2 2 0 0 0-1 3.7"/>'
    },
    {
      name: "Pomodoro Timer Pro", repo: "pomodoro-timer-pro",
      desc: "Focus timer with SVG ring, stats, streaks & gentle chimes.",
      tags: ["Focus", "Timer"],
      icon: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6M12 5V2"/>'
    },
    {
      name: "Markdown Notepad Pro", repo: "markdown-notepad-pro",
      desc: "Live markdown editor with multi-note management & autosave.",
      tags: ["Markdown", "Notes"],
      icon: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 15V9l3 3 3-3v6M17 9v4M15 13l2 2 2-2"/>'
    },
    {
      name: "FiveM Command Builder Pro", repo: "fivem-command-builder-pro",
      desc: "Generate Native / QBCore / ESX Lua commands instantly.",
      tags: ["FiveM", "Lua"],
      icon: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>'
    },
    {
      name: "Maintenance Page Generator Pro", repo: "maintenance-page-pro",
      desc: 'Design & export beautiful "under maintenance" pages.',
      tags: ["Page", "Export"],
      icon: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2-2z"/>'
    },
    {
      name: "Status Page Pro", repo: "status-page-pro",
      desc: "A self-hosted service status dashboard — no backend.",
      tags: ["Status", "Dashboard"],
      icon: '<path d="M3 12h4l2 6 4-14 2 8h6"/>'
    },
    {
      name: "Coming Soon Builder Pro", repo: "coming-soon-pro",
      desc: "Build stunning launch countdown pages with email capture.",
      tags: ["Launch", "Countdown"],
      icon: '<path d="M5 3h14M5 21h14M7 3c0 4 4 5 5 6 1-1 5-2 5-6M7 21c0-4 4-5 5-6 1 1 5 2 5 6"/>'
    },
    {
      name: "Error Page Builder Pro", repo: "error-page-pro",
      desc: "Craft & export gorgeous 404 / 500 / error pages.",
      tags: ["Error", "Builder"],
      icon: '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>'
    }
  ];

  var SKILLS = [
    { name: "HTML5", icon: '<path d="M5 3l1.5 16L12 21l5.5-2L19 3z"/><path d="M8 7h8l-.5 5-3.5 1-3.5-1"/>' },
    { name: "CSS3", icon: '<path d="M5 3l1.5 16L12 21l5.5-2L19 3z"/><path d="M16 7H8l.4 4h7l-.4 4.5L12 16.5"/>' },
    { name: "JavaScript", icon: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 12v4a1.5 1.5 0 0 1-3 0M13 16a2 2 0 0 0 4 0c0-2.5-3.5-2-3.5-4a1.5 1.5 0 0 1 3 0"/>' },
    { name: "Git", icon: '<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="9" r="2.5"/><path d="M6 8.5v7M6 15.5a8 8 0 0 0 8-6"/>' },
    { name: "GitHub", icon: '<path d="M12 2A10 10 0 0 0 9 21.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.3-3.4-1.3-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.5-1.1-4.5-5a3.9 3.9 0 0 1 1-2.7 3.6 3.6 0 0 1 .1-2.7s.8-.3 2.7 1a9.3 9.3 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .4 1 .2 2 .1 2.7a3.9 3.9 0 0 1 1 2.7c0 3.9-2.3 4.7-4.5 5 .3.3.6.9.6 1.8v2.6c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/>' },
    { name: "Node.js", icon: '<path d="M12 2 21 7v10l-9 5-9-5V7z"/><path d="M9 9v4a1.5 1.5 0 0 0 3 0V8.5M14 14a1.7 1.7 0 0 0 3.2 0c0-2-3-1.5-3-3.2a1.4 1.4 0 0 1 2.7 0"/>' },
    { name: "VS Code", icon: '<path d="M17 3 7 11l-3-2.2L3 10l3 2-3 2 1 1.2L7 13l10 8 4-2V5z"/><path d="M17 7v10l-7-5z"/>' }
  ];

  /* ---------- Render helpers ---------- */
  function svg(paths, w) {
    var s = w || 24;
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s +
      '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      paths + "</svg>";
  }

  function renderProjects() {
    var grid = document.getElementById("projectGrid");
    if (!grid) return;
    var esc = WUS.escapeHtml;
    var html = PROJECTS.map(function (p) {
      var live = PAGES + "/" + p.repo + "/";
      var code = GH + "/" + p.repo;
      var tags = p.tags.map(function (t) {
        return '<span class="badge">' + esc(t) + "</span>";
      }).join("");
      return '' +
        '<article class="pcard reveal">' +
          '<div class="pcard__icon" aria-hidden="true">' + svg(p.icon, 26) + "</div>" +
          '<h3 class="pcard__name">' + esc(p.name) + "</h3>" +
          '<p class="pcard__desc">' + esc(p.desc) + "</p>" +
          '<div class="pcard__tags">' + tags + "</div>" +
          '<div class="pcard__links">' +
            '<a class="btn btn--primary btn--sm" href="' + live + '" target="_blank" rel="noopener" aria-label="Live demo of ' + esc(p.name) + '">Live Demo</a>' +
            '<a class="btn btn--ghost btn--sm" href="' + code + '" target="_blank" rel="noopener" aria-label="Source code of ' + esc(p.name) + '">Code</a>' +
          "</div>" +
        "</article>";
    }).join("");
    grid.innerHTML = html;
  }

  function renderSkills() {
    var grid = document.getElementById("skillGrid");
    if (!grid) return;
    grid.innerHTML = SKILLS.map(function (s) {
      return '<div class="skill"><span class="skill__ic" aria-hidden="true">' +
        svg(s.icon, 18) + "</span>" + WUS.escapeHtml(s.name) + "</div>";
    }).join("");
  }

  /* ---------- Navbar scroll state + back-to-top FAB ---------- */
  function initScrollFx() {
    var nav = document.getElementById("nav");
    var fab = document.getElementById("fab");
    function onScroll() {
      var y = window.pageYOffset || document.documentElement.scrollTop;
      if (nav) nav.classList.toggle("is-scrolled", y > 60);
      if (fab) {
        var show = y > 600;
        fab.classList.toggle("is-visible", show);
        if (show) fab.removeAttribute("hidden"); else fab.setAttribute("hidden", "");
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Smooth scroll for in-page anchors ---------- */
  function scrollToHash(hash) {
    if (!hash || hash === "#top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    var target = document.querySelector(hash);
    if (!target) return;
    var top = target.getBoundingClientRect().top + window.pageYOffset - 64;
    window.scrollTo({ top: top, behavior: "smooth" });
  }

  function initSmoothScroll() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var hash = a.getAttribute("href");
      if (hash.length < 2 && hash !== "#top") return;
      e.preventDefault();
      closeDrawer();
      scrollToHash(hash);
      try { history.replaceState(null, "", hash); } catch (err) { /* file:// — ignore */ }
    });
  }

  /* ---------- Mobile drawer ---------- */
  var drawer, drawerBackdrop, burger;
  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    drawerBackdrop.removeAttribute("hidden");
    burger.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }
  function closeDrawer() {
    if (!drawer || !drawer.classList.contains("is-open")) return;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    drawerBackdrop.setAttribute("hidden", "");
    burger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }
  function initDrawer() {
    drawer = document.getElementById("drawer");
    drawerBackdrop = document.getElementById("drawerBackdrop");
    burger = document.getElementById("burger");
    var close = document.getElementById("drawerClose");
    if (burger) burger.addEventListener("click", openDrawer);
    if (close) close.addEventListener("click", closeDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener("click", closeDrawer);
  }

  /* ---------- Scroll-reveal via IntersectionObserver ---------- */
  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Active nav link based on scroll position ---------- */
  function initActiveNav() {
    var links = Array.prototype.slice.call(document.querySelectorAll(".nav__link"));
    if (!links.length || !("IntersectionObserver" in window)) return;
    var map = {};
    links.forEach(function (l) {
      var id = l.getAttribute("href").slice(1);
      var sec = document.getElementById(id);
      if (sec) map[id] = l;
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          links.forEach(function (l) { l.classList.remove("is-active"); });
          var active = map[entry.target.id];
          if (active) active.classList.add("is-active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    Object.keys(map).forEach(function (id) {
      io.observe(document.getElementById(id));
    });
  }

  /* ---------- Back-to-top buttons ---------- */
  function initBackTop() {
    ["backTop", "fab"].forEach(function (id) {
      var b = document.getElementById(id);
      if (b) b.addEventListener("click", function () { scrollToHash("#top"); });
    });
  }

  /* ---------- Shortcuts help modal ---------- */
  var modal;
  function openHelp() { if (modal) modal.removeAttribute("hidden"); }
  function closeHelp() { if (modal) modal.setAttribute("hidden", ""); }
  function initHelp() {
    modal = document.getElementById("helpModal");
    var close = document.getElementById("helpClose");
    if (close) close.addEventListener("click", closeHelp);
    if (modal) {
      modal.addEventListener("click", function (e) {
        if (e.target === modal) closeHelp();
      });
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeHelp(); closeDrawer(); }
    });
  }

  /* ---------- Keyboard shortcuts (via WUS) ---------- */
  function initShortcuts() {
    try {
      WUS.registerShortcut("?", openHelp, "Show keyboard shortcuts");
      WUS.registerShortcut("t", function () { WUS.toggleTheme(); }, "Toggle theme");
      WUS.registerShortcut("p", function () { scrollToHash("#projects"); }, "Jump to Projects");
      WUS.registerShortcut("c", function () { scrollToHash("#contact"); }, "Jump to Contact");
      WUS.registerShortcut("g", function () { scrollToHash("#top"); }, "Back to top");
    } catch (err) {
      // Non-fatal: shortcuts are an enhancement.
      console.warn("Shortcut registration skipped:", err);
    }
  }

  /* ---------- Boot ---------- */
  function init() {
    try {
      renderProjects();
      renderSkills();
      initDrawer();
      initScrollFx();
      initSmoothScroll();
      initReveal();
      initActiveNav();
      initBackTop();
      initHelp();
      initShortcuts();
    } catch (err) {
      console.error(err);
      if (window.WUS && WUS.toast) WUS.toast("Something went wrong loading the page.", "error");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
