/**
 * Dumpsters Now - Client-Side JavaScript
 * Handles navigation, interactive accordions, testimonial slider, and quote form submission.
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initFaqAccordion();
  initTestimonialsSlider();
  initQuoteForm();
  initQuoteModal();
  initStickyCallBar();
});

/* ----------------------------------------------------
   1. Mobile Menu & Navigation
   ---------------------------------------------------- */
function initMobileMenu() {
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navMenu = document.getElementById('navMenu');

  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      hamburgerBtn.classList.toggle('active');
    });

    // Mobile dropdown toggle
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
      const link = item.querySelector('.nav-link');
      const dropdown = item.querySelector('.dropdown-menu');

      if (dropdown && link) {
        link.addEventListener('click', (e) => {
          if (window.innerWidth <= 768) {
            e.preventDefault();
            item.classList.toggle('active');
          }
        });
      }
    });

    // Close menu on link click
    document.querySelectorAll('.dropdown-item, .mobile-nav-cta .btn, .nav-link:not(.nav-item > .nav-link)').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburgerBtn.classList.remove('active');
      });
    });
  }
}

/* ----------------------------------------------------
   2. FAQ Accordion Component
   ---------------------------------------------------- */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');

    if (questionBtn) {
      questionBtn.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');

        // Close other items (optional: accordion behavior)
        // faqItems.forEach(other => other.classList.remove('active'));

        if (!isOpen) {
          item.classList.add('active');
        } else {
          item.classList.remove('active');
        }
      });
    }
  });
}

/* ----------------------------------------------------
   3. Testimonials Carousel / Slider
   ---------------------------------------------------- */
function initTestimonialsSlider() {
  const slider = document.getElementById('testimonialsSlider');
  const prevBtn = document.getElementById('prevSlide');
  const nextBtn = document.getElementById('nextSlide');
  const dotsContainer = document.getElementById('sliderDots');

  if (!slider) return;

  const cards = slider.querySelectorAll('.testimonial-card');
  const totalCards = cards.length;
  let currentIndex = 0;

  function getCardsPerView() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  function maxIndex() {
    return Math.max(0, totalCards - getCardsPerView());
  }

  // Create pagination dots
  function createDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    const numDots = maxIndex() + 1;

    for (let i = 0; i < numDots; i++) {
      const dot = document.createElement('div');
      dot.classList.add('dot');
      if (i === currentIndex) dot.classList.add('active');
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    }
  }

  function updateSlider() {
    const cardsPerView = getCardsPerView();
    const cardWidth = cards[0].getBoundingClientRect().width;
    const gap = 30; // 30px gap in CSS
    const moveAmount = (cardWidth + gap) * currentIndex;

    slider.style.transform = `translateX(-${moveAmount}px)`;

    // Update dots
    if (dotsContainer) {
      const dots = dotsContainer.querySelectorAll('.dot');
      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentIndex);
      });
    }
  }

  function goToSlide(index) {
    currentIndex = Math.min(Math.max(0, index), maxIndex());
    updateSlider();
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (currentIndex < maxIndex()) {
        currentIndex++;
      } else {
        currentIndex = 0; // loop back
      }
      updateSlider();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
      } else {
        currentIndex = maxIndex();
      }
      updateSlider();
    });
  }

  // Handle window resize
  window.addEventListener('resize', () => {
    createDots();
    if (currentIndex > maxIndex()) currentIndex = maxIndex();
    updateSlider();
  });

  // Auto-play feature
  let autoSlideTimer = setInterval(() => {
    if (currentIndex < maxIndex()) {
      currentIndex++;
    } else {
      currentIndex = 0;
    }
    updateSlider();
  }, 6000);

  // Pause on hover
  slider.addEventListener('mouseenter', () => clearInterval(autoSlideTimer));
  slider.addEventListener('mouseleave', () => {
    autoSlideTimer = setInterval(() => {
      if (currentIndex < maxIndex()) {
        currentIndex++;
      } else {
        currentIndex = 0;
      }
      updateSlider();
    }, 6000);
  });

  createDots();
  updateSlider();
}

