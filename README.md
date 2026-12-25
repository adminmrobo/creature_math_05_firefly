**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# creature_math_05_firefly · 반딧불이 수학 연구실

> 숫자와 한글 자모로 만든 반딧불이 무리가 처음엔 제각각 깜빡이다가, 옆 반딧불이의 빛을 보고 박자를 고쳐 어느 순간 한꺼번에 켜집니다. 코드 한 줄마다 어떤 수학이 들어 있는지 값을 직접 바꿔 보며 확인하는 연구실 콘텐츠입니다.

글 · 안상선 ((주)M-Robo 대표) · Ahn Sangsun

생물 수학 시리즈 5편 · [1편 해파리](https://github.com/adminmrobo/creature_math_01_jellyfish) · [2편 슬라임](https://github.com/adminmrobo/creature_math_02_slime) · [3편 아메바](https://github.com/adminmrobo/creature_math_03_amoeba) · [4편 바이러스](https://github.com/adminmrobo/creature_math_04_virus)

![한 박자로 모인 반딧불이 무리](img/preview_sync.webp)

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `index.html` | [바로 보기](https://adminmrobo.github.io/creature_math_05_firefly/index.html) |
| English | `index.en.html` | [바로 보기](https://adminmrobo.github.io/creature_math_05_firefly/index.en.html) |
| 中文 | `index.zh.html` | [바로 보기](https://adminmrobo.github.io/creature_math_05_firefly/index.zh.html) |
| 日本語 | `index.ja.html` | [바로 보기](https://adminmrobo.github.io/creature_math_05_firefly/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [바로 보기](https://adminmrobo.github.io/creature_math_05_firefly/index.uz.html) |
| Русский | `index.ru.html` | [바로 보기](https://adminmrobo.github.io/creature_math_05_firefly/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [바로 보기](https://adminmrobo.github.io/creature_math_05_firefly/index.vi.html) |
<!-- /i18n:langtable -->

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

---

<a id="en"></a>

# creature_math_05_firefly · Firefly Math Lab

> A swarm of fireflies made of numbers and Hangul jamo blinks at scattered times at first, then adjusts its beat by watching the neighboring firefly's light and suddenly lights up all at once. It is a lab page where you change values yourself to see what math lies behind each line of code.

Written by Ahn Sangsun (CEO, M-Robo Inc.) · Ahn Sangsun

Biological math series, Part 5 · [Part 1 Jellyfish](https://github.com/adminmrobo/creature_math_01_jellyfish) · [Part 2 Slime](https://github.com/adminmrobo/creature_math_02_slime) · [Part 3 Amoeba](https://github.com/adminmrobo/creature_math_03_amoeba) · [Part 4 Virus](https://github.com/adminmrobo/creature_math_04_virus)

![A swarm of fireflies locked into one beat](img/preview_sync.webp)

## Language

This series is available in the original Korean and six foreign-language editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered by the browser.
- Automatic switch: on your first visit to the Korean page, if your browser language is a supported one, it moves you to that language edition. If you enter through a translated address, it opens as is.
- Append `?lang=en` (or similar) to the address to open that language directly.
- Language edition files take the form `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/creature_math_05_firefly/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/creature_math_05_firefly/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/creature_math_05_firefly/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/creature_math_05_firefly/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/creature_math_05_firefly/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/creature_math_05_firefly/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/creature_math_05_firefly/index.vi.html) |
<!-- /i18n:langtable -->

## What's inside

| Files | What it does |
|---|---|
| `index.html` | Home — cover, three-line intro, figure table-of-contents cards, video collection, reference links, knowledge index |
| `playground.html` | 3D playground — drag to rotate and change period, flash, pull, spread, neighborhood radius, and dt. 1, 2, 60, or 300 fireflies, phase clock, r graph |
| `js/firefly-core.js` | Firefly engine — handles only computation (kept separate from drawing so explanation pages and videos use the same formulas) |
| `js/firefly-render.js` | Draws a character at each point with Three.js and adds a night meadow and light glow |
| `js/vendor/three/` | Three.js r187 (MIT) — bundled so it opens without an internet connection |

The light organ at the abdomen tip is made of digits 0–9, the body of consonants, and the wings of vowels. Look closely and you can see them.

![Close-up view](img/preview_one.webp)

## Math inside the fireflies (the seven chapters of the explanation pages)

| Chapter | Name inside the engine | What it does | Math |
|---|---|---|---|
| 1 | `omegaOf`, `advance` | Counts the beat as angle θ and advances by ω = 2π ÷ T. Blinks once every turn | Phase, radians |
| 2 | `brightness` | Brightness = ((1 + cos θ) ÷ 2)^k. With k = 8, it shines only 18.6% of a cycle | Cosine, powers |
| 3 | `pull`, `lockAngle` | Pulled toward the other by K × sin(θ_other − θ_self). If Δω ≤ K, then φ* = asin(Δω ÷ K) | Coupled oscillators, arcsine |
| 4 | `Meadow.step`, `dt` | θ ← θ + dt × speed. One step per 1/30 s | Euler's method, differential equations |
| 5 | `order` | Length r of the average of the (cos θ, sin θ) arrows | Circular mean, vectors |
| 6 | `criticalK`, `theoryR` | With spread γ, threshold K = 2γ, r = √(1 − 2γ ÷ K) | Kuramoto model, mean field |
| 7 | `halfLife`, `syncTime` | Scatter shrinks as e^(−K t). Half-life ln 2 ÷ K | Exponential decay, natural logarithm |

## Open it yourself

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/ 또는 /playground.html
```

Append `?n=300` to the address to start with a 300-firefly meadow. You can also preset values like `?K=0.5`, `?spread=0.6`, or `?radius=2`.

## Contents

1. ✅ Engine + 3D playground (`playground.html`)
2. ✅ Seven explanation chapters (`ch01.html` through `ch07.html`) — situation dialogue, assistant formulas, diagrams, experiment animations, everyday life and limits, further reading, Python code (`python/`), prompts for generating code and an AI judgment corner, three check questions, and 15-second shorts
3. ✅ Practice room (`practice/`) — festival lighting control room · heart-beat lab · drone show command post, 9 missions
4. Videos (`video/`) — 40-second build, 7 per-chapter 15-second shorts, the fruit fly's NG reel, 16:9 cinematic
5. ✅ Classroom materials
   - `worksheet/ch01~07.html` — printable worksheets (three questions, experiment log, AI result check, teacher's answers)
   - `python/notebooks/*.ipynb` — run in Colab with no installation (links on the chapter page's ⑥)
   - `python/check_ai.py` — runs code an AI wrote from a prompt and compares it with reference values: `python check_ai.py ch06 ai.py`
6. ✅ Knowledge index and package `data/ontology.json` (with bibliography), page build `python3 build/build.py`
7. ✅ Further reading — each chapter links to the [adminmrobo.github.io](https://adminmrobo.github.io/) lab and the follow-on articles at [ahnboat.xyz](https://ahnboat.xyz/articlestudy/)

## Figure

The cover and four scene illustrations are made with GPT image generation (CHIBI style). Request lists go in `img/jobs/`, and the fireflies bot setting sheet goes in `img/refs/`. Until the illustrations arrive, the 3D playground screen stands in for them.

## References

- Kuramoto, Y. (1975). Self-entrainment of a population of coupled non-linear oscillators. *Lecture Notes in Physics* 39. — the Kuramoto model
- Strogatz, S. H. (2000). From Kuramoto to Crawford. *Physica D* 143. — explanation of the threshold K = 2γ
- Mirollo, R. E., & Strogatz, S. H. (1990). Synchronization of pulse-coupled biological oscillators. *SIAM J. Appl. Math.* 50(6). — pulse coupling
- Buck, J. (1988). Synchronous rhythmic flashing of fireflies. II. *The Quarterly Review of Biology* 63(3).
- Sarfati, R., Hayes, J. C., & Peleg, O. (2021). Self-organization in natural swarms of *Photinus carolinus* synchronous fireflies. *Science Advances* 7(28).
- three.js — https://threejs.org (MIT)

---

<a id="zh"></a>

# creature_math_05_firefly · 萤火虫数学实验室

> 由数字和韩文字母组成的萤火虫群，起初各自闪烁，之后看着旁边萤火虫的光调整节拍，最终在某一刻一起亮起。这是一个实验室内容，通过直接改变数值来确认每一行代码中包含的数学。

文 · 安相善（M-Robo 公司 CEO） · Ahn Sangsun

生物数学系列第5篇 · [第1篇 水母](https://github.com/adminmrobo/creature_math_01_jellyfish) · [第2篇 史莱姆](https://github.com/adminmrobo/creature_math_02_slime) · [第3篇 变形虫](https://github.com/adminmrobo/creature_math_03_amoeba) · [第4篇 病毒](https://github.com/adminmrobo/creature_math_04_virus)

![一节拍聚集的萤火虫群](img/preview_sync.webp)

## 语言

本系列提供韩文原版及6种外语版本。

- 选择方法：在页面顶部菜单的 🌐 语言选择框或右下角 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次访问韩文页面时，若浏览器语言为受支持的语言，会自动切换到该语言版本。若直接通过译文地址访问，则按原样打开。
- 在地址末尾加上 `?lang=en` 等参数，即可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/creature_math_05_firefly/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/creature_math_05_firefly/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/creature_math_05_firefly/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/creature_math_05_firefly/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/creature_math_05_firefly/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/creature_math_05_firefly/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/creature_math_05_firefly/index.vi.html) |
<!-- /i18n:langtable -->

## 包含的内容

| 文件 | 功能 |
|---|---|
| `index.html` | 首页 — 封面、三行简介、图片目录卡片、视频集、参考学习链接、知识索引 |
| `playground.html` | 3D游乐场 — 用鼠标旋转，改变周期、闪光、吸引力、分散、邻域半径和 dt。提供 1·2·60·300 只模式、相位钟、r 图表 |
| `js/firefly-core.js` | 萤火虫引擎 — 仅负责计算（与绘图分离，讲解页面和视频使用相同公式） |
| `js/firefly-render.js` | 用 Three.js 在每个点上绘制字符，并加上夜间草地与光晕效果 |
| `js/vendor/three/` | Three.js r187（MIT）— 随附在内，无需联网即可打开 |

发光器官由数字0~9组成，身体由辅音组成，翅膀由元音组成。靠近观察即可看到。

![近距离观察](img/preview_one.webp)

## 萤火虫中的数学（讲解页面的7个章节）

| 章 | 引擎中的名称 | 功能 | 数学 |
|---|---|---|---|
| 1 | `omegaOf`, `advance` | 用角度 θ 计数节拍，每转一圈 ω = 2π ÷ T。每转一圈闪烁一次 | 相位，弧度 |
| 2 | `brightness` | 亮度 = ((1 + cos θ) ÷ 2)^k。k = 8 时，一个周期中只有 18.6% 闪亮 | 余弦，幂运算 |
| 3 | `pull`, `lockAngle` | 向对方方向施加 K × sin(θ对方 − θ我) 的拉力。若 Δω ≤ K，则 φ* = asin(Δω ÷ K) | 耦合振子，反正弦 |
| 4 | `Meadow.step`, `dt` | θ ← θ + dt × 速度。每次走 1/30 秒 | 欧拉方法，微分方程 |
| 5 | `order` | (cos θ, sin θ) 箭头平均的长度 r | 圆平均，向量 |
| 6 | `criticalK`, `theoryR` | 分散为 γ 时阈值 K = 2γ，r = √(1 − 2γ ÷ K) | 仓本模型，平均场 |
| 7 | `halfLife`, `syncTime` | 散开程度按 e^(−K t) 减小。半衰期 ln 2 ÷ K | 指数衰减，自然对数 |

## 直接打开体验

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/ 또는 /playground.html
```

在地址后加上 `?n=300`，即可以300只的草地开始。也可以用 `?K=0.5`、`?spread=0.6`、`?radius=2` 预先设定数值。

## 组成

1. ✅ 引擎 + 3D游乐场（`playground.html`）
2. ✅ 7个讲解章节（`ch01.html` ~ `ch07.html`）— 情境对话、助手公式、示意图、实验动画、日常与局限、延伸阅读、Python代码（`python/`）、生成代码的提示词与AI判断专区、3个检查问题、15秒短视频
3. ✅ 实战练习场（`practice/`）— 节日灯光控制室 · 心脏节律研究所 · 无人机表演指挥所，共9个任务
4. 视频（`video/`）— 40秒概要、分章15秒短视频7部、萤火虫NG集锦、16:9 影片
5. ✅ 课堂资料
   - `worksheet/ch01~07.html` — 可打印活动单（3个问题、实验记录表、AI结果检查表、教师用答案）
   - `python/notebooks/*.ipynb` — 在 Colab 中无需安装即可运行（章节页面 ⑥ 的链接）
   - `python/check_ai.py` — 运行 AI 根据提示词生成的代码，并与基准值比对：`python check_ai.py ch06 ai.py`
6. ✅ 知识索引与数据包 `data/ontology.json`（含书目信息），页面构建 `python3 build/build.py`
7. ✅ 参考学习 — 每章附有 [adminmrobo.github.io](https://adminmrobo.github.io/) 研究室与 [ahnboat.xyz](https://ahnboat.xyz/articlestudy/) 的延伸阅读链接

## 图

封面和4张场景插图使用GPT图像生成（CHIBI风格）制作。请求清单放在`img/jobs/`，萤火虫机器人设定表放在`img/refs/`。插图到位之前，先用3D游乐场画面代替。

## 参考

- Kuramoto, Y. (1975). Self-entrainment of a population of coupled non-linear oscillators. *Lecture Notes in Physics* 39. — 仓本模型
- Strogatz, S. H. (2000). From Kuramoto to Crawford. *Physica D* 143. — 阈值 K = 2γ 解说
- Mirollo, R. E., & Strogatz, S. H. (1990). Synchronization of pulse-coupled biological oscillators. *SIAM J. Appl. Math.* 50(6). — 脉冲耦合
- Buck, J. (1988). Synchronous rhythmic flashing of fireflies. II. *The Quarterly Review of Biology* 63(3).
- Sarfati, R., Hayes, J. C., & Peleg, O. (2021). Self-organization in natural swarms of *Photinus carolinus* synchronous fireflies. *Science Advances* 7(28).
- three.js — https://threejs.org (MIT)

---

<a id="ja"></a>

# creature_math_05_firefly · ホタル数学研究室

> 数字と韓国語の字母で作ったホタルの群れが、最初はばらばらに点滅し、隣のホタルの光を見て拍子を直し、ある瞬間いっせいに光ります。コードの一行ごとにどんな数学が入っているのかを、値を直接変えて確かめる研究室のコンテンツです。

文 · アン・サンソン（(株)M-Robo 代表）· Ahn Sangsun

生物数学シリーズ 5編 · [1編 クラゲ](https://github.com/adminmrobo/creature_math_01_jellyfish) · [2編 スライム](https://github.com/adminmrobo/creature_math_02_slime) · [3編 アメーバ](https://github.com/adminmrobo/creature_math_03_amoeba) · [4編 ウイルス](https://github.com/adminmrobo/creature_math_04_virus)

![一つの拍子にまとまったホタルの群れ](img/preview_sync.webp)

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方：画面上部のメニューの 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語のページに最初に入ると、ブラウザの言語が対応言語の場合にその言語版へ移動します。翻訳版のアドレスで入ればそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/creature_math_05_firefly/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/creature_math_05_firefly/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/creature_math_05_firefly/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/creature_math_05_firefly/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/creature_math_05_firefly/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/creature_math_05_firefly/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/creature_math_05_firefly/index.vi.html) |
<!-- /i18n:langtable -->

## 含まれているもの

| ファイル | 役割 |
|---|---|
| `index.html` | 最初の画面 — 表紙、3行紹介、図の目次カード、動画集、参考学習リンク、知識索引 |
| `playground.html` | 3Dプレイグラウンド — マウスで回して、周期・明滅・引き寄せ・ばらつき・隣の半径・dt を変えられます。1・2・60・300匹、位相の時計、r のグラフ |
| `js/firefly-core.js` | ホタルエンジン — 計算だけを担当（描画と分けてあるので、解説ページ・動画が同じ式を使います） |
| `js/firefly-render.js` | Three.js で点ごとに文字を描き、夜の草原と光のにじみを付けます |
| `js/vendor/three/` | Three.js r187（MIT）— インターネットがなくても開けるように一緒に入れています |

お尻の発光器官は数字0〜9、体は子音、羽は母音でできています。近づくと見えます。

![近くで見る](img/preview_one.webp)

## ホタルの中の数学（解説ページの7つの章）

| 章 | エンジン内の名前 | 役割 | 数学 |
|---|---|---|---|
| 1 | `omegaOf`, `advance` | 拍子を角度 θ で数え、ω = 2π ÷ T ずつ回す。一周ごとに点滅 | 位相、ラジアン |
| 2 | `brightness` | 明るさ = ((1 + cos θ) ÷ 2)^k。k = 8なら一周期の18.6%だけ光る | コサイン、累乗 |
| 3 | `pull`, `lockAngle` | 相手の方へ K × sin(θ相手 − θ自分) だけ引く。Δω ≤ K なら φ* = asin(Δω ÷ K) | 結合振動子、アークサイン |
| 4 | `Meadow.step`, `dt` | θ ← θ + dt × 速さ。1/30秒ずつ一歩 | オイラー法、微分方程式 |
| 5 | `order` | (cos θ, sin θ) 矢印の平均の長さ r | 円形平均、ベクトル |
| 6 | `criticalK`, `theoryR` | ばらつき γ のとき、しきい値 K = 2γ、r = √(1 − 2γ ÷ K) | 蔵本モデル、平均場 |
| 7 | `halfLife`, `syncTime` | ばらつきが e^(−K t) で減る。半減期 ln 2 ÷ K | 指数減衰、自然対数 |

## 直接開いてみる

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/ 또는 /playground.html
```

アドレスの後ろに `?n=300` を付けると300匹の草原で始まります。`?K=0.5`、`?spread=0.6`、`?radius=2` のように値を前もって決めることもできます。

## 構成

1. ✅ エンジン + 3Dプレイグラウンド（`playground.html`）
2. ✅ 解説7章（`ch01.html`〜`ch07.html`）— 状況の対話、助手の数式、図、実験アニメーション、日常と限界、一緒に読むと良い文章、Pythonコード（`python/`）、コードを作るプロンプトとAIの判断コーナー、確認の質問3つ、15秒ショート
3. ✅ 実践練習場（`practice/`）— 祭り照明の管制室 · 心臓拍動研究所 · ドローンショー指令所、ミッション9つ
4. 動画（`video/`）— 40秒ビルド、章ごとの15秒ショート7本、ショウジョウバエのNG集、16:9シネマティック
5. ✅ 授業資料
   - `worksheet/ch01~07.html` — 印刷用の活動シート（質問3つ、実験記録表、AI結果確認表、教師用の答え）
   - `python/notebooks/*.ipynb` — Colabでインストールなしに実行（章ページ⑥のリンク）
   - `python/check_ai.py` — プロンプトでAIが作ったコードを実行し、基準値と照合: `python check_ai.py ch06 ai.py`
6. ✅ 知識索引・パッケージ `data/ontology.json`（書誌を含む）、ページのビルド `python3 build/build.py`
7. ✅ 参考学習 — 章ごとに [adminmrobo.github.io](https://adminmrobo.github.io/) の研究室と [ahnboat.xyz](https://ahnboat.xyz/articlestudy/) の続きの文章へのリンク

## 図

表紙と場面の絵4枚はGPT画像生成（CHIBIスタイル）で作ります。依頼リストは`img/jobs/`、ホタルのボットの設定シートは`img/refs/`に置きます。絵が届くまでは3Dのあそび場の画面を代わりに使います。

## 参考

- Kuramoto, Y. (1975). Self-entrainment of a population of coupled non-linear oscillators. *Lecture Notes in Physics* 39. — 倉本モデル
- Strogatz, S. H. (2000). From Kuramoto to Crawford. *Physica D* 143. — 閾値 K = 2γ の解説
- Mirollo, R. E., & Strogatz, S. H. (1990). Synchronization of pulse-coupled biological oscillators. *SIAM J. Appl. Math.* 50(6). — パルス結合
- Buck, J. (1988). Synchronous rhythmic flashing of fireflies. II. *The Quarterly Review of Biology* 63(3).
- Sarfati, R., Hayes, J. C., & Peleg, O. (2021). Self-organization in natural swarms of *Photinus carolinus* synchronous fireflies. *Science Advances* 7(28).
- three.js — https://threejs.org (MIT)

---

<a id="uz"></a>

# creature_math_05_firefly · Chigirtka matematikasi laboratoriyasi

> Raqam va jamo harflaridan yasalgan chigirtka toʻdasi avval har xil chaqnaydi, keyin qoʻshni chigirtkaning yorugʻligiga qarab taktini tuzatadi va bir lahzada birga yonadi. Har bir kod qatorida qanday matematika borligini qiymatlarni oʻzgartirib tekshiradigan laboratoriya kontenti.

Matn · Ahn Sangsun (M-Robo kompaniyasi rahbari) · Ahn Sangsun

Biologik matematika seriyasi, 5-qism · [1-qism Medusa](https://github.com/adminmrobo/creature_math_01_jellyfish) · [2-qism Shlam](https://github.com/adminmrobo/creature_math_02_slime) · [3-qism Ameba](https://github.com/adminmrobo/creature_math_03_amoeba) · [4-qism Virus](https://github.com/adminmrobo/creature_math_04_virus)

![Bir taktga birlashgan chigirtka toʻdasi](img/preview_sync.webp)

## Til

Bu seriya koreys asl nusxasi va 6 ta chet tilidagi nashrda koʻrish mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash katagi yoki pastki oʻng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik oʻtish: koreys sahifasiga birinchi marta kirganda, brauzer tili qoʻllab-quvvatlanadigan til boʻlsa, oʻsha tildagi nashrga oʻtadi. Tarjima manzili bilan kirilsa, u oʻsha holda ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, oʻsha tilda darhol ochiladi.
- Tildagi fayl nomi `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Koʻrish](https://adminmrobo.github.io/creature_math_05_firefly/index.html) |
| English | `index.en.html` | [Koʻrish](https://adminmrobo.github.io/creature_math_05_firefly/index.en.html) |
| 中文 | `index.zh.html` | [Koʻrish](https://adminmrobo.github.io/creature_math_05_firefly/index.zh.html) |
| 日本語 | `index.ja.html` | [Koʻrish](https://adminmrobo.github.io/creature_math_05_firefly/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Koʻrish](https://adminmrobo.github.io/creature_math_05_firefly/index.uz.html) |
| Русский | `index.ru.html` | [Koʻrish](https://adminmrobo.github.io/creature_math_05_firefly/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Koʻrish](https://adminmrobo.github.io/creature_math_05_firefly/index.vi.html) |
<!-- /i18n:langtable -->

## Tarkibi

| Fayllar | Vazifasi |
|---|---|
| `index.html` | Bosh sahifa — muqova, 3 qatorli tanishtiruv, rasmlar kartalari, videolar toʻplami, qoʻshimcha oʻquv havolalari, bilimlar indeksi |
| `playground.html` | 3D oʻyin maydoni — sichqoncha bilan aylantiring, davr · yorugʻlik · tortishish · tarqalish · qoʻshnilik radiusi · dt ni oʻzgartiring. 1 · 2 · 60 · 300 ta chigirtka, faza soati, r grafigi |
| `js/firefly-core.js` | Chigirtka dvigateli — faqat hisoblaydi (chizishdan ajratilgan, izoh sahifalari va videolar bir xil formulani ishlatadi) |
| `js/firefly-render.js` | Three.js bilan har bir nuqtaga harf chiqariladi, tun oʻtloqi va yorugʻlik nurlanishi qoʻshiladi |
| `js/vendor/three/` | Three.js r187 (MIT) — internetsiz ham ochilishi uchun birga joylashtirilgan |

Chigirtkaning orqa yorugʻlik organi raqamlar 0~9 dan, tanasi undoshlardan, qanotlari unlilardan iborat. Yaqinroq borsangiz koʻrinadi.

![Yaqindan koʻrish](img/preview_one.webp)

## Chigirtka ichidagi matematika (izoh sahifasining 7 ta bobi)

| Bob | Dvigatel ichidagi nom | Vazifasi | Matematika |
|---|---|---|---|
| 1 | `omegaOf`, `advance` | Taktni burchak θ bilan sanab, ω = 2π ÷ T bilan aylantiramiz. Har aylanishda chaqnaydi | Faza, radian |
| 2 | `brightness` | Yorugʻlik = ((1 + cos θ) ÷ 2)^k. k = 8 boʻlsa davrning faqat 18,6% da yonadi | Kosinus, darajali funksiya |
| 3 | `pull`, `lockAngle` | Boshqaga tomon K × sin(θ_boshqa − θ_men) kuch bilan tortiladi. Agar Δω ≤ K boʻlsa φ* = asin(Δω ÷ K) | Bogʻlangan osilyator, arksinus |
| 4 | `Meadow.step`, `dt` | θ ← θ + dt × tezlik. Har qadam 1/30 soniya | Eyler usuli, differensial tenglama |
| 5 | `order` | (cos θ, sin θ) strelkalar oʻrtachasining uzunligi r | Aylanma oʻrtacha, vektor |
| 6 | `criticalK`, `theoryR` | Tarqalish γ boʻlganda chegara K = 2γ, r = √(1 − 2γ ÷ K) | Kuramoto modeli, oʻrtacha maydon |
| 7 | `halfLife`, `syncTime` | Tarqalish e^(−K t) bilan kamayadi. Yarim yemirilish ln 2 ÷ K | Eksponensial soʻnish, natural logarifm |

## Oʻzingiz ochib koʻring

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/ 또는 /playground.html
```

Manzil oxiriga `?n=300` qoʻshsangiz, 300 ta chigirtkali oʻtloqdan boshlanadi. `?K=0.5`, `?spread=0.6`, `?radius=2` kabi qiymatlarni oldindan ham belgilash mumkin.

## Tarkib

1. ✅ Dvigatel + 3D oʻyin maydoni (`playground.html`)
2. ✅ 7 ta izoh bobi (`ch01.html` ~ `ch07.html`) — vaziyat dialogi, yordamchi formulalar, diagrammalar, tajriba animatsiyalari, kundalik va cheklovlar, birga oʻqish uchun maqolalar, Python kodi (`python/`), kod yozish promptlari va AI qaror burchagi, 3 ta tekshiruv savoli, 15 soniyalik qisqa video
3. ✅ Amaliy mashgʻulot xonasi (`practice/`) — festival yorugʻlik boshqaruvi · yurak urishi laboratoriyasi · dron shou boshqaruv markazi, 9 ta vazifa
4. Videolar (`video/`) — 40 soniyalik kompilyatsiya, boblar boʻyicha 15 soniyalik 7 ta qisqa video, Drozofilaning NG toʻplami, 16:9 kinematografik video
5. ✅ Dars materiallari
   - `worksheet/ch01~07.html` — bosma ish varaqlari (3 ta savol, tajriba yozuvi jadvali, AI natijasini tekshirish jadvali, oʻqituvchi uchun javoblar)
   - `python/notebooks/*.ipynb` — Colabda oʻrnatmasdan ishga tushadi (bob sahifasi ⑥ dagi havola)
   - `python/check_ai.py` — promptdan AI yasagan kodni ishga tushirib, mos qiymatlar bilan solishtiradi: `python check_ai.py ch06 ai.py`
6. ✅ Bilimlar indeksi va toʻplam `data/ontology.json` (bibliografiya bilan), sahifa qurish `python3 build/build.py`
7. ✅ Qoʻshimcha oʻquv — har bobda [adminmrobo.github.io](https://adminmrobo.github.io/) laboratoriyasi va [ahnboat.xyz](https://ahnboat.xyz/articlestudy/) davomiy maqolalariga havolalar

## Rasm

Muqova va 4 ta sahna rasmi GPT tasvir yaratish (CHIBI uslubi) orqali tayyorlanadi. So'rovlar ro'yxati `img/jobs/` da, chaqnoq qo'ng'iz botining sozlama varaqlari `img/refs/` da turadi. Rasmlar kelguncha o'rniga 3D o'yin maydoni ekrani ishlatiladi.

## Manbalar

- Kuramoto, Y. (1975). Self-entrainment of a population of coupled non-linear oscillators. *Lecture Notes in Physics* 39. — Kuramoto modeli
- Strogatz, S. H. (2000). From Kuramoto to Crawford. *Physica D* 143. — K = 2γ chegarasi haqida izoh
- Mirollo, R. E., & Strogatz, S. H. (1990). Synchronization of pulse-coupled biological oscillators. *SIAM J. Appl. Math.* 50(6). — Impuls bilan bogʻlangan tebranishlar
- Buck, J. (1988). Synchronous rhythmic flashing of fireflies. II. *The Quarterly Review of Biology* 63(3).
- Sarfati, R., Hayes, J. C., & Peleg, O. (2021). Self-organization in natural swarms of *Photinus carolinus* synchronous fireflies. *Science Advances* 7(28).
- three.js — https://threejs.org (MIT)

---

<a id="ru"></a>

# creature_math_05_firefly · Лаборатория математики светлячков

> Рой светлячков из цифр и букв хангыля сначала мигает вразнобой, потом, видя свет соседей и поправляя ритм, внезапно вспыхивает всем разом. Это лабораторный контент, где можно менять значения и проверять, какая математика стоит за каждой строкой кода.

Текст · Ан Сансун (генеральный директор M-Robo) · Ahn Sangsun

Серия по биоматематике, часть 5 · [Часть 1 Медуза](https://github.com/adminmrobo/creature_math_01_jellyfish) · [Часть 2 Слайм](https://github.com/adminmrobo/creature_math_02_slime) · [Часть 3 Амёба](https://github.com/adminmrobo/creature_math_03_amoeba) · [Часть 4 Вирус](https://github.com/adminmrobo/creature_math_04_virus)

![Рой светлячков, собравшийся в один ритм](img/preview_sync.webp)

## Язык

Эта серия доступна на корейском оригинале и на 6 иностранных языках.

- Как выбрать: в верхнем меню выберите поле 🌐 Язык или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, открывается версия на этом языке. Если вы пришли по адресу перевода, он открывается как есть.
- Можно добавить `?lang=en` к адресу, чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/creature_math_05_firefly/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/creature_math_05_firefly/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/creature_math_05_firefly/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/creature_math_05_firefly/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/creature_math_05_firefly/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/creature_math_05_firefly/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/creature_math_05_firefly/index.vi.html) |
<!-- /i18n:langtable -->

## Что внутри

| Файлы | Что делает |
|---|---|
| `index.html` | Первый экран — обложка, три строки введения, карточки оглавления иллюстраций, подборка видео, ссылки на учебные материалы, индекс знаний |
| `playground.html` | 3D-площадка — крутите мышью и меняйте период, яркость, притяжение, разброс, радиус соседства и dt. 1, 2, 60, 300 светлячков, часы фаз, график r |
| `js/firefly-core.js` | Движок светлячков — только расчёты (отделён от отрисовки, поэтому страницы разбора и видео используют те же формулы) |
| `js/firefly-render.js` | Three.js ставит символы для каждой точки, добавляя ночной луг и ореолы света |
| `js/vendor/three/` | Three.js r187 (MIT) — включён в комплект, чтобы открываться без интернета |

Фонарь на конце брюшка — цифры 0–9, тело — согласные, крылья — гласные. Подойдите ближе и увидите.

![Крупный план](img/preview_one.webp)

## Математика внутри светлячков (7 глав страниц разбора)

| Глава | Имя в движке | Что делает | Математика |
|---|---|---|---|
| 1 | `omegaOf`, `advance` | Считаем ритм углом θ и вращаем на ω = 2π ÷ T. Каждый оборот — вспышка | фаза, радианы |
| 2 | `brightness` | Яркость = ((1 + cos θ) ÷ 2)^k. При k = 8 светит только 18,6% цикла | косинус, степень |
| 3 | `pull`, `lockAngle` | Тянем к соседу с силой K × sin(θсосед − θя). Если Δω ≤ K, то φ* = asin(Δω ÷ K) | связанные осцилляторы, арксинус |
| 4 | `Meadow.step`, `dt` | θ ← θ + dt × скорость. Шаги по 1/30 с | метод Эйлера, дифференциальное уравнение |
| 5 | `order` | Длина средней стрелки (cos θ, sin θ) — r | круговое среднее, векторы |
| 6 | `criticalK`, `theoryR` | При разбросе γ порог K = 2γ, r = √(1 − 2γ ÷ K) | модель Курамото, среднее поле |
| 7 | `halfLife`, `syncTime` | Разброс уменьшается как e^(−K t). Период полураспада ln 2 ÷ K | экспоненциальное затухание, натуральный логарифм |

## Открыть самому

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/ 또는 /playground.html
```

Добавьте `?n=300` к адресу, чтобы начать с лужайки из 300 светлячков. Можно задать значения заранее: `?K=0.5`, `?spread=0.6`, `?radius=2`.

## Состав

1. ✅ Движок + 3D-площадка (`playground.html`)
2. ✅ 7 глав разбора (`ch01.html` ~ `ch07.html`) — диалоги ситуаций, формулы ассистента, схемы, эксперименты с анимацией, бытовые примеры и ограничения, рекомендуемые тексты, код на Python (`python/`), промпты для написания кода и раздел проверки ИИ, 3 контрольных вопроса, 15-секундные шортсы
3. ✅ Практический полигон (`practice/`) — пульт праздничного освещения · лаборатория сердечного ритма · пункт управления дроншоу, 9 миссий
4. Видео (`video/`) — 40-секундная сборка, 7 коротких роликов по 15 с по главам, сборник ошибок дрозофилы, 16:9 кинематограф
5. ✅ Учебные материалы
   - `worksheet/ch01~07.html` — печатные рабочие листы (3 вопроса, таблица записей опыта, таблица проверки ИИ, ответы для учителя)
   - `python/notebooks/*.ipynb` — запуск в Colab без установки (ссылки на страницах глав, пункт ⑥)
   - `python/check_ai.py` — запускает код, написанный ИИ по промпту, и сверяет с эталонными значениями: `python check_ai.py ch06 ai.py`
6. ✅ Индекс знаний и пакет данных `data/ontology.json` (с библиографией), сборка страниц `python3 build/build.py`
7. ✅ Учебные материалы — в каждой главе ссылки на лабораторию [adminmrobo.github.io](https://adminmrobo.github.io/) и продолжающие тексты на [ahnboat.xyz](https://ahnboat.xyz/articlestudy/)

## Рисунок

Обложка и 4 сценных иллюстрации создаются через генерацию изображений GPT (стиль CHIBI). Список заданий — в `img/jobs/`, лист настроек светлячкового бота — в `img/refs/`. Пока иллюстраций нет, вместо них используется экран 3D-площадки.

## Источники

- Kuramoto, Y. (1975). Self-entrainment of a population of coupled non-linear oscillators. *Lecture Notes in Physics* 39. — модель Курамото
- Strogatz, S. H. (2000). From Kuramoto to Crawford. *Physica D* 143. — разбор порога K = 2γ
- Mirollo, R. E., & Strogatz, S. H. (1990). Synchronization of pulse-coupled biological oscillators. *SIAM J. Appl. Math.* 50(6). — импульсная связь
- Buck, J. (1988). Synchronous rhythmic flashing of fireflies. II. *The Quarterly Review of Biology* 63(3).
- Sarfati, R., Hayes, J. C., & Peleg, O. (2021). Self-organization in natural swarms of *Photinus carolinus* synchronous fireflies. *Science Advances* 7(28).
- three.js — https://threejs.org (MIT)

---

<a id="vi"></a>

# creature_math_05_firefly · Phòng thí nghiệm toán đom đóm

> Đàn đom đóm tạo từ chữ số và chữ cái Hangul lúc đầu nhấp nháy rời rạc, rồi nhìn ánh sáng của đom đóm bên cạnh và chỉnh nhịp, đến một lúc cùng sáng. Đây là nội dung phòng thí nghiệm nơi bạn đổi từng giá trị để kiểm chứng toán trong mỗi dòng mã.

Viết bởi Ahn Sangsun (Giám đốc điều hành M-Robo) · Ahn Sangsun

Loạt toán sinh học số 5 · [Tập 1 Sứa](https://github.com/adminmrobo/creature_math_01_jellyfish) · [Tập 2 Slime](https://github.com/adminmrobo/creature_math_02_slime) · [Tập 3 Amip](https://github.com/adminmrobo/creature_math_03_amoeba) · [Tập 4 Virus](https://github.com/adminmrobo/creature_math_04_virus)

![Đàn đom đóm khớp thành một nhịp](img/preview_sync.webp)

## Ngôn ngữ

Loạt bài này có thể xem bằng bản gốc tiếng Hàn và 6 bản ngoại ngữ.

- Cách chọn: Chọn trong hộp 🌐 Ngôn ngữ ở thanh menu trên cùng hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: Khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/creature_math_05_firefly/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/creature_math_05_firefly/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/creature_math_05_firefly/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/creature_math_05_firefly/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/creature_math_05_firefly/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/creature_math_05_firefly/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/creature_math_05_firefly/index.vi.html) |
<!-- /i18n:langtable -->

## Nội dung

| Tệp | Chức năng |
|---|---|
| `index.html` | Trang đầu — bìa, giới thiệu 3 dòng, thẻ mục lục hình, tuyển tập video, liên kết học tập tham khảo, chỉ mục tri thức |
| `playground.html` | Sân chơi 3D — xoay bằng chuột và thay đổi chu kỳ, lấp lánh, lực kéo, độ phân tán, bán kính láng giềng, dt. 1·2·60·300 con, đồng hồ pha, đồ thị r |
| `js/firefly-core.js` | Động cơ đom đóm — chỉ lo tính toán (tách khỏi phần vẽ nên trang giải thích và video dùng chung công thức) |
| `js/firefly-render.js` | Dùng Three.js để in chữ từng điểm, phủ đồng cỏ đêm và quầng sáng |
| `js/vendor/three/` | Three.js r187 (MIT) — đi kèm để mở được cả khi không có Internet |

Cơ quan phát sáng ở đuôi là số 0~9, thân là phụ âm, cánh là nguyên âm. Lại gần sẽ thấy.

![Nhìn gần](img/preview_one.webp)

## Toán trong đom đóm (7 chương của trang giải thích)

| Chương | Tên trong động cơ | Chức năng | Toán học |
|---|---|---|---|
| 1 | `omegaOf`, `advance` | Đếm nhịp bằng góc θ và quay theo ω = 2π ÷ T. Mỗi vòng nhấp một lần | Pha, radian |
| 2 | `brightness` | Độ sáng = ((1 + cos θ) ÷ 2)^k. Với k = 8 chỉ sáng 18,6% của một chu kỳ | Cosin, lũy thừa |
| 3 | `pull`, `lockAngle` | Kéo về phía đối phương K × sin(θ đối phương − θ mình). Nếu Δω ≤ K thì φ* = asin(Δω ÷ K) | Dao động liên kết, arcsin |
| 4 | `Meadow.step`, `dt` | θ ← θ + dt × tốc độ. Mỗi bước 1/30 giây | Phương pháp Euler, phương trình vi phân |
| 5 | `order` | Độ dài r của mũi tên trung bình (cos θ, sin θ) | Trung bình vòng tròn, vectơ |
| 6 | `criticalK`, `theoryR` | Với độ phân tán γ, ngưỡng K = 2γ, r = √(1 − 2γ ÷ K) | Mô hình Kuramoto, trường trung bình |
| 7 | `halfLife`, `syncTime` | Độ tán loạn giảm theo e^(−K t). Chu kỳ bán rã ln 2 ÷ K | Suy giảm mũ, logarit tự nhiên |

## Mở trực tiếp

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/ 또는 /playground.html
```

Thêm `?n=300` vào sau địa chỉ để bắt đầu với đồng cỏ 300 con. Có thể đặt sẵn giá trị như `?K=0.5`, `?spread=0.6`, `?radius=2`.

## Cấu thành

1. ✅ Động cơ + sân chơi 3D (`playground.html`)
2. ✅ 7 chương giải thích (`ch01.html` ~ `ch07.html`) — hội thoại tình huống, công thức của trợ lý, sơ đồ, hoạt ảnh thí nghiệm, đời sống và giới hạn, bài đọc thêm, mã Python (`python/`), lời nhắc tạo mã và góc phán đoán AI, 3 câu hỏi kiểm tra, shorts 15 giây
3. ✅ Xưởng thực hành (`practice/`) — phòng điều khiển ánh sáng lễ hội · viện nghiên cứu nhịp tim · trạm chỉ huy biểu diễn flycam, 9 nhiệm vụ
4. Video (`video/`) — bản dựng 40 giây, 7 shorts 15 giây theo chương, tổng hợp NG của ruồi giấm, điện ảnh 16:9
5. ✅ Tài liệu lớp học
   - `worksheet/ch01~07.html` — phiếu hoạt động để in (3 câu hỏi, bảng ghi thí nghiệm, bảng kiểm tra kết quả AI, đáp án cho giáo viên)
   - `python/notebooks/*.ipynb` — chạy trên Colab không cần cài đặt (liên kết ở ⑥ của trang chương)
   - `python/check_ai.py` — chạy mã AI tạo từ lời nhắc và đối chiếu với giá trị chuẩn: `python check_ai.py ch06 ai.py`
6. ✅ Chỉ mục tri thức·gói `data/ontology.json` (có thư mục tham khảo), dựng trang `python3 build/build.py`
7. ✅ Học tập tham khảo — mỗi chương có liên kết đến phòng thí nghiệm [adminmrobo.github.io](https://adminmrobo.github.io/) và bài viết tiếp nối trên [ahnboat.xyz](https://ahnboat.xyz/articlestudy/)

## Hình

Bìa và 4 hình cảnh được tạo bằng GPT Image (phong cách CHIBI). Danh sách yêu cầu nằm trong `img/jobs/`, và bảng thiết lập nhân vật đom đóm bot nằm trong `img/refs/`. Trước khi có hình, màn hình sân chơi 3D sẽ được dùng thay thế.

## Tham khảo

- Kuramoto, Y. (1975). Self-entrainment of a population of coupled non-linear oscillators. *Lecture Notes in Physics* 39. — Mô hình Kuramoto
- Strogatz, S. H. (2000). From Kuramoto to Crawford. *Physica D* 143. — Giải thích ngưỡng K = 2γ
- Mirollo, R. E., & Strogatz, S. H. (1990). Synchronization of pulse-coupled biological oscillators. *SIAM J. Appl. Math.* 50(6). — Ghép xung
- Buck, J. (1988). Synchronous rhythmic flashing of fireflies. II. *The Quarterly Review of Biology* 63(3).
- Sarfati, R., Hayes, J. C., & Peleg, O. (2021). Self-organization in natural swarms of *Photinus carolinus* synchronous fireflies. *Science Advances* 7(28).
- three.js — https://threejs.org (MIT)
