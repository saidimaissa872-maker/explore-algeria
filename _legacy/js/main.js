/* ==========================================================================
   EXPLORE ALGERIA — Script commun
   ========================================================================== */
(function () {
  "use strict";

  var EA = (window.EA = window.EA || {});

  /* --------------------------- Icônes réutilisables ----------------------- */
  EA.icons = {
    heart:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5S4.5 16 2.2 11.5C.6 8.2 2.1 4.8 5.4 4.8c1.8 0 3.2 1 4.4 2.6C11 5.8 12.4 4.8 14.2 4.8c3.3 0 4.8 3.4 3.2 6.7C19.5 16 12 20.5 12 20.5z"/></svg>',
    arrow:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    up:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>',
    moon:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    sun:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>'
  };

  /* ------------------------------- Thème ---------------------------------- */
  var THEME_KEY = "ea_theme";

  function applyTheme(theme) {
    var root = document.documentElement;
    var btn = document.getElementById("themeToggle");
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
      if (btn) btn.innerHTML = EA.icons.sun;
    } else {
      root.removeAttribute("data-theme");
      if (btn) btn.innerHTML = EA.icons.moon;
    }
  }

  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
    var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(saved || (prefersDark ? "dark" : "light"));
    var btn = document.getElementById("themeToggle");
    if (btn) {
      btn.addEventListener("click", function () {
        var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
        try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
      });
    }
  }

  /* ------------------------------ Favoris --------------------------------- */
  var FAV_KEY = "ea_favs";

  EA.getFavs = function () {
    try {
      var raw = localStorage.getItem(FAV_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  };

  EA.saveFavs = function (arr) {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(arr)); } catch (e) {}
    updateFavBadges();
  };

  EA.isFav = function (id) { return EA.getFavs().indexOf(id) !== -1; };

  EA.toggleFav = function (id) {
    var favs = EA.getFavs();
    var i = favs.indexOf(id);
    var added;
    if (i > -1) { favs.splice(i, 1); added = false; }
    else { favs.push(id); added = true; }
    EA.saveFavs(favs);
    return added;
  };

  function updateFavBadges() {
    var n = EA.getFavs().length;
    var els = document.querySelectorAll("[data-fav-count]");
    for (var i = 0; i < els.length; i++) {
      els[i].textContent = n;
      els[i].style.display = n > 0 ? "" : "none";
    }
  }

  /* -------------------------------- Toast --------------------------------- */
  var toastEl, toastTimer;
  EA.toast = function (msg) {
    if (!toastEl) {
      toastEl = document.getElementById("toast");
      if (!toastEl) {
        toastEl = document.createElement("div");
        toastEl.id = "toast";
        toastEl.className = "toast";
        document.body.appendChild(toastEl);
      }
    }
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2600);
  };

  /* ------------------------ Carte destination (HTML) ---------------------- */
  EA.destCardHTML = function (d) {
    var fav = EA.isFav(d.id);
    return (
      '<article class="dest-card reveal">' +
        '<div class="dest-media">' +
          sceneSVG(d.scene) +
          '<span class="badge">' + categoryLabel(d.category) + "</span>" +
          '<button class="fav-btn' + (fav ? " is-fav" : "") + '" data-fav="' + d.id + '" ' +
            'aria-label="' + (fav ? "Retirer des favoris" : "Ajouter aux favoris") + '" aria-pressed="' + fav + '">' +
            EA.icons.heart +
          "</button>" +
        "</div>" +
        '<div class="dest-body">' +
          '<div class="dest-region">' + d.region + "</div>" +
          "<h3><a href=\"destination.html?id=" + d.id + "\">" + d.name + "</a></h3>" +
          '<p class="dest-short">' + d.short + "</p>" +
          '<div class="dest-rating">' +
            '<span class="stars">' + starsHTML(d.rating) + "</span>" +
            '<span class="num">' + d.rating.toFixed(1) + "</span>" +
            '<span class="reviews">(' + d.reviews + " avis)</span>" +
          "</div>" +
          '<div class="dest-foot">' +
            '<div class="dest-meta"><span class="k">Durée</span><span class="v">' + d.duration + "</span></div>" +
            '<a class="dest-link" href="destination.html?id=' + d.id + '">Découvrir ' + EA.icons.arrow + "</a>" +
          "</div>" +
        "</div>" +
      "</article>"
    );
  };

  /* --------------------- Animations d'apparition -------------------------- */
  var revealObserver = null;
  EA.observeReveals = function (root) {
    var scope = root || document;
    var items = scope.querySelectorAll(".reveal:not(.visible)");
    if (!("IntersectionObserver" in window)) {
      for (var i = 0; i < items.length; i++) items[i].classList.add("visible");
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    }
    for (var j = 0; j < items.length; j++) revealObserver.observe(items[j]);
  };

  /* ---------------------------- Newsletter -------------------------------- */
  function initNewsletter() {
    var form = document.getElementById("newsletterForm");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = form.querySelector("input[type=email]");
      var msg = form.parentNode.querySelector(".newsletter-msg");
      var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((input.value || "").trim());
      if (!ok) {
        if (msg) { msg.textContent = "Merci d'entrer un email valide."; msg.style.color = "#ffd2d8"; }
        input.focus();
        return;
      }
      try {
        var list = JSON.parse(localStorage.getItem("ea_newsletter") || "[]");
        if (list.indexOf(input.value.trim()) === -1) list.push(input.value.trim());
        localStorage.setItem("ea_newsletter", JSON.stringify(list));
      } catch (err) {}
      if (msg) { msg.textContent = "Merci ! Vous êtes bien inscrit(e) à la newsletter."; msg.style.color = "#f2d79a"; }
      form.reset();
      EA.toast("Inscription à la newsletter confirmée");
    });
  }

  /* ------------------------ Initialisation globale ------------------------ */
  function init() {
    initTheme();

    var year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();

    /* Header + retour en haut */
    var header = document.getElementById("header");
    var toTop = document.getElementById("toTop");
    function onScroll() {
      if (header) header.classList.toggle("scrolled", window.scrollY > 12);
      if (toTop) toTop.classList.toggle("show", window.scrollY > 600);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    if (toTop) toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

    /* Menu mobile */
    var toggle = document.getElementById("navToggle");
    var links = document.getElementById("navLinks");
    if (toggle && links) {
      toggle.addEventListener("click", function () {
        var open = links.classList.toggle("open");
        toggle.classList.toggle("open", open);
        toggle.setAttribute("aria-expanded", String(open));
      });
      var items = links.querySelectorAll("a");
      for (var i = 0; i < items.length; i++) {
        items[i].addEventListener("click", function () {
          links.classList.remove("open");
          toggle.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        });
      }
    }

    /* Favoris : clic délégué */
    document.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest(".fav-btn") : null;
      if (!btn) return;
      e.preventDefault();
      var id = btn.getAttribute("data-fav");
      var added = EA.toggleFav(id);
      btn.classList.toggle("is-fav", added);
      btn.setAttribute("aria-pressed", String(added));
      btn.setAttribute("aria-label", added ? "Retirer des favoris" : "Ajouter aux favoris");
      var d = getDestinationById(id);
      EA.toast((added ? "Ajouté aux favoris : " : "Retiré des favoris : ") + (d ? d.name : ""));
    });

    updateFavBadges();
    initNewsletter();
    EA.observeReveals(document);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
