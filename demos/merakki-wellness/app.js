document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    lucide.createIcons();
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* 1. Sticky Header & Scroll Progress Fallback */
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scrollProgress');

  const updateHeader = () => {
    if (navbar) navbar.classList.toggle('is-scrolled', window.scrollY > 36);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  if (scrollProgress && !CSS.supports('animation-timeline', 'scroll()') && !prefersReducedMotion) {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      scrollProgress.style.transform = `scaleX(${ratio})`;
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
  }

  /* 2. Mobile Navigation Drawer */
  const mobileToggle = document.getElementById('mobileToggle');
  const navlinks = document.getElementById('navlinks');

  const closeMobileMenu = () => {
    if (!navlinks || !mobileToggle) return;
    navlinks.classList.remove('open');
    mobileToggle.setAttribute('aria-expanded', 'false');
    mobileToggle.innerHTML = '<i data-lucide="menu" width="22" height="22"></i>';
    if (window.lucide) lucide.createIcons();
  };

  if (mobileToggle && navlinks) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navlinks.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
      mobileToggle.innerHTML = isOpen
        ? '<i data-lucide="x" width="22" height="22"></i>'
        : '<i data-lucide="menu" width="22" height="22"></i>';
      if (window.lucide) lucide.createIcons();
    });

    navlinks.querySelectorAll('.nav-item.has-dropdown > .nav-trigger').forEach((trigger) => {
      trigger.addEventListener('click', (e) => {
        if (window.innerWidth <= 900) {
          e.preventDefault();
          trigger.parentElement.classList.toggle('is-open');
        }
      });
    });

    navlinks.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', () => {
        if (window.innerWidth <= 900 && !anchor.parentElement.classList.contains('has-dropdown')) {
          closeMobileMenu();
        }
      });
    });
  }

  /* 3. Hero Slideshow */
  const heroSlidesData = [
    {
      category: 'aesthetics',
      subtitle: 'BEAUTY, ARTFULLY ENHANCED',
      title: 'AESTHETICS',
      lead: 'Dermatologist-led skin, hair, and aesthetic care crafted around natural, lasting confidence.',
    },
    {
      category: 'skin',
      subtitle: 'RADIANT SKIN, GUARANTEED.',
      title: 'SKIN',
      lead: 'From HydraFacial MD Elite to medical peels and acne solutions tailored to your skin barrier.',
    },
    {
      category: 'hair',
      subtitle: 'LUSTROUS HAIR, NATURALLY',
      title: 'HAIR',
      lead: 'Clinical PRP & GFC restoration therapies alongside luxury hair styling and smoothing care.',
    },
  ];

  const slideEls = Array.from(document.querySelectorAll('.hero-slide'));
  const dotEls = Array.from(document.querySelectorAll('.hero-dot'));
  const heroSubtitle = document.getElementById('heroSubtitle');
  const heroTitle = document.getElementById('heroTitle');
  const heroLead = document.getElementById('heroLead');
  const heroCta = document.getElementById('heroCta');
  const heroPrev = document.getElementById('heroPrev');
  const heroNext = document.getElementById('heroNext');
  const heroPauseBtn = document.getElementById('heroPauseBtn');

  let activeSlide = 0;
  let heroPaused = prefersReducedMotion;
  let heroTimer = null;

  const goToSlide = (idx) => {
    if (!slideEls.length) return;
    activeSlide = (idx + slideEls.length) % slideEls.length;
    slideEls.forEach((s, i) => s.classList.toggle('is-active', i === activeSlide));
    dotEls.forEach((d, i) => d.classList.toggle('is-active', i === activeSlide));

    const info = heroSlidesData[activeSlide];
    if (info && heroSubtitle && heroTitle && heroLead && heroCta) {
      heroSubtitle.textContent = info.subtitle;
      heroTitle.textContent = info.title;
      heroLead.textContent = info.lead;
      heroCta.dataset.explore = info.category;
    }
  };

  const restartHeroTimer = () => {
    clearInterval(heroTimer);
    if (!heroPaused && slideEls.length > 1) {
      heroTimer = setInterval(() => goToSlide(activeSlide + 1), 5000);
    }
  };

  if (slideEls.length) {
    heroPrev?.addEventListener('click', () => {
      goToSlide(activeSlide - 1);
      restartHeroTimer();
    });
    heroNext?.addEventListener('click', () => {
      goToSlide(activeSlide + 1);
      restartHeroTimer();
    });
    dotEls.forEach((dot) => {
      dot.addEventListener('click', () => {
        goToSlide(Number(dot.dataset.slide || 0));
        restartHeroTimer();
      });
    });

    if (heroPauseBtn) {
      if (heroPaused) {
        heroPauseBtn.innerHTML = '<i data-lucide="play" width="12" height="12"></i><span>Play</span>';
        heroPauseBtn.setAttribute('aria-label', 'Play hero slideshow');
        if (window.lucide) lucide.createIcons();
      }
      heroPauseBtn.addEventListener('click', () => {
        heroPaused = !heroPaused;
        heroPauseBtn.setAttribute('aria-label', heroPaused ? 'Play hero slideshow' : 'Pause hero slideshow');
        heroPauseBtn.innerHTML = heroPaused
          ? '<i data-lucide="play" width="12" height="12"></i><span>Play</span>'
          : '<i data-lucide="pause" width="12" height="12"></i><span>Pause</span>';
        if (window.lucide) lucide.createIcons();
        restartHeroTimer();
      });
    }

    restartHeroTimer();
  }

  /* 4. Refined Luxury Cursor & Card Spotlight */
  if (finePointer && !prefersReducedMotion) {
    const cursorDot = document.getElementById('cursorDot');
    const cursorRing = document.getElementById('cursorRing');
    const cursorLabel = document.getElementById('cursorLabel');

    if (cursorDot && cursorRing && cursorLabel) {
      let mouseX = -100;
      let mouseY = -100;
      let ringX = -100;
      let ringY = -100;
      let rafId = null;

      const renderCursor = () => {
        ringX += (mouseX - ringX) * 0.18;
        ringY += (mouseY - ringY) * 0.18;
        cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
        cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;

        if (Math.abs(mouseX - ringX) > 0.25 || Math.abs(mouseY - ringY) > 0.25) {
          rafId = requestAnimationFrame(renderCursor);
        } else {
          rafId = null;
        }
      };

      window.addEventListener('pointermove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorDot.classList.remove('is-hidden');
        cursorRing.classList.remove('is-hidden');
        if (!rafId) rafId = requestAnimationFrame(renderCursor);
      });

      document.addEventListener('pointerleave', () => {
        cursorDot.classList.add('is-hidden');
        cursorRing.classList.add('is-hidden');
      });

      document.querySelectorAll('[data-cursor="view"]').forEach((el) => {
        el.addEventListener('pointerenter', () => {
          cursorRing.classList.add('is-view');
          cursorDot.classList.add('is-view');
          cursorLabel.textContent = el.dataset.cursorText || 'View';
        });
        el.addEventListener('pointerleave', () => {
          cursorRing.classList.remove('is-view');
          cursorDot.classList.remove('is-view');
          cursorLabel.textContent = '';
        });
      });
    }

    document.querySelectorAll('.spotlight-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });
  }

  /* 5. Restrained Scroll Reveals */
  if (!prefersReducedMotion && window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray('.reveal-up').forEach((el) => {
      gsap.from(el, {
        y: 18,
        opacity: 0,
        duration: 0.7,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
      });
    });

    document.querySelectorAll('.treatments-grid, .leadership-grid, .blog-grid').forEach((grid) => {
      const cards = grid.querySelectorAll('.reveal-card');
      if (!cards.length) return;
      gsap.from(cards, {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: grid,
          start: 'top 86%',
          once: true,
        },
      });
    });
  }

  /* 6. Trust Counter */
  document.querySelectorAll('.trust-number').forEach((counter) => {
    const target = Number(counter.dataset.countTo || 0);
    const suffix = counter.dataset.suffix || '';
    if (!target || prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.disconnect();
          const start = performance.now();
          const step = (now) => {
            const progress = Math.min(1, (now - start) / 1000);
            const eased = 1 - Math.pow(1 - progress, 3);
            counter.textContent = `${Math.round(target * eased).toLocaleString('en-IN')}${suffix}`;
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(counter);
  });

  /* 7. Signature Treatments Filter Bar */
  const filterPills = Array.from(document.querySelectorAll('.filter-pill'));
  const treatmentCards = Array.from(document.querySelectorAll('.treatment-card'));

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const target = pill.dataset.filter || 'all';
      filterPills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-selected', String(active));
      });

      treatmentCards.forEach((card) => {
        const cats = (card.dataset.category || '').split(/\s+/);
        const visible = target === 'all' || cats.includes(target);
        card.hidden = !visible;
      });
    });
  });

  /* 8. Interactive Before / After Comparison Slider */
  const compareData = {
    skin: {
      beforeSrc: 'https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=1000&q=85',
      beforeAlt: 'Initial skin consultation and cleansing phase',
      afterSrc: 'https://images.unsplash.com/photo-1761718209708-9ab9ba1c7252?auto=format&fit=crop&w=1000&q=85',
      afterAlt: 'Post-ritual glowing hydrated facial skin',
      tag: 'Skin Rejuvenation',
      heading: 'HydraFacial MD Elite Finish',
      copy: 'Every protocol begins with a clinical skin diagnosis so serums, peels, and laser settings match your exact barrier sensitivity and tone.',
      points: [
        'Personalised serum infusion based on skin sensitivity',
        'Visible luminosity immediately after your session',
        'Safe for Indian skin tones across all seasons',
      ],
    },
    hair: {
      beforeSrc: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=1000&q=85',
      beforeAlt: 'Hair preparation and styling tools',
      afterSrc: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=1000&q=85',
      afterAlt: 'Smooth voluminous salon and restoration finish',
      tag: 'Hair & Restoration',
      heading: 'Scalp Therapy & Volume Finish',
      copy: 'Pairs clinical follicle nourishment (PRP & GFC) with gentle salon care to restore natural shine, smoother texture, and fuller-looking volume.',
      points: [
        'Clinical scalp diagnostics before therapy selection',
        'Targets thinning crown, parting, and texture dullness',
        'Ammonia-free gloss & restorative keratin options',
      ],
    },
  };

  const compareStage = document.getElementById('compareStage');
  const compareRange = document.getElementById('compareRange');
  const compareBeforeImg = document.getElementById('compareBeforeImg');
  const compareAfterImg = document.getElementById('compareAfterImg');
  const compareTag = document.getElementById('compareTag');
  const compareHeading = document.getElementById('compareHeading');
  const compareCopy = document.getElementById('compareCopy');
  const comparePoints = document.getElementById('comparePoints');
  const compareTabs = Array.from(document.querySelectorAll('.compare-tab'));

  compareRange?.addEventListener('input', () => {
    compareStage?.style.setProperty('--pos', `${compareRange.value}%`);
  });

  compareTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const item = compareData[tab.dataset.compare];
      if (!item) return;

      compareTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      if (compareBeforeImg) {
        compareBeforeImg.src = item.beforeSrc;
        compareBeforeImg.alt = item.beforeAlt;
      }
      if (compareAfterImg) {
        compareAfterImg.src = item.afterSrc;
        compareAfterImg.alt = item.afterAlt;
      }
      if (compareTag) compareTag.textContent = item.tag;
      if (compareHeading) compareHeading.textContent = item.heading;
      if (compareCopy) compareCopy.textContent = item.copy;
      if (comparePoints) {
        comparePoints.innerHTML = item.points.map((pt) => `<li>${pt}</li>`).join('');
      }
    });
  });

  /* 9. Google Reviews Carousel */
  const reviewsTrack = document.getElementById('reviewsTrack');
  const reviewsPrev = document.getElementById('reviewsPrev');
  const reviewsNext = document.getElementById('reviewsNext');
  const reviewCards = Array.from(document.querySelectorAll('.google-review-card'));
  let reviewIndex = 0;

  const visibleReviewCount = () => {
    if (window.innerWidth <= 900) return 1;
    if (window.innerWidth <= 1080) return 2;
    return 3;
  };

  const updateReviewsSlider = () => {
    if (!reviewsTrack || !reviewCards.length) return;
    const maxIndex = Math.max(0, reviewCards.length - visibleReviewCount());
    reviewIndex = Math.min(Math.max(0, reviewIndex), maxIndex);
    const cardWidth = reviewCards[0].getBoundingClientRect().width;
    reviewsTrack.style.transform = `translate3d(-${reviewIndex * (cardWidth + 20)}px, 0, 0)`;
  };

  reviewsPrev?.addEventListener('click', () => {
    const maxIndex = Math.max(0, reviewCards.length - visibleReviewCount());
    reviewIndex = reviewIndex <= 0 ? maxIndex : reviewIndex - 1;
    updateReviewsSlider();
  });

  reviewsNext?.addEventListener('click', () => {
    const maxIndex = Math.max(0, reviewCards.length - visibleReviewCount());
    reviewIndex = reviewIndex >= maxIndex ? 0 : reviewIndex + 1;
    updateReviewsSlider();
  });

  window.addEventListener('resize', updateReviewsSlider);

  /* 10. Dual-Clinic Switcher */
  const clinicBranches = {
    '21c': {
      role: 'Dermatology, Aesthetics & Laser Flagship',
      phones: [
        { text: '+91 8800044255', href: 'tel:+918800044255' },
        { text: '+91 8800044233', href: 'tel:+918800044233' },
      ],
      address: 'Clinic Site 04, Near Sant Nirankari Bhawan, Sector 21C Huda Market, Faridabad 121001',
      mapHref: 'https://www.google.com/maps/search/?api=1&query=Merakki+The+Wellness+Co+Sector+21C+Faridabad',
      embedUrl: 'https://www.google.com/maps?q=Merakki+The+Wellness+Co+Sector+21C+Faridabad&output=embed',
      mapTitle: 'Google Map showing Merakki The Wellness Co. Sector 21C Faridabad',
    },
    14: {
      role: 'Hair, Nails & Luxury Salon Studio',
      phones: [
        { text: '+91 9319951999', href: 'tel:+919319951999' },
        { text: '+91 8800044255', href: 'tel:+918800044255' },
      ],
      address: 'SCF 7, Huda Market, Sector 14, Faridabad, Haryana 121007',
      mapHref: 'https://www.google.com/maps/search/?api=1&query=Merakki+The+Wellness+Co+Sector+14+Faridabad',
      embedUrl: 'https://www.google.com/maps?q=Merakki+The+Wellness+Co+SCF+7+Sector+14+Faridabad&output=embed',
      mapTitle: 'Google Map showing Merakki The Wellness Co. Sector 14 Faridabad',
    },
  };

  const clinicTabs = Array.from(document.querySelectorAll('.clinic-tab'));
  const clinicRole = document.getElementById('clinicRole');
  const clinicPhones = document.getElementById('clinicPhones');
  const clinicAddress = document.getElementById('clinicAddress');
  const clinicMapLink = document.getElementById('clinicMapLink');
  const clinicMapFrame = document.getElementById('clinicMapFrame');

  clinicTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const info = clinicBranches[tab.dataset.branch];
      if (!info) return;

      clinicTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      if (clinicRole) clinicRole.textContent = info.role;
      if (clinicPhones) {
        clinicPhones.innerHTML = info.phones.map((p) => `<a href="${p.href}">${p.text}</a>`).join('');
      }
      if (clinicAddress) clinicAddress.textContent = info.address;
      if (clinicMapLink) clinicMapLink.href = info.mapHref;
      if (clinicMapFrame) {
        clinicMapFrame.src = info.embedUrl;
        clinicMapFrame.title = info.mapTitle;
      }
    });
  });

  /* 11. Top-Layer Dialog Helpers & Appointment / Lightbox Modals */
  const closeTopLayer = (dialogEl) => {
    if (dialogEl?.open) dialogEl.close();
  };

  const wireDialogDismiss = (dialogEl, closeBtn) => {
    if (!dialogEl) return;
    closeBtn?.addEventListener('click', () => closeTopLayer(dialogEl));
    dialogEl.addEventListener('click', (event) => {
      if (event.target === dialogEl) closeTopLayer(dialogEl);
    });
  };

  const bookingModal = document.getElementById('bookingModal');
  const closeBookingModal = document.getElementById('closeBookingModal');
  const bookingForm = document.getElementById('bookingForm');
  const formStatus = document.getElementById('formStatus');
  const dateInput = document.getElementById('date');
  if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];

  wireDialogDismiss(bookingModal, closeBookingModal);

  const openBookingWithPreset = (serviceVal, noteText) => {
    const serviceSel = document.getElementById('service');
    const messageArea = document.getElementById('message');
    if (serviceSel && serviceVal) serviceSel.value = serviceVal;
    if (messageArea && noteText) messageArea.value = noteText;
    bookingModal?.showModal();
  };

  document.querySelectorAll('[data-open-booking]').forEach((btn) => {
    btn.addEventListener('click', () => bookingModal?.showModal());
  });

  document.querySelectorAll('.quick-book').forEach((btn) => {
    btn.addEventListener('click', () => {
      openBookingWithPreset(btn.dataset.bookService, `Enquiry for: ${btn.dataset.bookNote}`);
    });
  });

  /* 11b. Interactive Editorial Treatment Suite ("Discover More" Showcase) */
  const exploreCatalog = {
    aesthetics: {
      eyebrow: 'Beauty, Artfully Enhanced',
      title: 'AESTHETICS SUITE',
      intro:
        'Non-surgical facial balancing, expression line softening, and semi-permanent artistry performed with precision by Dr. Farheen Khan to preserve natural facial harmony.',
      image: 'https://www.merakki.in/wp-content/uploads/2024/08/banner3edi.jpeg',
      imageAlt: 'Aesthetic facial consultation at Merakki',
      highlights: ['MD DVL Performed', 'Natural Proportions', 'Minimal Downtime'],
      serviceDefault: 'Aesthetics & Injectables',
      officialUrl: 'https://www.merakki.in/semi-permanent-make-up/',
      procedures: [
        {
          badge: '30 Mins · MD Led',
          name: 'Botox & Brow Smoothing',
          desc: 'Micro-dosed neuromodulators to gently relax forehead lines, frown creases, and crow’s feet while keeping natural expression intact.',
          ideal: 'Dynamic lines & brow lift',
        },
        {
          badge: '45 Mins · Hyaluronic',
          name: 'Dermal Fillers & Lip Contour',
          desc: 'Restores subtle mid-face volume, defines jawline contours, and hydrates lips with balanced, soft-finish hyaluronic gel.',
          ideal: 'Lips, cheeks & jawline',
        },
        {
          badge: '45 Mins · Collagen',
          name: 'Vampire Lift / Face PRP',
          desc: 'Uses your own concentrated plasma growth factors to tighten texture, boost elasticity, and restore fresh dermal glow.',
          ideal: 'Dullness, fine lines & scars',
        },
        {
          badge: '90 Mins · Semi-Permanent',
          name: 'Microblading & Lip Blush',
          desc: 'Custom pigment-matched brow hair strokes and natural lip tinting for effortless everyday definition.',
          ideal: 'Sparse brows & pale lips',
        },
      ],
    },
    skin: {
      eyebrow: 'Radiant Skin, Guaranteed',
      title: 'CLINICAL SKIN SUITE',
      intro:
        'Medical-grade facials, targeted pigment peels, and barrier-repair protocols designed specifically for Indian skin tones and humid seasonal shifts.',
      image: 'https://www.merakki.in/wp-content/uploads/2024/07/hydra-facial.png',
      imageAlt: 'HydraFacial MD Elite skin rejuvenation',
      highlights: ['US-FDA HydraFacial MD', 'Zero-Downtime Glow', 'Safe for Indian Skin'],
      serviceDefault: 'Skin & HydraFacial',
      officialUrl: 'https://www.merakki.in/hydrafacial-md-elite-machine/',
      procedures: [
        {
          badge: '45–60 Mins · Signature',
          name: 'HydraFacial MD Elite',
          desc: 'Four-step vortex cleansing, gentle acid exfoliation, painless pore extraction, and peptide-antioxidant hydration.',
          ideal: 'Instant glass-skin glow',
        },
        {
          badge: '35 Mins · Targeted',
          name: 'Medical Chemical Peels',
          desc: 'Dermatologist-selected glycolic, salicylic, or mandelic peels to fade melasma, sun tan, and post-acne marks safely.',
          ideal: 'Pigmentation & uneven tone',
        },
        {
          badge: '45 Mins · Resurfacing',
          name: 'Nano-Needling & Acne Care',
          desc: 'Controlled micro-channel collagen induction paired with targeted serums to smooth depressed scars and refine pores.',
          ideal: 'Acne scars & open pores',
        },
        {
          badge: '30 Mins · Hydro-Exfoliation',
          name: 'Luminous Lift Dermaplane',
          desc: 'Ultra-gentle peach-fuzz and dead-cell removal paired with calming hydro-masks for silky makeup-ready skin.',
          ideal: 'Pre-event & bridal prep',
        },
      ],
    },
    hair: {
      eyebrow: 'Lustrous Hair, Naturally',
      title: 'HAIR & LASER SUITE',
      intro:
        'Root-to-tip clinical diagnostics uniting follicle restoration (PRP & GFC), FUE transplant guidance, and virtually painless Soprano ICE Platinum laser care.',
      image: 'https://www.merakki.in/wp-content/uploads/2024/07/card-1.png',
      imageAlt: 'Hair restoration and follicle therapy at Merakki',
      highlights: ['PRP & GFC Growth Factors', 'Alma Soprano ICE', 'Follicle Diagnostics'],
      serviceDefault: 'Hair & Restoration',
      officialUrl: 'https://www.merakki.in/advanced-hair-restoration-therapies/',
      procedures: [
        {
          badge: '45 Mins · Follicle Boost',
          name: 'PRP & GFC Hair Therapy',
          desc: 'High-concentration platelet growth factors delivered cleanly to thinning zones to strengthen roots and curb seasonal hair fall.',
          ideal: 'Hair thinning & early shedding',
        },
        {
          badge: '20–45 Mins · Ice-Cooled',
          name: 'Soprano ICE Laser Removal',
          desc: 'Triple-wavelength Alma diode laser with continuous cooling for smooth, comfortable hair reduction across face & body.',
          ideal: '70%+ lasting hair reduction',
        },
        {
          badge: 'Consultation · Surgical',
          name: 'Hair Transplant & Hair Patch',
          desc: 'Natural hairline design via FUE grafting or instant non-surgical custom hair patch density solutions.',
          ideal: 'Receding hairline & crown',
        },
        {
          badge: '60 Mins · Nourishing',
          name: 'Scalp Detox & Keratin Spa',
          desc: 'Deep follicular oxygen cleansing combined with ammonia-free smoothing and gloss treatments for frizz-free shine.',
          ideal: 'Dry, frizzy or colour-treated hair',
        },
      ],
    },
    salon: {
      eyebrow: 'A Moment To Reset',
      title: 'WELLNESS & SALON SUITE',
      intro:
        'A calm sanctuary bringing together restorative IV vitamin drips, aromatherapy medi-spa sessions, bespoke nail extensions, and bridal styling.',
      image: 'https://images.unsplash.com/photo-1610992015762-45dca7fa3a85?auto=format&fit=crop&w=900&q=85',
      imageAlt: 'Luxury manicure and wellness sanctuary at Merakki',
      highlights: ['IV Glow & Detox Drips', 'Aromatherapy Medi-Spa', 'Sector 21C & 14'],
      serviceDefault: 'Medi Spa & Salon',
      officialUrl: 'https://www.merakki.in/salon/',
      procedures: [
        {
          badge: '40 Mins · Internal Glow',
          name: 'IV Drip Therapy (Glow & Detox)',
          desc: 'Clinical glutathione, vitamin C, and electrolyte hydration infusions tailored under medical supervision for cellular vitality.',
          ideal: 'Fatigue, travel & skin glow',
        },
        {
          badge: '60 Mins · Sensory Reset',
          name: 'Aromatherapy & Medi-Spa',
          desc: 'Therapeutic botanical oil rituals and stress-release bodywork crafted to restore calm and circulation.',
          ideal: 'Stress relief & deep relaxation',
        },
        {
          badge: '75 Mins · Artistry',
          name: 'Nail Extensions & Gel Manicure',
          desc: 'Precision cuticle care, builder-gel overlays, Russian manicures, and bespoke editorial nail art.',
          ideal: 'Everyday polish & bridal nails',
        },
        {
          badge: '90 Mins · Occasion',
          name: 'Bridal Hair, Lash & Makeup',
          desc: 'Coordinated event styling, hair colouring, lash lifts, and soft-glam skin-first makeup finishes.',
          ideal: 'Weddings & festive events',
        },
      ],
    },
  };

  const exploreModal = document.getElementById('exploreModal');
  const closeExploreModal = document.getElementById('closeExploreModal');
  const exploreTabs = Array.from(document.querySelectorAll('[data-explore-tab]'));
  const exploreEyebrow = document.getElementById('exploreEyebrow');
  const exploreTitle = document.getElementById('exploreTitle');
  const exploreIntro = document.getElementById('exploreIntro');
  const exploreHighlights = document.getElementById('exploreHighlights');
  const exploreHeroImg = document.getElementById('exploreHeroImg');
  const exploreGrid = document.getElementById('exploreGrid');
  const exploreCtaLine = document.getElementById('exploreCtaLine');
  const exploreOfficialLink = document.getElementById('exploreOfficialLink');
  const exploreBookAllBtn = document.getElementById('exploreBookAllBtn');
  const exploreBottomBookBtn = document.getElementById('exploreBottomBookBtn');

  let activeExploreKey = 'aesthetics';

  const renderExploreSuite = (key) => {
    const suite = exploreCatalog[key] || exploreCatalog.aesthetics;
    activeExploreKey = key in exploreCatalog ? key : 'aesthetics';

    exploreTabs.forEach((tab) => {
      const active = tab.dataset.exploreTab === activeExploreKey;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    if (exploreEyebrow) exploreEyebrow.textContent = suite.eyebrow;
    if (exploreTitle) exploreTitle.textContent = suite.title;
    if (exploreIntro) exploreIntro.textContent = suite.intro;
    if (exploreHeroImg) {
      exploreHeroImg.src = suite.image;
      exploreHeroImg.alt = suite.imageAlt;
    }
    if (exploreHighlights) {
      exploreHighlights.innerHTML = suite.highlights.map((h) => `<span class="explore-chip">${h}</span>`).join('');
    }
    if (exploreCtaLine) {
      exploreCtaLine.textContent = `Ready to plan your personalised ${activeExploreKey} consultation?`;
    }
    if (exploreOfficialLink) exploreOfficialLink.href = suite.officialUrl;

    if (exploreGrid) {
      exploreGrid.innerHTML = suite.procedures
        .map(
          (proc) => `
          <article class="explore-card">
            <div>
              <div class="explore-card-top">
                <h4>${proc.name}</h4>
                <span>${proc.badge}</span>
              </div>
              <p>${proc.desc}</p>
            </div>
            <div class="explore-card-foot">
              <span><strong>Ideal for:</strong> ${proc.ideal}</span>
              <button type="button" class="quick-book" data-suite-book="${proc.name}">Book</button>
            </div>
          </article>
        `
        )
        .join('');

      exploreGrid.querySelectorAll('[data-suite-book]').forEach((btn) => {
        btn.addEventListener('click', () => {
          closeTopLayer(exploreModal);
          openBookingWithPreset(suite.serviceDefault, `Enquiry for: ${btn.dataset.suiteBook}`);
        });
      });
    }
  };

  if (exploreModal) {
    wireDialogDismiss(exploreModal, closeExploreModal);

    document.querySelectorAll('[data-explore]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        renderExploreSuite(trigger.dataset.explore || 'aesthetics');
        exploreModal.showModal();
        exploreModal.querySelector('.explore-shell')?.scrollTo({ top: 0 });
      });
    });

    exploreTabs.forEach((tab) => {
      tab.addEventListener('click', () => renderExploreSuite(tab.dataset.exploreTab));
    });

    const bookActiveSuite = () => {
      const suite = exploreCatalog[activeExploreKey];
      closeTopLayer(exploreModal);
      if (suite) {
        openBookingWithPreset(suite.serviceDefault, `Consultation enquiry for ${suite.title}`);
      }
    };

    exploreBookAllBtn?.addEventListener('click', bookActiveSuite);
    exploreBottomBookBtn?.addEventListener('click', bookActiveSuite);
  }

  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const controls = Array.from(bookingForm.querySelectorAll('input, select, textarea'));
    let firstInvalid = null;

    controls.forEach((control) => {
      if (!control.validity.valid) {
        if (!firstInvalid) firstInvalid = control;
        control.classList.add('user-invalid-fallback');
        control.setAttribute('aria-invalid', 'true');
      } else {
        control.classList.remove('user-invalid-fallback');
        control.setAttribute('aria-invalid', 'false');
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
      if (formStatus) formStatus.textContent = 'Please complete the highlighted required fields.';
      return;
    }

    const data = new FormData(bookingForm);
    const msg =
      `Hello Merakki, I would like to book an appointment.%0A` +
      `Name: ${encodeURIComponent(data.get('name'))}%0A` +
      `Phone: ${encodeURIComponent(data.get('phone'))}%0A` +
      `Treatment: ${encodeURIComponent(data.get('service'))}%0A` +
      `Preferred date: ${encodeURIComponent(data.get('date') || 'Flexible')}%0A` +
      `Message: ${encodeURIComponent(data.get('message') || 'Not specified')}`;

    if (formStatus) formStatus.textContent = 'Opening WhatsApp with your appointment request...';
    window.open(`https://wa.me/918800044255?text=${msg}`, '_blank', 'noopener,noreferrer');
  });

  /* 12. Certificate Lightbox */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const closeLightboxBtn = document.getElementById('closeLightbox');
  const prevLightboxBtn = document.getElementById('prevLightbox');
  const nextLightboxBtn = document.getElementById('nextLightbox');
  const certThumbs = Array.from(document.querySelectorAll('.cert-thumb'));
  let activeCertIdx = 0;

  const showCertSlide = (idx) => {
    if (!certThumbs.length || !lightboxImg || !lightboxCaption) return;
    activeCertIdx = (idx + certThumbs.length) % certThumbs.length;
    const item = certThumbs[activeCertIdx];
    const img = item.querySelector('img');
    if (!img) return;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = item.dataset.caption || img.alt;
  };

  if (lightbox && certThumbs.length) {
    wireDialogDismiss(lightbox, closeLightboxBtn);

    certThumbs.forEach((item, idx) => {
      item.addEventListener('click', () => {
        showCertSlide(idx);
        lightbox.showModal();
      });
    });

    prevLightboxBtn?.addEventListener('click', () => showCertSlide(activeCertIdx - 1));
    nextLightboxBtn?.addEventListener('click', () => showCertSlide(activeCertIdx + 1));

    document.addEventListener('keydown', (event) => {
      if (!lightbox.open) return;
      if (event.key === 'ArrowLeft') showCertSlide(activeCertIdx - 1);
      if (event.key === 'ArrowRight') showCertSlide(activeCertIdx + 1);
    });
  }

  /* 13. Curated Offers Popover */
  const offersToggleBtn = document.getElementById('offersToggleBtn');
  const offersPopover = document.getElementById('offersPopover');
  const closeOffersPopover = document.getElementById('closeOffersPopover');

  const setOffersOpen = (open) => {
    if (!offersPopover || !offersToggleBtn) return;
    offersPopover.hidden = !open;
    offersToggleBtn.setAttribute('aria-expanded', String(open));
  };

  offersToggleBtn?.addEventListener('click', () => {
    if (!offersPopover) return;
    setOffersOpen(offersPopover.hidden);
  });

  closeOffersPopover?.addEventListener('click', () => setOffersOpen(false));

  document.querySelectorAll('.offer-claim-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setOffersOpen(false);
      openBookingWithPreset(btn.dataset.claimService, `Claiming offer: ${btn.dataset.claimOffer}`);
    });
  });

  /* 14. Footer Newsletter */
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterEmail = document.getElementById('newsletterEmail');
  const newsletterFeedback = document.getElementById('newsletter-error');

  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterFeedback) return;
    if (!newsletterEmail.validity.valid) {
      newsletterEmail.classList.add('user-invalid-fallback');
      newsletterFeedback.textContent = 'Please enter a valid email address.';
      newsletterEmail.focus();
      return;
    }
    newsletterEmail.classList.remove('user-invalid-fallback');
    newsletterFeedback.textContent = 'Thank you for subscribing to Merakki updates!';
    newsletterForm.reset();
  });
});
