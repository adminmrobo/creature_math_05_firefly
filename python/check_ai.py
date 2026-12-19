# -*- coding: utf-8 -*-
"""AI가 만든 코드 검사기 — 장 페이지의 프롬프트로 AI가 만든 코드를 실행해, 출력 숫자가 기준값과 맞는지 확인합니다.

사용법:
    python check_ai.py ch06 ai_kuramoto.py

- AI 코드를 따로 만든 빈 폴더에서 실행하고(최대 120초), 화면에 찍힌 숫자를 모읍니다.
- 기준값(이 저장소의 python/ch0N_*.py가 낸 값)이 출력에 있는지 허용 오차 안에서 찾습니다.
- '흔한 실수 신호'에 해당하는 숫자가 보이면 따로 알려 줍니다.
- 결과는 판정을 돕는 참고입니다. 출력 형식이 다르면 숫자를 못 찾을 수 있으니, 이상하면 출력을 직접 읽어 보세요.
"""
import os, re, shutil, subprocess, sys, tempfile

# 장별 기준값: (설명, 값, 허용 오차)
EXPECT = {
    "ch01": [("각속도 ω", 6.283, 0.001), ("0.25초 뒤 θ", 1.571, 0.001), ("다시 함께 깜빡이는 시간", 11.0, 0.05)],
    "ch02": [("π/4, k=8 밝기", 0.2817, 0.0005), ("π/2, k=8 밝기", 0.0039, 0.0002), ("k=8 켜진 시간 %", 18.6, 0.1)],
    "ch03": [("K=0.6 남는 차이 φ*", 0.5236, 0.0005), ("K=1.2 남는 차이 φ*", 0.2527, 0.0005), ("남는 차이(도)", 30.0, 0.1)],
    "ch04": [("정답 φ(1초)", 0.3967, 0.0005), ("dt=0.5 첫 걸음", 0.5793, 0.0005), ("dt=1/30 φ(1초)", 0.3916, 0.0005)],
    "ch05": [("0, ±0.5의 r", 0.9184, 0.0005), ("350도·10도 평균 방향", 0, 0), ("네 방향의 r", 0.0, 0.0001)],
    "ch06": [("문턱 2γ", 0.6, 0.0001), ("K=1.2 이론 r", 0.707, 0.002), ("K=2.4 이론 r", 0.866, 0.002)],
    "ch07": [("반감기", 0.578, 0.002), ("1/100까지", 3.84, 0.01), ("K=2.4일 때", 1.92, 0.01)],
}
# 흔한 실수 신호: (설명, 판정 함수(숫자 목록) → 참이면 경고)
FLAGS = {
    "ch01": [("0.25초 뒤 θ가 0.25 → ω = 2π ÷ T 대신 1 ÷ T를 썼을 수 있음", lambda xs: any(abs(x - 0.25) < 1e-6 for x in xs) and not any(abs(x - 1.571) < 0.001 for x in xs))],
    "ch02": [("켜진 시간이 6.25% → 50% ÷ k로 어림했을 수 있음", lambda xs: any(abs(x - 6.25) < 0.01 for x in xs))],
    "ch03": [("20초 뒤 차이가 3.6~3.7 → sin 안의 부호를 거꾸로 썼을 수 있음 (서로 밀어냄)", lambda xs: any(3.6 < x < 3.7 for x in xs) and not any(abs(x - 0.5236) < 0.002 for x in xs))],
    "ch04": [("1초 뒤 값이 0.1585 → 처음 빠르기로만 직선을 그었을 수 있음", lambda xs: any(abs(x - 0.1585) < 0.0005 for x in xs))],
    "ch05": [("평균 방향이 180 → 각도를 그냥 평균 냈을 수 있음", lambda xs: 180 in xs and 0 not in xs)],
    "ch06": [("K=1.2에서 r이 0.866 → K r sin 대신 K sin으로 r을 빼먹었을 수 있음", lambda xs: any(abs(x - 0.866) < 0.002 for x in xs) and not any(abs(x - 0.707) < 0.002 for x in xs))],
    "ch07": [("반감기가 0.251 → ln 대신 log10을 썼을 수 있음", lambda xs: any(abs(x - 0.251) < 0.002 for x in xs))],
}

def numbers(text):
    return [float(m) for m in re.findall(r"-?\d+(?:\.\d+)?", text.replace(",", ""))]

def main():
    if len(sys.argv) != 3 or sys.argv[1] not in EXPECT:
        print(__doc__); print("장 이름:", ", ".join(EXPECT)); sys.exit(1)
    ch, code = sys.argv[1], os.path.abspath(sys.argv[2])
    d = tempfile.mkdtemp(); shutil.copy(code, d)
    try:
        r = subprocess.run([sys.executable, os.path.basename(code)], cwd=d, capture_output=True, text=True, timeout=120)
    except subprocess.TimeoutExpired:
        print("✗ 120초 안에 끝나지 않았습니다. 그래프 창(plt.show)을 띄우는 코드라면 닫거나 저장만 하게 바꿔 보세요."); sys.exit(2)
    out = r.stdout
    print("── AI 코드 출력 ──────────────"); print(out.strip() or "(출력 없음)")
    if r.returncode:
        print("── 오류 ──"); print(r.stderr.strip()[-800:])
    xs = numbers(out)
    print("── 기준값 대조 ──────────────")
    ok = 0
    for label, val, tol in EXPECT[ch]:
        hit = any(abs(x - val) <= tol + 1e-12 for x in xs)
        ok += hit
        print(f"{'✓' if hit else '✗'} {label}: 기준 {val}" + ("" if hit else "  ← 출력에서 찾지 못함"))
    for label, f in FLAGS.get(ch, []):
        if f(xs): print("⚠", label)
    print(f"── {ok}/{len(EXPECT[ch])} 일치 ──")
    print("숫자가 다르면 장 페이지의 'AI 판단 코너'에서 무엇을 빼먹었는지 찾아보세요.")

if __name__ == "__main__":
    main()
