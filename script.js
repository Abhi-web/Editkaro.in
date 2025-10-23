/* === UTILITIES === */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* === NAVIGATION (Hamburger / Sidebar) === */
const navToggle = $("#navToggle");
const navClose = $("#navClose");
const primaryNav = $("#primaryNav");
let backdrop = null;

if (navToggle && primaryNav) {
  // Create backdrop for sidebar
  backdrop = document.createElement("div");
  backdrop.className = "menu-backdrop";
  backdrop.setAttribute("aria-hidden", "true");
  document.body.appendChild(backdrop);

  function openNav() {
    primaryNav.setAttribute("aria-hidden", "false");
    navToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("nav-open");
    document.body.style.overflow = "hidden";
    backdrop.classList.add("show");
    $("#navClose")?.focus();
  }

  function closeNav() {
    primaryNav.setAttribute("aria-hidden", "true");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("nav-open");
    document.body.style.overflow = "";
    backdrop.classList.remove("show");
    navToggle.focus();
  }

  // Toggle
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    expanded ? closeNav() : openNav();
  });

  // Close actions
  navClose?.addEventListener("click", closeNav);
  backdrop.addEventListener("click", closeNav);

  // Close on Esc
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && primaryNav.getAttribute("aria-hidden") === "false") {
      closeNav();
    }
  });

  // Close on nav link click (mobile behavior)
  $$("a", primaryNav).forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth < 980) closeNav();
    });
  });

  // Close if resized to desktop
  window.addEventListener("resize", () => {
    if (window.innerWidth > 980) closeNav();
  });
}

/* === PORTFOLIO FILTER === */
const filters = $$(".filter");
const cards = $$(".card, .preview-card");

function applyFilter(cat) {
  cards.forEach((card) => {
    if (cat === "all" || card.dataset.category === cat) {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  });
}

filters.forEach((btn) => {
  btn.addEventListener("click", () => {
    filters.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    applyFilter(btn.dataset.filter);
  });
});

applyFilter("all");

/* === LIGHTBOX (YouTube Preview) === */
const lightbox = $("#lightbox");
const videoWrap = $(".video-wrap");
const closeBtn = $(".close");

if (lightbox && videoWrap) {
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const videoId = card.dataset.video;
      if (!videoId) return;

      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;

      videoWrap.innerHTML = "";
      videoWrap.appendChild(iframe);
      lightbox.classList.add("active");
      document.body.style.overflow = "hidden";
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove("active");
    videoWrap.innerHTML = "";
    document.body.style.overflow = "";
  };

  closeBtn?.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (!e.target.closest(".video-wrap")) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("active")) closeLightbox();
  });
}

/* === SMOOTH SCROLL === */
$$('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      window.scrollTo({
        top: target.offsetTop - 70,
        behavior: "smooth",
      });
    }
  });
});

/* === SCROLL ANIMATION (Fade-in) === */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.2 }
);

$$(".service, .card, .about-panel").forEach((el) => {
  el.classList.add("hidden");
  observer.observe(el);
});

/* === CONTACT FORM HANDLER === */
const contactForm = $("#contactForm");
const feedback = $("#contactFeedback");

if (contactForm && feedback) {
  const submitBtn = contactForm.querySelector(".contact-submit");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    feedback.textContent = "";
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    const formData = new FormData(contactForm);
    fetch(contactForm.action, {
      method: "POST",
      body: formData,
      headers: { Accept: "application/json" },
    })
      .then((resp) => {
        if (resp.ok) {
          feedback.textContent = "✅ Message sent successfully!";
          feedback.style.color = "#22c55e";
          contactForm.reset();
        } else throw new Error();
      })
      .catch(() => {
        feedback.textContent = "❌ Something went wrong. Please try again.";
        feedback.style.color = "#f87171";
      })
      .finally(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Message";
      });
  });
}
