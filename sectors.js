/* ============================================
   SECTORS PAGE JAVASCRIPT
   ============================================ */

// ===== SECTORS CANVAS =====
const sectorsCanvas = document.getElementById('sectorsCanvas');
if (sectorsCanvas) {
  const ctx = sectorsCanvas.getContext('2d');
  let nodes = [];

  function resize() {
    sectorsCanvas.width = sectorsCanvas.offsetWidth;
    sectorsCanvas.height = sectorsCanvas.offsetHeight;
  }

  function init(count = 50) {
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * sectorsCanvas.width,
      y: Math.random() * sectorsCanvas.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 2 + 1,
      opacity: Math.random() * 0.5 + 0.2,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, sectorsCanvas.width, sectorsCanvas.height);
    nodes.forEach((n, i) => {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > sectorsCanvas.width) n.vx *= -1;
      if (n.y < 0 || n.y > sectorsCanvas.height) n.vy *= -1;
      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const dx = n.x - m.x, dy = n.y - m.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.strokeStyle = `rgba(26,86,219,${(1 - dist / 120) * 0.2})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(59,130,246,${n.opacity})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }

  resize();
  init();
  draw();
  window.addEventListener('resize', () => { resize(); init(); });
}

// ===== SECTOR TILE CLICK (sectors page) =====
const tiles = document.querySelectorAll('.sector-hub__grid .sector-tile');
const detailBlocks = document.querySelectorAll('.sector-detail-block');

tiles.forEach(tile => {
  tile.addEventListener('click', () => {
    const target = tile.dataset.target;

    // Update tiles
    tiles.forEach(t => t.classList.remove('active'));
    tile.classList.add('active');

    // Show block
    detailBlocks.forEach(b => b.classList.remove('active'));
    const block = document.getElementById(target);
    if (block) {
      block.classList.add('active');
      setTimeout(() => {
        block.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    }
  });
});

// ===== GLOBE DOTS → SECTOR TILES =====
const globeDots = document.querySelectorAll('.globe-dot');
globeDots.forEach(dot => {
  dot.addEventListener('click', () => {
    const sectorKey = dot.dataset.sectorTile;
    const matchingTile = document.querySelector(`.sector-tile[data-target="${sectorKey}"]`) ||
                          document.querySelector(`.sector-tile[data-target="${sectorKey}-chain"]`);
    if (matchingTile) matchingTile.click();
  });
});

// ===== HASH ON LOAD =====
window.addEventListener('load', () => {
  const hash = window.location.hash.replace('#', '');
  if (hash) {
    const tile = document.querySelector(`.sector-tile[data-target="${hash}"]`);
    if (tile) {
      setTimeout(() => tile.click(), 400);
    }
  } else {
    // Activate first tile by default
    const firstTile = document.querySelector('.sector-hub__grid .sector-tile');
    if (firstTile) firstTile.classList.add('active');
  }
});
