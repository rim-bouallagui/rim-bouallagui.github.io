// Galerie de captures d'écran réelles (lightbox)
(function () {
  var G = {
    petoria: [
      ["images/petoria-accueil.png", "Petoria : page d’accueil"],
      ["images/petoria-catalogue.png", "Petoria : catalogue de produits"],
      ["images/petoria-admin.png", "Petoria : tableau de bord d’administration"],
      ["images/petoria-commande.png", "Petoria : gestion d’une commande"]
    ],
    superliv: [
      ["images/superliv-dashboard.png", "SuperLiv : tableau de bord du contrôleur"],
      ["images/superliv-livraisons.png", "SuperLiv : liste des livraisons et filtres"],
      ["images/superliv-tournee.png", "SuperLiv : tournée du livreur"],
      ["images/superliv-urgence.png", "SuperLiv : envoi d’une urgence"]
    ],
    monitor: [
      ["images/monitor-dashboard.png", "Mini Monitor : tableau de bord web (agents, alertes critiques)"],
      ["images/monitor-architecture.png", "Mini Monitor : architecture de l’agent (threads, mutex, sockets UDP et TCP)"]
    ],
    logs: [
      ["images/logs-supervision.png", "Grafana : dashboard Supervision RHEL (connexions SSH, erreurs système)"],
      ["images/logs-volume.png", "Grafana : volume de logs par job"]
    ],
    clubs: [
      ["images/clubs-dashboard.png", "ENICar Clubs Manager : tableau de bord"],
      ["images/clubs-reservations.png", "ENICar Clubs Manager : réservations"],
      ["images/clubs-login.png", "ENICar Clubs Manager : connexion"]
    ]
  };
  var dlg = document.createElement("dialog");
  dlg.className = "lightbox";
  dlg.innerHTML = '<figure><img alt=""><figcaption></figcaption></figure>' +
    '<button type="button" class="lb-close" aria-label="Fermer">×</button>' +
    '<button type="button" class="lb-prev" aria-label="Capture précédente">‹</button>' +
    '<button type="button" class="lb-next" aria-label="Capture suivante">›</button>';
  document.body.appendChild(dlg);
  var img = dlg.querySelector("img"), cap = dlg.querySelector("figcaption"), list = [], i = 0;
  function show(n) {
    i = (n + list.length) % list.length;
    img.src = list[i][0]; img.alt = list[i][1];
    cap.textContent = list[i][1] + "  (" + (i + 1) + "/" + list.length + ")";
  }
  document.querySelectorAll(".shots-open").forEach(function (b) {
    b.addEventListener("click", function () {
      list = G[b.dataset.gallery] || [];
      if (!list.length) return;
      dlg.classList.toggle("single", list.length < 2);
      show(0); dlg.showModal();
    });
  });
  dlg.querySelector(".lb-close").addEventListener("click", function () { dlg.close(); });
  dlg.querySelector(".lb-prev").addEventListener("click", function () { show(i - 1); });
  dlg.querySelector(".lb-next").addEventListener("click", function () { show(i + 1); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") show(i - 1);
    if (e.key === "ArrowRight") show(i + 1);
  });
})();