/* ============================================
   CONTEXQ — MAIN JAVASCRIPT
   ============================================ */

// ===== NAV SCROLL =====
const nav = document.getElementById('mainNav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
});

// ===== HERO NETWORK CANVAS =====
const canvas = document.getElementById('networkCanvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let nodes = [], animFrame;

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  function initNodes(count = 60) {
    nodes = [];
    for (let i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 2.5 + 1,
        opacity: Math.random() * 0.6 + 0.2,
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const maxDist = 140;

    nodes.forEach((n, i) => {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
      if (n.y < 0 || n.y > canvas.height) n.vy *= -1;

      // Draw connections
      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const dx = n.x - m.x, dy = n.y - m.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.25;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.strokeStyle = `rgba(26, 86, 219, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Draw node
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(59, 130, 246, ${n.opacity})`;
      ctx.fill();
    });

    animFrame = requestAnimationFrame(draw);
  }

  resize();
  initNodes();
  draw();
  window.addEventListener('resize', () => { resize(); initNodes(); });
}

// ===== ANIMATE IN (hero section) =====
const animInEls = document.querySelectorAll('.animate-in');
animInEls.forEach(el => {
  const delay = parseInt(el.dataset.delay || 0);
  setTimeout(() => el.classList.add('visible'), delay + 300);
});

// ===== SCROLL ANIMATIONS =====
const scrollEls = document.querySelectorAll('.animate-on-scroll');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, idx) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), idx * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
scrollEls.forEach(el => observer.observe(el));

// ===== COUNTER ANIMATION =====
function animateCounter(el, target, duration = 1800) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { start = target; clearInterval(timer); }
    el.textContent = Math.round(start);
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target.querySelector('.metric-value');
      if (el) animateCounter(el, parseInt(el.dataset.target));
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });
document.querySelectorAll('.metric').forEach(m => counterObserver.observe(m));

// ===== TABS =====
const tabs = document.querySelectorAll('.tab');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// ===== SECTOR BUTTONS (homepage) =====
const sectorBtns = document.querySelectorAll('.sector-btn');
const sectorPanels = document.querySelectorAll('.sector-panel');
sectorBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.sector;
    sectorBtns.forEach(b => b.classList.remove('active'));
    sectorPanels.forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    const panel = document.querySelector(`.sector-panel[data-panel="${target}"]`);
    if (panel) panel.classList.add('active');
  });
});

// ===== ACCORDION =====
const accordionItems = document.querySelectorAll('.accordion-item');
accordionItems.forEach(item => {
  const trigger = item.querySelector('.accordion-trigger');
  if (trigger) {
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      accordionItems.forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  }
});

// ===== SECTOR TILES (sectors page) =====
const sectorTiles = document.querySelectorAll('.sector-tile');
sectorTiles.forEach(tile => {
  tile.addEventListener('click', () => {
    const targetId = tile.dataset.target;
    sectorTiles.forEach(t => t.classList.remove('active'));
    tile.classList.add('active');
    document.querySelectorAll('.sector-detail-block').forEach(b => b.classList.remove('active'));
    const block = document.getElementById(targetId);
    if (block) {
      block.classList.add('active');
      block.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
if (hamburger) {
  hamburger.addEventListener('click', () => {
    document.querySelector('.nav__links')?.classList.toggle('mobile-open');
  });
}

// ===== BAR FILL ANIMATION =====
const barFills = document.querySelectorAll('.bar-fill');
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const width = el.style.width;
      el.style.width = '0%';
      setTimeout(() => { el.style.width = width; }, 200);
      barObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
barFills.forEach(b => barObserver.observe(b));

// ===== SMOOTH HASH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
