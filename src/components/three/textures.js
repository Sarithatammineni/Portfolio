import * as THREE from 'three';

const cache = new Map();

function canvas2d(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return { canvas: c, ctx: c.getContext('2d') };
}

function finish(canvas) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Code editor screen for the laptop. */
export function getCodeTexture() {
  if (cache.has('code')) return cache.get('code');
  const w = 1024;
  const h = 640;
  const { canvas, ctx } = canvas2d(w, h);

  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#141414');
  grad.addColorStop(1, '#080808');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // window chrome
  ctx.fillStyle = '#1A1A1A';
  ctx.fillRect(0, 0, w, 54);
  ['#f87171', '#fbbf24', '#34d399'].forEach((color, i) => {
    ctx.beginPath();
    ctx.arc(34 + i * 26, 27, 8, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.75;
    ctx.fill();
  });
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#8C8C8C';
  ctx.font = '500 20px monospace';
  ctx.fillText('portfolio / App.jsx', 130, 34);

  const lines = [
    [['const ', '#FFC4BB'], ['developer', '#F2F2F2'], [' = {', '#A1A1A1']],
    [['  name', '#FFC4BB'], [': ', '#A1A1A1'], ["'Saritha'", '#FF9E95'], [',', '#A1A1A1']],
    [['  stack', '#FFC4BB'], [': ', '#A1A1A1'], ["['React', 'Node']", '#FF9E95'], [',', '#A1A1A1']],
    [['  focus', '#FFC4BB'], [': ', '#A1A1A1'], ["'Full Stack'", '#FF9E95'], [',', '#A1A1A1']],
    [['};', '#A1A1A1']],
    [],
    [['// build something useful', '#6B6B6B']],
    [['function ', '#FFC4BB'], ['build', '#FFC7A8'], ['(idea) {', '#A1A1A1']],
    [['  return ', '#FFC4BB'], ['ship(', '#F2F2F2'], ['design', '#FF9E95'], ['(idea));', '#F2F2F2']],
    [['}', '#A1A1A1']],
    [],
    [['export default ', '#FFC4BB'], ['developer', '#F2F2F2'], [';', '#A1A1A1']],
  ];

  ctx.font = '22px monospace';
  let y = 108;
  lines.forEach((line, i) => {
    ctx.fillStyle = '#3A3A3A';
    ctx.font = '18px monospace';
    ctx.fillText(String(i + 1).padStart(2, '0'), 26, y);
    let x = 76;
    ctx.font = '22px monospace';
    line.forEach(([text, color]) => {
      ctx.fillStyle = color;
      ctx.fillText(text, x, y);
      x += ctx.measureText(text).width;
    });
    y += 38;
  });

  // subtle scanline
  ctx.fillStyle = 'rgba(255,59,48,0.04)';
  for (let sy = 0; sy < h; sy += 4) ctx.fillRect(0, sy, w, 1);

  const tex = finish(canvas);
  cache.set('code', tex);
  return tex;
}

/** Rounded label plate with text, used for floating tech badges. */
export function getLabelTexture(text, accent = '#FF3B30') {
  const key = `label-${text}-${accent}`;
  if (cache.has(key)) return cache.get(key);
  const w = 320;
  const h = 128;
  const { canvas, ctx } = canvas2d(w, h);

  const radius = 30;
  ctx.beginPath();
  ctx.roundRect(6, 6, w - 12, h - 12, radius);
  ctx.fillStyle = 'rgba(20,20,20,0.92)';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = `${accent}66`;
  ctx.stroke();

  ctx.beginPath();
  ctx.roundRect(28, 34, 6, 60, 3);
  ctx.fillStyle = accent;
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '600 40px Inter, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, w / 2 + 12, h / 2 + 2);

  const tex = finish(canvas);
  cache.set(key, tex);
  return tex;
}
