# 7장 지수 감쇠 — 박자가 같은 무리가 거의 맞았을 때, 흩어진 정도는 e^(−K t)로 줄어든다.
#   반으로 줄어드는 시간 = ln 2 ÷ K,   1 라디안에서 0.01 라디안까지 = ln 100 ÷ K
# 실행: python ch07_decay.py  →  ch07_decay.png
import numpy as np
import matplotlib.pyplot as plt

K = 1.2
print(f"K = {K}: 반으로 줄어드는 시간 = ln 2 ÷ K = {np.log(2) / K:.3f}초")
print(f"1 라디안 → 0.01 라디안: ln 100 ÷ K = {np.log(100) / K:.2f}초")
print(f"K = 2.4이면 = {np.log(100) / 2.4:.2f}초 (K 두 배 → 시간 절반)")
N, dt = 200, 1 / 30
rng = np.random.default_rng(7)
th = rng.uniform(-0.5, 0.5, N); spread = []
for _ in range(int(6 / dt)):
    z = np.mean(np.exp(1j * th)); th = th + dt * (2 * np.pi + K * np.abs(z) * np.sin(np.angle(z) - th))
    spread.append(np.std(np.angle(np.exp(1j * (th - np.angle(np.mean(np.exp(1j * th))))))))
spread = np.array(spread); t = np.arange(1, len(spread) + 1) * dt
slope = np.polyfit(t[30:120], np.log(spread[30:120]), 1)[0]
print(f"시뮬레이션(200마리, 처음 흩어짐 ±0.5): 로그 기울기 = {slope:.3f}  (이론 −K = {-K})")
print(f"이웃만 볼 때(반경 안 평균)는 소식이 이웃을 건너 퍼져야 해서 더 느림 → 놀이터에서 radius로 확인")

fig, (a1, a2) = plt.subplots(1, 2, figsize=(10, 4), dpi=110)
a1.plot(t, spread, color="#2f7fb8", label="simulation"); a1.plot(t, spread[0] * np.exp(-K * t), color="#e0952f", ls="--", label="e^(−K t)")
a1.set_xlabel("time (s)"); a1.set_ylabel("spread of phases (rad)"); a1.legend(fontsize=8); a1.set_title("Spread shrinks fast, then slowly")
a2.semilogy(t, spread, color="#2f7fb8"); a2.semilogy(t, spread[0] * np.exp(-K * t), color="#e0952f", ls="--")
a2.set_xlabel("time (s)"); a2.set_ylabel("spread (log scale)"); a2.set_title(f"On a log scale: a straight line, slope {slope:.2f}")
plt.tight_layout(); plt.savefig("ch07_decay.png")