/* ----------------------------------------------------
   4. Quote & Contact Form Submission Handler
   ---------------------------------------------------- */
const pageLoadTimestamp = Date.now();

function initQuoteForm() {
  const forms = document.querySelectorAll('form');
  const webhookUrl = 'https://dumpsters-now-lead-guard.shropshireclovis.workers.dev';

  forms.forEach(form => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const submitBtn = form.querySelector('button[type="submit"]') || form.querySelector('.btn');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Submitting...';
      }

      // Collect form data flexibly across all form variations
      const nameInput = form.querySelector('input[id*="name"], input[name*="name"]') || form.querySelector('input[type="text"]');
      const emailInput = form.querySelector('input[type="email"], input[id*="email"], input[name*="email"]');
      const phoneInput = form.querySelector('input[type="tel"], input[id*="phone"], input[name*="phone"]');
      const cityInput = form.querySelector('input[id*="city"], input[name*="city"]');
      
      const sizeInput = form.querySelector('input[name*="dumpster_size"]:checked, input[name*="size"]:checked') || form.querySelector('select[name*="dumpster_size"], select[name*="size"]');
      const soonInput = form.querySelector('input[name*="how_soon"]:checked, input[name*="soon"]:checked, input[name*="timeline"]:checked');

      const nameVal = nameInput?.value.trim() || '';
      const emailVal = emailInput?.value.trim() || '';
      const phoneVal = phoneInput?.value.trim() || '';
      const cityVal = cityInput?.value.trim() || '';
      const sizeVal = sizeInput?.value || '';
      const soonVal = soonInput?.value || '';

      // ANTI-SPAM GUARD 1: Invisible Honeypot Trap
      const hpInput = form.querySelector('input[name="website_hp_check"]');
      if (hpInput && hpInput.value.trim() !== '') {
        console.warn('Spambot detected via Honeypot trap. Form submission aborted.');
        safeRedirect();
        return;
      }

      // ANTI-SPAM GUARD 2: Sub-Second Bot Speed Guard (< 1.8 seconds)
      if (Date.now() - pageLoadTimestamp < 1800) {
        console.warn('Automated bot submission speed detected (< 1.8s). Form submission aborted.');
        safeRedirect();
        return;
      }

      // ANTI-SPAM GUARD 3: Cloudflare Turnstile Token Validation
      const turnstileInput = form.querySelector('input[name="cf-turnstile-response"]');
      const turnstileToken = turnstileInput?.value || '';

      // If Turnstile widget is rendered on form but token is missing/empty, block submission
      if (form.querySelector('.cf-turnstile') && !turnstileToken) {
        alert('Please complete the security verification challenge before submitting.');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = 'Get Your Dumpster Rental Quote';
        }
        return;
      }

      const nameParts = nameVal.split(/\s+/).filter(Boolean);
      const firstName = nameParts[0] || nameVal;
      const lastName = nameParts.slice(1).join(' ') || '';

      const payload = {
        name: nameVal,
        first_name: firstName,
        last_name: lastName,
        email: emailVal,
        phone: phoneVal,
        city: cityVal,
        dumpster_size: sizeVal,
        delivery_timeline: soonVal,
        turnstile_token: turnstileToken,
        source_url: window.location.href,
        submitted_at: new Date().toISOString()
      };

      // Enhanced Conversions: Push customer data to GTM dataLayer safely
      window.dataLayer = window.dataLayer || [];
      const ecUserData = {
        'email': emailVal,
        'phone_number': phoneVal,
        'address': {
          'first_name': firstName,
          'last_name': lastName,
          'city': cityVal
        }
      };
      window.dataLayer.push({
        'event': 'lead_form_submitted',
        'user_data': ecUserData
      });

      try {
        sessionStorage.setItem('dn_user_data', JSON.stringify(ecUserData));
      } catch (e) {
        console.warn('Could not save user_data to sessionStorage', e);
      }

      const doRedirect = () => {
        const currentUrl = window.location.href.toLowerCase();

        if (currentUrl.includes('book-online-mi')) {
          window.location.href = '../thank-you-mi/';
          return;
        }
        if (currentUrl.includes('book-now')) {
          window.location.href = '../thank-you/';
          return;
        }
        if (currentUrl.includes('dumpster-rental-mi') || currentUrl.includes('dumpster-rental-near-you')) {
          window.location.href = '../book-online-mi/';
          return;
        }

        let targetUrl = 'book-now/';
        const currentPath = window.location.pathname.toLowerCase();

        if (currentPath.includes('/residential-dumpster-rentals/') ||
            currentPath.includes('/commercial-dumpster-rentals/') ||
            currentPath.includes('/construction-debris-dumpster-rentals/') ||
            currentPath.includes('/concrete-dumpster-rentals/') ||
            currentPath.includes('/yard-debris-dumpster-rental/') ||
            currentPath.includes('/junk-removal-dumpsters/') ||
            currentPath.includes('/pricing-and-sizes/') ||
            currentPath.includes('/service-areas/') ||
            currentPath.includes('/services/')) {
          targetUrl = '/book-now/';
        }

        window.location.href = targetUrl;
      };

      let redirectDone = false;
      const safeRedirect = () => {
        if (!redirectDone) {
          redirectDone = true;
          doRedirect();
        }
      };

      // Validation Safety Guard: Do not process blank submission
      if (!nameVal && !emailVal && !phoneVal) {
        console.warn('Empty lead submission detected.');
        safeRedirect();
        return;
      }

      // If webhookUrl is set, POST payload; otherwise proceed with redirect
      if (webhookUrl) {
        const fallbackTimer = setTimeout(safeRedirect, 2500);

        try {
          await fetch(webhookUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
          });
        } catch (err) {
          console.error('Webhook POST error:', err);
        } finally {
          clearTimeout(fallbackTimer);
          safeRedirect();
        }
      } else {
        safeRedirect();
      }
    });
  });
}

