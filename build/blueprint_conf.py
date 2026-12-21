# -*- coding: utf-8 -*-
"""반딧불이 봇 설계도 설정(공통 틀 build/blueprint.py가 읽음). 부품 k번 = k장."""
import math
from blueprint import INK, LINE, AMB, COR, LIL, GRN, CYN, BG, arrow, dim, rep

CONF = dict(
    creature="반딧불이 봇", code="FB-05", view="측면도", scale="1 : 1 (놀이용 값)", date="2026-12-21",
    designer="sia", reviewer="doctor", helper="bot",
    note="시아가 그린 측면도입니다. 박자는 놀이터와 같은 값(한 바퀴 1초 안팎)입니다. 부품 번호를 누르면 아래 원리 카드로, 카드를 누르면 그 장으로 갑니다.",
    parts=[
        ("박자 시계", "θ(t) = θ₀ + ω t,  ω = 2π ÷ T", "지금 박자를 각도 하나로 셈", "phase", (420, 150)),
        ("빛 꼬리", "밝기 = ((1 + cos θ) ÷ 2)^8", "각도를 짧고 또렷한 반짝임으로", "flash", (560, 330)),
        ("이웃 듣기 안테나", "빠르기 = ω + (K ÷ 2) sin(차이)", "앞서면 늦추고 뒤처지면 서두름", "couple", (300, 255)),
        ("박자 계산기", "새 값 = 지금 + dt × 빠르기", "짧은 시간씩 더해 따라감", "euler", (470, 470)),
        ("질서 계기", "r = √(X² + Y²)", "화살표 평균의 길이, 1이면 한 박자", "order", (260, 470)),
        ("문턱 다이얼", "K_c = 2γ", "K가 문턱을 넘으면 모이기 시작", "threshold", (660, 200)),
        ("맞춰지는 시간", "반감기 = ln 2 ÷ K", "흩어진 정도가 같은 비율로 줄어듦", "decay", (660, 380)),
    ],
)

