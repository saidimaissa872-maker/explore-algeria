/* ==========================================================================
   EXPLORE ALGERIA — Page à propos
   ========================================================================== */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var media = document.getElementById("aboutStoryMedia");
    if (media) media.innerHTML = sceneSVG("mountain");

    var band = document.getElementById("statBand");
    if (band) {
      band.innerHTML = STATS.map(function (s) {
        return '<div class="stat reveal"><b>' + s.value + "</b><span>" + s.label + "</span></div>";
      }).join("");
      EA.observeReveals(band);
    }
  });
})();
