/* ==========================================================================
   EXPLORE ALGERIA — Fiche destination (dynamique)
   ========================================================================== */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var id = "";
    try { id = new URLSearchParams(window.location.search).get("id") || ""; } catch (e) {}
    var d = getDestinationById(id);

    var main = document.getElementById("destMain");
    var heroMedia = document.getElementById("destHeroMedia");
    var heroInner = document.getElementById("destHeroInner");
    var content = document.getElementById("destContent");
    var side = document.getElementById("destSide");
    var relatedSection = document.getElementById("relatedSection");
    var relatedGrid = document.getElementById("relatedGrid");

    if (!d) {
      if (main) {
        main.innerHTML =
          '<section class="section" style="padding-top:calc(var(--header-h) + 60px)">' +
            '<div class="container" style="text-align:center;max-width:560px">' +
              '<h1 class="section-title">Destination introuvable</h1>' +
              '<p class="section-text" style="margin-bottom:26px">La destination demandée n\'existe pas ou plus.</p>' +
              '<a href="destinations.html" class="btn btn-primary">Voir toutes les destinations</a>' +
            "</div>" +
          "</section>";
      }
      return;
    }

    /* Titre & description de la page */
    document.title = d.name + " — Explore Algeria";
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", d.short);

    /* Hero */
    if (heroMedia) heroMedia.innerHTML = sceneSVG(d.scene);
    if (heroInner) {
      heroInner.innerHTML =
        '<div class="breadcrumb"><a href="index.html">Accueil</a><span class="sep">/</span>' +
          '<a href="destinations.html">Destinations</a><span class="sep">/</span><span>' + d.name + "</span></div>" +
        '<div class="dest-region">' + d.region + "</div>" +
        "<h1>" + d.name + "</h1>" +
        '<p class="lead">' + d.short + "</p>" +
        '<div class="dest-hero-meta">' +
          '<span class="pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l2.9 6.6L22 9.3l-5 4.8 1.2 7L12 17.8 5.8 21l1.2-7-5-4.8 7.1-.7z"/></svg>' + d.rating.toFixed(1) + " / 5 · " + d.reviews + " avis</span>" +
          '<span class="pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>' + d.duration + "</span>" +
          '<span class="pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-5.2-7-11a7 7 0 0 1 14 0c0 5.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>' + categoryLabel(d.category) + "</span>" +
        "</div>";
    }

    /* Contenu principal */
    if (content) {
      var highlights = d.highlights.map(function (h) {
        return (
          '<div class="highlight-item">' +
            '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg></span>' +
            "<b>" + h + "</b>" +
          "</div>"
        );
      }).join("");

      content.innerHTML =
        "<h2>À propos de " + d.name + "</h2>" +
        '<p class="lead-para">' + d.long + "</p>" +
        "<h2>Points forts</h2>" +
        '<div class="highlights">' + highlights + "</div>" +
        "<h2>Bon à savoir</h2>" +
        "<p>La meilleure période pour visiter " + d.name + " s'étend de <strong>" + d.bestTime + "</strong>. " +
          "Comptez environ <strong>" + d.duration + "</strong> sur place pour profiter pleinement des lieux. " +
          "Pensez à adapter votre équipement à la saison et à respecter les sites patrimoniaux.</p>" +
        "<p>Vous souhaitez inclure " + d.name + " dans votre itinéraire ? Notre équipe vous accompagne pour organiser un séjour sur mesure.</p>";
    }

    /* Carte latérale */
    if (side) {
      var fav = EA.isFav(d.id);
      side.innerHTML =
        '<div class="side-card">' +
          "<h3>Préparer votre séjour</h3>" +
          '<div class="side-price">' + d.price + "</div>" +
          '<div class="side-facts">' +
            '<div class="side-fact"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></span><div><div class="k">Durée conseillée</div><div class="v">' + d.duration + "</div></div></div>" +
            '<div class="side-fact"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/></svg></span><div><div class="k">Meilleure période</div><div class="v">' + d.bestTime + "</div></div></div>" +
            '<div class="side-fact"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-5.2-7-11a7 7 0 0 1 14 0c0 5.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg></span><div><div class="k">Région</div><div class="v">' + d.region + "</div></div></div>" +
          "</div>" +
          '<a href="contact.html?dest=' + encodeURIComponent(d.name) + '" class="btn btn-primary btn-block">Demander un devis</a>' +
          '<button class="btn btn-ghost btn-block" id="sideFav" data-fav="' + d.id + '">' +
            (fav ? "♥ Retirer des favoris" : "♡ Ajouter aux favoris") +
          "</button>" +
        "</div>";

      var sideFav = document.getElementById("sideFav");
      if (sideFav) {
        sideFav.addEventListener("click", function (e) {
          e.preventDefault();
          var added = EA.toggleFav(d.id);
          sideFav.textContent = added ? "♥ Retirer des favoris" : "♡ Ajouter aux favoris";
          EA.toast((added ? "Ajouté aux favoris : " : "Retiré des favoris : ") + d.name);
        });
      }
    }

    /* Destinations similaires */
    if (relatedGrid) {
      var sameCat = DESTINATIONS.filter(function (x) { return x.category === d.category && x.id !== d.id; });
      var others = DESTINATIONS.filter(function (x) { return x.category !== d.category && x.id !== d.id; })
        .sort(function (a, b) { return b.rating - a.rating; });
      var related = sameCat.concat(others).slice(0, 3);
      relatedGrid.innerHTML = related.map(EA.destCardHTML).join("");
      EA.observeReveals(relatedGrid);
      if (relatedSection) relatedSection.style.display = "block";
    }

    EA.observeReveals(document);
  });
})();
