// 4장 실험: 오일러 방법 — 정답 곡선과 dt 걸음 비교
import { panel, loop, C, label } from '../chapter.js';
import { line } from './common.js';
export function mount(root) {
  const p = panel(root, { w: 880, h: 420, sliders: [
    { key: 'dt', label: '한 걸음 시간 dt (초)', min: 0.03, max: 3, step: 0.01, value: 0.5 },
    { key: 'K', label: '끌어당기는 세기 K', min: 0.2, max: 2, step: 0.05, value: 1 },
  ] });
  const g = p.g; p.st.running = false; root.querySelector('.bar .btn').textContent = '▶ 움직이기';
  const phi0 = 1;
  loop(p, () => {}, () => {
    let dt = p.val.dt; const K = p.val.K;
    const exact = t => 2 * Math.atan(Math.tan(phi0 / 2) * Math.exp(-K * t));
    g.fillStyle = C.bg; g.fillRect(0, 0, 880, 420);
    const gx = 70, gy = 360, gw = 760, gh = 300, Tm = 6, X = t => gx + t / Tm * gw, Y = v => gy - gh / 2 - v / 1.4 * gh / 2;
    g.strokeStyle = C.grid; g.strokeRect(gx, gy - gh, gw, gh); g.beginPath(); g.moveTo(gx, Y(0)); g.lineTo(gx + gw, Y(0)); g.stroke();
    for (let s = 0; s <= Tm; s++) label(g, s + '초', X(s), gy + 18, C.sub, 12, 'center');
    label(g, '0', gx - 14, Y(0) + 4, C.sub, 12); label(g, '1', gx - 14, Y(1) + 4, C.sub, 12);
    const ex = []; for (let i = 0; i <= 300; i++) { const t = Tm * i / 300; ex.push([X(t), Y(exact(t))]); }
    line(g, ex, C.white, 3);
    const n = Math.min(Math.round(Tm / dt), 400), pts = [[X(0), Y(phi0)]]; let v = phi0, at1 = null;
    const shown = p.st.running ? Math.min(n, Math.floor(p.st.t / 0.5) + 1) : n;
    for (let i = 0; i < shown; i++) { v = v + dt * (-K * Math.sin(v)); const t = (i + 1) * dt; if (Math.abs(t - 1) < dt / 2 + 1e-9 && at1 === null) at1 = [t, v]; pts.push([X(t), Y(Math.max(-1.4, Math.min(1.4, v)))]); }
    line(g, pts, C.coral, 2);
    for (const [x, y] of pts) { g.fillStyle = C.coral; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); }
    label(g, '흰 선 = 정답,  분홍 점 = 오일러 걸음', gx, gy - gh - 12, C.text, 14);
    const wob = dt * K > 2;
    p.read.textContent = `걸음: φ ← φ + ${dt.toFixed(2)} × (−${K.toFixed(2)} × sin φ)    첫 걸음 = ${(phi0 - dt * K * Math.sin(phi0)).toFixed(4)}\n`
      + (at1 ? `${at1[0].toFixed(2)}초 값 ${at1[1].toFixed(4)} / 정답 ${exact(at1[0]).toFixed(4)} → 오차 ${Math.abs(at1[1] - exact(at1[0])).toFixed(4)}` : `걸음이 1초보다 큼`) + (wob ? '   ⚠ dt × K > 2 : 0을 건너뛰며 출렁임' : '');
  });
}
