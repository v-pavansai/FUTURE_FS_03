// ============================================
// KOSTA — interactions
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Sticky nav background on scroll ---- */
  const nav = document.getElementById('nav');
  const onScroll = () => {
    if (window.scrollY > 40) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- Mobile nav toggle ---- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---- Scroll reveal ---- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ---- Testimonial carousel ---- */
  const voices = Array.from(document.querySelectorAll('.voice'));
  const dotsContainer = document.getElementById('voicesDots');
  let activeIndex = 0;
  let rotateTimer;

  voices.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `Show review ${i + 1}`);
    if (i === 0) dot.classList.add('is-active');
    dot.addEventListener('click', () => showVoice(i, true));
    dotsContainer.appendChild(dot);
  });

  const dots = Array.from(dotsContainer.children);

  function showVoice(index, manual) {
    voices[activeIndex].classList.remove('is-active');
    dots[activeIndex].classList.remove('is-active');
    activeIndex = index;
    voices[activeIndex].classList.add('is-active');
    dots[activeIndex].classList.add('is-active');
    if (manual) restartRotation();
  }

  function nextVoice() {
    showVoice((activeIndex + 1) % voices.length, false);
  }

  function restartRotation() {
    clearInterval(rotateTimer);
    rotateTimer = setInterval(nextVoice, 6000);
  }

  if (voices.length > 1) restartRotation();
/* ---- Reservation form submission ---- */
  const form = document.getElementById('reserveForm');
  const status = document.getElementById('formStatus');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Show a success message and clear the form
    status.style.color = "var(--color-gold-soft)";
    status.textContent = "Thank you! Your reservation request has been received.";
    
    // Reset the form fields
    form.reset();
    
    // Optional: Clear the success message after 5 seconds
    setTimeout(() => {
      status.textContent = "";
    }, 5000);
  });

});