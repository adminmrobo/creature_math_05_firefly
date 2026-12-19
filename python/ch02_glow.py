# 2장 빛 곡선 — 밝기 = ((1 + cos θ) ÷ 2)^k. k가 클수록 한 바퀴 중 아주 잠깐만 반짝.
# 실행: python ch02_glow.py  →  ch02_glow.png
import numpy as np
import matplotlib.pyplot as plt

def glow(th, k): return ((1 + np.cos(th)) / 2) ** k
for th, name in ((0, "0"), (np.pi / 4, "π/4"), (np.pi / 2, "π/2"), (np.pi, "π")):
    print(f"θ = {name}: k=1 → {glow(th, 1):.4f},  k=8 → {glow(th, 8):.4f}")
def width(k):                                  # 밝기 0.5 이상인 시간 ÷ 한 주기
    c = 2 * 0.5 ** (1 / k) - 1
    return 2 * np.arccos(c) / (2 * np.pi)
for k in (1, 8, 30):
    print(f"k = {k}: 밝기가 0.5를 넘는 시간 = 한 주기의 {width(k) * 100:.1f}%  (주기 1초면 {width(k):.3f}초)")
print(f"sin θ를 그대로 쓰면 θ = 3π/2에서 밝기 {np.sin(3 * np.pi / 2):.1f} → 빛이 음수가 됨")

th = np.linspace(-np.pi, np.pi, 600)
fig, (a1, a2) = plt.subplots(1, 2, figsize=(10, 4), dpi=110)
for k, col in ((1, "#5b6878"), (2, "#2e9d6a"), (8, "#e0952f"), (30, "#e2577f")):
    a1.plot(th, glow(th, k), color=col, label=f"k = {k}")
a1.plot(th, np.sin(th), color="#2f7fb8", ls=":", label="sin θ (wrong: goes negative)")
a1.axhline(0.5, color="#c9d3dd", lw=1); a1.set_xlabel("phase θ (0 = flash)"); a1.set_ylabel("brightness"); a1.legend(fontsize=8); a1.set_ylim(-1.05, 1.05)
a1.set_title("((1 + cos θ)/2)^k: bigger k, shorter flash")
t = np.linspace(0, 4, 1200)
a2.plot(t, glow(2 * np.pi * t, 8), color="#e0952f"); a2.set_xlabel("time (s), T = 1 s, k = 8"); a2.set_title(f"Blink train: bright {width(8) * 100:.1f}% of the time")
plt.tight_layout(); plt.savefig("ch02_glow.png")
