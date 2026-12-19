# creature_math_05_firefly · 반딧불이 수학 연구실

> 숫자와 한글 자모로 만든 반딧불이 무리가 처음엔 제각각 깜빡이다가, 옆 반딧불이의 빛을 보고 박자를 고쳐 어느 순간 한꺼번에 켜집니다. 코드 한 줄마다 어떤 수학이 들어 있는지 값을 직접 바꿔 보며 확인하는 연구실 콘텐츠입니다.

글 · 안상선 ((주)M-Robo 대표) · Ahn Sangsun

생물 수학 시리즈 5편 · [1편 해파리](https://github.com/adminmrobo/creature_math_01_jellyfish) · [2편 슬라임](https://github.com/adminmrobo/creature_math_02_slime) · [3편 아메바](https://github.com/adminmrobo/creature_math_03_amoeba) · [4편 바이러스](https://github.com/adminmrobo/creature_math_04_virus)

![한 박자로 모인 반딧불이 무리](img/preview_sync.webp)

## 들어 있는 것

| 파일 | 하는 일 |
|---|---|
| `index.html` | 첫 화면 — 표지, 3줄 소개, 그림 목차 카드, 영상 모음, 참고 학습 링크, 지식 색인 |
| `playground.html` | 3D 놀이터 — 마우스로 돌려 보고 주기·반짝임·끌어당김·퍼짐·이웃 반경·dt 바꾸기. 1·2·60·300마리, 위상 시계, r 그래프 |
| `js/firefly-core.js` | 반딧불이 엔진 — 계산만 담당 (그리기와 분리되어 해설 페이지·영상이 같은 식을 씀) |
| `js/firefly-render.js` | Three.js로 점마다 글자를 찍고, 밤 풀밭과 빛 번짐을 입힘 |
| `js/vendor/three/` | Three.js r187 (MIT) — 인터넷 연결 없이도 열리도록 함께 넣음 |

꽁무니 발광 기관은 숫자 0~9, 몸통은 자음, 날개는 모음으로 되어 있습니다. 가까이 가 보면 보입니다.

![가까이 보기](img/preview_one.webp)

## 반딧불이 속 수학 (해설 페이지의 7개 장)

| 장 | 엔진 속 이름 | 하는 일 | 수학 |
|---|---|---|---|
| 1 | `omegaOf`, `advance` | 박자를 각도 θ로 세고 ω = 2π ÷ T씩 돌림. 한 바퀴마다 깜빡 | 위상, 라디안 |
| 2 | `brightness` | 밝기 = ((1 + cos θ) ÷ 2)^k. k = 8이면 한 주기의 18.6%만 반짝 | 코사인, 거듭제곱 |
| 3 | `pull`, `lockAngle` | 상대 쪽으로 K × sin(θ상대 − θ나)만큼 당김. Δω ≤ K면 φ* = asin(Δω ÷ K) | 결합 진동자, 아크사인 |
| 4 | `Meadow.step`, `dt` | θ ← θ + dt × 빠르기. 1/30초씩 한 걸음 | 오일러 방법, 미분방정식 |
| 5 | `order` | (cos θ, sin θ) 화살표 평균의 길이 r | 원형 평균, 벡터 |
| 6 | `criticalK`, `theoryR` | 퍼짐 γ일 때 문턱 K = 2γ, r = √(1 − 2γ ÷ K) | 쿠라모토 모형, 평균장 |
| 7 | `halfLife`, `syncTime` | 흩어진 정도가 e^(−K t)로 줄어듦. 반감기 ln 2 ÷ K | 지수 감쇠, 자연로그 |

## 직접 열어 보기

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/ 또는 /playground.html
```

주소 뒤에 `?n=300`을 붙이면 300마리 풀밭으로 시작합니다. `?K=0.5`, `?spread=0.6`, `?radius=2`처럼 값을 미리 정할 수도 있습니다.

## 구성

1. ✅ 엔진 + 3D 놀이터 (`playground.html`)
2. ✅ 해설 7개 장 (`ch01.html` ~ `ch07.html`) — 상황 대화, 조수 수식, 다이어그램, 실험 애니메이션, 일상·한계, 함께 읽으면 좋은 글, 파이썬 코드(`python/`), 코드를 만드는 프롬프트와 AI 판단 코너, 확인 질문 3개, 15초 쇼츠
3. ✅ 실전 연습장 (`practice/`) — 축제 조명 관제실 · 심장 박동 연구소 · 드론 쇼 지휘소, 미션 9개
4. 영상 (`video/`) — 40초 빌드, 장별 15초 쇼츠 7편, 초파리의 NG 모음, 16:9 시네마틱
5. ✅ 수업 자료
   - `worksheet/ch01~07.html` — 인쇄용 활동지(질문 3개, 실험 기록표, AI 결과 확인표, 교사용 답)
   - `python/notebooks/*.ipynb` — Colab에서 설치 없이 실행 (장 페이지 ⑥의 링크)
   - `python/check_ai.py` — 프롬프트로 AI가 만든 코드를 실행해 기준값과 대조: `python check_ai.py ch06 ai.py`
6. ✅ 지식 색인·꾸러미 `data/ontology.json`(서지 포함), 페이지 빌드 `python3 build/build.py`
7. ✅ 참고 학습 — 장마다 [adminmrobo.github.io](https://adminmrobo.github.io/) 연구실과 [ahnboat.xyz](https://ahnboat.xyz/articlestudy/)의 이어지는 글 링크

## 그림

표지와 장면 그림 4장은 GPT 이미지 생성(CHIBI 스타일)으로 만듭니다. 요청 목록은 `img/jobs/`, 반딧불이 봇 설정 시트는 `img/refs/`에 둡니다. 그림이 들어오기 전에는 3D 놀이터 화면을 대신 씁니다.

## 참고

- Kuramoto, Y. (1975). Self-entrainment of a population of coupled non-linear oscillators. *Lecture Notes in Physics* 39. — 쿠라모토 모형
- Strogatz, S. H. (2000). From Kuramoto to Crawford. *Physica D* 143. — 문턱 K = 2γ 해설
- Mirollo, R. E., & Strogatz, S. H. (1990). Synchronization of pulse-coupled biological oscillators. *SIAM J. Appl. Math.* 50(6). — 펄스 결합
- Buck, J. (1988). Synchronous rhythmic flashing of fireflies. II. *The Quarterly Review of Biology* 63(3).
- Sarfati, R., Hayes, J. C., & Peleg, O. (2021). Self-organization in natural swarms of *Photinus carolinus* synchronous fireflies. *Science Advances* 7(28).
- three.js — https://threejs.org (MIT)
