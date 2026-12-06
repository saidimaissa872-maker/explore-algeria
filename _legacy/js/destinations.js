/* ==========================================================================
   EXPLORE ALGERIA — Page destinations (recherche / filtres / tri)
   ========================================================================== */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var grid = document.getElementById("destGrid");
    var chipsWrap = document.getElementById("catChips");
    var resultsCount = document.getElementById("resultsCount");
    var empty = document.getElementById("destEmpty");
    var resetBtn = document.getElementById("resetFilters");
    var emptyReset = document.getElementById("emptyReset");
    var searchInput = document.getElementById("destSearch");
    var sortSelect = document.getElementById("destSort");
    if (!grid) return;

    var state = { q: "", cat: "all", sort: "popular", favOnly: false };

    /* Lecture des paramètres d'URL */
    try {
      var params = new URLSearchParams(window.location.search);
      if (params.get("q")) state.q = params.get("q");
      if (params.get("cat")) state.cat = params.get("cat");
      if (params.get("sort")) state.sort = params.get("sort");
      if (params.get("fav") === "1") state.favOnly = true;
    } catch (e) {}
    if (searchInput) searchInput.value = state.q;
    if (sortSelect) sortSelect.value = state.sort;

    /* Rendu des puces de catégories */
    function renderChips() {
      var html = CATEGORIES.map(function (c) {
        return '<button type="button" class="chip' + (state.cat === c.id ? " active" : "") + '" data-cat="' + c.id + '">' + c.label + "</button>";
      }).join("");
      html +=
        '<button type="button" class="chip' + (state.favOnly ? " active" : "") + '" data-fav-only>' +
        '<span aria-hidden="true">♥</span> Mes favoris (' + EA.getFavs().length + ")</button>";
      chipsWrap.innerHTML = html;
    }

    /* Filtrage + tri */
    function getResults() {
      var list = DESTINATIONS.slice();

      if (state.favOnly) {
        var favs = EA.getFavs();
        list = list.filter(function (d) { return favs.indexOf(d.id) > -1; });
      }
      if (state.cat !== "all") {
        list = list.filter(function (d) { return d.category === state.cat; });
      }
      if (state.q) {
        var q = state.q.toLowerCase();
        list = list.filter(function (d) {
          var hay = (d.name + " " + d.region + " " + d.short + " " + d.tags.join(" ") + " " + categoryLabel(d.category)).toLowerCase();
          return hay.indexOf(q) > -1;
        });
      }

      switch (state.sort) {
        case "rating": list.sort(function (a, b) { return b.rating - a.rating || b.reviews - a.reviews; }); break;
        case "az": list.sort(function (a, b) { return a.name.localeCompare(b.name, "fr"); }); break;
        case "za": list.sort(function (a, b) { return b.name.localeCompare(a.name, "fr"); }); break;
        default: list.sort(function (a, b) { return b.reviews - a.reviews; });
      }
      return list;
    }

    /* Mise à jour de l'URL (facultatif, tolérant aux erreurs file://) */
    function syncURL() {
      try {
        var params = new URLSearchParams();
        if (state.q) params.set("q", state.q);
        if (state.cat !== "all") params.set("cat", state.cat);
        if (state.sort !== "popular") params.set("sort", state.sort);
        if (state.favOnly) params.set("fav", "1");
        var qs = params.toString();
        history.replaceState(null, "", "destinations.html" + (qs ? "?" + qs : ""));
      } catch (e) {}
    }

    /* Rendu principal */
    function render() {
      renderChips();
      var list = getResults();

      grid.innerHTML = list.map(EA.destCardHTML).join("");
      EA.observeReveals(grid);

      empty.style.display = list.length ? "none" : "block";
      resultsCount.innerHTML =
        "<b>" + list.length + "</b> destination" + (list.length > 1 ? "s" : "") + " " +
        (state.favOnly ? "dans vos favoris" : "à explorer");

      var active = state.q || state.cat !== "all" || state.favOnly;
      resetBtn.style.display = active ? "inline-flex" : "none";

      syncURL();
    }

    function resetAll() {
      state = { q: "", cat: "all", sort: "popular", favOnly: false };
      if (searchInput) searchInput.value = "";
      if (sortSelect) sortSelect.value = "popular";
      render();
    }

    /* Événements */
    var debounceTimer;
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        clearTimeout(debounceTimer);
        var val = searchInput.value;
        debounceTimer = setTimeout(function () { state.q = val.trim(); render(); }, 160);
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener("change", function () { state.sort = sortSelect.value; render(); });
    }

    chipsWrap.addEventListener("click", function (e) {
      var chip = e.target.closest("button");
      if (!chip) return;
      if (chip.hasAttribute("data-fav-only")) {
        state.favOnly = !state.favOnly;
      } else if (chip.hasAttribute("data-cat")) {
        state.cat = chip.getAttribute("data-cat");
      }
      render();
    });

    resetBtn.addEventListener("click", resetAll);
    if (emptyReset) emptyReset.addEventListener("click", resetAll);

    /* Si on retire un favori alors que le filtre favoris est actif, on rafraîchit */
    grid.addEventListener("click", function (e) {
      var btn = e.target.closest(".fav-btn");
      if (btn && state.favOnly) setTimeout(render, 0);
    });

    render();
  });
})();
