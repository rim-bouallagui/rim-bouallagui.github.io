
document.documentElement.classList.remove("no-js");

// ========================================
// 1. MENU MOBILE
// ========================================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen =
      menuToggle.getAttribute("aria-expanded") === "true";

    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    navLinks.classList.toggle("open", !isOpen);

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Ouvrir le menu" : "Fermer le menu"
    );
  });

  // Fermer le menu après un clic sur un lien
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Ouvrir le menu");
    });
  });
}


 // ========================================
 // 2. ANIMATIONS AU DÉFILEMENT
 // ========================================

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05 }
  );

  revealItems.forEach((item) => observer.observe(item));

  // Sécurité : afficher le contenu si l'observateur
  // ne déclenche pas correctement l'animation.
  window.addEventListener("load", () => {
    setTimeout(() => {
      revealItems.forEach((item) => {
        const rect = item.getBoundingClientRect();

        if (rect.top < window.innerHeight * 1.5) {
          item.classList.add("visible");
        }
      });
    }, 500);
  });
} else {
  revealItems.forEach((item) => {
    item.classList.add("visible");
  });
}

// ========================================
// 3. FILTRAGE DES PROJETS
// ========================================

const filterButtons = document.querySelectorAll(".filter-button");

const projectCards = document.querySelectorAll(
  ".project-card[data-category]"
);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;

    // Mettre à jour le bouton actif
    filterButtons.forEach((item) => {
      const active = item === button;

      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    // Afficher uniquement les projets correspondants
    projectCards.forEach((card) => {
      const shouldShow =
        selected === "all" ||
        card.dataset.category === selected;

      card.classList.toggle("hidden", !shouldShow);
    });
  });
});

// ========================================
// 4. FORMULAIRE DE CONTACT
// ========================================

const contactForm = document.querySelector("#contact-form");
const formNote = document.querySelector("#form-note");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    // Vérifier les champs obligatoires
    if (!contactForm.reportValidity()) {
      return;
    }

    const formData = new FormData(contactForm);

    const name = String(
      formData.get("name") || ""
    ).trim();

    const email = String(
      formData.get("email") || ""
    ).trim();

    const message = String(
      formData.get("message") || ""
    ).trim();

    // Préparer l'objet et le contenu de l'e-mail
    const subject = encodeURIComponent(
      `Message depuis le portfolio — ${name}`
    );

    const body = encodeURIComponent(
      `Bonjour Rim,\n\n${message}\n\nNom : ${name}\nE-mail : ${email}`
    );

    if (formNote) {
      formNote.textContent =
        "Ton application e-mail va s'ouvrir. Vérifie le message puis envoie-le.";
    }

    // Ouvrir l'application e-mail du visiteur
    window.location.href =
      `mailto:rbouallagui7@gmail.com?subject=${subject}&body=${body}`;
  });
}

// ========================================
// 5. ANNÉE AUTOMATIQUE DANS LE FOOTER
// ========================================

const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

// ========================================
// 6. LIEN ACTIF DANS LA NAVIGATION
// ========================================

const sections = document.querySelectorAll("main section[id]");

const navAnchors = document.querySelectorAll(
  ".nav-links a[href^='#']"
);

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navAnchors.forEach((anchor) => {
            const isActive =
              anchor.getAttribute("href") ===
              `#${entry.target.id}`;

            anchor.classList.toggle("active", isActive);
          });
        }
      });
    },
    {
      rootMargin: "-35% 0px -55% 0px"
    }
  );

  sections.forEach((section) => {
    sectionObserver.observe(section);
  });
}
