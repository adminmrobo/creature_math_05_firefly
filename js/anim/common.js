// 장 실험 공통: 위상 시계, 반딧불이 빛, 그래프 틀
import { C, label } from '../chapter.js';
export const TAU = Math.PI * 2;
export const LIME = '#d6ff6a';

// 위상 시계: 가운데 (cx, cy), 반지름 R. 점들은 [{th, col, r}] — θ = 0이 꼭대기, 시계 방향으로 돎
export function clock(g, cx, cy, R, dots, { arrow = null, ticks = true } = {}) {
  g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.stroke(); g.lineWidth = 1;
  if (ticks) { g.fillStyle = 'rgba(214,255,106,.35)'; g.beginPath(); g.arc(cx, cy - R, 9, 0, TAU); g.fill(); }
  for (const d of dots) {
    const x = cx + Math.sin(d.th) * R, y = cy - Math.cos(d.th) * R;
    if (d.hand) { g.strokeStyle = d.col; g.lineWidth = 3; g.beginPath(); g.moveTo(cx, cy); g.lineTo(x, y); g.stroke(); g.lineWidth = 1; }
    g.fillStyle = d.col; g.beginPath(); g.arc(x, y, d.r || 7, 0, TAU); g.fill();
  }
  if (arrow) {
    const x = cx + Math.sin(arrow.th) * R * arrow.len, y = cy - Math.cos(arrow.th) * R * arrow.len;
    g.strokeStyle = arrow.col || C.amber; g.lineWidth = 5; g.beginPath(); g.moveTo(cx, cy); g.lineTo(x, y); g.stroke(); g.lineWidth = 1;
  }
}
export const posOn = (cx, cy, R, th) => [cx + Math.sin(th) * R, cy - Math.cos(th) * R];

// 반딧불이 한 마리: 몸(어두운 타원) + 꽁무니 빛(밝기 b)
export function firefly(g, x, y, b, s = 1) {
  const rg = g.createRadialGradient(x - 10 * s, y, 0, x - 10 * s, y, 46 * s);
  rg.addColorStop(0, `rgba(214,255,106,${0.9 * b})`); rg.addColorStop(1, 'rgba(214,255,106,0)');
  g.fillStyle = rg; g.beginPath(); g.arc(x - 10 * s, y, 46 * s, 0, TAU); g.fill();
  g.fillStyle = 'rgba(180,200,230,.35)'; g.beginPath(); g.ellipse(x + 2 * s, y - 10 * s, 14 * s, 6 * s, -0.4, 0, TAU); g.fill();
  g.beginPath(); g.ellipse(x + 2 * s, y + 10 * s, 14 * s, 6 * s, 0.4, 0, TAU); g.fill();
  g.fillStyle = '#4a3b33'; g.beginPath(); g.ellipse(x + 6 * s, y, 12 * s, 6 * s, 0, 0, TAU); g.fill();
  g.fillStyle = `rgb(${90 + 124 * b | 0},${100 + 155 * b | 0},${40 + 66 * b | 0})`; g.beginPath(); g.ellipse(x - 10 * s, y, 9 * s, 6.5 * s, 0, 0, TAU); g.fill();
}

// 그래프 틀: 왼쪽 아래 (x, y), 너비 w, 높이 h
export function axes(g, x, y, w, h, xl, yl) {
  g.strokeStyle = C.grid; g.strokeRect(x, y - h, w, h);
  if (xl) label(g, xl, x + w, y + 18, C.sub, 12, 'right');
  if (yl) label(g, yl, x, y - h - 8, C.sub, 12);
}
export function line(g, pts, col, lw = 2, dash = null) {
  g.strokeStyle = col; g.lineWidth = lw; if (dash) g.setLineDash(dash);
  g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke();
  g.setLineDash([]); g.lineWidth = 1;
}
export function canvasPos(cv, W, H, e) { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; }
