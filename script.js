/* ------------------------------
    Editkaro.in Portfolio Script
--------------------------------*/

/* Utilities */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* NAV TOGGLE */
const navToggle = $('#navToggle');
const primaryNav = $('#primaryNav');
if (navToggle && primaryNav) {
  navToggle.addEventListener('click', () => {
    const showing = primaryNav.classList.toggle('show');
    navToggle.setAttribute('aria-expanded', String(showing));
  });
}

/* PORTFOLIO FILTERS */
const filters = $$('.filter');
const cards = $$('.card'); // This line correctly finds ALL cards, including the new ones

function applyFilter(cat) {
  cards.forEach(card => {
    if (cat === 'all' || card.dataset.category === cat) {
      card.style.display = '';
    } else {
      card.style.display = 'none';
    }
  });
}

filters.forEach(btn => {
  btn.addEventListener('click', () => {
    filters.forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');
    applyFilter(btn.dataset.filter);
  });
});

applyFilter('all');

/* LIGHTBOX */
const lightbox = $('#lightbox');
const videoWrap = $('#videoWrap');
const closeBtn = $('.close');

function openLightbox(videoId) {
  if (!videoId) return;
  videoWrap.innerHTML = `<iframe src="https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0" allowfullscreen></iframe>`;
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('active');
  videoWrap.innerHTML = '';
  document.body.style.overflow = '';
}

// This loop attaches the click event to ALL cards, including the new ones
cards.forEach(card => {
  card.addEventListener('click', () => openLightbox(card.dataset.video));
  card.addEventListener('keypress', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openLightbox(card.dataset.video);
    }
  });
});

if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && lightbox.classList.contains('active')) closeLightbox();
});
lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox();
});

/* CONTACT FORM */
const contactForm = $('#contactForm');
const feedback = $('#contactFeedback');

if (contactForm) {
  const submitBtn = contactForm.querySelector('.contact-submit');

  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    feedback.textContent = '';
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    const formData = new FormData(contactForm);
    fetch(contactForm.action, {
      method: 'POST',
      body: formData,
      headers: { 'Accept': 'application/json' }
    })
      .then(resp => {
        if (resp.ok) {
          feedback.textContent = '✅ Message sent successfully!';
          feedback.style.color = '#22c55e';
          contactForm.reset();
        } else throw new Error();
      })
      .catch(() => {
        feedback.textContent = '❌ Something went wrong. Please try again.';
        feedback.style.color = '#f87171';
      })
      .finally(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
      });
  });
}