// 1장 실험: 위상 — 두 반딧불이의 시곗바늘, 꼭대기를 지날 때 깜빡, 다시 함께 깜빡이는 때
import { panel, loop, C, label } from '../chapter.js';
import { clock, firefly, TAU, line } from './common.js';
export function mount(root) {
  const p = panel(root, { w: 880, h: 420, sliders: [
    { key: 'T1', label: '파랑 반딧불이 주기 T₁ (초)', min: 0.5, max: 2, step: 0.05, value: 1.0 },
    { key: 'T2', label: '주황 반딧불이 주기 T₂ (초)', min: 0.5, max: 2, step: 0.05, value: 1.1 },
  ] });
  const g = p.g; let th = [0, 0], fl = [0, 0], hist = [], together = [];
  p.st.onReset = () => { th = [0, 0]; hist = []; together = []; };
  loop(p, dt => {
    const T = [p.val.T1, p.val.T2];
    for (let i = 0; i < 2; i++) { const b = th[i]; th[i] += TAU / T[i] * dt; if (Math.floor(th[i] / TAU) > Math.floor(b / TAU)) { fl[i] = 1; hist.push([p.st.t, i]); } fl[i] = Math.max(0, fl[i] - dt * 4); }
    const last = hist.filter(h => p.st.t - h[0] < 0.06);
    if (last.some(h => h[1] === 0) && last.some(h => h[1] === 1) && (!together.length || p.st.t - together[together.length - 1] > 0.5)) together.push(p.st.t);
    hist = hist.filter(h => p.st.t - h[0] < 14);
  }, () => {
    const T = [p.val.T1, p.val.T2];
    g.fillStyle = C.bg; g.fillRect(0, 0, 880, 420);
    const cols = [C.cyan, C.amber];
    for (let i = 0; i < 2; i++) {
      const cx = 120 + i * 230, cy = 150;
      clock(g, cx, cy, 80, [{ th: th[i] % TAU, col: cols[i], hand: true, r: 8 }]);
      firefly(g, cx, cy + 128, fl[i], 0.9);
      label(g, `θ = ${(th[i] % TAU).toFixed(2)}`, cx, cy + 6, C.text, 14, 'center');
      label(g, `ω = 2π ÷ ${T[i].toFixed(2)} = ${(TAU / T[i]).toFixed(3)}`, cx, 40, cols[i], 13, 'center');
    }
    // 오른쪽: 깜빡임 띠 (최근 12초)
    const x0 = 500, w = 360, now = p.st.t;
    label(g, '최근 12초의 깜빡임 (오른쪽 끝이 지금)', x0, 70, C.sub, 13);
    g.strokeStyle = C.grid; g.strokeRect(x0, 90, w, 140);
    for (const [t, i] of hist) { const x = x0 + w - (now - t) / 12 * w; if (x < x0) continue; g.fillStyle = cols[i]; g.fillRect(x - 2, 110 + i * 60, 4, 40); }
    for (const t of together) { const x = x0 + w - (now - t) / 12 * w; if (x < x0) continue; g.strokeStyle = '#d6ff6a'; g.lineWidth = 2; g.strokeRect(x - 7, 100, 14, 120); g.lineWidth = 1; }
    const beat = Math.abs(T[1] - T[0]) < 1e-6 ? Infinity : T[0] * T[1] / Math.abs(T[1] - T[0]);
    label(g, beat === Infinity ? '두 주기가 같음 → 늘 함께' : `다시 함께까지 = ${T[0].toFixed(2)} × ${T[1].toFixed(2)} ÷ ${Math.abs(T[1] - T[0]).toFixed(2)} = ${beat.toFixed(1)}초`, x0, 270, '#d6ff6a', 15);
    label(g, '연두 테두리 = 둘이 함께 깜빡인 때', x0, 300, C.sub, 13);
    p.read.textContent = `파랑 θ₁ = ${(th[0] % TAU).toFixed(3)} 라디안 (${((th[0] % TAU) * 180 / Math.PI).toFixed(0)}도),  주황 θ₂ = ${(th[1] % TAU).toFixed(3)} 라디안\n`
      + `함께 깜빡인 횟수 ${together.length}번 · 시간 ${now.toFixed(1)}초`;
  });
}
