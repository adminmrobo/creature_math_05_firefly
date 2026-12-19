# 1장 위상 — 박자를 각도 θ로 센다. ω = 2π ÷ T 씩 돌고, 한 바퀴(2π)를 넘을 때마다 한 번 깜빡.
# 실행: python ch01_phase.py  →  ch01_phase.png
import numpy as np
import matplotlib.pyplot as plt

TAU = 2 * np.pi
T = 1.0
w = TAU / T
print(f"주기 T = {T}초 → 각속도 ω = 2π ÷ T = {w:.3f} 라디안/초")
for t in (0.25, 0.5, 1.0):
    th = w * t
    print(f"t = {t}초: θ = {th:.3f} 라디안 = {np.degrees(th):.0f}도")
T1, T2 = 1.0, 1.1
beat = T1 * T2 / (T2 - T1)
print(f"T1 = {T1}, T2 = {T2}: 같이 깜빡이는 때가 다시 오기까지 = T1 × T2 ÷ (T2 − T1) = {beat:.1f}초")
# 0초에 함께 깜빡인 두 마리: 깜빡인 시각 목록
f1 = [round(k * T1, 1) for k in range(1, 13)]
f2 = [round(k * T2, 1) for k in range(1, 12)]
both = sorted(set(f1) & set(f2))
print("함께 깜빡인 시각:", both)

t = np.linspace(0, 12, 2400)
fig, (a1, a2) = plt.subplots(1, 2, figsize=(10, 4), dpi=110)
for Ti, col, lab in ((T1, "#2f7fb8", "T = 1.0 s"), (T2, "#e0952f", "T = 1.1 s")):
    a1.plot(t, (TAU / Ti * t) % TAU, color=col, label=lab)
a1.set_xlabel("time (s)"); a1.set_ylabel("phase θ (rad), wraps at 2π"); a1.legend(fontsize=8)
a1.set_title(f"Phase grows at ω = 2π/T; they meet again after {beat:.0f} s")
a2.set_aspect("equal"); a2.plot(np.cos(np.linspace(0, TAU, 200)), np.sin(np.linspace(0, TAU, 200)), color="#c9d3dd")
for tt, col in ((0.25, "#e2577f"), (0.5, "#2e9d6a"), (0.75, "#8a6fd1")):
    th = w * tt; a2.plot([0, np.sin(th)], [0, np.cos(th)], color=col); a2.text(1.12 * np.sin(th), 1.12 * np.cos(th), f"t={tt}", ha="center", fontsize=8)
a2.plot([0], [1], "o", color="#e0952f"); a2.text(0, 1.18, "flash", ha="center", fontsize=9)
a2.set_xlim(-1.4, 1.4); a2.set_ylim(-1.4, 1.4); a2.axis("off"); a2.set_title("θ as a clock hand (T = 1 s)")
plt.tight_layout(); plt.savefig("ch01_phase.png")
