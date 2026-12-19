(function () {
  const root = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle");
  const themeIcon = themeToggleBtn.querySelector(".theme-icon");
  const themeLabel = themeToggleBtn.querySelector(".theme-label");

  const menuToggleBtn = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");

  const modal = document.getElementById("contact-modal");
  const openModalButtons = document.querySelectorAll(".open-contact-modal");
  const closeModalBtn = document.getElementById("close-modal");
  const cancelModalBtn = document.getElementById("cancel-modal");

  const contactForm = document.getElementById("contact-form");
  const nameInput = document.getElementById("contact-name");
  const emailInput = document.getElementById("contact-email");
  const messageInput = document.getElementById("contact-message");
  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const messageError = document.getElementById("message-error");
  const formStatus = document.getElementById("form-status");

  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* --------------------------------------------------------------------------
     1. Dark / Light Theme Switcher
     -------------------------------------------------------------------------- */
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);

    const isLight = theme === "light";
    themeToggleBtn.setAttribute("aria-pressed", String(isLight));
    themeToggleBtn.setAttribute(
      "aria-label",
      isLight ? "Switch to dark mode" : "Switch to light mode"
    );
    themeIcon.textContent = isLight ? "🌙" : "☀️";
    themeLabel.textContent = isLight ? "Dark" : "Light";
  }

  const savedTheme = localStorage.getItem("portfolio-theme");
  const prefersLight =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: light)").matches;
  applyTheme(savedTheme || (prefersLight ? "light" : "dark"));

  themeToggleBtn.addEventListener("click", () => {
    const current = root.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  /* --------------------------------------------------------------------------
     2. Mobile Navigation Toggle
     -------------------------------------------------------------------------- */
  menuToggleBtn.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target.closest("a, button") && primaryNav.classList.contains("is-open")) {
      primaryNav.classList.remove("is-open");
      menuToggleBtn.setAttribute("aria-expanded", "false");
    }
  });

  /* --------------------------------------------------------------------------
     3. Contact Modal Open / Close
     -------------------------------------------------------------------------- */
  let lastFocusedElement = null;

  function openModal() {
    lastFocusedElement = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    nameInput.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  openModalButtons.forEach((btn) => {
    btn.addEventListener("click", openModal);
  });

  closeModalBtn.addEventListener("click", closeModal);
  cancelModalBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });

  /* --------------------------------------------------------------------------
     4. Client-Side Contact Form Validation
     -------------------------------------------------------------------------- */
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFieldError(input, errorEl, message) {
    errorEl.textContent = message;
    input.classList.toggle("invalid", Boolean(message));
  }

  function validateForm() {
    let isValid = true;
    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const messageVal = messageInput.value.trim();

    if (nameVal.length < 2) {
      setFieldError(nameInput, nameError, "Please enter your name (at least 2 characters).");
      isValid = false;
    } else {
      setFieldError(nameInput, nameError, "");
    }

    if (!EMAIL_REGEX.test(emailVal)) {
      setFieldError(emailInput, emailError, "Please enter a valid email address.");
      isValid = false;
    } else {
      setFieldError(emailInput, emailError, "");
    }

    if (messageVal.length < 10) {
      setFieldError(messageInput, messageError, "Message must be at least 10 characters.");
      isValid = false;
    } else {
      setFieldError(messageInput, messageError, "");
    }

    return isValid;
  }

  [nameInput, emailInput, messageInput].forEach((input) => {
    input.addEventListener("input", () => {
      if (input.classList.contains("invalid")) {
        validateForm();
      }
    });
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "";
    formStatus.className = "form-status";

    if (!validateForm()) {
      formStatus.textContent = "Please fix the highlighted fields above.";
      formStatus.classList.add("error");
      return;
    }

    const senderName = nameInput.value.trim();
    formStatus.textContent = `Thanks, ${senderName}! Your message has been validated and sent.`;
    formStatus.classList.add("success");
    contactForm.reset();
  });
})();
