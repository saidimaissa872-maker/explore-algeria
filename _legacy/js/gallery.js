/* ==========================================================================
   EXPLORE ALGERIA — Galerie + lightbox
   ========================================================================== */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var grid = document.getElementById("galleryGrid");
    if (!grid) return;

    var lightbox = document.getElementById("lightbox");
    var stage = document.getElementById("lbStage");
    var lbClose = document.getElementById("lbClose");
    var lbPrev = document.getElementById("lbPrev");
    var lbNext = document.getElementById("lbNext");
    var current = 0;

    /* Rendu de la grille */
    grid.innerHTML = GALLERY.map(function (item, i) {
      return (
        '<button type="button" class="gallery-item size-' + (item.size || "normal") + ' reveal" data-index="' + i + '" aria-label="Agrandir : ' + item.title + '">' +
          sceneSVG(item.scene) +
          '<span class="gallery-caption"><b>' + item.title + "</b><span>" + item.place + "</span></span>" +
        "</button>"
      );
    }).join("");
    EA.observeReveals(grid);

    /* Lightbox */
    function show(index) {
      current = (index + GALLERY.length) % GALLERY.length;
      var item = GALLERY[current];
      stage.innerHTML =
        sceneSVG(item.scene) +
        '<div class="lightbox-caption"><b>' + item.title + "</b><span>" + item.place + " · " + (current + 1) + " / " + GALLERY.length + "</span></div>";
    }

    function open(index) {
      show(index);
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function close() {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    grid.addEventListener("click", function (e) {
      var item = e.target.closest(".gallery-item");
      if (!item) return;
      open(parseInt(item.getAttribute("data-index"), 10));
    });

    lbClose.addEventListener("click", close);
    lbPrev.addEventListener("click", function () { show(current - 1); });
    lbNext.addEventListener("click", function () { show(current + 1); });

    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) close();
    });

    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") show(current - 1);
      else if (e.key === "ArrowRight") show(current + 1);
    });
  });
})();
