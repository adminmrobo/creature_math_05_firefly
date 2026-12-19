# 6장 문턱 — N마리, dθi/dt = ωi + K r sin(ψ − θi). 자연 박자 ωi가 로렌츠 모양으로 γ만큼 퍼져 있으면
#   K < 2γ: r ≈ 0 (제각각),  K > 2γ: r = √(1 − 2γ ÷ K)
# 실행: python ch06_threshold.py  →  ch06_threshold.png   (몇 초 걸림)
import numpy as np
import matplotlib.pyplot as plt

N, gamma, dt = 2000, 0.3, 0.05
i = np.arange(N)
dw = np.clip(np.tan(np.pi * ((i + 0.5) / N - 0.5)), -12, 12)     # 엔진과 같은 고른 간격, 먼 꼬리는 ±12에서 자름
omega = 2 * np.pi + gamma * dw
def simulate(K, T=60, seed=1):
    th = np.random.default_rng(seed).uniform(0, 2 * np.pi, N); rs = []
    for _ in range(int(T / dt)):
        z = np.mean(np.exp(1j * th)); th = th + dt * (omega + K * np.abs(z) * np.sin(np.angle(z) - th)); rs.append(abs(z))
    return np.array(rs)
theory = lambda K: np.sqrt(np.maximum(0, 1 - 2 * gamma / K))
print(f"γ = {gamma} → 문턱 K_c = 2γ = {2 * gamma:.1f}")
for K in (1.2, 2.4):
    print(f"K = {K}: 이론 r = √(1 − {2 * gamma:.1f}/{K}) = {theory(K):.3f}")
Ks = [0.3, 0.5, 0.7, 0.9, 1.2, 1.8, 2.4, 3.0]
sim = []
for K in Ks:
    rs = simulate(K); sim.append(rs[-400:].mean())
    print(f"K = {K}: 시뮬레이션 r = {sim[-1]:.3f}, 이론 {theory(K):.3f}")

fig, (a1, a2) = plt.subplots(1, 2, figsize=(10, 4), dpi=110)
kk = np.linspace(0.05, 3.2, 300); a1.plot(kk, theory(kk), color="#e0952f", label="theory √(1 − 2γ/K)")
a1.plot(Ks, sim, "o", color="#2f7fb8", label=f"simulation, N = {N}"); a1.axvline(2 * gamma, color="#e2577f", ls=":")
a1.set_xlabel("coupling K"); a1.set_ylabel("order r"); a1.legend(fontsize=8); a1.set_title(f"Threshold K_c = 2γ = {2 * gamma:.1f}")
tt = np.arange(1, int(60 / dt) + 1) * dt
for K, col in ((0.4, "#e2577f"), (1.2, "#2f7fb8"), (2.4, "#2e9d6a")):
    a2.plot(tt, simulate(K), color=col, label=f"K = {K}")
a2.set_xlabel("time (s)"); a2.set_ylabel("r"); a2.legend(fontsize=8); a2.set_title("r over time from random start")
plt.tight_layout(); plt.savefig("ch06_threshold.png")
