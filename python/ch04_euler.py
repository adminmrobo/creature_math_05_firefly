# 4장 오일러 방법 — 식이 '빠르기'만 알려 줄 때, dt씩 걸어가며 값을 구한다: φ ← φ + dt × (−K sin φ)
# 정답(손으로 푼 식): tan(φ/2) = tan(φ0/2) × e^(−K t)
# 실행: python ch04_euler.py  →  ch04_euler.png
import numpy as np
import matplotlib.pyplot as plt

K, phi0 = 1.0, 1.0
def exact(t): return 2 * np.arctan(np.tan(phi0 / 2) * np.exp(-K * t))
def euler(dt, T=1.0):
    phi, ts, ps = phi0, [0.0], [phi0]
    for i in range(int(round(T / dt))):
        phi = phi + dt * (-K * np.sin(phi)); ts.append((i + 1) * dt); ps.append(phi)
    return np.array(ts), np.array(ps)
print(f"정답 φ(1초) = {exact(1.0):.4f}")
for dt in (0.5, 0.1, 1 / 30):
    ts, ps = euler(dt)
    print(f"dt = {dt:.4f}: {len(ts) - 1}걸음 → φ(1초) = {ps[-1]:.4f}, 오차 {abs(ps[-1] - exact(1.0)):.4f}")
ts, ps = euler(0.5)
print(f"dt = 0.5 첫 걸음: 1 − 0.5 × sin(1) = {ps[1]:.4f}")
ts, ps = euler(2.5, 10)
print("dt = 2.5 (너무 큼):", " → ".join(f"{p:.3f}" for p in ps[:5]), "… 부호가 바뀌며 출렁임")

fig, (a1, a2) = plt.subplots(1, 2, figsize=(10, 4), dpi=110)
tt = np.linspace(0, 3, 300); a1.plot(tt, exact(tt), color="#1b2430", lw=2, label="exact")
for dt, col in ((0.5, "#e2577f"), (0.1, "#e0952f"), (1 / 30, "#2f7fb8")):
    ts, ps = euler(dt, 3); a1.plot(ts, ps, "o-" if dt > 0.05 else "-", ms=4, color=col, label=f"Euler dt = {dt:.3f}")
a1.set_xlabel("time (s)"); a1.set_ylabel("gap φ (rad)"); a1.legend(fontsize=8); a1.set_title("Smaller steps follow the exact curve")
ts, ps = euler(2.5, 15); a2.plot(ts, ps, "o-", color="#8a6fd1", label="dt = 2.5")
ts, ps = euler(1.0, 15); a2.plot(ts, ps, "o-", color="#2e9d6a", label="dt = 1.0")
a2.axhline(0, color="#c9d3dd"); a2.set_xlabel("time (s)"); a2.legend(fontsize=8); a2.set_title("Too-big steps overshoot and wobble")
plt.tight_layout(); plt.savefig("ch04_euler.png")
