/* ============================================================
   PAINTING ON DEMAND SERVICES — Main JS
   Header scroll, mobile nav, carousel, scroll reveals, form
   ============================================================ */

(function () {
  'use strict';

  /* ── Header scroll behavior ────────────────────────────────── */
  const header = document.getElementById('site-header');
  const hero   = document.getElementById('hero');

  if (header && hero) {
    header.classList.add('header-top');

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          header.classList.add('header-top');
          header.classList.remove('header-scrolled');
        } else {
          header.classList.remove('header-top');
          header.classList.add('header-scrolled');
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(hero);
  }

  /* ── Mobile nav ─────────────────────────────────────────────── */
  const navToggle = document.getElementById('nav-toggle');
  const navDrawer = document.getElementById('nav-drawer');

  if (navToggle && navDrawer) {
    navToggle.addEventListener('click', () => {
      const isOpen = navDrawer.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    /* Close on nav link click */
    navDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeNav);
    });

    /* Close on outside click */
    document.addEventListener('click', e => {
      if (
        navDrawer.classList.contains('is-open') &&
        !navDrawer.contains(e.target) &&
        !navToggle.contains(e.target)
      ) {
        closeNav();
      }
    });

    /* Close on Escape */
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && navDrawer.classList.contains('is-open')) {
        closeNav();
        navToggle.focus();
      }
    });

    function closeNav() {
      navDrawer.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open menu');
      document.body.style.overflow = '';
    }
  }

  /* ── Scroll reveals ─────────────────────────────────────────── */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion) {
    const revealEls = document.querySelectorAll('.reveal');

    if (revealEls.length > 0) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );

      revealEls.forEach(el => revealObserver.observe(el));
    }
  } else {
    /* Immediately show everything if user prefers reduced motion */
    document.querySelectorAll('.reveal').forEach(el => {
      el.classList.add('visible');
    });
  }

  /* ── Review carousel ────────────────────────────────────────── */
  const track   = document.querySelector('.reviews-track');
  const prevBtn = document.querySelector('.carousel-btn.prev');
  const nextBtn = document.querySelector('.carousel-btn.next');

  if (track && prevBtn && nextBtn) {
    const cards = Array.from(track.querySelectorAll('.review-card'));
    let currentIndex = 0;

    function updateButtons() {
      prevBtn.disabled = currentIndex === 0;
      nextBtn.disabled = currentIndex >= cards.length - 1;
    }

    function scrollToCard(index) {
      const card = cards[index];
      if (!card) return;
      track.scrollTo({
        left: card.offsetLeft - parseInt(getComputedStyle(track).paddingLeft || '0'),
        behavior: prefersReducedMotion ? 'instant' : 'smooth'
      });
      currentIndex = index;
      updateButtons();
    }

    prevBtn.addEventListener('click', () => {
      scrollToCard(Math.max(0, currentIndex - 1));
    });

    nextBtn.addEventListener('click', () => {
      scrollToCard(Math.min(cards.length - 1, currentIndex + 1));
    });

    /* Update currentIndex on manual scroll/swipe */
    let scrollTimer;
    track.addEventListener('scroll', () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        const trackLeft = track.scrollLeft;
        let closest = 0;
        let closestDist = Infinity;
        cards.forEach((card, i) => {
          const dist = Math.abs(card.offsetLeft - trackLeft);
          if (dist < closestDist) { closestDist = dist; closest = i; }
        });
        currentIndex = closest;
        updateButtons();
      }, 100);
    });

    updateButtons();
  }

  /* ── Contact form ───────────────────────────────────────────── */
  const form        = document.getElementById('contact-form');
  const successMsg  = document.getElementById('form-success');
  const submitBtn   = form ? form.querySelector('.btn-submit') : null;

  if (form && successMsg) {
    /* Progressive validation feedback */
    form.querySelectorAll('[required]').forEach(field => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => {
        if (field.closest('.form-group').classList.contains('has-error')) {
          validateField(field);
        }
      });
    });

    function validateField(field) {
      const group = field.closest('.form-group');
      if (!group) return true;
      const errorEl = group.querySelector('.form-error');
      const valid   = field.checkValidity();
      group.classList.toggle('has-error', !valid);
      if (errorEl) {
        if (!valid && field.validity.valueMissing) {
          errorEl.textContent = 'This field is required.';
        } else if (!valid && field.validity.typeMismatch) {
          errorEl.textContent = field.type === 'email'
            ? 'Please enter a valid email address.'
            : 'Please enter a valid value.';
        } else if (!valid && field.validity.patternMismatch) {
          errorEl.textContent = 'Please check the format.';
        }
      }
      return valid;
    }

    form.addEventListener('submit', async e => {
      e.preventDefault();

      /* Validate all required fields */
      let allValid = true;
      form.querySelectorAll('[required]').forEach(field => {
        if (!validateField(field)) allValid = false;
      });
      if (!allValid) {
        const firstError = form.querySelector('.has-error [required]');
        if (firstError) firstError.focus();
        return;
      }

      /* Disable submit while sending */
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending…';
      }

      try {
        const data = new FormData(form);
        const action = form.action;

        /* If no real action is set, simulate success for demo */
        if (!action || action === '#' || action === window.location.href) {
          await new Promise(r => setTimeout(r, 600));
          showSuccess();
          return;
        }

        const res = await fetch(action, {
          method: 'POST',
          body: data,
          headers: { Accept: 'application/json' }
        });

        if (res.ok) {
          showSuccess();
        } else {
          throw new Error('Server error');
        }
      } catch {
        /* Restore button on error */
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send Message';
        }
        /* Show a gentle inline error rather than an alert */
        const errBanner = document.getElementById('form-send-error');
        if (errBanner) errBanner.hidden = false;
      }
    });

    function showSuccess() {
      form.hidden = true;
      successMsg.hidden = false;
      successMsg.focus();
    }
  }

  /* ── Smooth scroll for anchor links (supplemental) ──────────── */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href').slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'instant' : 'smooth' });
      /* Move focus to section for keyboard users */
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });

})();