def drawing():
    # 몸: 머리(왼쪽) · 가슴 · 배(오른쪽 끝이 빛 꼬리)
    body = (f'<ellipse cx="320" cy="330" rx="34" ry="30" fill="rgba(159,224,255,.10)" stroke="{INK}" stroke-width="2.2"/>'
            f'<circle cx="302" cy="322" r="9" fill="none" stroke="{INK}" stroke-width="2"/><circle cx="300" cy="322" r="3.5" fill="#fff"/>'
            f'<ellipse cx="385" cy="326" rx="40" ry="34" fill="rgba(159,224,255,.10)" stroke="{INK}" stroke-width="2.2"/>'
            f'<path d="M420 300 Q500 292 540 312 Q562 330 540 350 Q500 368 420 354 Z" fill="rgba(159,224,255,.10)" stroke="{INK}" stroke-width="2.2"/>'
            + "".join(f'<path d="M{x} {300 + (x - 420) * .05:.0f} q-6 27 0 {54 - (x - 420) * .12:.0f}" fill="none" stroke="{CYN}" stroke-dasharray="2 4"/>' for x in (450, 480, 510)))
    # 빛 꼬리: 밝기 곡선 ((1+cos)/2)^8 박자로 깜빡
    kt = ";".join(f"{i / 20:.2f}" for i in range(21)); vals = ";".join(f"{((1 + math.cos(2 * math.pi * i / 20)) / 2) ** 8:.3f}" for i in range(21))
    lamp = (f'<ellipse cx="560" cy="330" rx="70" ry="60" fill="url(#bpWarm)"><animate attributeName="opacity" values="{vals}" keyTimes="{kt}" {rep("1.6s")}/></ellipse>'
            f'<path d="M520 316 Q562 312 562 330 Q562 348 520 344 Z" fill="{AMB}"><animate attributeName="opacity" values="{vals}" keyTimes="{kt}" {rep("1.6s")}/></path>')
    wings = (f'<g><path d="M360 300 Q430 200 560 250 Q470 270 400 304 Z" fill="rgba(214,194,255,.12)" stroke="{LIL}" stroke-width="1.8"/>'
             f'<animateTransform attributeName="transform" type="rotate" values="0 380 300;-10 380 300;0 380 300" {rep(".4s")}/></g>')
    legs = "".join(f'<path d="M{x} 356 l{-8 + k * 4} 26 l{-10 + k * 6} 14" fill="none" stroke="{INK}" stroke-width="1.6"/>' for k, x in enumerate((360, 385, 410)))
    ant = f'<path d="M296 306 Q290 270 300 255 M306 304 Q306 268 318 250" fill="none" stroke="{LIL}" stroke-width="2"/>'
    # 박자 시계(위)
    clock = (f'<circle cx="420" cy="150" r="42" fill="none" stroke="{CYN}" stroke-width="2"/><circle cx="420" cy="108" r="5" fill="{AMB}"/>'
             + "".join(f'<line x1="{420 + 36 * math.cos(a):.1f}" y1="{150 + 36 * math.sin(a):.1f}" x2="{420 + 42 * math.cos(a):.1f}" y2="{150 + 42 * math.sin(a):.1f}" stroke="{LINE}"/>' for a in [k * math.pi / 6 for k in range(12)])
             + f'<line x1="420" y1="150" x2="420" y2="116" stroke="#fff" stroke-width="3"><animateTransform attributeName="transform" type="rotate" values="0 420 150;360 420 150" {rep("1.6s")}/></line>'
             f'<path d="M420 194 V286" stroke="{LINE}" stroke-dasharray="3 4" opacity=".6"/><text x="470" y="112" font-size="13" fill="{LINE}">θ = 0 에서 반짝</text>')
    # 질서 계기(왼쪽 아래): 화살표 평균
    om = f'<circle cx="260" cy="470" r="44" fill="none" stroke="#fff" stroke-opacity=".35"/>'
    for a in (-50, -20, 0, 25, 55):
        r = math.radians(a); om += f'<line x1="260" y1="470" x2="{260 + 44 * math.cos(r):.1f}" y2="{470 - 44 * math.sin(r):.1f}" stroke="{CYN}" stroke-width="1.4"/>'
    om += f'<g>{arrow(260, 470, 296, 468, AMB, 3)}<animateTransform attributeName="transform" type="scale" values="1;1.05;1" {rep("1.6s")}/></g><text x="260" y="536" font-size="13" fill="{LINE}" text-anchor="middle">r = 0.82</text>'
    # 박자 계산기(아래 가운데): 오일러 계단
    ex = " ".join(f"{410 + i * 1.6:.1f},{520 - 70 * (1 - math.exp(-i / 26)):.1f}" for i in range(81))
    steps = "M410 520 " + " ".join(f"H{410 + 26 * (k + 1)} V{520 - 70 * (1 - math.exp(-26 * (k + 1) / 1.6 / 26)):.1f}" for k in range(4))
    eu = (f'<polyline points="{ex}" fill="none" stroke="{CYN}" stroke-width="1.4" opacity=".6"/><path d="{steps}" fill="none" stroke="{AMB}" stroke-width="2" stroke-dasharray="320" stroke-dashoffset="320">'
          f'<animate attributeName="stroke-dashoffset" values="320;0;0" keyTimes="0;.7;1" {rep("3s")}/></path><line x1="406" y1="522" x2="545" y2="522" stroke="{LINE}"/><text x="476" y="545" font-size="13" fill="{LINE}" text-anchor="middle">dt씩 한 걸음</text>')
    # 문턱 다이얼(오른쪽 위)과 감쇠 그래프(오른쪽 가운데)
    th = " ".join(f"{604 + i * 1.4:.1f},{240 - 70 * math.sqrt(max(0, 1 - 28 / max(i, 1))):.1f}" for i in range(1, 81))
    thr = (f'<rect x="598" y="150" width="124" height="100" rx="8" fill="none" stroke="{LINE}" stroke-dasharray="4 4"/><line x1="643" y1="160" x2="643" y2="244" stroke="{COR}" stroke-dasharray="3 3"/>'
           f'<text x="647" y="170" font-size="12" fill="{COR}">2γ</text><polyline points="{th}" fill="none" stroke="{CYN}" stroke-width="2"/>')
    dc = " ".join(f"{604 + i * 1.4:.1f},{420 - 70 * math.exp(-i / 22):.1f}" for i in range(81))
    dec = (f'<rect x="598" y="330" width="124" height="100" rx="8" fill="none" stroke="{LINE}" stroke-dasharray="4 4"/><polyline points="{dc}" fill="none" stroke="{CYN}" stroke-width="2"/>'
           f'<circle r="4" fill="{AMB}"><animateMotion {rep("3s")} path="M{dc.replace(" ", " L")}"/></circle>')
    dims = dim(286, 410, 560, 410, "몸길이 1.00", 1, 13)
    return wings + body + legs + ant + lamp + clock + om + eu + thr + dec + dims
