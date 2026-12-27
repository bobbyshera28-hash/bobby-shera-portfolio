/* JMD Communication - page behaviour. Plain JavaScript, no libraries. */
(() => {
  'use strict';

  const cfg = window.JMD_CONFIG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const lowPower =
    (navigator.deviceMemory && navigator.deviceMemory <= 2) ||
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) ||
    (navigator.connection && navigator.connection.saveData);
  const smooth = reduce ? 'auto' : 'smooth';

  document.documentElement.classList.add('js');

  /* ---------- Lenis smooth scroll + GSAP ScrollTrigger ---------- */
  let lenis = null;
  const hasGsap = typeof window.gsap !== 'undefined';
  const hasST = hasGsap && typeof window.ScrollTrigger !== 'undefined';
  if (hasST) window.gsap.registerPlugin(window.ScrollTrigger);

  if (!reduce && !lowPower && typeof window.Lenis !== 'undefined') {
    lenis = new window.Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5
    });
    if (hasST) {
      lenis.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => lenis.raf(time * 1000));
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
    // Route in-page hash links smoothly through Lenis
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const target = $(id);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -78 });
      }
    });
  }

  /* ---------- Scroll laser progress bar ---------- */
  const progressBar = $('#scroll-progress');
  if (progressBar) {
    let pTick = false;
    const updateProgressBar = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(1, Math.max(0, window.scrollY / max));
      progressBar.style.transform = `scaleX(${pct.toFixed(4)})`;
      pTick = false;
    };
    window.addEventListener('scroll', () => {
      if (!pTick) { pTick = true; requestAnimationFrame(updateProgressBar); }
    }, { passive: true });
    window.addEventListener('resize', updateProgressBar);
    updateProgressBar();
  }

  const waLink = (msg) => `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  const isUrl = (v) => typeof v === 'string' && /^https?:\/\//i.test(v);

  /* ---------- Config -> page ---------- */
  $$('[data-cfg]').forEach((el) => {
    const v = cfg[el.dataset.cfg];
    if (v) el.textContent = v;
  });
  $$('[data-cfg-href]').forEach((el) => {
    const v = cfg[el.dataset.cfgHref];
    if (isUrl(v)) {
      el.href = v;
    } else {
      el.removeAttribute('target');
      el.setAttribute('title', 'Add this link in js/config.js');
      el.addEventListener('click', (e) => e.preventDefault());
    }
  });
  $$('[data-tel]').forEach((el) => { el.href = `tel:+91${cfg.phone}`; });
  $$('[data-wa]').forEach((el) => { el.href = waLink(el.dataset.waMsg || 'Hi JMD Communication,'); });
  const mapFrame = $('#map-frame');
  if (mapFrame && cfg.mapEmbedUrl) mapFrame.src = cfg.mapEmbedUrl;

  /* ---------- Mobile menu ---------- */
  const toggle = $('#nav-toggle');
  const links = $('#nav-links');
  const setMenu = (open) => {
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  links.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
  });

  /* ---------- Navbar Scrollspy ---------- */
  const navAnchors = $$('#nav-links a[href^="#"]');
  const clearNavActive = () => {
    navAnchors.forEach((a) => {
      a.classList.remove('is-active');
      a.removeAttribute('aria-current');
    });
  };
  const setNavActive = (id) => {
    navAnchors.forEach((a) => {
      const match = a.getAttribute('href') === id;
      a.classList.toggle('is-active', match);
      if (match) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  };
  const spySections = navAnchors.map((a) => $(a.getAttribute('href'))).filter(Boolean);
  if (spySections.length) {
    let spyTick = false;
    const updateSpy = () => {
      const probe = window.innerHeight * 0.34;
      if (window.scrollY < 180) {
        clearNavActive();
        spyTick = false;
        return;
      }
      let current = '';
      for (const sec of spySections) {
        const r = sec.getBoundingClientRect();
        if (r.top <= probe && r.bottom >= probe) { current = '#' + sec.id; break; }
      }
      if (current) setNavActive(current);
      else clearNavActive();
      spyTick = false;
    };
    window.addEventListener('scroll', () => {
      if (!spyTick) { spyTick = true; requestAnimationFrame(updateSpy); }
    }, { passive: true });
    updateSpy();
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = $$('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach((el) => io.observe(el));
  }

  /* ---------- Hero kinetic text entrance ---------- */
  if (hasGsap && !reduce) {
    const tl = window.gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.hero-eyebrow', { y: 14, opacity: 0, duration: 0.5 })
      .from('.hero-title .word', { yPercent: 112, opacity: 0, duration: 0.72, stagger: 0.07 }, '-=0.25')
      .from('.hero-lead', { y: 16, opacity: 0, duration: 0.55 }, '-=0.35')
      .from('.hero-cta .btn', { y: 14, opacity: 0, duration: 0.45, stagger: 0.08 }, '-=0.3')
      .from('.hero-trust li', { y: 14, opacity: 0, duration: 0.4, stagger: 0.05 }, '-=0.25');
  }

  /* ---------- Subtle PCB circuit particle canvas ---------- */
  const heroCanvas = $('#hero-canvas');
  const heroSection = $('#hero');
  if (heroCanvas && heroSection && !reduce && !lowPower && heroCanvas.getContext) {
    const ctx = heroCanvas.getContext('2d');
    let cw = 0, ch = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes = [];
    let running = false;
    let rafId = 0;

    const initCanvas = () => {
      const rect = heroSection.getBoundingClientRect();
      cw = rect.width; ch = rect.height;
      heroCanvas.width = cw * dpr;
      heroCanvas.height = ch * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = cw < 640 ? 22 : 42;
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * cw,
        y: Math.random() * ch,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.6 + 0.9,
        gold: Math.random() > 0.82
      }));
    };

    const draw = () => {
      if (!running) return;
      ctx.clearRect(0, 0, cw, ch);
      const linkDist = cw < 640 ? 105 : 138;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > cw) a.vx *= -1;
        if (a.y < 0 || a.y > ch) a.vy *= -1;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = a.gold ? 'rgba(243,233,220,0.52)' : 'rgba(217,83,101,0.55)';
        ctx.fill();
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(110,23,36,${(1 - dist / linkDist) * 0.36})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      rafId = requestAnimationFrame(draw);
    };

    initCanvas();
    window.addEventListener('resize', initCanvas);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        const vis = entries[0].isIntersecting;
        if (vis && !running) { running = true; draw(); }
        else if (!vis && running) { running = false; cancelAnimationFrame(rafId); }
      }, { threshold: 0.02 }).observe(heroSection);
    } else {
      running = true; draw();
    }
  }

  /* ---------- Cursor spotlight + 3D tilt (desktop pointers only) ---------- */
  if (finePointer) {
    $$('.spot').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        el.style.setProperty('--mx', `${px}px`);
        el.style.setProperty('--my', `${py}px`);
        if (!reduce && !lowPower) {
          const maxTilt = el.classList.contains('b-big') ? 3.2 : 6;
          const nx = (px / r.width) - 0.5;
          const ny = (py / r.height) - 0.5;
          el.style.setProperty('--rx', `${(-ny * maxTilt).toFixed(2)}deg`);
          el.style.setProperty('--ry', `${(nx * maxTilt).toFixed(2)}deg`);
        }
      });
      el.addEventListener('pointerleave', () => {
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
      });
    });

    /* Subtle magnetic buttons */
    if (!reduce) {
      $$('.btn-magnetic').forEach((btn) => {
        btn.addEventListener('pointermove', (e) => {
          const r = btn.getBoundingClientRect();
          const dx = (e.clientX - r.left - r.width / 2) * 0.14;
          const dy = (e.clientY - r.top - r.height / 2) * 0.18;
          btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
        });
        btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
      });
    }
  }

  /* ---------- Hero 5-layer 3D phone (scroll + pointer parallax) ---------- */
  const stage = $('#stage');
  const videoBgActive = document.documentElement.classList.contains('has-video-bg');
  if (lowPower && stage) stage.classList.add('lite');
  if (!videoBgActive && !lowPower && !reduce && stage) {
    const callouts = $$('.callout', stage);
    let scrollP = 0, mx = 0, my = 0;

    const applyPhonePose = () => {
      const rx = 56 - scrollP * 14 + my * -9;
      const rz = -34 + scrollP * 24 + mx * 14;
      stage.style.setProperty('--scroll', `${Math.round(scrollP * 38)}px`);
      stage.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
      stage.style.setProperty('--rz', `${rz.toFixed(2)}deg`);
      callouts.forEach((c, idx) => {
        const dir = idx === 1 ? -1 : 1;
        c.style.transform = `translate3d(${(dir * scrollP * 14 + mx * 8).toFixed(1)}px, ${(-scrollP * 16 + my * 6).toFixed(1)}px, 0)`;
      });
    };

    if (hasST) {
      window.ScrollTrigger.create({
        trigger: heroSection || stage,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.45,
        onUpdate: (self) => { scrollP = self.progress; applyPhonePose(); }
      });
    } else {
      let ticking = false;
      const onScroll = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          scrollP = Math.min(1, Math.max(0, window.scrollY / 560));
          applyPhonePose();
          ticking = false;
        });
      };
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    if (finePointer) {
      stage.addEventListener('pointermove', (e) => {
        const r = stage.getBoundingClientRect();
        mx = ((e.clientX - r.left) / r.width) - 0.5;
        my = ((e.clientY - r.top) / r.height) - 0.5;
        applyPhonePose();
      });
      stage.addEventListener('pointerleave', () => { mx = 0; my = 0; applyPhonePose(); });
    }
    applyPhonePose();
  }

  /* ---------- Counters (Express 60 min + Trust Stats Strip) ---------- */
  const animateCount = (el, dur = 680) => {
    const to = Number(el.dataset.to) || 0;
    const start = performance.now();
    el.textContent = '0';
    const tick = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(to * eased));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const countEls = [$('#counter'), ...$$('.stat-count')].filter(Boolean);
  if (countEls.length && !reduce && 'IntersectionObserver' in window) {
    const co = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          animateCount(en.target, en.target.id === 'counter' ? 580 : 760);
          co.unobserve(en.target);
        }
      });
    }, { threshold: 0.4 });
    countEls.forEach((el) => co.observe(el));
  }

  /* ---------- Timeline GPU line + 15-point checklist illumination ---------- */
  const timeline = $('#timeline');
  const checklistItems = $$('.checklist li');
  if (timeline) {
    if (reduce) {
      timeline.style.setProperty('--p', '1');
      checklistItems.forEach((li) => li.classList.add('check-on'));
    } else {
      let tick = false;
      const update = () => {
        const r = timeline.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (window.innerHeight * 0.65 - r.top) / r.height));
        timeline.style.setProperty('--p', p.toFixed(3));
        tick = false;
      };
      window.addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(update); } }, { passive: true });
      window.addEventListener('resize', update);
      update();

      if (checklistItems.length && 'IntersectionObserver' in window) {
        const cl = checklistItems[0].closest('.checklist');
        new IntersectionObserver((entries, obs) => {
          if (!entries[0].isIntersecting) return;
          checklistItems.forEach((li, i) => {
            setTimeout(() => li.classList.add('check-on'), i * 65);
          });
          obs.disconnect();
        }, { threshold: 0.2 }).observe(cl);
      }
    }
  }

  /* ---------- Before / after sliders + auto-sweep teaser ---------- */
  $$('[data-ba]').forEach((ba, idx) => {
    const handle = $('.ba-handle', ba);
    let dragging = false;
    let interacted = false;
    let sweepRaf = 0;
    const set = (pct) => {
      const v = Math.max(0, Math.min(100, pct));
      ba.style.setProperty('--pos', `${v}%`);
      handle.setAttribute('aria-valuenow', String(Math.round(v)));
      handle.setAttribute('aria-valuetext', `${Math.round(v)}% before`);
    };
    const cancelSweep = () => { interacted = true; if (sweepRaf) cancelAnimationFrame(sweepRaf); };
    const fromEvent = (e) => {
      const r = ba.getBoundingClientRect();
      set(((e.clientX - r.left) / r.width) * 100);
    };
    ba.addEventListener('pointerdown', (e) => {
      cancelSweep();
      dragging = true;
      ba.setPointerCapture(e.pointerId);
      fromEvent(e);
      handle.focus({ preventScroll: true });
    });
    ba.addEventListener('pointermove', (e) => { if (dragging) fromEvent(e); });
    const stop = () => { dragging = false; };
    ba.addEventListener('pointerup', stop);
    ba.addEventListener('pointercancel', stop);
    handle.addEventListener('keydown', (e) => {
      const cur = Number(handle.getAttribute('aria-valuenow'));
      const keys = { ArrowLeft: cur - 5, ArrowDown: cur - 5, ArrowRight: cur + 5, ArrowUp: cur + 5, PageDown: cur - 15, PageUp: cur + 15, Home: 0, End: 100 };
      if (e.key in keys) { cancelSweep(); e.preventDefault(); set(keys[e.key]); }
    });
    set(50);

    // One-time subtle drag teaser on the first visible slider
    if (idx === 0 && !reduce && 'IntersectionObserver' in window) {
      new IntersectionObserver((entries, obs) => {
        if (!entries[0].isIntersecting || interacted) return;
        obs.disconnect();
        const start = performance.now();
        const dur = 1650;
        const stepSweep = (now) => {
          if (interacted) return;
          const t = Math.min(1, (now - start) / dur);
          // Smooth wave: 50 -> 28 -> 72 -> 50
          const offset = Math.sin(t * Math.PI * 2) * 22 * (1 - t * 0.15);
          set(50 - offset);
          if (t < 1) sweepRaf = requestAnimationFrame(stepSweep);
          else set(50);
        };
        setTimeout(() => { if (!interacted) sweepRaf = requestAnimationFrame(stepSweep); }, 350);
      }, { threshold: 0.45 }).observe(ba);
    }
  });

  /* Tabs for the three examples */
  const tabs = $$('.tab');
  const selectTab = (tab, focus) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      $('#' + t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => selectTab(tab, false));
    tab.addEventListener('keydown', (e) => {
      let n = null;
      if (e.key === 'ArrowRight') n = (i + 1) % tabs.length;
      if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') n = 0;
      if (e.key === 'End') n = tabs.length - 1;
      if (n !== null) { e.preventDefault(); selectTab(tabs[n], true); }
    });
  });

  /* ---------- Reviews carousel ---------- */
  const track = $('#car-track');
  const carPrev = $('#car-prev');
  const carNext = $('#car-next');
  const syncCarButtons = () => {
    const max = Math.max(0, track.scrollWidth - track.clientWidth);
    carPrev.disabled = track.scrollLeft <= 2;
    carNext.disabled = track.scrollLeft >= max - 2;
  };
  const step = (dir) => {
    const card = $('.review', track);
    if (!card) return;
    const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 14;
    track.scrollBy({ left: dir * (card.getBoundingClientRect().width + gap), behavior: smooth });
  };
  carPrev.addEventListener('click', () => step(-1));
  carNext.addEventListener('click', () => step(1));
  track.addEventListener('scroll', syncCarButtons, { passive: true });
  window.addEventListener('resize', syncCarButtons);
  syncCarButtons();
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
  });

  /* ---------- Floating WhatsApp pill: shop hours ---------- */
  const pill = $('#pill');
  const pillText = $('#pill-text');
  const isOpenNow = () => {
    try {
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: cfg.timezone || 'Asia/Kolkata', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false
      }).formatToParts(new Date());
      const get = (t) => parts.find((p) => p.type === t).value;
      const day = get('weekday').toLowerCase().slice(0, 3);
      const mins = (Number(get('hour')) % 24) * 60 + Number(get('minute'));
      const h = cfg.hours && cfg.hours[day];
      if (!h) return false;
      const [o, c] = h.map((t) => { const [a, b] = t.split(':'); return Number(a) * 60 + Number(b); });
      return mins >= o && mins < c;
    } catch (err) {
      return false;
    }
  };
  const updatePill = () => {
    const open = isOpenNow();
    pill.classList.toggle('is-online', open);
    pillText.textContent = open ? 'Technicians online' : 'Leave a message';
    const dockWa = $('#dock-wa');
    if (dockWa) dockWa.classList.toggle('is-online', open);
    const badge = $('#open-badge');
    if (badge) {
      badge.textContent = open ? 'Open now' : 'Closed now';
      badge.classList.toggle('is-open', open);
    }
  };
  updatePill();
  setInterval(updatePill, 60000);

  /* ---------- Estimator ---------- */
  const OTHER = '__other__';
  const est = { data: null, brand: null, model: null, customBrand: '', customModel: '', issues: [], quality: null, step: 1, pendingIssue: null };
  let priceRafId = 0;
  const panels = { 1: $('#step-1'), 2: $('#step-2'), 3: $('#step-3'), result: $('#step-result') };
  const statusEl = $('#est-status');
  const hintEl = $('#est-hint');
  const summaryEl = $('#est-summary');
  const modelInput = $('#model-input');
  const modelList = $('#model-list');
  const modelCountEl = $('#model-count');
  const issueCountEl = $('#issue-count');
  const customBrandField = $('#custom-brand-field');
  const customBrandInput = $('#custom-brand-input');
  const modelSearchField = $('#model-search-field');
  const customModelField = $('#custom-model-field');
  const customModelInput = $('#custom-model-input');
  const cancelCustomModelBtn = $('#cancel-custom-model');
  const pickOtherModelBtn = $('#pick-other-model');
  const next2 = $('#next-2');
  const help2 = $('#step2-help');
  const fmt = (n) => Number(n).toLocaleString('en-IN');
  const money = (r) => `₹${fmt(r[0])} – ₹${fmt(r[1])}`;

  const isOtherBrand = () => est.brand === OTHER;
  const isOtherModel = () => est.model === OTHER || isOtherBrand();
  const issueLabel = (k) => (est.data && est.data.issues[k] ? est.data.issues[k].label : k);
  const brandName = () => {
    if (isOtherBrand()) return est.customBrand.trim() || 'Other Brand';
    return est.brand && est.data && est.data.brands[est.brand] ? est.data.brands[est.brand].name : '';
  };
  const modelName = () => (isOtherModel() ? est.customModel.trim() : (est.model || ''));
  const getModelPrices = (model) => {
    if (!model || !est.data) return null;
    if (model.prices) return model.prices;
    return model.tier && est.data.tiers ? est.data.tiers[model.tier] : null;
  };
  const normalizeText = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9+]+/g, ' ').trim();
  const matchesQuery = (name, query) => {
    if (!query) return true;
    const normName = normalizeText(name);
    const compactName = normName.replace(/\s+/g, '');
    const tokens = normalizeText(query).split(/\s+/).filter(Boolean);
    return tokens.every((tok) => normName.includes(tok) || compactName.includes(tok));
  };

  const issueListText = () => est.issues.map((k) => issueLabel(k)).join(', ');
  const issueSummaryText = () => {
    if (!est.issues.length) return '';
    if (est.issues.length === 1) return issueLabel(est.issues[0]);
    if (est.issues.length === 2) return `${issueLabel(est.issues[0])} + ${issueLabel(est.issues[1])}`;
    return `${est.issues.length} issues selected`;
  };
  const qualityIssueKey = () => est.issues.find((k) => est.data && est.data.issues[k] && est.data.issues[k].needsQuality) || null;
  const combineTimes = (keys) => {
    if (!keys.length || !est.data) return '';
    if (keys.length === 1) return est.data.issues[keys[0]].time;
    const rawTimes = keys.map((k) => est.data.issues[k].time || '');
    if (rawTimes.some((t) => /day/i.test(t))) return '1-3 days';
    let minTotal = 0;
    let maxTotal = 0;
    rawTimes.forEach((t) => {
      const m = t.match(/(\d+)\s*-\s*(\d+)/);
      if (m) { minTotal += Number(m[1]); maxTotal += Number(m[2]); }
    });
    if (!maxTotal) return rawTimes[0];
    // Parallel bench discount: multiple counter jobs finish faster than pure sum
    const lo = Math.max(45, Math.round((minTotal * 0.75) / 15) * 15);
    const hi = Math.max(lo + 15, Math.round((maxTotal * 0.85) / 15) * 15);
    if (hi > 120) {
      const hLo = (lo / 60).toFixed(1).replace(/\.0$/, '');
      const hHi = (hi / 60).toFixed(1).replace(/\.0$/, '');
      return `${hLo}-${hHi} hrs`;
    }
    return `${lo}-${hi} mins`;
  };
  const syncIssueUI = () => {
    $$('.issue-chip').forEach((c) => c.setAttribute('aria-pressed', String(est.issues.includes(c.dataset.issue))));
    if (issueCountEl) {
      if (est.issues.length) {
        issueCountEl.textContent = `${est.issues.length} selected`;
        issueCountEl.hidden = false;
      } else {
        issueCountEl.hidden = true;
      }
    }
  };

  const notListedMsg = () => {
    const b = est.brand && brandName() ? brandName() + ' ' : '';
    const m = modelName() ? modelName() + ' ' : '';
    const i = est.issues.length ? ` with ${issueListText().toLowerCase()}` : '';
    return `Hi JMD Communication, I need help with my ${b}${m}phone${i}. Please share an estimate.`;
  };
  const refreshNotListed = () => {
    $$('[data-not-listed]').forEach((el) => {
      if (el.tagName === 'A') el.href = waLink(notListedMsg());
    });
  };

  function syncStep2Mode() {
    const otherB = isOtherBrand();
    const otherM = isOtherModel();
    if (customBrandField) customBrandField.hidden = !otherB;
    if (modelSearchField) modelSearchField.hidden = otherB || otherM;
    if (customModelField) customModelField.hidden = !otherM;
    if (cancelCustomModelBtn) cancelCustomModelBtn.hidden = otherB;
    if (pickOtherModelBtn) pickOtherModelBtn.hidden = otherB || otherM;
    if (modelCountEl) {
      if (otherB || !est.brand || !est.data || !est.data.brands[est.brand]) {
        modelCountEl.hidden = true;
      } else {
        const count = est.data.brands[est.brand].models.length;
        modelCountEl.textContent = `${count} models`;
        modelCountEl.hidden = false;
      }
    }
  }

  function enterCustomModel(prefill = '') {
    est.model = OTHER;
    est.customModel = prefill.trim();
    if (customModelInput) customModelInput.value = est.customModel;
    closeList();
    syncStep2Mode();
    refreshNext();
    renderSummary();
    refreshNotListed();
    if (customModelInput) customModelInput.focus({ preventScroll: true });
  }

  function updateProgress(which) {
    const order = { 1: 1, 2: 2, 3: 3, result: 4 };
    const pos = order[which];
    const hasPrices = !isOtherModel();
    const needsQuality = hasPrices && !!qualityIssueKey();
    $$('.est-progress li').forEach((li) => {
      const n = Number(li.dataset.step);
      li.classList.toggle('active', n === pos);
      li.classList.toggle('done', n < pos || (pos === 4 && (n < 3 || needsQuality)));
      li.classList.toggle('skipped', n === 3 && pos === 4 && !needsQuality);
      if (n === pos) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
    });
    const names = { 1: 'Step 1 of 3: choose your brand', 2: 'Step 2 of 3: choose your model and the problem', 3: 'Step 3 of 3: choose the screen quality', result: 'Your estimate is ready' };
    statusEl.textContent = names[which];
  }

  function renderSummary() {
    if (!summaryEl) return;
    const chips = [];
    if (est.brand) chips.push({ label: 'Brand', value: brandName(), go: 1 });
    if (modelName()) chips.push({ label: 'Model', value: modelName(), go: 2 });
    if (est.issues.length && est.data) chips.push({ label: est.issues.length > 1 ? 'Issues' : 'Issue', value: issueSummaryText(), title: issueListText(), go: 2 });
    if (!chips.length || est.step === 1) {
      summaryEl.hidden = true;
      summaryEl.innerHTML = '';
      return;
    }
    summaryEl.innerHTML = '';
    chips.forEach((c, idx) => {
      if (idx > 0) {
        const sep = document.createElement('span');
        sep.className = 'est-crumb-sep';
        sep.setAttribute('aria-hidden', 'true');
        sep.textContent = '›';
        summaryEl.appendChild(sep);
      }
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'est-crumb';
      btn.title = c.title || `Change ${c.label.toLowerCase()}`;
      const sm = document.createElement('small');
      sm.textContent = c.label;
      const val = document.createElement('span');
      val.textContent = c.value;
      btn.append(sm, val);
      btn.addEventListener('click', () => show(c.go));
      summaryEl.appendChild(btn);
    });
    summaryEl.hidden = false;
  }

  function show(which, focus = true) {
    const order = { 1: 1, 2: 2, 3: 3, result: 4 };
    const goingBack = order[which] < order[est.step];
    est.step = which;
    Object.entries(panels).forEach(([k, p]) => { p.hidden = String(k) !== String(which); });
    const p = panels[which];
    p.classList.remove('enter', 'enter-back');
    void p.offsetWidth;
    if (!reduce) p.classList.add(goingBack ? 'enter-back' : 'enter');
    updateProgress(which);
    renderSummary();
    refreshNotListed();
    if (focus) { const h = $('h3', p); if (h) h.focus({ preventScroll: true }); }
  }

  function renderBrands() {
    const grid = $('#brand-grid');
    grid.innerHTML = '';
    Object.entries(est.data.brands).forEach(([key, b]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'brand-card';
      btn.setAttribute('aria-pressed', 'false');
      btn.dataset.brand = key;
      const title = document.createElement('strong');
      title.textContent = b.name;
      const meta = document.createElement('small');
      meta.textContent = `${b.models.length} models`;
      btn.append(title, meta);
      btn.addEventListener('click', () => chooseBrand(key));
      grid.appendChild(btn);
    });
    const otherBtn = document.createElement('button');
    otherBtn.type = 'button';
    otherBtn.className = 'brand-card brand-card-other';
    otherBtn.setAttribute('aria-pressed', 'false');
    otherBtn.dataset.brand = OTHER;
    const otherTitle = document.createElement('strong');
    otherTitle.textContent = 'Other Brand';
    const otherSub = document.createElement('small');
    otherSub.textContent = 'Type any brand';
    otherBtn.append(otherTitle, otherSub);
    otherBtn.addEventListener('click', () => chooseBrand(OTHER));
    grid.appendChild(otherBtn);
    $('#est-loading').hidden = true;
    grid.hidden = false;
  }

  function renderIssues() {
    const grid = $('#issue-grid');
    grid.innerHTML = '';
    Object.entries(est.data.issues).forEach(([key, it]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'issue-chip';
      btn.dataset.issue = key;
      btn.setAttribute('aria-pressed', 'false');
      btn.innerHTML = `<svg class="ic" aria-hidden="true"><use href="#${it.icon}"/></svg><span></span>`;
      btn.lastChild.textContent = it.label;
      btn.addEventListener('click', () => { toggleIssue(key); });
      grid.appendChild(btn);
    });
  }

  function toggleIssue(key) {
    const idx = est.issues.indexOf(key);
    if (idx >= 0) est.issues.splice(idx, 1);
    else est.issues.push(key);
    syncIssueUI();
    refreshNext();
    renderSummary();
    refreshNotListed();
  }

  function addIssue(key) {
    if (!est.issues.includes(key)) est.issues.push(key);
    syncIssueUI();
    refreshNext();
    renderSummary();
    refreshNotListed();
  }

  function chooseBrand(key) {
    if (est.brand !== key) {
      est.model = null;
      est.customBrand = '';
      est.customModel = '';
      modelInput.value = '';
      if (customBrandInput) customBrandInput.value = '';
      if (customModelInput) customModelInput.value = '';
    }
    est.brand = key;
    if (key === OTHER) est.model = OTHER;
    $$('.brand-card').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.brand === key)));
    hintEl.hidden = true;
    closeList();
    if (key !== OTHER) renderOptions('');
    syncStep2Mode();
    refreshNext();
    show(2);
  }

  function refreshNext() {
    const brandOk = isOtherBrand() ? est.customBrand.trim().length >= 2 : !!est.brand;
    const modelOk = isOtherModel() ? est.customModel.trim().length >= 2 : !!est.model;
    const issueOk = est.issues.length > 0;
    const ok = !!(brandOk && modelOk && issueOk);
    next2.disabled = !ok;
    const missing = [];
    if (!brandOk) missing.push('your brand');
    if (!modelOk) missing.push(isOtherModel() ? 'your model name' : 'a model');
    if (!issueOk) missing.push('at least one problem');
    help2.textContent = ok
      ? `Ready (${est.issues.length} ${est.issues.length > 1 ? 'problems' : 'problem'} selected). Press Continue.`
      : `Enter or choose ${missing.join(', ')} to continue.`;
  }

  /* Searchable model dropdown (ARIA combobox) */
  let options = [];
  let active = -1;
  function renderOptions(q) {
    const models = est.brand && !isOtherBrand() ? est.data.brands[est.brand].models : [];
    const query = q.trim();
    const list = models.filter((m) => matchesQuery(m.name, query));
    options = list.map((m) => ({ type: 'model', name: m.name }));
    modelList.innerHTML = '';
    if (!options.length) {
      const li = document.createElement('li');
      li.className = 'opt-empty';
      li.textContent = 'No matching model in list';
      li.setAttribute('role', 'presentation');
      modelList.appendChild(li);
    }
    options.forEach((o, i) => {
      const li = document.createElement('li');
      li.id = `opt-${i}`;
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', 'false');
      li.textContent = o.name;
      li.addEventListener('mousedown', (e) => e.preventDefault());
      li.addEventListener('click', () => pickModel(o.name));
      modelList.appendChild(li);
    });
    const miss = document.createElement('li');
    miss.className = 'opt-missing';
    miss.id = 'opt-missing';
    miss.setAttribute('role', 'option');
    miss.setAttribute('aria-selected', 'false');
    miss.textContent = query && !options.length ? `Use "${query}" as other model` : 'Other / Model not listed (type manually)';
    miss.addEventListener('mousedown', (e) => e.preventDefault());
    miss.addEventListener('click', () => enterCustomModel(query));
    modelList.appendChild(miss);
    options.push({ type: 'other', query });
    setActive(-1);
  }
  function setActive(i) {
    active = i;
    $$('[role="option"]', modelList).forEach((li, idx) => li.setAttribute('aria-selected', String(idx === i)));
    if (i >= 0) {
      const li = $$('[role="option"]', modelList)[i];
      modelInput.setAttribute('aria-activedescendant', li.id);
      li.scrollIntoView({ block: 'nearest' });
    } else {
      modelInput.removeAttribute('aria-activedescendant');
    }
  }
  const openList = () => { modelList.hidden = false; modelInput.setAttribute('aria-expanded', 'true'); };
  const closeList = () => { modelList.hidden = true; modelInput.setAttribute('aria-expanded', 'false'); setActive(-1); };
  function pickModel(name) {
    est.model = name;
    est.customModel = '';
    modelInput.value = name;
    closeList();
    syncStep2Mode();
    refreshNext();
    renderSummary();
    refreshNotListed();
  }
  modelInput.addEventListener('focus', () => {
    if (est.brand && !isOtherBrand() && !isOtherModel()) {
      renderOptions(est.model === modelInput.value ? '' : modelInput.value);
      openList();
    }
  });
  modelInput.addEventListener('input', () => {
    est.model = null;
    refreshNext();
    renderSummary();
    renderOptions(modelInput.value);
    openList();
  });
  modelInput.addEventListener('keydown', (e) => {
    const count = options.length;
    if (e.key === 'ArrowDown') { e.preventDefault(); openList(); setActive(active < count - 1 ? active + 1 : 0); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); openList(); setActive(active > 0 ? active - 1 : count - 1); }
    else if (e.key === 'Enter') {
      if (!modelList.hidden && active >= 0) {
        e.preventDefault();
        const o = options[active];
        if (o.type === 'model') pickModel(o.name); else enterCustomModel(o.query || modelInput.value);
      } else if (!next2.disabled) { e.preventDefault(); next2.click(); }
    }
    else if (e.key === 'Escape') { if (!modelList.hidden) { e.preventDefault(); e.stopPropagation(); closeList(); } }
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.combo')) closeList(); });
  modelInput.addEventListener('blur', () => {
    if (est.brand && !isOtherBrand() && !est.model) {
      const m = est.data.brands[est.brand].models.find((x) => normalizeText(x.name) === normalizeText(modelInput.value));
      if (m) {
        est.model = m.name;
        modelInput.value = m.name;
        refreshNext();
        renderSummary();
        refreshNotListed();
      }
    }
  });

  if (customBrandInput) {
    customBrandInput.addEventListener('input', () => {
      est.customBrand = customBrandInput.value;
      refreshNext();
      renderSummary();
      refreshNotListed();
    });
  }
  if (customModelInput) {
    customModelInput.addEventListener('input', () => {
      est.customModel = customModelInput.value;
      refreshNext();
      renderSummary();
      refreshNotListed();
    });
  }
  if (pickOtherModelBtn) {
    pickOtherModelBtn.addEventListener('click', () => enterCustomModel(modelInput.value));
  }
  if (cancelCustomModelBtn) {
    cancelCustomModelBtn.addEventListener('click', () => {
      est.model = null;
      est.customModel = '';
      if (customModelInput) customModelInput.value = '';
      modelInput.value = '';
      syncStep2Mode();
      refreshNext();
      renderSummary();
      renderOptions('');
      modelInput.focus({ preventScroll: true });
    });
  }

  function populateQualityPrices() {
    const qKey = qualityIssueKey();
    if (!est.brand || !est.model || !qKey || isOtherModel()) return;
    const model = est.data.brands[est.brand].models.find((m) => m.name === est.model);
    const prices = getModelPrices(model);
    const p = prices && prices[qKey];
    if (!model || !p) return;
    const cPrice = $('#q-compat-price');
    const oPrice = $('#q-orig-price');
    if (cPrice && p.compatible) cPrice.textContent = money(p.compatible);
    if (oPrice && p.original) oPrice.textContent = money(p.original);
  }

  next2.addEventListener('click', () => {
    if (next2.disabled) return;
    if (!isOtherModel() && qualityIssueKey()) { populateQualityPrices(); show(3); }
    else showResult();
  });
  $('#back-2').addEventListener('click', () => show(1));
  $('#back-3').addEventListener('click', () => show(2));
  $$('.q-card').forEach((c) => c.addEventListener('click', () => { est.quality = c.dataset.quality; showResult(); }));
  $('#back-result').addEventListener('click', () => show(!isOtherModel() && qualityIssueKey() ? 3 : 2));
  $('#restart').addEventListener('click', () => {
    if (priceRafId) { cancelAnimationFrame(priceRafId); priceRafId = 0; }
    est.brand = est.model = est.quality = null;
    est.issues = [];
    est.customBrand = est.customModel = '';
    modelInput.value = '';
    if (customBrandInput) customBrandInput.value = '';
    if (customModelInput) customModelInput.value = '';
    $$('.brand-card, .issue-chip').forEach((c) => c.setAttribute('aria-pressed', 'false'));
    syncIssueUI();
    hintEl.hidden = true;
    syncStep2Mode();
    refreshNext();
    show(1);
  });

  function showResult() {
    if (priceRafId) { cancelAnimationFrame(priceRafId); priceRafId = 0; }
    const resPriceEl = $('#res-price');
    const resPriceLabel = $('#res-price-label');
    const breakdownEl = $('#res-breakdown');
    const resNoteEl = $('#res-note');
    const custom = isOtherModel();
    const displayModel = modelName();
    const qKey = qualityIssueKey();
    const multi = est.issues.length > 1;
    const totalTime = combineTimes(est.issues);

    if (resPriceLabel) resPriceLabel.textContent = multi ? 'Combined estimated price' : 'Estimated price';
    if (resNoteEl) {
      resNoteEl.textContent = multi
        ? 'Combined estimate for all selected issues. Final price may vary after free diagnosis.'
        : 'Final price confirmed after free diagnosis.';
    }

    if (custom) {
      $('#res-device').textContent = `${brandName()} ${displayModel} — ${issueListText()}`;
      resPriceEl.textContent = 'Quote on WhatsApp';
      resPriceEl.classList.add('is-quote');
      if (breakdownEl) {
        breakdownEl.innerHTML = '';
        if (multi) {
          est.issues.forEach((k) => {
            const li = document.createElement('li');
            const nameSpan = document.createElement('span');
            nameSpan.textContent = issueLabel(k);
            const valStrong = document.createElement('strong');
            valStrong.textContent = 'On WhatsApp';
            li.append(nameSpan, valStrong);
            breakdownEl.appendChild(li);
          });
          breakdownEl.hidden = false;
        } else {
          breakdownEl.hidden = true;
        }
      }
      $('#res-time').textContent = totalTime;
      $('#res-sample').hidden = true;
      const msg = `Hi JMD Communication, I need ${issueListText().toLowerCase()} repair for ${brandName()} ${displayModel}. My model was not listed — please confirm the exact price and availability.`;
      $('#lock-price').href = waLink(msg);
      show('result');
      return;
    }

    const model = est.data.brands[est.brand].models.find((m) => m.name === est.model);
    const modelPrices = getModelPrices(model);
    const rows = est.issues.map((k) => {
      const m = est.data.issues[k];
      const p = modelPrices[k];
      const isQ = m.needsQuality;
      const itemRange = isQ ? p[est.quality] : p.range;
      const label = isQ ? `${m.label} (${est.quality})` : m.label;
      return { key: k, label, range: itemRange };
    });
    const totalRange = rows.reduce((acc, r) => [acc[0] + r.range[0], acc[1] + r.range[1]], [0, 0]);
    const priceText = money(totalRange);
    const devLabels = rows.map((r) => r.label).join(' + ');
    $('#res-device').textContent = `${brandName()} ${displayModel} — ${devLabels}`;

    if (breakdownEl) {
      breakdownEl.innerHTML = '';
      if (multi) {
        rows.forEach((r) => {
          const li = document.createElement('li');
          const nameSpan = document.createElement('span');
          nameSpan.textContent = r.label;
          const valStrong = document.createElement('strong');
          valStrong.textContent = money(r.range);
          li.append(nameSpan, valStrong);
          breakdownEl.appendChild(li);
        });
        breakdownEl.hidden = false;
      } else {
        breakdownEl.hidden = true;
      }
    }

    resPriceEl.classList.remove('is-quote');
    if (reduce) {
      resPriceEl.textContent = priceText;
    } else {
      const start = performance.now();
      const dur = 520;
      const tickPrice = (now) => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        const lo = Math.round(totalRange[0] * (0.65 + 0.35 * eased) / 10) * 10;
        const hi = Math.round(totalRange[1] * (0.65 + 0.35 * eased) / 10) * 10;
        resPriceEl.textContent = t < 1 ? money([lo, hi]) : priceText;
        if (t < 1) priceRafId = requestAnimationFrame(tickPrice);
        else priceRafId = 0;
      };
      priceRafId = requestAnimationFrame(tickPrice);
    }
    $('#res-time').textContent = totalTime;
    $('#res-sample').hidden = !est.data._sampleData;
    const msgIssues = rows.map((r) => r.label.toLowerCase()).join(', ');
    const msg = `Hi JMD Communication, I need ${msgIssues} repair for ${brandName()} ${displayModel}. ${multi ? 'Combined estimate' : 'Estimated'}: ${priceText}. Please confirm.`;
    $('#lock-price').href = waLink(msg);
    show('result');
  }

  function applyPendingIssue() {
    if (!est.data || !est.pendingIssue) return;
    const key = est.pendingIssue;
    est.pendingIssue = null;
    if (!est.data.issues[key]) return;
    addIssue(key);
    if (est.brand) {
      syncStep2Mode();
      show(2, false);
      hintEl.hidden = true;
    } else {
      show(1, false);
      hintEl.textContent = `${issueLabel(key)} added. Choose your brand to continue (you can select more issues in Step 2).`;
      hintEl.hidden = false;
    }
  }

  $$('[data-issue].service').forEach((btn) => {
    btn.addEventListener('click', () => {
      est.pendingIssue = btn.dataset.issue;
      applyPendingIssue();
      const estEl = $('#estimator');
      if (lenis) lenis.scrollTo(estEl, { offset: -78 });
      else estEl.scrollIntoView({ behavior: smooth, block: 'start' });
    });
  });

  fetch('data/pricing.json?v=3')
    .then((r) => { if (!r.ok) throw new Error('bad response'); return r.json(); })
    .then((data) => {
      est.data = data;
      $('#sample-tag').hidden = !data._sampleData;
      renderBrands();
      renderIssues();
      syncStep2Mode();
      refreshNext();
      show(1, false);
      applyPendingIssue();
    })
    .catch(() => {
      const el = $('#est-loading');
      el.hidden = false;
      el.innerHTML = '';
      el.append('Prices could not load right now. ');
      const a = document.createElement('a');
      a.href = waLink('Hi JMD Communication, I would like a repair quote.');
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = 'Chat with us for a quote.';
      el.appendChild(a);
    });

  /* ---------- Enquiry form ---------- */
  const form = $('#enquiry');
  const okEl = $('#form-ok');
  const setErr = (field, msg) => {
    const input = $('#f-' + field);
    const err = $('#err-' + field);
    err.textContent = msg;
    if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
    return !msg;
  };
  const cleanPhone = (raw) => {
    let d = raw.replace(/\D/g, '');
    if (d.length === 12 && d.startsWith('91')) d = d.slice(2);
    else if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
    return d;
  };
  ['name', 'phone', 'device', 'issue'].forEach((f) => {
    $('#f-' + f).addEventListener('input', () => setErr(f, ''));
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    okEl.hidden = true;
    const name = $('#f-name').value.trim();
    const phone = cleanPhone($('#f-phone').value);
    const device = $('#f-device').value.trim();
    const issue = $('#f-issue').value.trim();
    const results = [
      ['name', name.length >= 2 ? '' : 'Enter your name.'],
      ['phone', /^[6-9]\d{9}$/.test(phone) ? '' : 'Enter a valid 10-digit mobile number.'],
      ['device', device.length >= 2 ? '' : 'Enter your phone, laptop or item.'],
      ['issue', issue.length >= 3 ? '' : 'Tell us briefly what you need.']
    ];
    let firstBad = null;
    results.forEach(([f, msg]) => { if (!setErr(f, msg) && !firstBad) firstBad = f; });
    if (firstBad) { $('#f-' + firstBad).focus(); return; }

    const typeEl = $('#f-type');
    const serviceType = typeEl ? typeEl.value : 'General Enquiry';
    const msg = `Hi JMD Communication, my name is ${name}. Service: ${serviceType}. Item / Model: ${device}. Details: ${issue}. My number: ${phone}. Please get back to me.`;
    const url = waLink(msg);
    okEl.innerHTML = '';
    okEl.append('Thanks, ' + name + '. WhatsApp should open with your message. If it does not, ');
    const a = document.createElement('a');
    a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'tap here to send it.';
    okEl.appendChild(a);
    okEl.hidden = false;
    window.open(url, '_blank', 'noopener');
    // Keep values intact so the user can edit or resend if WhatsApp popup was blocked.
  });
})();
