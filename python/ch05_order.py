# 5장 질서 지표 — 각자의 박자를 원 위의 화살표 (cos θ, sin θ)로 바꿔 평균 낸다. 평균 화살표 길이 r.
# r = 1 이면 모두 한 박자, r = 0 이면 제각각(고르게 퍼짐)
# 실행: python ch05_order.py  →  ch05_order.png
import numpy as np
import matplotlib.pyplot as plt

def order(th):
    c, s = np.mean(np.cos(th)), np.mean(np.sin(th))
    return np.hypot(c, s), np.arctan2(s, c)
cases = {"모두 같은 박자 (0, 0, 0)": [0, 0, 0],
         "0, 90, 180, 270도": np.radians([0, 90, 180, 270]),
         "0, +0.5, −0.5 라디안": [0, 0.5, -0.5],
         "마주 보는 둘 (0, π)": [0, np.pi]}
for name, th in cases.items():
    r, psi = order(np.array(th, float))
    print(f"{name}: r = {r:.4f}")
th = np.radians([350, 10])
print(f"350도와 10도: 화살표 평균 방향 = {round(np.degrees(order(th)[1])) % 360}도,  각도 그냥 평균 = {np.mean([350, 10]):.0f}도 (틀림)")
rng = np.random.default_rng(3)
rand = rng.uniform(0, 2 * np.pi, 1000)
print(f"무작위 1000마리: r = {order(rand)[0]:.3f}  (1 ÷ √N = {1 / np.sqrt(1000):.3f} 정도)")

fig, axs = plt.subplots(1, 3, figsize=(11, 3.8), dpi=110)
for ax, (title, th) in zip(axs, (("scattered", rng.uniform(0, 2 * np.pi, 40)), ("half gathered", rng.normal(0, 1.0, 40)), ("in step", rng.normal(0, 0.25, 40)))):
    r, psi = order(th)
    ax.plot(np.cos(np.linspace(0, 6.3, 200)), np.sin(np.linspace(0, 6.3, 200)), color="#c9d3dd")
    ax.plot(np.sin(th), np.cos(th), "o", color="#8fbf2f", alpha=.8)
    ax.annotate("", xy=(r * np.sin(psi), r * np.cos(psi)), xytext=(0, 0), arrowprops=dict(arrowstyle="->", color="#e0952f", lw=3))
    ax.set_aspect("equal"); ax.axis("off"); ax.set_title(f"{title}: r = {r:.2f}")
plt.tight_layout(); plt.savefig("ch05_order.png")
