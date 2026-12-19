# 3장 결합 — 두 마리: dθ1/dt = ω1 + K sin(θ2 − θ1),  dθ2/dt = ω2 + K sin(θ1 − θ2)
# 차이 φ = θ2 − θ1 은 dφ/dt = Δω − 2K sin φ. 이 책에서는 '무리 평균' 식 (K ÷ N)에 맞춰 둘일 때 K ÷ 2씩 당긴다:
#   dθ1/dt = ω1 + (K/2) sin(θ2 − θ1)  →  dφ/dt = Δω − K sin φ.  |Δω| ≤ K 이면 φ* = asin(Δω ÷ K)에서 멈춤
# 실행: python ch03_pair.py  →  ch03_pair.png
import numpy as np
import matplotlib.pyplot as plt

def run(dw, K, phi0=2.5, T=20, dt=1 / 30):
    phi, out = phi0, []
    for _ in range(int(T / dt)):
        phi += dt * (dw - K * np.sin(phi)); out.append(phi)
    return np.array(out)
dw = 0.3
for K in (0.6, 1.2, 0.2):
    if abs(dw) <= K:
        star = np.arcsin(dw / K)
        print(f"Δω = {dw}, K = {K}: 맞춰짐. 남는 차이 φ* = asin({dw}/{K}) = {star:.4f} 라디안 = {np.degrees(star):.1f}도"
              f" (주기 1초면 {star / (2 * np.pi):.3f}초 늦게)")
    else:
        print(f"Δω = {dw}, K = {K}: |Δω| > K 라서 못 맞춤 (차이가 계속 돌아감)")
sim = run(dw, 0.6)[-1]
print(f"시뮬레이션 20초 뒤 φ = {sim:.4f} (이론 0.5236)")
bad = run(dw, -0.6)[-1] % (2 * np.pi)
print(f"부호를 거꾸로(K = −0.6) 하면 20초 뒤 φ = {bad:.4f} → π 근처: 서로 엇박으로 밀어냄")

t = np.arange(1, 601) / 30
fig, (a1, a2) = plt.subplots(1, 2, figsize=(10, 4), dpi=110)
for K, col in ((1.2, "#2e9d6a"), (0.6, "#2f7fb8"), (0.2, "#e2577f"), (-0.6, "#8a6fd1")):
    a1.plot(t, run(dw, K), color=col, label=f"K = {K}")
a1.set_xlabel("time (s)"); a1.set_ylabel("phase gap φ (rad)"); a1.legend(fontsize=8); a1.set_title("Two fireflies, Δω = 0.3")
ph = np.linspace(-np.pi, np.pi, 400)
for K, col in ((1.2, "#2e9d6a"), (0.6, "#2f7fb8"), (0.2, "#e2577f")):
    a2.plot(ph, dw - K * np.sin(ph), color=col, label=f"K = {K}")
a2.axhline(0, color="#1b2430", lw=1); a2.set_xlabel("phase gap φ"); a2.set_ylabel("dφ/dt"); a2.legend(fontsize=8)
a2.set_title("Locks where the curve crosses 0")
plt.tight_layout(); plt.savefig("ch03_pair.png")
