/* ==========================================================================
   Sagar Wellness Center — Interactive UI & Enquiry Form Logic
   Zero-dependency Vanilla JavaScript
   ========================================================================== */

// Replace with your deployed Google Apps Script Web App /exec URL
// See google-apps-script/SHEETS_SETUP.md for step-by-step instructions.
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzyj1Bo_PnsS_PlhvEmqdJlowdfmQigRBRE_2qJDldILbdDAKpCGOwg_FDnIPnLsMez/exec';

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Scroll progress bar + compact sticky header
  const header = document.querySelector('.site-header');
  const progressBar = document.querySelector('.scroll-progress');

  const updateScrollUI = () => {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 40);
    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = docHeight > 0 ? `${Math.min(100, (y / docHeight) * 100)}%` : '0%';
    }
  };

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  // 2. Scroll-triggered reveals
  const revealTargets = document.querySelectorAll('[data-reveal], .about-card');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    revealTargets.forEach((el) => revealObserver.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }

  // Stagger About checklist items
  document.querySelectorAll('.about-checklist li').forEach((li, idx) => {
    li.style.setProperty('--i', idx);
  });

  // 3. About Me Language Tabs (Marathi / Hindi / English)
  const langTabs = Array.from(document.querySelectorAll('.lang-tab'));
  const aboutPanels = Array.from(document.querySelectorAll('.about-panel'));

  langTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('aria-controls');
      langTabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
      aboutPanels.forEach((panel) => {
        panel.classList.toggle('is-active', panel.id === targetId);
      });
    });
  });

  // 4. Auto-cycling spotlight across Our Services cards
  const serviceCards = Array.from(document.querySelectorAll('.service-card'));
  let spotlightIndex = 0;
  let spotlightPaused = false;

  const setSpotlight = (idx) => {
    serviceCards.forEach((card, i) => card.classList.toggle('is-spotlight', i === idx));
  };

  if (serviceCards.length > 0 && !prefersReducedMotion) {
    setSpotlight(0);
    setInterval(() => {
      if (spotlightPaused) return;
      spotlightIndex = (spotlightIndex + 1) % serviceCards.length;
      setSpotlight(spotlightIndex);
    }, 3000);

    serviceCards.forEach((card, i) => {
      card.addEventListener('mouseenter', () => {
        spotlightPaused = true;
        spotlightIndex = i;
        setSpotlight(i);
      });
      card.addEventListener('mouseleave', () => {
        spotlightPaused = false;
      });
      card.addEventListener('touchstart', () => {
        spotlightPaused = true;
        spotlightIndex = i;
        setSpotlight(i);
      }, { passive: true });
    });
  }

  // 5. Highlight #enquiry card on anchor navigation
  const enquiryCard = document.querySelector('.enquiry-card');
  const pulseEnquiryCard = () => {
    if (!enquiryCard) return;
    enquiryCard.classList.remove('is-arrived');
    void enquiryCard.offsetWidth;
    enquiryCard.classList.add('is-arrived');
  };

  document.querySelectorAll('a[href="#enquiry"]').forEach((link) => {
    link.addEventListener('click', pulseEnquiryCard);
  });

  // 6. Seamless conveyor-belt marquee cloning (handles short lists & pause on tap)
  document.querySelectorAll('[data-marquee]').forEach((viewport) => {
    const track = viewport.querySelector('.marquee-track');
    const group = track?.querySelector('.marquee-group');
    if (!track || !group || prefersReducedMotion) return;

    const originals = Array.from(group.children);
    let safetyCounter = 0;
    while (group.scrollWidth < viewport.offsetWidth + 40 && originals.length > 0 && safetyCounter < 4) {
      originals.forEach((item) => {
        const filler = item.cloneNode(true);
        filler.setAttribute('aria-hidden', 'true');
        filler.querySelectorAll('img').forEach((img) => img.setAttribute('alt', ''));
        group.appendChild(filler);
      });
      safetyCounter += 1;
    }

    const clone = group.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.querySelectorAll('a, button').forEach((el) => el.setAttribute('tabindex', '-1'));
    clone.querySelectorAll('img').forEach((img) => img.setAttribute('alt', ''));
    track.appendChild(clone);

    viewport.addEventListener('click', () => {
      viewport.classList.toggle('is-paused');
    });
  });

  // 7. Contained hero carousel with pill dots, Next button & auto-advance
  document.querySelectorAll('[data-carousel]').forEach((root) => {
    const track = root.querySelector('.carousel-track');
    const slides = Array.from(root.querySelectorAll('.carousel-slide'));
    const dotsWrap = root.querySelector('.carousel-dots');
    const nextBtn = root.querySelector('.carousel-next-btn');
    if (!track || slides.length < 2) return;

    let index = 0;
    let paused = false;

    const dots = slides.map((_, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'carousel-dot' + (i === 0 ? ' is-active' : '');
      btn.setAttribute('aria-label', `Go to slide ${i + 1}`);
      btn.addEventListener('click', () => goTo(i));
      dotsWrap?.appendChild(btn);
      return btn;
    });

    const goTo = (nextIdx) => {
      index = (nextIdx + slides.length) % slides.length;
      track.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach((d, di) => {
        d.classList.toggle('is-active', di === index);
        d.setAttribute('aria-current', di === index ? 'true' : 'false');
      });
    };

    nextBtn?.addEventListener('click', () => goTo(index + 1));
    root.addEventListener('mouseenter', () => { paused = true; });
    root.addEventListener('mouseleave', () => { paused = false; });
    root.addEventListener('touchstart', () => { paused = true; }, { passive: true });
    root.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        goTo(index + 1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goTo(index - 1);
      }
    });

    if (!prefersReducedMotion) {
      setInterval(() => {
        if (!paused) goTo(index + 1);
      }, 4500);
    }
  });

  // 8. Lazy click-to-load YouTube Shorts / Coach Messages facade
  document.querySelectorAll('.reel-card[data-youtube-id]').forEach((card) => {
    const id = card.getAttribute('data-youtube-id')?.trim();
    if (!id) return;

    const loadVideo = () => {
      if (card.querySelector('iframe')) return;
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&playsinline=1`;
      iframe.title = card.getAttribute('data-video-title') || 'Coach video message';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.allowFullscreen = true;
      card.innerHTML = '';
      card.appendChild(iframe);
    };

    card.addEventListener('click', loadVideo);
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        loadVideo();
      }
    });
  });

  // 9. Google Sheets Enquiry Form Submission Handler
  const enquiryForm = document.getElementById('enquiry-form');
  const enquiryStatus = document.getElementById('enquiry-status');

  enquiryForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!enquiryForm.reportValidity()) return;

    const submitBtn = enquiryForm.querySelector('button[type="submit"]');
    const originalText = submitBtn?.textContent || 'Submit Enquiry';

    if (GOOGLE_SCRIPT_URL.includes('PASTE_YOUR_GOOGLE_APPS_SCRIPT')) {
      if (enquiryStatus) {
        enquiryStatus.textContent = 'Online form setup is pending. Please contact us directly via WhatsApp or Call (+91 94201 13721).';
        enquiryStatus.className = 'form-status is-error';
      }
      return;
    }

    try {
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';
      }
      if (enquiryStatus) {
        enquiryStatus.textContent = '';
        enquiryStatus.className = 'form-status';
      }

      const payload = new URLSearchParams(new FormData(enquiryForm));
      payload.set('source_page', window.location.href);

      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        body: payload
      });
      const data = await response.json();

      if (data.status === 'success') {
        enquiryForm.reset();
        if (enquiryStatus) {
          enquiryStatus.textContent = 'Thank you! Your enquiry has been received. We will contact you soon.';
          enquiryStatus.className = 'form-status is-success';
        }
      } else {
        throw new Error(data.message || 'Submission failed.');
      }
    } catch (err) {
      if (enquiryStatus) {
        enquiryStatus.textContent = 'Could not submit right now. Please try WhatsApp or Call (+91 94201 13721) instead.';
        enquiryStatus.className = 'form-status is-error';
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    }
  });

  // 10. Mandatory Entry Splash Modal (Herbalife Independent Associate Disclosure)
  const splash = document.getElementById('associate-splash');
  const splashAcceptBtn = document.getElementById('splash-accept');
  const SPLASH_KEY = 'swc_splash_acknowledged_v1';
  let lastFocusedEl = null;

  const getSplashFocusable = () => {
    if (!splash) return [];
    return Array.from(
      splash.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
    ).filter((el) => !el.hasAttribute('disabled'));
  };

  const openSplash = () => {
    if (!splash) return;
    lastFocusedEl = document.activeElement;
    splash.hidden = false;
    document.body.classList.add('modal-open');
    splashAcceptBtn?.focus();
  };

  const closeSplash = (persist = true) => {
    if (!splash) return;
    splash.hidden = true;
    document.body.classList.remove('modal-open');
    if (persist) {
      try {
        sessionStorage.setItem(SPLASH_KEY, '1');
      } catch (err) {
        // Storage unavailable; continue cleanly
      }
    }
    if (lastFocusedEl instanceof HTMLElement) {
      lastFocusedEl.focus();
    }
  };

  if (splash) {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SPLASH_KEY) === '1';
    } catch (err) {
      seen = false;
    }

    if (!seen) {
      openSplash();
    }

    splashAcceptBtn?.addEventListener('click', () => closeSplash(true));

    splash.addEventListener('click', (event) => {
      if (event.target === splash) {
        closeSplash(true);
      }
    });

    splash.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeSplash(true);
        return;
      }
      if (event.key === 'Tab') {
        const focusable = getSplashFocusable();
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    document.querySelectorAll('[data-open-splash]').forEach((trigger) => {
      trigger.addEventListener('click', openSplash);
    });
  }

  // 11. Dynamic Copyright Year
  document.querySelectorAll('[data-current-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
});
