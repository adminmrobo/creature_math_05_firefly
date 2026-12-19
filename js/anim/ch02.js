// 2장 실험: 빛 곡선 — b = ((1 + cos θ) ÷ 2)^k, 켜져 있는 시간의 띠
import { panel, loop, C, label } from '../chapter.js';
import { firefly, TAU, line } from './common.js';
export function mount(root) {
  const p = panel(root, { w: 880, h: 420, sliders: [
    { key: 'k', label: '뾰족함 k', min: 1, max: 40, step: 1, value: 8, dp: 0 },
  ], toggles: [{ key: 'sin', label: '사인 그대로 쓰기 (AI가 자주 하는 실수)', value: false }] });
  const g = p.g; let th = 0;
  p.st.onReset = () => { th = 0; };
  const glow = (t, k, s) => s ? Math.sin(t) : Math.pow((1 + Math.cos(t)) / 2, k);
  loop(p, dt => { th += TAU * dt; }, () => {
    const k = p.val.k, s = p.val.sin, t = th % TAU;
    g.fillStyle = C.bg; g.fillRect(0, 0, 880, 420);
    const gx = 60, gy = 230, gw = 520, gh = 170;
    const X = a => gx + (a + Math.PI) / TAU * gw, Y = b => gy - b * gh;
    g.strokeStyle = C.grid; g.beginPath(); g.moveTo(gx, Y(0)); g.lineTo(gx + gw, Y(0)); g.moveTo(gx, Y(1)); g.lineTo(gx + gw, Y(1)); g.stroke();
    g.setLineDash([4, 5]); g.beginPath(); g.moveTo(gx, Y(0.5)); g.lineTo(gx + gw, Y(0.5)); g.stroke(); g.setLineDash([]);
    if (s) { g.fillStyle = 'rgba(255,122,156,.12)'; g.fillRect(gx, Y(0), gw, gh); }
    const pts = []; for (let i = 0; i <= 300; i++) { const a = -Math.PI + TAU * i / 300; pts.push([X(a), Y(glow(a, k, s))]); }
    line(g, pts, s ? C.coral : '#d6ff6a', 3);
    const a = t > Math.PI ? t - TAU : t, b = glow(a, k, s);
    g.fillStyle = C.white; g.beginPath(); g.arc(X(a), Y(b), 7, 0, TAU); g.fill();
    label(g, '1', gx - 18, Y(1) + 5, C.sub, 12); label(g, '0.5', gx - 30, Y(0.5) + 5, C.sub, 12); label(g, '0', gx - 18, Y(0) + 5, C.sub, 12);
    label(g, '−π', gx, gy + 22, C.sub, 12, 'center'); label(g, '0 (깜빡)', gx + gw / 2, gy + 22, C.sub, 12, 'center'); label(g, 'π', gx + gw, gy + 22, C.sub, 12, 'center');
    label(g, s ? '밝기 = sin θ  (음수가 나옴!)' : `밝기 = ((1 + cos θ) ÷ 2)^${k}`, gx, 40, s ? C.coral : '#d6ff6a', 15);
    // 켜져 있는 시간 띠 (밝기 > 0.5)
    const by = 330; label(g, '한 주기 중 밝기가 0.5를 넘는 시간', gx, by - 12, C.sub, 13);
    g.strokeStyle = C.grid; g.strokeRect(gx, by, gw, 22);
    let on = 0; for (let i = 0; i < 520; i++) { const aa = -Math.PI + TAU * i / 520; if (glow(aa, k, s) > 0.5) { on++; g.fillStyle = s ? C.coral : '#d6ff6a'; g.fillRect(gx + i, by, 1, 22); } }
    firefly(g, 730, 190, Math.max(0, Math.min(1, b)), 2.2);
    if (s && b < 0) label(g, `밝기 ${b.toFixed(2)}?`, 730, 300, C.coral, 16, 'center');
    const width = s ? on / 520 : 2 * Math.acos(2 * Math.pow(0.5, 1 / k) - 1) / TAU;
    p.read.textContent = `θ = ${a.toFixed(2)} → 밝기 ${b.toFixed(4)}\n`
      + `밝기가 0.5를 넘는 시간 = 한 주기의 ${(width * 100).toFixed(1)}%` + (s ? '  (사인: 깜빡 순간이 θ = π/2로 밀리고, 반은 음수)' : (k === 8 ? '  (k = 8: 18.6%)' : ''));
  });
}
