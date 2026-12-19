// 5장 실험: 질서 지표 — 점을 끌어 모으면 평균 화살표가 길어진다
import { panel, loop, C, label } from '../chapter.js';
import { clock, TAU, canvasPos } from './common.js';
export function mount(root) {
  const p = panel(root, { w: 880, h: 420, sliders: [
    { key: 'n', label: '점의 수', min: 2, max: 24, step: 1, value: 8, dp: 0 },
  ], toggles: [{ key: 'naive', label: '각도 그냥 평균 (AI가 자주 하는 실수)', value: false }] });
  const g = p.g, cx = 230, cy = 210, R = 160;
  let th = []; const ensure = n => { while (th.length < n) th.push(Math.random() * TAU); th.length = n; };
  const bar = root.querySelector('.bar');
  const mk = (txt, f) => { const b = document.createElement('button'); b.className = 'btn'; b.textContent = txt; b.onclick = f; bar.insertBefore(b, bar.lastChild); };
  mk('흩뜨리기', () => { th = th.map(() => Math.random() * TAU); });
  mk('모으기', () => { th = th.map(() => (Math.random() - 0.5) * 0.6); });
  mk('350도·10도', () => { th = [350, 10].map(d => d * Math.PI / 180); root.querySelector('input[type=range]').value = 2; root.querySelector('input[type=range]').dispatchEvent(new Event('input')); });
  p.st.running = false; bar.querySelector('.btn').textContent = '▶ 움직이기';
  let hold = -1; p.cv.style.touchAction = 'none';
  p.cv.addEventListener('pointerdown', e => { const [x, y] = canvasPos(p.cv, 880, 420, e); let best = 30; th.forEach((t, i) => { const d = Math.hypot(cx + Math.sin(t) * R - x, cy - Math.cos(t) * R - y); if (d < best) { best = d; hold = i; } }); if (hold >= 0) p.cv.setPointerCapture(e.pointerId); });
  p.cv.addEventListener('pointermove', e => { if (hold < 0) return; const [x, y] = canvasPos(p.cv, 880, 420, e); th[hold] = Math.atan2(x - cx, cy - y); });
  p.cv.addEventListener('pointerup', () => { hold = -1; });
  loop(p, dt => { const o = stats(); th = th.map(t => t + dt * 1.2 * Math.sin(o.psi - t)); }, () => {
    ensure(p.val.n);
    const o = stats();
    g.fillStyle = C.bg; g.fillRect(0, 0, 880, 420);
    clock(g, cx, cy, R, th.map(t => ({ th: t, col: '#d6ff6a', r: 9 })), { arrow: { th: o.psi, len: o.r, col: C.amber }, ticks: false });
    let naive = th.reduce((a, t) => a + ((t % TAU) + TAU) % TAU, 0) / th.length;
    if (p.val.naive) { const [x, y] = [cx + Math.sin(naive) * R * 0.9, cy - Math.cos(naive) * R * 0.9]; g.strokeStyle = C.lilac; g.lineWidth = 4; g.setLineDash([6, 5]); g.beginPath(); g.moveTo(cx, cy); g.lineTo(x, y); g.stroke(); g.setLineDash([]); g.lineWidth = 1; label(g, '그냥 평균', x, y + (y > cy ? 22 : -10), C.lilac, 14, 'center'); }
    // 오른쪽: 화살표 이어 붙이기
    const ox = 520, oy = 360, s = 300 / th.length;
    label(g, '화살표를 이어 붙이면 (÷ N 하기 전)', ox, 40, C.sub, 13);
    let x = ox + 150, y = oy - 140; g.strokeStyle = 'rgba(214,255,106,.7)'; g.lineWidth = 2;
    const x0 = x, y0 = y;
    for (const t of th) { const nx = x + Math.sin(t) * s, ny = y - Math.cos(t) * s; g.beginPath(); g.moveTo(x, y); g.lineTo(nx, ny); g.stroke(); x = nx; y = ny; }
    g.strokeStyle = C.amber; g.lineWidth = 4; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x, y); g.stroke(); g.lineWidth = 1;
    label(g, `r = ${o.r.toFixed(3)}`, cx, cy + 6, C.white, 18, 'center');
    const deg = v => ((Math.round(v * 180 / Math.PI) % 360) + 360) % 360;
    p.read.textContent = `X = cos 평균 ${o.c.toFixed(3)},  Y = sin 평균 ${o.s.toFixed(3)}  →  r = √(X² + Y²) = ${o.r.toFixed(4)}\n`
      + `화살표 평균 방향 ψ = ${deg(o.psi)}도` + (p.val.naive ? `,  각도 그냥 평균 = ${deg(naive)}도` : '');
  });
  function stats() { let c = 0, s = 0; for (const t of th) { c += Math.cos(t); s += Math.sin(t); } c /= th.length || 1; s /= th.length || 1; return { r: Math.hypot(c, s), psi: Math.atan2(s, c), c, s }; }
}