/* ----------------------------------------------------
   5. Quote Modal Trigger & Auto-Select Handler
   ---------------------------------------------------- */
function initQuoteModal() {
  const modalOverlay = document.getElementById('quoteModalOverlay');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const openBtns = document.querySelectorAll('.open-quote-modal-btn');

  if (!modalOverlay) return;

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const requestedSize = btn.getAttribute('data-size');
      
      // Auto-select corresponding radio button in modal
      if (requestedSize) {
        const modalRadios = modalOverlay.querySelectorAll('input[type="radio"]');
        modalRadios.forEach(radio => {
          if (radio.value === requestedSize) {
            radio.checked = true;
          }
        });
      }

      modalOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
  }

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });
}

/* ----------------------------------------------------
   6. Sticky Mobile Call Bar (Scroll past Hero)
   ---------------------------------------------------- */
function initStickyCallBar() {
  const stickyBar = document.querySelector('.sticky-call-bar');
  if (!stickyBar) return;

  const hero = document.querySelector('.hero-section') || document.querySelector('.hero') || document.querySelector('header');
  if (!hero) {
    stickyBar.classList.add('visible');
    return;
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) {
          stickyBar.classList.add('visible');
        } else {
          stickyBar.classList.remove('visible');
        }
      });
    }, { threshold: 0.1 });
    observer.observe(hero);
  } else {
    const checkScroll = () => {
      const heroRect = hero.getBoundingClientRect();
      if (heroRect.bottom <= 50) {
        stickyBar.classList.add('visible');
      } else {
        stickyBar.classList.remove('visible');
      }
    };
    window.addEventListener('scroll', checkScroll, { passive: true });
    checkScroll();
  }
}
