// Afna Villan — simple vanilla JavaScript interactions
document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  const navItems = document.querySelectorAll(".nav-link");
  const themeButton = document.getElementById("theme-toggle");
  const backToTop = document.getElementById("back-to-top");
  const toast = document.getElementById("toast");

  // Mobile navigation: open/close and close after choosing a section.
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navItems.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });

  // Theme preference is kept only for this browser session.
  themeButton.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    const lightMode = document.body.classList.contains("light-theme");
    themeButton.textContent = lightMode ? "☾" : "☼";
    themeButton.setAttribute("aria-label", lightMode ? "Switch to dark mode" : "Switch to light mode");
  });

  // Typing effect cycles through beginner-friendly descriptions.
  const typingElement = document.getElementById("typing-text");
  const phrases = ["BCA student", "curious learner", "future problem-solver"];
  let phraseIndex = 0;
  let characterIndex = phrases[0].length;
  let deleting = true;

  function typeWords() {
    const currentPhrase = phrases[phraseIndex];
    if (deleting) {
      characterIndex--;
      typingElement.textContent = currentPhrase.slice(0, characterIndex);
      if (characterIndex <= 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    } else {
      const nextPhrase = phrases[phraseIndex];
      characterIndex++;
      typingElement.textContent = nextPhrase.slice(0, characterIndex);
      if (characterIndex >= nextPhrase.length) {
        deleting = true;
        setTimeout(typeWords, 1300);
        return;
      }
    }
    setTimeout(typeWords, deleting ? 55 : 85);
  }
  setTimeout(typeWords, 1500);

  // Reveal cards as they enter the viewport.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  // Highlight the navigation item for the section currently in view.
  const sections = document.querySelectorAll("main section[id]");
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navItems.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach((section) => sectionObserver.observe(section));

  // Show the back-to-top button after the visitor scrolls down.
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 500);
  });
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // A small helper for non-functional placeholder links.
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("show"), 2800);
  }

  document.querySelectorAll("[data-placeholder-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      showToast("Replace this sample link with your real project or proof URL.");
    });
  });

  // Open a clearly labelled sample certificate preview.
  const certificateDialog = document.getElementById("certificate-dialog");
  document.querySelectorAll("[data-certificate-preview]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      if (typeof certificateDialog.showModal === "function") {
        certificateDialog.showModal();
      } else {
        showToast("Add your real certificate image or verification link here.");
      }
    });
  });
  document.getElementById("dialog-close").addEventListener("click", () => certificateDialog.close());
  certificateDialog.addEventListener("click", (event) => {
    if (event.target === certificateDialog) certificateDialog.close();
  });

  // Front-end form validation only. No message is sent to a server.
  const contactForm = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const fields = [
      { element: document.getElementById("name"), valid: (value) => value.trim().length >= 2 },
      { element: document.getElementById("email"), valid: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) },
      { element: document.getElementById("subject"), valid: (value) => value.trim().length >= 2 },
      { element: document.getElementById("message"), valid: (value) => value.trim().length >= 10 }
    ];
    let allValid = true;

    fields.forEach(({ element, valid }) => {
      const fieldIsValid = valid(element.value);
      element.classList.toggle("invalid", !fieldIsValid);
      element.setAttribute("aria-invalid", String(!fieldIsValid));
      if (!fieldIsValid) allValid = false;
    });

    if (allValid) {
      feedback.textContent = "Looks good! This demo does not send messages. Connect a backend or form service to receive submissions.";
      feedback.style.color = "var(--accent-soft)";
      showToast("Form validation successful — nothing was sent.");
    } else {
      feedback.textContent = "Please check the highlighted fields and try again.";
      feedback.style.color = "#e56c6c";
    }
  });

  // Remove an error outline as the visitor edits a field.
  contactForm.querySelectorAll("input, textarea").forEach((field) => {
    field.addEventListener("input", () => {
      field.classList.remove("invalid");
      field.setAttribute("aria-invalid", "false");
    });
  });

  document.getElementById("year").textContent = new Date().getFullYear();
});
