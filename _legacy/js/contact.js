/* ==========================================================================
   EXPLORE ALGERIA — Page contact (formulaire + FAQ)
   ========================================================================== */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    /* --------------------------- Préremplissage -------------------------- */
    var destValue = "";
    try { destValue = new URLSearchParams(window.location.search).get("dest") || ""; } catch (e) {}
    var destInput = document.getElementById("cDest");
    var subject = document.getElementById("cSubject");
    if (destValue && destInput) {
      destInput.value = destValue;
      if (subject) subject.value = "voyage";
    }

    /* ---------------------------- Formulaire ----------------------------- */
    var form = document.getElementById("contactForm");
    var alertBox = document.getElementById("formAlert");

    if (form) {
      var fields = {
        name: document.getElementById("cName"),
        email: document.getElementById("cEmail"),
        subject: document.getElementById("cSubject"),
        message: document.getElementById("cMessage")
      };

      function setError(key, msg) {
        var el = form.querySelector('[data-err="' + key + '"]');
        if (el) el.textContent = msg || "";
      }

      function clearErrors() {
        ["name", "email", "subject", "message"].forEach(function (k) { setError(k, ""); });
      }

      function showAlert(type, msg) {
        alertBox.className = "form-alert show " + type;
        alertBox.textContent = msg;
      }

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        clearErrors();
        alertBox.className = "form-alert";

        var name = fields.name.value.trim();
        var email = fields.email.value.trim();
        var subj = fields.subject.value;
        var message = fields.message.value.trim();
        var valid = true;

        if (name.length < 2) { setError("name", "Merci d'indiquer votre nom."); valid = false; }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError("email", "Adresse email invalide."); valid = false; }
        if (!subj) { setError("subject", "Merci de choisir un sujet."); valid = false; }
        if (message.length < 10) { setError("message", "Votre message doit contenir au moins 10 caractères."); valid = false; }

        if (!valid) {
          showAlert("bad", "Veuillez corriger les champs indiqués ci-dessous.");
          var firstErr = form.querySelector(".err:not(:empty)");
          if (firstErr) firstErr.parentNode.querySelector("input, select, textarea").focus();
          return;
        }

        /* Enregistrement local (simulation d'envoi) */
        try {
          var msgs = JSON.parse(localStorage.getItem("ea_messages") || "[]");
          msgs.push({
            name: name,
            email: email,
            subject: subj,
            destination: destInput ? destInput.value.trim() : "",
            message: message,
            date: new Date().toISOString()
          });
          localStorage.setItem("ea_messages", JSON.stringify(msgs));
        } catch (err) {}

        showAlert("ok", "Merci " + name + " ! Votre message a bien été envoyé. Nous vous répondrons sous 24 à 48 h.");
        EA.toast("Message envoyé avec succès");
        form.reset();
        if (subject) subject.value = "";
      });
    }

    /* ------------------------------- FAQ -------------------------------- */
    var items = document.querySelectorAll(".faq-item");
    items.forEach(function (item) {
      var btn = item.querySelector(".faq-q");
      var ans = item.querySelector(".faq-a");
      if (!btn || !ans) return;
      btn.addEventListener("click", function () {
        var isOpen = item.classList.contains("open");
        items.forEach(function (other) {
          other.classList.remove("open");
          var a = other.querySelector(".faq-a");
          var b = other.querySelector(".faq-q");
          if (a) a.style.maxHeight = null;
          if (b) b.setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("open");
          ans.style.maxHeight = ans.scrollHeight + "px";
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  });
})();
