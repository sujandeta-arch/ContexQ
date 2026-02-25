/* ============================================
   USE CASE PAGE — FRAUD GRAPH ANIMATION
   ============================================ */

const fraudCanvas = document.getElementById('fraudGraph');
if (fraudCanvas) {
  const ctx = fraudCanvas.getContext('2d');

  // Set canvas size
  function resize() {
    fraudCanvas.width = fraudCanvas.offsetWidth;
    fraudCanvas.height = fraudCanvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // Define fraud network nodes
  const nodes = [
    // Suspicious ring (red)
    { id: 0, x: 0.5, y: 0.3, label: 'Shell Co A', type: 'suspicious', r: 14 },
    { id: 1, x: 0.65, y: 0.55, label: 'Account X', type: 'suspicious', r: 12 },
    { id: 2, x: 0.5, y: 0.7, label: 'Shell Co B', type: 'suspicious', r: 13 },
    { id: 3, x: 0.35, y: 0.55, label: 'Account Y', type: 'suspicious', r: 11 },
    // Clean nodes
    { id: 4, x: 0.15, y: 0.25, label: 'Corp A', type: 'normal', r: 10 },
    { id: 5, x: 0.82, y: 0.25, label: 'Corp B', type: 'normal', r: 10 },
    { id: 6, x: 0.82, y: 0.75, label: 'Retail X', type: 'normal', r: 9 },
    { id: 7, x: 0.15, y: 0.75, label: 'Retail Y', type: 'normal', r: 9 },
    // Flagged
    { id: 8, x: 0.5, y: 0.12, label: 'Flagged', type: 'flagged', r: 8 },
  ];

  const edges = [
    // Ring
    { from: 0, to: 1, flagged: true },
    { from: 1, to: 2, flagged: true },
    { from: 2, to: 3, flagged: true },
    { from: 3, to: 0, flagged: true },
    // Clean connections
    { from: 4, to: 0, flagged: false },
    { from: 5, to: 1, flagged: false },
    { from: 6, to: 2, flagged: false },
    { from: 7, to: 3, flagged: false },
    { from: 8, to: 0, flagged: true },
  ];

  let pulseAngle = 0;

  function getPos(node) {
    return {
      x: node.x * fraudCanvas.width,
      y: node.y * fraudCanvas.height
    };
  }

  function getColor(type) {
    if (type === 'suspicious') return '#ef4444';
    if (type === 'flagged') return '#f59e0b';
    return '#3b82f6';
  }

  function draw() {
    ctx.clearRect(0, 0, fraudCanvas.width, fraudCanvas.height);
    pulseAngle += 0.04;

    // Draw edges
    edges.forEach(edge => {
      const from = getPos(nodes[edge.from]);
      const to = getPos(nodes[edge.to]);
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.strokeStyle = edge.flagged ? 'rgba(239,68,68,0.5)' : 'rgba(59,130,246,0.25)';
      ctx.lineWidth = edge.flagged ? 2 : 1;
      if (edge.flagged) ctx.setLineDash([5, 3]);
      else ctx.setLineDash([]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Animated dot on flagged edges
      if (edge.flagged) {
        const t = (Math.sin(pulseAngle) + 1) / 2;
        const px = from.x + (to.x - from.x) * t;
        const py = from.y + (to.y - from.y) * t;
        ctx.beginPath();
        ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#f59e0b';
        ctx.fill();
      }
    });

    // Draw nodes
    nodes.forEach(node => {
      const pos = getPos(node);
      const color = getColor(node.type);

      // Pulse effect for suspicious
      if (node.type === 'suspicious' || node.type === 'flagged') {
        const pulseR = node.r + 6 + Math.sin(pulseAngle) * 4;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, pulseR, 0, Math.PI * 2);
        ctx.fillStyle = color.replace(')', ', 0.15)').replace('rgb', 'rgba');
        ctx.fill();
      }

      // Node circle
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, node.r, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.3)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Label
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.font = `600 9px Inter, system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(node.label, pos.x, pos.y + node.r + 12);
    });

    // Ring label
    const centerX = fraudCanvas.width * 0.5;
    const centerY = fraudCanvas.height * 0.5;
    const alpha = 0.6 + Math.sin(pulseAngle * 0.7) * 0.2;
    ctx.fillStyle = `rgba(239,68,68,${alpha})`;
    ctx.font = 'bold 10px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('CIRCULAR FLOW DETECTED', centerX, centerY + 2);

    requestAnimationFrame(draw);
  }

  draw();
}
