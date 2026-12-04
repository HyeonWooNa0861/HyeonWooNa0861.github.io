---
layout: default
date: 2026-11-29 01:08:55 +0900
last_modified_at: 2026-12-04 18:35:00 +0900
title: "Lecture 20: Planning and Control IV"
course: "Autonomous Driving"
topic: "Planning Metrics, GPT-Driver, and LMDrive"
order: 20
major_topic: "Autonomous Systems"
keywords:
  - "Motion Planning"
  - "Open-Loop Evaluation"
  - "Closed-Loop Evaluation"
  - "GPT-Driver"
  - "LMDrive"
  - "Language-Guided Driving"
---

# Lecture 20: Planning and Control IV

[Lecture transcript](#lecture-transcript)

사람이 몰았던 경로를 그대로 따라갈수록 좋은 운전일까요? 사람보다 조금 일찍 방향을 틀었더라도 장애물을 피하고 차선을 지켰다면, 단지 경로가 달랐다는 이유로 나쁜 계획이라고 보기는 어렵습니다. [19강의 Neural Motion Planner]({{ '/study/autonomous-driving/lecture-19-planning-control-03/' | relative_url }})가 여러 후보 중 어느 경로를 고를지 다뤘다면, 이번에는 **고른 경로를 어떻게 평가하고, 무엇을 보고 그렇게 골랐는지** 살펴봅니다.

## 1. 사람과 비슷한 경로와 충돌을 피하는 경로는 다릅니다

강의자료 10쪽 표에서 **같은 3초 시점**의 결과만 읽어 보겠습니다. 첫째 열은 계획한 차량 위치가 실제 운전자의 기록에서 얼마나 떨어졌는지, 나머지 두 열은 계획대로 차량을 놓았을 때 다른 물체와 겹치거나 넘지 말아야 할 차선을 침범하는지를 봅니다. 세 지표 모두 낮을수록 좋지만, 답하는 질문은 다릅니다.

<figure class="study-source-figure" id="adc-20-p09">
  <a href="{{ "/assets/images/study/autonomous-driving/lecture-20/p09-planning-metrics.png" | relative_url }}"><img src="{{ "/assets/images/study/autonomous-driving/lecture-20/p09-planning-metrics.png" | relative_url }}" alt="Planning 평가를 운전자 경로와의 L2 distance, future potential collision rate, lane violation으로 나누어 정의한 강의 슬라이드" loading="lazy"></a>
  <figcaption>Source: <a href="{{ "/assets/pdfs/study/autonomous-driving/lecture-20-planning-control-04.pdf#page=9" | relative_url }}">lecture PDF, p. 9</a>. 사람과 비슷한지, 다른 물체와 겹치는지, 차선 규칙을 어기는지는 서로 다른 실패를 측정합니다.</figcaption>
</figure>

| 3초 뒤의 계획 (Uber ATG 데이터) | 운전자 위치와의 거리(L2) | 충돌률 | 차선 위반율 |
| --- | ---: | ---: | ---: |
| 운전자 행동을 모방한 모델(IL) | 1.923 m | 1.72% | 5.38% |
| Neural Motion Planner(NMP, 3초 설정) | 2.353 m | 0.78% | 2.99% |

NMP는 운전자의 위치에서 평균 0.430 m 더 떨어졌지만, 다른 물체와 겹치는 비율은 1.72%에서 0.78%로 낮아졌습니다. **운전자와의 거리만으로 순위를 매기면 이 차이를 놓칩니다.** 여기서 충돌률은 녹화된 장면 위에서 계획을 평가한 값입니다. 모델이 실제로 핸들을 돌린 뒤 주변 상황까지 바뀌는 주행을 측정한 값은 아닙니다. 이처럼 계획을 장면에 다시 입력하지 않는 평가를 *open-loop*라고 합니다.

## 2. GPT-Driver: 도로 상황을 글로 주면 어떻게 경로가 나올까요?

낯선 상황에서 운전자는 물체의 위치만 보지 않고 그 물체가 내 움직임에 어떤 영향을 줄지도 판단합니다. GPT-Driver는 이 판단을 사람이 읽을 수 있는 형태로 남기려는 시도입니다. 카메라 영상을 그대로 읽는 대신, 앞 단계가 알아낸 **주변 물체의 현재·예상 위치, 내 차의 움직임, 주행 목표**를 글로 받아들입니다.

24쪽의 입력과 26쪽의 출력을 짝지어 보면 차이가 선명합니다. 입력의 `RIGHT`는 경로 안내가 준 **우회전 목표**일 뿐, 지금 속도를 바꿀지 어디에서 꺾을지까지 정해 주지는 않습니다. 출력 예시에서 모델은 먼저 보행자와 동물이 1초 뒤 차량 주변의 안전 영역에 들어온다고 설명합니다. 이어서 ‘속도를 유지하며 우회전’이라는 행동과, 차가 차례로 지날 여섯 위치를 적습니다. **주행 목표 → 눈여겨본 대상 → 구체적인 경로**를 서로 구별해 읽을 수 있습니다. 다만 설명을 읽을 수 있다는 것과 그 판단이 안전하다고 검증됐다는 것은 다릅니다.

<figure class="study-source-figure" id="adc-20-p26">
  <a href="{{ "/assets/images/study/autonomous-driving/lecture-20/p26-gpt-driver-cot.png" | relative_url }}"><img src="{{ "/assets/images/study/autonomous-driving/lecture-20/p26-gpt-driver-cot.png" | relative_url }}" alt="GPT-Driver가 notable objects와 predicted effects를 reasoning한 뒤 meta action과 trajectory 좌표를 출력하는 강의 슬라이드" loading="lazy"></a>
  <figcaption>Source: <a href="{{ "/assets/pdfs/study/autonomous-driving/lecture-20-planning-control-04.pdf#page=26" | relative_url }}">lecture PDF, p. 26</a>. Perception·prediction에서 주목한 대상을 글로 남기고, 그 reasoning을 meta action과 trajectory 좌표로 이어갑니다.</figcaption>
</figure>

<details markdown="block">
<summary>How text becomes a trajectory · 좌표를 글로 학습한다는 뜻</summary>

26쪽 예시에서 첫 위치는 (0.11, 1.14), 마지막 위치는 (5.49, 5.58)입니다. 모델은 좌표를 구성하는 숫자와 기호도 문장의 일부로 출력합니다. 그 글에서 좌표 쌍을 읽어 내면 주행에 사용할 수 있는 경로점이 됩니다. 학습할 때는 앞에 나온 글을 보고 정답의 다음 토큰을 맞히도록 합니다(27–28쪽). **이 학습 오차는 미터 단위 거리 오차가 아닙니다.** 따라서 글을 잘 예측했는지와 완성된 경로가 좋은지는 따로 평가합니다.

30쪽에서는 모델의 가중치를 바꾸지 않고 예시를 입력에 넣은 방식과, 주행 예시로 모델 자체를 추가 학습한 방식을 비교합니다. 이 실험의 평균 위치 오차는 각각 3.17 m와 0.84 m, 평균 충돌률은 5.30%와 0.44%였습니다. 앞 절의 3초 단일 시점 결과와는 다른 표입니다.

</details>

## 3. LMDrive: 센서를 직접 보면 무엇이 달라질까요?

GPT-Driver에서는 앞 단계가 장면을 글로 바꾸면서 빠뜨린 정보를 경로 계획기가 다시 볼 수 없습니다. LMDrive는 이 지점에서 출발합니다. **37쪽 구조도의 두 입력**을 따라가 보면, 한쪽에서는 여러 카메라 영상과 LiDAR 측정값에서 장면의 특징을 뽑고, 다른 쪽에서는 ‘좌회전하세요’ 같은 지시를 읽습니다. 두 정보가 모델 안에서 만나 주행 출력을 만듭니다. 따라서 지시는 *어디로 가야 하는지*, 센서는 *지금 그곳으로 갈 수 있는지* 판단하는 데 서로 다른 단서를 제공합니다.

<figure class="study-source-figure" id="adc-20-p37">
  <a href="{{ "/assets/images/study/autonomous-driving/lecture-20/p37-lmdrive-architecture.png" | relative_url }}"><img src="{{ "/assets/images/study/autonomous-driving/lecture-20/p37-lmdrive-architecture.png" | relative_url }}" alt="여러 시각의 camera와 LiDAR 특징 및 navigation instruction을 Q-Former와 adapter로 language model에 넣어 control signal을 출력하는 LMDrive 강의 슬라이드" loading="lazy"></a>
  <figcaption>Source: <a href="{{ "/assets/pdfs/study/autonomous-driving/lecture-20-planning-control-04.pdf#page=37" | relative_url }}">lecture PDF, p. 37</a>. 아래의 sensor와 instruction을 각각 token으로 바꾸고, 가운데 language model을 거쳐 위의 control signal과 instruction 완료 여부를 출력합니다.</figcaption>
</figure>

38쪽 그림은 같은 교차로에 서로 다른 지시를 줬을 때의 경로점을 겹쳐 보여 줍니다. 좌회전 지시의 빨간 점들은 왼쪽으로 휘고, 직진 지시의 초록 점들은 앞으로 이어집니다. 이 그림에서 볼 것은 문장이 그럴듯한지가 아니라 **지시가 바뀌었을 때 실제로 어느 방향의 점들이 달라졌는가**입니다.

LMDrive가 다루는 *closed-loop* 주행에서는 이번에 선택한 움직임이 다음 카메라 장면과 차량 위치를 바꿉니다. 그래서 기록된 장면에서 한 번 계획을 잘 세우는 것과, 자기 행동으로 달라진 장면에서 계속 잘 운전하는 것을 구별할 수 있습니다.

<details markdown="block">
<summary>Reading the architecture · 37쪽 도식의 연결부와 출력</summary>

그림의 Q-Former와 어댑터는 센서에서 뽑은 특징을 골라 언어 모델이 입력으로 받을 수 있게 바꾸는 연결부입니다. 눈송이가 붙은 시각 인코더와 언어 모델은 가중치를 고정하고, 불꽃이 붙은 연결부는 학습합니다. 여기서 *end-to-end*는 센서 입력과 주행 출력이 하나의 처리 과정으로 이어진다는 뜻이지, 모든 가중치를 새로 학습한다는 뜻은 아닙니다. 오른쪽 출력도 둘로 나뉩니다. 주행 출력은 차의 움직임에 쓰이고, 지시 완료 표시는 현재 지시를 마쳤는지 알려 줍니다.

</details>

## Lecture Transcript

[Read the reviewed automatic transcript]({{ "/assets/transcripts/study/autonomous-driving/lecture-20-planning-control-04-transcript.html" | relative_url }}){: target="_blank" rel="noopener"}

## Source Materials

- [Planning & Control IV lecture PDF]({{ "/assets/pdfs/study/autonomous-driving/lecture-20-planning-control-04.pdf" | relative_url }})
- [Planning & Control IV · official lecture material (eCampus)](https://ecampus.kookmin.ac.kr/mod/ubfile/view.php?id=2009383){: target="_blank" rel="noopener"}
- [Planning & Control IV · lecture recording (eCampus)](https://ecampus.kookmin.ac.kr/mod/xncommons/viewer.php?id=2010683){: target="_blank" rel="noopener"}
