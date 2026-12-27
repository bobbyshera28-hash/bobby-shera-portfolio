/* ==========================================================================
   JMD Communication - Scroll-Scrubbed Phone Breakdown Background Video
   - At top (Hero): smoothly loops/ping-pongs the ASSEMBLED rotating clip (0 -> 2.1s)
   - On scroll: scrubs strictly to the breakdown explosion (2.1s -> 9.95s)
   - Subtle continuous 3D sway/rotation keeps the phone alive at every scroll depth
   - Respects prefers-reduced-motion; falls back cleanly to poster/CSS if needed
   ========================================================================== */
(() => {
  'use strict';

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lowPower =
    (navigator.deviceMemory && navigator.deviceMemory <= 2) ||
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) ||
    (navigator.connection && (navigator.connection.saveData || /(^|-)2g$/i.test(navigator.connection.effectiveType || '')));
  const wrap = document.getElementById('bg-video-wrap');
  const video = document.getElementById('bg-video');
  if (!wrap || !video) return;

  // On reduced-motion, data-saver, or very low-end devices, fall back cleanly to the lightweight CSS phone/poster.
  if (reduce || lowPower) {
    document.documentElement.classList.remove('has-video-bg');
    video.pause();
    video.removeAttribute('src');
    video.load();
    return;
  }

  // Activate video background mode (hides fallback CSS phone)
  document.documentElement.classList.add('has-video-bg');

  let rafId = 0;

  // If the MP4 fails to load, gracefully fall back to the CSS phone stage.
  video.addEventListener('error', () => {
    document.documentElement.classList.remove('has-video-bg');
    if (rafId) cancelAnimationFrame(rafId);
  }, { once: true });

  // Opt-in loading only for capable devices (HTML uses preload="none").
  if (video.preload === 'none') {
    video.preload = 'auto';
    video.load();
  }

  // Timeline markers inside reversed assets/phone-breakdown.mp4 (duration ~10.0s):
  // 0.00s - 2.15s : Assembled burgundy Pro phone rotating & breathing
  // 2.15s - 9.95s : Scroll-driven breakdown / explosion into internal parts
  const ASSEMBLED_MAX = 2.1;
  let duration = 10.0;
  let ready = false;

  const initVideo = () => {
    if (video.duration && isFinite(video.duration)) duration = video.duration;
    video.pause();
    video.currentTime = 0;
    ready = true;
  };

  if (video.readyState >= 1) initVideo();
  else video.addEventListener('loadedmetadata', initVideo, { once: true });

  // Prevent browser from fighting manual scrubbing
  video.addEventListener('play', () => video.pause());

  let scrollTarget = 0;
  let scrollCur = 0;
  let idleTime = 0;
  let idleDir = 1;
  let curVideoTime = 0;
  let lastFrame = performance.now();
  let lastSeekAt = 0;

  let ptrX = 0;
  let ptrY = 0;
  let ptrXCur = 0;
  let ptrYCur = 0;

  const updateScroll = () => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    scrollTarget = Math.min(1, Math.max(0, window.scrollY / max));
  };

  window.addEventListener('scroll', updateScroll, { passive: true });
  window.addEventListener('resize', updateScroll);
  window.addEventListener('pointermove', (e) => {
    ptrX = (e.clientX / window.innerWidth) - 0.5;
    ptrY = (e.clientY / window.innerHeight) - 0.5;
  }, { passive: true });
  updateScroll();

  function tick(now) {
    rafId = requestAnimationFrame(tick);
    if (document.hidden) {
      lastFrame = now;
      return;
    }
    const dt = Math.min(0.05, (now - lastFrame) * 0.001);
    lastFrame = now;

    // Smooth inertia on scroll and pointer parallax
    scrollCur += (scrollTarget - scrollCur) * 0.1;
    ptrXCur += (ptrX - ptrXCur) * 0.06;
    ptrYCur += (ptrY - ptrYCur) * 0.06;

    const t = now * 0.001;
    const isMobile = window.innerWidth < 960;

    // Integer-pixel 2D shift only (zero zoom, zero 3D perspective warp -> 100% razor-sharp video frames)
    const driftX = Math.round(ptrXCur * 8);
    const driftY = Math.round(Math.sin(t * 0.7) * 3 - ptrYCur * 4);
    const heroShift = smoothstep(0.0, 0.22, scrollCur);
    const shiftPx = isMobile ? 0 : Math.round((1 - heroShift) * window.innerWidth * 0.08);

    wrap.style.transform = `translate3d(${shiftPx + driftX}px, ${driftY}px, 0)`;

    if (!ready) return;

    let targetTime = 0;
    if (scrollCur < 0.04) {
      // Top / Hero: smoothly ping-pong ONLY the assembled rotating segment (no breakdown!)
      idleTime += dt * 0.62 * idleDir;
      if (idleTime >= ASSEMBLED_MAX) { idleTime = ASSEMBLED_MAX; idleDir = -1; }
      if (idleTime <= 0) { idleTime = 0; idleDir = 1; }
      targetTime = idleTime;
    } else {
      // Scrolling down: strictly scrub breakdown explosion (ASSEMBLED_MAX -> end)
      const p = Math.min(1, Math.max(0, (scrollCur - 0.04) / 0.88));
      targetTime = ASSEMBLED_MAX + p * Math.max(0.1, duration - ASSEMBLED_MAX - 0.06);
      idleTime = Math.min(ASSEMBLED_MAX, Math.max(0, targetTime));
    }

    // Smooth time lerp + light throttle so seeking stays silky at 60fps
    curVideoTime += (targetTime - curVideoTime) * 0.16;
    const diff = Math.abs(video.currentTime - curVideoTime);
    if (diff > 0.016 && !video.seeking && now - lastSeekAt > 18) {
      try {
        video.currentTime = curVideoTime;
        lastSeekAt = now;
      } catch (_) {
        // Ignore seek races while buffering
      }
    }
  }

  rafId = requestAnimationFrame(tick);

  function smoothstep(edge0, edge1, x) {
    const k = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return k * k * (3 - 2 * k);
  }
})();
