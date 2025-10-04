/* Premium Landing Page Booster - Interactivity & Animations */
(() => {
  const DATA = {
    premiumFeatures: {
      particleSystem: true,
      animatedCounters: true,
      textRevealAnimations: true,
      mouseTracking: true,
      confettiEffects: true,
      glassorphism: true,
      progressTimeline: true,
      urgencyElements: true
    },
    statistics: {
      conversionBoost: 300,
      happyClients: 10000,
      successRate: 99,
      revenueGrowth: 250,
      conversionImprovement: 85,
      implementationTime: 24,
      clientSatisfaction: 99
    },
    themes: {
      default: { name: 'Professional Blue' },
      modern: { name: 'Modern Success' },
      elegant: { name: 'Premium Dark' }
    }
  };

  /* Utility helpers */
  const clamp = (n, min, max) => Math.min(Math.max(n, min), max);
  const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
  const formatNumber = (n) => n.toLocaleString(undefined);

  /* Year footer */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Preloader */
  const preloader = document.getElementById('preloader');
  const preloaderProgress = document.getElementById('preloaderProgress');
  function runPreloader() {
    let p = 0;
    const total = 100;
    const start = performance.now();
    function step(now) {
      const dt = now - start;
      // Simulated progress with ease
      const target = Math.min(1, dt / 1200);
      p = easeOutCubic(target) * total;
      preloaderProgress.style.width = p + '%';
      if (p < 100) {
        requestAnimationFrame(step);
      } else {
        setTimeout(() => {
          preloader.style.display = 'none';
          // Kick off initial reveals after preloader ends
          document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
          document.querySelectorAll('.animate-stagger').forEach(el => el.classList.add('is-visible'));
        }, 150);
      }
    }
    requestAnimationFrame(step);
  }

  /* Smooth scroll for in-page nav */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, { passive: true });
  });

  /* Intersection Observer for reveals and counters */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        if (entry.target.hasAttribute('data-counter')) {
          animateCounter(entry.target);
          io.unobserve(entry.target);
        }
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.reveal, .animate-stagger, [data-counter]').forEach(el => io.observe(el));

  /* Counters */
  function animateCounter(el) {
    const target = parseFloat(el.getAttribute('data-target')) || 0;
    const suffix = el.getAttribute('data-suffix') || '';
    const startTime = performance.now();
    const duration = 1400;
    function tick(now) {
      const t = clamp((now - startTime) / duration, 0, 1);
      const val = Math.round(easeOutCubic(t) * target);
      el.textContent = `${formatNumber(val)}${suffix}`;
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* Particle Background with mouse interaction */
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  const PARTICLE_COUNT = 100;
  const particles = [];
  const mouse = { x: width / 2, y: height / 2, active: false };

  function createParticle() {
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      r: Math.random() * 2 + 1,
      alpha: Math.random() * 0.6 + 0.2
    };
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(createParticle());

  function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('pointermove', (e) => {
    mouse.x = e.clientX; mouse.y = e.clientY; mouse.active = true;
  }, { passive: true });
  window.addEventListener('pointerleave', () => { mouse.active = false; }, { passive: true });

  function updateParticles() {
    ctx.clearRect(0, 0, width, height);
    for (let p of particles) {
      // Interaction: slight repulsion from mouse
      if (mouse.active) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist2 = dx * dx + dy * dy;
        const influence = 140;
        if (dist2 < influence * influence) {
          const force = -influence / (dist2 + 40);
          p.vx += (dx * force) * 0.02;
          p.vy += (dy * force) * 0.02;
        }
      }
      p.x += p.vx; p.y += p.vy;
      // Wrap around
      if (p.x < -10) p.x = width + 10; if (p.x > width + 10) p.x = -10;
      if (p.y < -10) p.y = height + 10; if (p.y > height + 10) p.y = -10;

      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = 'rgba(98,108,113,0.6)'; // using slate-500 tone via rgba
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(updateParticles);
  }

  /* Tilt 3D effect for .tilt */
  function enableTilt() {
    const tiltEls = document.querySelectorAll('.tilt');
    tiltEls.forEach(el => {
      let rect;
      const strengthX = 6; const strengthY = 8;
      const onMove = (e) => {
        rect = rect || el.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - y) * strengthX;
        const ry = (x - 0.5) * strengthY;
        el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      };
      const onLeave = () => {
        rect = null;
        el.style.transform = 'rotateX(0) rotateY(0)';
      };
      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerleave', onLeave);
    });
  }

  /* Ripple effect on buttons */
  function setupRipples() {
    document.querySelectorAll('.ripple').forEach((btn) => {
      let container = btn.querySelector('.ripple-container');
      if (!container) {
        container = document.createElement('span');
        container.className = 'ripple-container';
        btn.appendChild(container);
      }
      btn.addEventListener('click', (e) => {
        const rect = btn.getBoundingClientRect();
        const dot = document.createElement('span');
        dot.className = 'ripple-dot';
        dot.style.left = `${e.clientX - rect.left}px`;
        dot.style.top = `${e.clientY - rect.top}px`;
        container.appendChild(dot);
        setTimeout(() => dot.remove(), 620);
      });
      // Subtle burst on hover
      btn.addEventListener('pointerenter', () => {
        const rect = btn.getBoundingClientRect();
        for (let i = 0; i < 3; i++) {
          const dot = document.createElement('span');
          dot.className = 'ripple-dot';
          const x = Math.random() * rect.width;
          const y = Math.random() * rect.height;
          dot.style.left = `${x}px`;
          dot.style.top = `${y}px`;
          container.appendChild(dot);
          setTimeout(() => dot.remove(), 500);
        }
      });
    });
  }

  /* Timeline progress */
  const timelineProgress = document.getElementById('timelineProgress');
  function updateTimeline() {
    const section = document.getElementById('process');
    if (!timelineProgress || !section) return;
    const rect = section.getBoundingClientRect();
    const vh = window.innerHeight;
    const center = vh * 0.15; // begin earlier to feel responsive
    const progress = clamp((center - rect.top) / (rect.height - vh * 0.3), 0, 1);
    timelineProgress.style.height = (progress * 100) + '%';
  }
  window.addEventListener('scroll', updateTimeline, { passive: true });

  /* Theme switching */
  const themeSelect = document.getElementById('themeSelect');
  function applyTheme(value) {
    const body = document.body;
    body.setAttribute('data-theme', value);
    if (value === 'elegant') {
      body.setAttribute('data-color-scheme', 'dark');
    } else {
      body.setAttribute('data-color-scheme', 'light');
    }
  }
  if (themeSelect) {
    themeSelect.addEventListener('change', (e) => applyTheme(e.target.value));
  }

  /* Urgency Timer (15 minutes rolling) */
  const timerEl = document.getElementById('urgencyTimer');
  let timerSeconds = 15 * 60;
  function formatTime(s) {
    const m = Math.floor(s / 60).toString().padStart(2, '0');
    const ss = (s % 60).toString().padStart(2, '0');
    return `${m}:${ss}`;
  }
  function startTimer() {
    if (!timerEl) return;
    timerEl.textContent = formatTime(timerSeconds);
    setInterval(() => {
      timerSeconds--;
      if (timerSeconds <= 0) timerSeconds = 15 * 60; // reset to maintain urgency
      timerEl.textContent = formatTime(timerSeconds);
    }, 1000);
  }

  /* Success Modal + Confetti */
  const successModal = document.getElementById('successModal');
  const openers = [document.getElementById('primaryCta'), document.getElementById('ctaButton')].filter(Boolean);
  const closeEls = successModal ? successModal.querySelectorAll('[data-close-modal]') : [];
  const confettiCanvas = document.getElementById('confettiCanvas');
  const cctx = confettiCanvas ? confettiCanvas.getContext('2d') : null;
  let confettiRAF = null;
  let lastFocused = null;

  const CONFETTI_COLORS = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325', '#944454', '#13343B'];
  let confettiPieces = [];
  function makeConfettiPiece(w, h) {
    return {
      x: Math.random() * w,
      y: -10,
      w: Math.random() * 6 + 4,
      h: Math.random() * 10 + 6,
      vy: Math.random() * 2 + 1.5,
      vx: (Math.random() - 0.5) * 1.2,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.2,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)]
    };
  }
  function runConfetti() {
    if (!confettiCanvas || !cctx) return;
    const w = confettiCanvas.width = confettiCanvas.clientWidth;
    const h = confettiCanvas.height = confettiCanvas.clientHeight;
    confettiPieces = new Array(120).fill(0).map(() => makeConfettiPiece(w, h));
    function draw() {
      cctx.clearRect(0, 0, w, h);
      confettiPieces.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        if (p.y > h + 20) { // recycle to top
          Object.assign(p, makeConfettiPiece(w, h));
        }
        cctx.save();
        cctx.translate(p.x, p.y);
        cctx.rotate(p.rot);
        cctx.fillStyle = p.color;
        cctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        cctx.restore();
      });
      confettiRAF = requestAnimationFrame(draw);
    }
    draw();
  }
  function stopConfetti() {
    if (confettiRAF) cancelAnimationFrame(confettiRAF);
    confettiRAF = null;
  }

  function openModal() {
    if (!successModal) return;
    lastFocused = document.activeElement;
    successModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    runConfetti();
    const focusTarget = successModal.querySelector('.modal__close');
    if (focusTarget) focusTarget.focus();
  }
  function closeModal() {
    if (!successModal) return;
    successModal.classList.add('hidden');
    document.body.style.overflow = '';
    stopConfetti();
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  openers.forEach(btn => btn.addEventListener('click', openModal));
  closeEls.forEach(btn => btn.addEventListener('click', closeModal));
  if (successModal) {
    successModal.addEventListener('click', (e) => {
      if (e.target.hasAttribute('data-close-modal')) closeModal();
    });
    window.addEventListener('keydown', (e) => {
      if (!successModal.classList.contains('hidden') && e.key === 'Escape') closeModal();
    });
    // Basic focus trap
    successModal.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      const focusables = successModal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { last.focus(); e.preventDefault(); }
      else if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
    });
  }

  /* Initialize after content is loaded */
  window.addEventListener('DOMContentLoaded', () => {
    // Ensure counters reflect provided data
    document.querySelectorAll('[data-counter]').forEach(el => {
      const label = el.nextElementSibling?.textContent?.toLowerCase() || '';
      if (label.includes('conversion boost')) el.setAttribute('data-target', DATA.statistics.conversionBoost);
      if (label.includes('happy clients')) el.setAttribute('data-target', DATA.statistics.happyClients);
      if (label.includes('success rate')) el.setAttribute('data-target', DATA.statistics.successRate);
      if (label.includes('revenue growth')) el.setAttribute('data-target', DATA.statistics.revenueGrowth);
      if (label.includes('conversion improvement')) el.setAttribute('data-target', DATA.statistics.conversionImprovement);
      if (label.includes('implementation time')) el.setAttribute('data-target', DATA.statistics.implementationTime);
      if (label.includes('client satisfaction')) el.setAttribute('data-target', DATA.statistics.clientSatisfaction);
    });

    runPreloader();
    updateTimeline();
    startTimer();
    updateParticles();
    enableTilt();
    setupRipples();
    applyTheme(document.body.getAttribute('data-theme') || 'default');
  });
})();
