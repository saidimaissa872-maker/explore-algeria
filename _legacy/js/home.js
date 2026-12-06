/* ==========================================================================
   EXPLORE ALGERIA — Page d'accueil
   ========================================================================== */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    /* ----------------------------- Hero visuel --------------------------- */
    var heroMedia = document.getElementById("heroMedia");
    if (heroMedia) heroMedia.innerHTML = sceneSVG("desert");

    /* ----------------------------- Statistiques -------------------------- */
    var heroStats = document.getElementById("heroStats");
    if (heroStats) {
      heroStats.innerHTML = STATS.map(function (s) {
        return '<div class="hero-stat"><b>' + s.value + "</b><span>" + s.label + "</span></div>";
      }).join("");
    }

    /* ------------------------- Recherche du hero ------------------------- */
    var catSelect = document.getElementById("heroSearchCat");
    if (catSelect) {
      catSelect.innerHTML =
        '<option value="">Toutes catégories</option>' +
        CATEGORIES.filter(function (c) { return c.id !== "all"; })
          .map(function (c) { return '<option value="' + c.id + '">' + c.label + "</option>"; })
          .join("");
    }

    var heroSearch = document.getElementById("heroSearch");
    if (heroSearch) {
      heroSearch.addEventListener("submit", function (e) {
        e.preventDefault();
        var q = document.getElementById("heroSearchInput").value.trim();
        var cat = catSelect ? catSelect.value : "";
        var params = [];
        if (q) params.push("q=" + encodeURIComponent(q));
        if (cat) params.push("cat=" + encodeURIComponent(cat));
        window.location.href = "destinations.html" + (params.length ? "?" + params.join("&") : "");
      });
    }

    /* --------------------- Destinations vedettes ------------------------- */
    var featuredGrid = document.getElementById("featuredGrid");
    if (featuredGrid) {
      var featured = DESTINATIONS.slice().sort(function (a, b) { return b.rating - a.rating; }).slice(0, 6);
      featuredGrid.innerHTML = featured.map(EA.destCardHTML).join("");
      EA.observeReveals(featuredGrid);
    }

    /* --------------------------- Catégories ------------------------------ */
    var catIcons = {
      ville: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M5 21V8l5-4v17M14 21V11l5-3v13"/><path d="M8 9h.01M8 13h.01M8 17h.01M17 13h.01M17 17h.01"/></svg>',
      patrimoine: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M4 21V9l8-5 8 5v12"/><path d="M9 21v-6h6v6M7 12h2M15 12h2"/></svg>',
      mer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 16c2 0 2 1.5 4 1.5S8 16 10 16s2 1.5 4 1.5S16 16 18 16s2 1.5 4 1.5"/><path d="M2 20c2 0 2 1 4 1s2-1 4-1 2 1 4 1 2-1 4-1 2 1 4 1"/><circle cx="12" cy="7" r="3"/></svg>',
      desert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="17" cy="6" r="3"/><path d="M2 20c3-6 5-6 8 0M9 20c3-4 4-4 6 0M14 20c2-2 3-2 5 0"/></svg>',
      montagne: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 20l6-11 4 6 3-4 7 9z"/><path d="M6.5 12l1.5-1 2 2"/></svg>',
      oasis: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21V9M12 9c-2-3-6-3-7 0 3-1 5 0 7 3M12 9c2-3 6-3 7 0-3-1-5 0-7 3M12 9c0-3-2-6-5-6 1 3 2 5 5 6M3 21h18"/></svg>'
    };
    var catDescs = {
      ville: "Alger, Oran, Constantine : villes d'histoire et de vie.",
      patrimoine: "Cités romaines et trésors classés à l'UNESCO.",
      mer: "Criques turquoise et littoral méditerranéen.",
      desert: "Dunes, art rupestre et immensité saharienne.",
      montagne: "Massifs du Hoggar, des Aurès et de Kabylie.",
      oasis: "Palmeraies, ksour et architecture de terre."
    };
    var catGrid = document.getElementById("categoryGrid");
    if (catGrid) {
      catGrid.innerHTML = CATEGORIES.filter(function (c) { return c.id !== "all"; })
        .map(function (c) {
          return (
            '<a class="value-card reveal" href="destinations.html?cat=' + c.id + '">' +
              '<span class="ic">' + (catIcons[c.id] || catIcons.ville) + "</span>" +
              "<h3>" + c.label + "</h3>" +
              "<p>" + (catDescs[c.id] || "") + "</p>" +
            "</a>"
          );
        }).join("");
      EA.observeReveals(catGrid);
    }

    /* --------------------------- À propos visuel ------------------------- */
    var aboutMedia = document.getElementById("aboutMedia");
    if (aboutMedia) aboutMedia.innerHTML = sceneSVG("coast");

    /* --------------------------- Témoignages ----------------------------- */
    var tGrid = document.getElementById("testimonialGrid");
    if (tGrid) {
      tGrid.innerHTML = TESTIMONIALS.map(function (t) {
        var initials = t.name.split(" ").map(function (w) { return w.charAt(0); }).join("").slice(0, 2).toUpperCase();
        return (
          '<div class="value-card reveal">' +
            '<div class="stars" style="margin-bottom:14px">' +
              '<span class="star is-on">★</span><span class="star is-on">★</span><span class="star is-on">★</span><span class="star is-on">★</span><span class="star is-on">★</span>' +
            "</div>" +
            '<p style="color:var(--ink);font-size:1rem;margin-bottom:20px">“' + t.text + '”</p>' +
            '<div style="display:flex;align-items:center;gap:12px">' +
              '<div style="width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,var(--green),var(--green-dark));color:#fff;display:grid;place-items:center;font-weight:800;font-family:var(--ff-body)">' + initials + "</div>" +
              '<div><b style="font-family:var(--ff-body)">' + t.name + '</b><div style="color:var(--muted);font-size:.82rem">' + t.role + "</div></div>" +
            "</div>" +
          "</div>"
        );
      }).join("");
      EA.observeReveals(tGrid);
    }
  });
})();
