# 첫 화면 목차 카드: 장마다 미니 인포그래픽 + 그 장을 이끄는 조수 얼굴
import math
from html import escape as E
from chapters import CAST, CHAPTERS

GUIDE = {1: "sia", 2: "moa", 3: "haru", 4: "haru", 5: "sia", 6: "moa", 7: "haru"}   # 장 대화에서 박사와 묻고 답하는 조수
L, LD, A, C, B, S = "#c6e85a", "#5e8a12", "#f2a541", "#e2577f", "#2f7fb8", "#5b6878"


def t(x, y, s, size=12, col=LD, anchor="middle", w="700"):
    return f'<text x="{x}" y="{y}" font-size="{size}" fill="{col}" text-anchor="{anchor}" font-weight="{w}">{s}</text>'


def path(fn, x0, x1, n=80):
    return "M" + " L".join(f"{x0 + (x1 - x0) * i / n:.1f} {fn(i / n):.1f}" for i in range(n + 1))


def art(n):
    if n == 1:   # 위상: 시곗바늘과 꼭대기의 깜빡
        return (f'<circle cx="80" cy="54" r="38" fill="#fff" stroke="{S}" stroke-width="2"/>'
                f'<circle cx="80" cy="16" r="8" fill="{L}" stroke="{LD}" stroke-width="2"/>'
                f'<line x1="80" y1="54" x2="118" y2="54" stroke="{B}" stroke-width="3"/><path d="M80 30A24 24 0 0 1 104 54" fill="none" stroke="{A}" stroke-width="2"/>'
                + "".join(f'<rect x="{140 + k * 18}" y="40" width="5" height="22" rx="2" fill="{B}"/>' for k in range(5))
                + "".join(f'<rect x="{140 + k * 19.8:.1f}" y="66" width="5" height="22" rx="2" fill="{A}"/>' for k in range(5))
                + t(120, 112, "θ = ω t,  ω = 2π ÷ T"))
    if n == 2:   # 빛 곡선: 넓은 언덕과 뾰족한 봉우리
        hill = path(lambda u: 92 - 70 * (1 + math.cos(-math.pi + 2 * math.pi * u)) / 2, 30, 210)
        peak = path(lambda u: 92 - 70 * ((1 + math.cos(-math.pi + 2 * math.pi * u)) / 2) ** 8, 30, 210)
        return (f'<line x1="30" y1="92" x2="210" y2="92" stroke="{S}" opacity=".4"/>'
                f'<path d="{hill}" fill="none" stroke="{S}" stroke-width="2" stroke-dasharray="4 3"/>'
                f'<path d="{peak}" fill="{L}" fill-opacity=".45" stroke="{LD}" stroke-width="3"/>'
                + t(120, 112, "((1 + cos θ) ÷ 2)⁸ → 18.6%만 반짝"))
    if n == 3:   # 결합: 원 위의 두 점과 30도 차이
        return (f'<circle cx="120" cy="54" r="40" fill="#fff" stroke="{S}" stroke-width="2"/>'
                f'<circle cx="120" cy="14" r="7" fill="{L}" stroke="{LD}" stroke-width="2"/><circle cx="100" cy="19.4" r="7" fill="{A}"/>'
                f'<path d="M100 19.4A40 40 0 0 1 120 14" fill="none" stroke="{C}" stroke-width="3"/>'
                + t(120, 62, "30°", 13, C) + t(120, 112, "K sin(θ상대 − θ나)"))
    if n == 4:   # 오일러: 곡선과 큰 걸음
        ex = path(lambda u: 18 + 70 * (1 - math.exp(-3 * u)), 30, 210)
        return (f'<path d="{ex}" fill="none" stroke="#1b2430" stroke-width="2.5"/>'
                f'<polyline points="30,18 90,74 150,82 210,86" fill="none" stroke="{C}" stroke-width="2.5"/>'
                + "".join(f'<circle cx="{x}" cy="{y}" r="4" fill="{C}"/>' for x, y in ((30, 18), (90, 74), (150, 82), (210, 86)))
                + t(120, 112, "새 값 = 지금 값 + dt × 빠르기"))
    if n == 5:   # 질서 지표: 점들과 평균 화살표
        pts = [-0.6, -0.35, -0.15, 0.05, 0.2, 0.45, 0.7]
        return (f'<circle cx="120" cy="56" r="40" fill="#fff" stroke="{S}" stroke-width="2"/>'
                + "".join(f'<circle cx="{120 + 40 * math.sin(a):.1f}" cy="{56 - 40 * math.cos(a):.1f}" r="5" fill="{L}" stroke="{LD}"/>' for a in pts)
                + f'<line x1="120" y1="56" x2="121" y2="24" stroke="{A}" stroke-width="4"/>'
                + t(120, 112, "평균 화살표 길이 r = 0.8"))
    if n == 6:   # 쿠라모토 문턱: 바닥에 붙었다 확 오르는 곡선
        cur = path(lambda u: 92 - 76 * (math.sqrt(1 - 0.6 / (u * 3.2)) if u * 3.2 > 0.6 else 0), 30, 210, 120)
        return (f'<line x1="30" y1="92" x2="210" y2="92" stroke="{S}" opacity=".5"/>'
                f'<path d="{cur}" fill="none" stroke="{A}" stroke-width="3"/>'
                f'<line x1="63.8" y1="14" x2="63.8" y2="92" stroke="{C}" stroke-dasharray="3 3" stroke-width="2"/>'
                + t(70, 30, "2γ", 12, C, "start") + t(120, 112, "r = √(1 − 2γ ÷ K)"))
    if n == 7:   # 지수 감쇠: 반씩 줄어드는 막대
        bars = "".join(f'<rect x="{34 + i * 30}" y="{92 - 70 / 2 ** i:.1f}" width="20" height="{70 / 2 ** i:.1f}" rx="3" fill="{L}" stroke="{LD}" stroke-width="1.5"/>' for i in range(6))
        return bars + t(120, 112, "0.578초마다 절반: e^(−K t)")


def cards():
    out = []
    for c in CHAPTERS:
        q, _, concept = c["title"].partition(" — ")
        g = GUIDE[c["num"]]
        faces = "".join(f'<img src="{CAST[k][1]}" alt="{CAST[k][0]}" title="{CAST[k][0]}" width="26" height="26">' for k in ("doctor", g, "bot", "fly"))
        out.append(
            f'<a class="toc-card" href="{c["slug"]}.html">'
            f'<div class="art"><svg viewBox="0 0 240 120" role="img" aria-label="{E(concept)} 미리보기 그림">{art(c["num"])}</svg><span class="no">{c["num"]}</span></div>'
            f'<div class="body"><div class="q">{E(q)}</div><div class="concept">{E(concept)}</div>'
            f'<p class="one">{E(c["three"][0])}</p>'
            f'<div class="who"><img class="guide" src="{CAST[g][1]}" alt="" width="40" height="40"><span><b>{CAST[g][0]}</b>와 함께</span><span class="faces">{faces}</span></div></div></a>')
    return "\n    ".join(out)
