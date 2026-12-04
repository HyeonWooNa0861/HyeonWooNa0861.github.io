---
layout: default
date: 2026-12-01 22:20:00 +0900
last_modified_at: 2026-12-04 18:35:00 +0900
title: "Autonomous Driving Computing: Final Review"
course: "Autonomous Driving"
topic: "Object Tracking, Motion Prediction, Planning, Control, and Simulation"
order: 93
major_topic: "Autonomous Systems"
keywords:
  - "Object Tracking"
  - "Motion Prediction"
  - "Motion Planning"
  - "Closed-Loop Evaluation"
  - "Simulation"
---

# Autonomous Driving Computing: Final Review

앞차가 횡단보도 앞에서 감속합니다. 자율주행차는 먼저 여러 화면에 보이는 차가 **같은 앞차**인지 확인하고, 그 차가 멈출지 계속 갈지 예측합니다. 그다음에야 내 차가 언제 어디서 감속할지 정하고 브레이크를 제어합니다. 내가 감속하면 앞차와의 거리도 달라집니다. 그 결과를 다시 관찰해 다음 행동을 고르는 것이 **폐루프(closed-loop)**입니다. 12강의 추적부터 21강의 시뮬레이션까지, 각 단계가 이 상황에서 어떤 질문에 답하는지 살펴봅니다.

> [**Open the Final Quiz**]({{ "/study/autonomous-driving/final-quiz/" | relative_url }})

## 전체 흐름

| 단계 | 입력 | 핵심 출력 | 가장 먼저 확인할 실패 |
|---|---|---|---|
| Tracking | frame별 detection | 동일 객체의 ID와 track | 가림 뒤 ID가 바뀌었는가? |
| Prediction | track, map, 주변 actor | 여러 미래 trajectory | 하나의 평균 경로로 서로 다른 의도를 지웠는가? |
| Planning | route, 예측, 차량 제약 | ego trajectory | 충돌이 없지만 실행할 수 없는 경로인가? |
| Control | 시간 정보가 있는 trajectory | steering, throttle, brake | 계획을 실제 차량이 안정적으로 따라가는가? |
| Simulation | 상태, 행동, 환경 조건 | 다음 상태와 센서 관측 | 시뮬레이터에서만 성립하는 결과인가? |

Prediction은 주변 객체가 무엇을 할지 답합니다. Planning은 ego vehicle이 무엇을 할지 답합니다. 두 출력을 혼동하면 다른 차량의 예상 경로를 ego의 명령처럼 읽게 됩니다.

## 1. Object Tracking: 검출을 시간축으로 연결합니다

Object detection은 현재 frame의 box를 찾습니다. Object tracking은 다음 frame의 box가 이전의 어느 객체인지 연결해 같은 ID를 유지합니다. 이를 **data association**이라고 합니다.

이전 track $$i$$와 현재 detection $$j$$의 연결 비용을 $$C_{ij}$$라고 하겠습니다. 중심점 거리, IoU, motion prediction, appearance feature 등을 비용에 사용할 수 있습니다. 각 track이 가장 가까운 detection을 따로 고르면 한 detection에 여러 ID가 몰릴 수 있습니다. Hungarian algorithm은 **행과 열을 한 번씩만 선택하면서 전체 비용합이 최소인 배정**을 찾습니다.

검출 수와 track 수가 다르면 dummy 행이나 열로 정사각 행렬을 만들 수 있습니다. Dummy는 계산 형태를 맞출 뿐입니다. 새 track 생성, 가림 유지, 연결 거절은 threshold와 track lifecycle 규칙이 따로 결정합니다.

Lecture 12의 Hungarian algorithm은 일대일 배정을 해결하지만, 검출 box가 흔들리거나 잠시 가려지면 거리만으로 연결하기 어렵습니다. 그래서 Lecture 13은 이전 움직임으로 현재 위치를 먼저 예측하는 Kalman filter와, 이를 배정 과정에 묶은 SORT·DeepSORT로 이어집니다.

<figure class="study-source-figure" id="final-review-data-association">
  <a href="{{ "/assets/images/study/autonomous-driving/source-captures/adc-12-p16.png" | relative_url }}"><img src="{{ "/assets/images/study/autonomous-driving/source-captures/adc-12-p16.png" | relative_url }}" alt="이전 frame의 두 track과 현재 frame의 두 detection 사이 가능한 연결 네 개와 거리 비용을 나타낸 이분 그래프" loading="lazy"></a>
  <figcaption>Source: <a href="{{ "/assets/pdfs/study/autonomous-driving/lecture-12-object-tracking-01.pdf#page=16" | relative_url }}">Lecture 12, p. 16</a>. 왼쪽 track과 오른쪽 detection 사이 모든 후보를 비용과 함께 만든 뒤, 한 행과 한 열을 한 번씩 쓰는 전체 배정을 고릅니다.</figcaption>
</figure>

### Kalman filter, SORT, DeepSORT

| 방법 | 맡는 일 | 추가 단서 | 남는 한계 |
|---|---|---|---|
| Kalman filter | 이전 상태에서 현재 위치와 속도를 추정 | motion model과 measurement | 비선형 운동, 긴 가림, 잘못된 noise 가정 |
| SORT | Kalman prediction과 Hungarian association을 연결 | motion과 box overlap | 객체가 교차하면 ID switch 가능 |
| DeepSORT | SORT에 appearance feature와 matching cascade 추가 | motion과 appearance | domain shift와 외형 유사성에 영향 |

<figure class="study-source-figure" id="final-review-sort-pipeline">
  <a href="{{ "/assets/images/study/autonomous-driving/source-captures/adc-13-p13.png" | relative_url }}"><img src="{{ "/assets/images/study/autonomous-driving/source-captures/adc-13-p13.png" | relative_url }}" alt="Video detector와 Kalman prediction을 IoU matrix 및 assignment로 결합하고 결과를 tracker에 되먹이는 SORT 강의 슬라이드" loading="lazy"></a>
  <figcaption>Source: <a href="{{ "/assets/pdfs/study/autonomous-driving/lecture-13-object-tracking-02.pdf#page=13" | relative_url }}">Lecture 13, p. 13</a>. 왼쪽의 detector 출력과 아래의 Kalman prediction을 가운데 IoU matrix에서 비교하고, assignment 결과가 오른쪽 tracker와 다음 prediction으로 돌아가는 순서로 읽습니다.</figcaption>
</figure>

Kalman filter는 tracker 전체가 아니라 **상태 추정기**입니다. SORT와 DeepSORT는 검출, 추정, 배정, track 관리를 묶은 시스템입니다.

### MOTA는 어떤 오류를 합칩니까?

$$
\mathrm{MOTA}
=1-\frac{\sum_t(FN_t+FP_t+IDSW_t)}{\sum_t GT_t}
$$

MOTA는 놓친 객체(FN), 불필요한 출력(FP), ID 변경(IDSW)을 함께 셉니다. 위치 오차 자체는 이 식에 직접 들어가지 않습니다. 따라서 MOTA 하나만으로 box 위치와 track 품질을 모두 설명할 수는 없습니다.

Lecture 13까지 얻은 ID와 이동 이력은 단순한 추적 결과로 끝나지 않습니다. Lecture 14에서는 이 이력을 지도와 주변 actor 정보에 결합해 **다른 차량이 앞으로 어디로 움직일지** 예측합니다.

## 2. Motion Prediction: 하나가 아닌 여러 미래를 다룹니다

Tracking은 과거에서 현재까지의 궤적을 줍니다. Prediction은 이 궤적, 주변 actor, lane과 map을 사용해 미래 위치를 예측합니다. 같은 차량도 직진, 좌회전, 감속처럼 여러 의도를 가질 수 있으므로 단일 평균 경로만 내면 실제로는 불가능한 중간 경로가 생길 수 있습니다.

### Raster와 vector 표현

- **Raster:** map과 actor history를 이미지 layer로 그려 CNN에 넣습니다. 구현이 직관적이지만 빈 공간까지 계산하고 해상도에 영향을 받습니다.
- **VectorNet:** lane과 actor history를 선분들의 polyline으로 표현합니다. 한 polyline 안의 특징을 모은 뒤 polyline 사이 관계를 계산합니다. 도로 구조를 직접 보존하지만 vector map과 관계 모델링이 필요합니다.

<figure class="study-source-figure" id="final-review-raster-context">
  <a href="{{ "/assets/images/study/autonomous-driving/lecture-14-p18.png" | relative_url }}"><img src="{{ "/assets/images/study/autonomous-driving/lecture-14-p18.png" | relative_url }}" alt="교차로의 HD map과 actor를 관심 차량 중심의 raster image로 바꾸어 CNN 입력으로 사용하는 강의 슬라이드" loading="lazy"></a>
  <figcaption>Source: <a href="{{ "/assets/pdfs/study/autonomous-driving/lecture-14-prediction-01.pdf#page=18" | relative_url }}">Lecture 14, p. 18</a>. 왼쪽의 vector map과 actor 정보를 오른쪽 고정 격자에 색 layer로 그려 CNN 입력을 만드는 흐름입니다.</figcaption>
</figure>

<figure class="study-source-figure" id="final-review-vectornet-interaction">
  <a href="{{ "/assets/images/study/autonomous-driving/lecture-15/p16-vectornet-interaction.png" | relative_url }}"><img src="{{ "/assets/images/study/autonomous-driving/lecture-15/p16-vectornet-interaction.png" | relative_url }}" alt="차선 횡단보도와 actor trajectory의 input vector를 polyline subgraph로 묶고 global interaction graph에서 서로 연결하는 VectorNet 강의 슬라이드" loading="lazy"></a>
  <figcaption>Source: <a href="{{ "/assets/pdfs/study/autonomous-driving/lecture-15-prediction-02.pdf#page=16" | relative_url }}">Lecture 15, p. 16</a>. 점과 선분을 polyline별 feature로 모은 뒤, 오른쪽 global graph에서 lane·crosswalk·actor 사이 관계를 계산합니다.</figcaption>
</figure>

Actor-centric 좌표계를 쓰면 관심 차량을 원점에 두고 진행 방향을 한 축으로 고정합니다. 장면이 회전해도 관심 차량을 기준으로 비슷한 문제로 볼 수 있습니다.

Lecture 14의 raster는 장면을 이미지처럼 다루기 쉽지만, 빈 격자까지 계산하고 작은 위치 차이가 해상도에 묶입니다. Lecture 15의 vector 표현은 lane과 이동 이력을 polyline으로 보존해 이 문제를 줄입니다.

### ADE와 FDE

$$
\mathrm{ADE}=\frac{1}{H}\sum_{t=1}^{H}\lVert \hat{\mathbf p}_t-\mathbf p_t\rVert_2,
\qquad
\mathrm{FDE}=\lVert \hat{\mathbf p}_H-\mathbf p_H\rVert_2
$$

오차가 2 m, 1 m, 0 m인 세 시점이라면 ADE는 1 m, FDE는 0 m입니다. 마지막 지점을 맞혀도 중간 경로가 맞았다고 볼 수 없는 이유입니다.

표현을 raster에서 vector로 바꿔도 미래를 하나만 출력하면 좌회전과 직진 같은 서로 다른 의도가 평균될 수 있습니다. Lecture 16의 TNT는 이 단일 경로 한계를 다루기 위해 여러 target과 trajectory 후보를 유지합니다.

### TNT가 가능한 미래를 줄이는 순서

1. 도달 가능한 **target 후보**를 넓게 만듭니다.
2. 후보를 분류하고 offset으로 위치를 보정합니다.
3. Target별 중간 trajectory를 생성합니다.
4. 전체 trajectory를 다시 scoring합니다.
5. 유사한 경로를 줄여 다양한 최종 후보를 남깁니다.

<figure class="study-source-figure" id="final-review-tnt-pipeline">
  <a href="{{ "/assets/images/study/autonomous-driving/lecture-16-p22.png" | relative_url }}"><img src="{{ "/assets/images/study/autonomous-driving/lecture-16-p22.png" | relative_url }}" alt="HD map과 actor에서 target 후보를 만들고 VectorNet, target prediction, motion estimation, trajectory scoring을 거쳐 K개 경로를 남기는 TNT 강의 슬라이드" loading="lazy"></a>
  <figcaption>Source: <a href="{{ "/assets/pdfs/study/autonomous-driving/lecture-16-prediction-03.pdf#page=22" | relative_url }}">Lecture 16, p. 22</a>. 위쪽은 context encoding부터 trajectory scoring까지 왼쪽에서 오른쪽으로 읽고, 아래쪽의 N, M, K는 target 후보, 생성 trajectory, 최종 trajectory가 줄어드는 순서로 읽습니다.</figcaption>
</figure>

Target score와 trajectory score는 다릅니다. Target이 좋아도 그곳까지 가는 중간 경로가 나쁠 수 있습니다. NMS와 비슷한 선택은 중복을 줄일 뿐, 모든 가능한 미래나 안전을 보장하지 않습니다.

여러 미래를 예측했다면 다음 질문은 **ego vehicle이 그 가능성을 보고 어떻게 움직일 것인가**입니다. 이 때문에 Lecture 17은 주변 actor의 prediction을 입력으로 받아 route, behavior, motion planning을 차례로 설명합니다.

## 3. Planning과 Control: 경로를 실제 차량 입력으로 바꿉니다

| 용어 | 의미 |
|---|---|
| Route | 도로망에서 통과할 큰 구간의 순서 |
| Behavior | 정지, 추월, 차선 변경 같은 현재 행동 |
| Path | 시간 정보가 없는 공간 곡선 |
| Trajectory | 각 위치에 도달할 시간이 붙은 path |
| Control command | steering, throttle, brake 같은 구동기 입력 |

<figure class="study-source-figure" id="final-review-planning-overview">
  <a href="{{ "/assets/images/study/autonomous-driving/lecture-17/p12-planning-overview.jpg" | relative_url }}"><img src="{{ "/assets/images/study/autonomous-driving/lecture-17/p12-planning-overview.jpg" | relative_url }}" alt="Perception과 prediction이 정리한 도로 장면에서 안전한 path 또는 trajectory를 만드는 planning 목표를 설명한 강의 슬라이드" loading="lazy"></a>
  <figcaption>Source: <a href="{{ "/assets/pdfs/study/autonomous-driving/lecture-17-planning-control-01.pdf#page=12" | relative_url }}">Lecture 17, p. 12</a>. 가운데 BEV 장면에서 장애물과 다른 actor의 미래를 먼저 보고, 그 사이로 ego vehicle이 따라갈 안전한 path 또는 시간 trajectory를 만든다고 읽습니다.</figcaption>
</figure>

Route planning은 도로망을 weighted directed graph로 보고 Dijkstra나 A*로 경로를 찾을 수 있습니다. A*는 현재까지의 비용 $$g$$와 남은 비용 추정 $$h$$를 합친 $$f=g+h$$로 탐색 순서를 정합니다. Behavior planning의 FSM은 전환 조건을 읽기 쉽지만, 정의하지 않은 상태와 guard 충돌을 자동으로 없애지 않습니다.

Motion planning은 선택한 behavior를 실제로 움직일 수 있는 trajectory로 바꿉니다. 충돌 회피만 보는 것이 아니라 차량의 steering·acceleration 제약, 승차감, 목표 진행도도 함께 봐야 합니다. Control은 이 trajectory를 차량이 따라가게 합니다.

Lecture 17의 세 단계 구조는 중간 판단을 확인하기 쉽지만, 모듈마다 별도 목표와 계산 시간이 필요하고 앞 단계 오류가 뒤로 전달됩니다. Lecture 18은 이 문제를 줄이려는 end-to-end 방식과 open-loop·closed-loop 학습을 비교합니다.

## 4. Modular, End-to-End, Open-Loop, Closed-Loop

**Modular pipeline**은 perception, prediction, planning, control을 나눕니다. 중간 결과를 조사하기 쉽지만, 앞 단계의 error·latency·uncertainty가 뒤로 전달됩니다.

**End-to-end model**은 센서 입력에서 command 또는 trajectory까지 하나의 학습 목표로 연결합니다. 이는 모든 중간 표현이 사라지거나 모든 가중치를 한꺼번에 학습한다는 뜻은 아닙니다.

**Open-loop learning**은 기록된 전문가 상태와 행동을 학습합니다. 학습이 쉽지만 모델의 작은 실수가 다음 입력을 바꾸는 상황을 데이터에서 보지 못할 수 있습니다. **Closed-loop learning**은 행동이 다음 상태를 바꾸고, 그 결과가 다시 입력으로 돌아옵니다. Distribution shift를 직접 다룰 수 있지만 실제 도로에서 위험한 exploration을 하기 어렵습니다.

<figure class="study-source-figure" id="final-review-closed-loop">
  <a href="{{ "/assets/images/study/autonomous-driving/lecture-18/p28-closed-loop-rl.jpg" | relative_url }}"><img src="{{ "/assets/images/study/autonomous-driving/lecture-18/p28-closed-loop-rl.jpg" | relative_url }}" alt="Model의 action이 environment를 바꾸고 observation과 reward가 다시 model로 돌아오는 closed-loop reinforcement learning 강의 슬라이드" loading="lazy"></a>
  <figcaption>Source: <a href="{{ "/assets/pdfs/study/autonomous-driving/lecture-18-planning-control-02.pdf#page=28" | relative_url }}">Lecture 18, p. 28</a>. Model의 action이 environment를 바꾸고, 바뀐 상태의 observation과 reward가 다시 model로 돌아오는 원을 따라 읽습니다.</figcaption>
</figure>

Actor–critic에서는 actor가 행동을 만들고 critic이 state–action의 장기 return을 평가합니다. Reward가 잘못 정의되면 높은 return이 곧 안전한 운전을 뜻하지 않을 수 있습니다.

End-to-end model이 command만 바로 내면 빠르게 연결할 수 있지만, 무엇을 보고 그 결정을 했는지 조사하기 어렵습니다. Lecture 19의 Neural Motion Planner는 주변 actor의 box와 cost volume을 중간 출력으로 함께 보여 이 판단 근거를 확인하려고 합니다.

## 5. Neural Motion Planner: 예측과 계획을 비용으로 연결합니다

Neural Motion Planner는 여러 LiDAR sweep과 HD map을 BEV grid에서 처리합니다.

- **Perception head:** 주변 actor의 현재·미래 box를 예측합니다.
- **Cost volume head:** 미래 시각과 위치마다 ego vehicle이 지나갈 비용을 예측합니다.

<figure class="study-source-figure" id="final-review-neural-motion-planner">
  <a href="{{ "/assets/images/study/autonomous-driving/lecture-19/p14-neural-motion-planner.png" | relative_url }}"><img src="{{ "/assets/images/study/autonomous-driving/lecture-19/p14-neural-motion-planner.png" | relative_url }}" alt="LiDAR와 HD map을 받은 Neural Motion Planner가 미래 actor box와 시공간 cost volume 및 ego trajectory를 함께 출력하는 강의 슬라이드" loading="lazy"></a>
  <figcaption>Source: <a href="{{ "/assets/pdfs/study/autonomous-driving/lecture-19-planning-control-03.pdf#page=14" | relative_url }}">Lecture 19, p. 14</a>. 공식 강의의 핵심 구조는 detection·prediction용 미래 box와 planning용 cost volume을 같은 입력에서 함께 만드는 것입니다.</figcaption>
</figure>

<figure class="study-source-figure" id="final-review-lidar-bev-lab">
  <a href="{{ "/assets/images/study/autonomous-driving/source-captures/adc-assignment3-kitti-bev.png" | relative_url }}"><img src="{{ "/assets/images/study/autonomous-driving/source-captures/adc-assignment3-kitti-bev.png" | relative_url }}" alt="LiDAR 원점을 기준으로 전방 x와 좌측 y 위치를 나타내고 높이 z를 색으로 표시한 KITTI BEV 실습 출력" loading="lazy"></a>
  <figcaption>Lab connection — source: <a href="{{ "/assets/notebooks/study/autonomous-driving/assignment-03-lidar-3d-object-detection.ipynb" | relative_url }}">Assignment 3 notebook, cell 12 (0-based), saved output</a>. 빨간 삼각형에서 시작해 가로축 전방 x, 세로축 좌측 y, 점 색의 높이 z를 읽습니다. 초록 box는 GT이므로 model prediction으로 읽지 않습니다.</figcaption>
</figure>

실습의 한 frame BEV는 LiDAR 입력의 좌표와 희소성을 확인하는 그림입니다. Neural Motion Planner는 여기에 10개 sweep의 시간 정보와 HD map channel을 더합니다. 전체 network와 cost volume의 원본 구조는 <a href="https://openaccess.thecvf.com/content_CVPR_2019/papers/Zeng_End-To-End_Interpretable_Neural_Motion_Planner_CVPR_2019_paper.pdf#page=2" target="_blank" rel="noopener">CVPR 2019 paper, Figure 1</a>에서 확인할 수 있습니다.

각 미래 시각에서 cost가 가장 낮은 pixel만 이어 붙이면 차량이 갑자기 방향을 바꾸는 경로가 될 수 있습니다. 그래서 steering과 acceleration 조건을 사용해 **실행 가능한 trajectory 후보를 먼저 만들고**, 각 후보가 지나가는 위치의 cost를 시간축으로 합산합니다.

정답 cost volume은 없습니다. 학습에서는 human trajectory의 cost가 sampled negative trajectory보다 충분히 낮아지게 max-margin loss를 사용합니다. 후보 집합과 cost가 잘못되면 낮은 비용의 경로도 위험할 수 있습니다.

해석 가능한 중간 출력에는 더 많은 label이 필요하고, 드문 상황에서는 cost와 box 자체가 틀릴 수 있습니다. Lecture 20은 먼저 L2·collision·lane violation으로 결과를 나누어 평가한 뒤, 일반 지식과 reasoning을 활용하려는 language-guided planning을 소개합니다.

## 6. Language-Guided Planning과 평가지표

GPT-Driver는 주변 객체, 주행 목표, 예상 움직임을 글로 받고 reasoning과 trajectory 좌표를 출력합니다. 중간 판단을 읽을 수 있지만 설명이 그럴듯하다는 사실만으로 안전을 보장하지 않습니다.

LMDrive는 camera·LiDAR 특징과 navigation instruction을 함께 사용합니다. Instruction은 **어디로 갈지**, 센서는 **지금 갈 수 있는지** 알려 줍니다. Q-Former나 adapter는 sensor feature를 language model이 사용할 표현으로 연결합니다.

<figure class="study-source-figure" id="final-review-lmdrive-architecture">
  <a href="{{ "/assets/images/study/autonomous-driving/lecture-20/p37-lmdrive-architecture.png" | relative_url }}"><img src="{{ "/assets/images/study/autonomous-driving/lecture-20/p37-lmdrive-architecture.png" | relative_url }}" alt="여러 시각의 camera와 LiDAR 특징 및 navigation instruction을 Q-Former와 adapter로 language model에 넣어 control signal을 출력하는 LMDrive 강의 슬라이드" loading="lazy"></a>
  <figcaption>Source: <a href="{{ "/assets/pdfs/study/autonomous-driving/lecture-20-planning-control-04.pdf#page=37" | relative_url }}">Lecture 20, p. 37</a>. 아래에서 multi-view sensor와 instruction을 각각 token으로 만들고, 가운데 language model을 거쳐 위쪽 control signal과 instruction 완료 여부를 출력합니다.</figcaption>
</figure>

원본 구조도는 <a href="https://openaccess.thecvf.com/content/CVPR2024/papers/Shao_LMDrive_Closed-Loop_End-to-End_Driving_with_Large_Language_Models_CVPR_2024_paper.pdf#page=5" target="_blank" rel="noopener">LMDrive paper, Figure 4</a>에서 확인할 수 있습니다. 왼쪽의 multi-view camera·LiDAR encoder에서 visual token을 만들고, 가운데 Q-Former와 adapter를 거쳐 오른쪽 language model이 instruction과 history를 함께 읽는 순서입니다.

운전자 trajectory와의 L2 distance는 imitation 정도를 봅니다. Collision rate와 lane violation rate는 안전과 규칙 준수를 봅니다. 운전자와 조금 달라도 충돌이 적을 수 있으므로 한 지표만으로 모델을 평가하면 안 됩니다. 녹화된 장면에서 평가한 충돌률은 행동이 다음 장면을 바꾸는 완전한 closed-loop 결과와도 다릅니다.

Lecture 20의 metric과 language model만으로는 드문 사고 장면을 충분히 수집하거나, 모델 행동이 다음 장면을 바꾸는 과정을 반복하기 어렵습니다. Lecture 21은 이 데이터·closed-loop 문제를 안전하게 실험하기 위해 simulation과 world model로 이어집니다.

## 7. Simulation: 위험한 다음 상태를 안전하게 만듭니다

실제 도로에서는 사고나 드문 edge case를 반복해서 수집하기 어렵습니다. Simulation은 차량의 행동을 다음 상태와 센서 관측으로 바꾸므로 closed-loop 학습과 평가에 사용할 수 있습니다.

<figure class="study-source-figure" id="final-review-simulation-edge-cases">
  <a href="{{ "/assets/images/study/autonomous-driving/lecture-21/p16-simulation-edge-cases.png" | relative_url }}"><img src="{{ "/assets/images/study/autonomous-driving/lecture-21/p16-simulation-edge-cases.png" | relative_url }}" alt="실제 도로에서 사고 edge case를 모으기 어렵기 때문에 simulation을 도입한다는 동기와 충돌 장면 예시를 보여 주는 강의 슬라이드" loading="lazy"></a>
  <figcaption>Source: <a href="{{ "/assets/pdfs/study/autonomous-driving/lecture-21-simulation.pdf#page=16" | relative_url }}">Lecture 21, p. 16</a>. Open-loop 데이터와 실제 도로 closed-loop 시행착오 모두 드문 사고 상황을 충분히 반복하기 어려워 simulation이 필요합니다.</figcaption>
</figure>

| 방식 | 다음 장면을 만드는 원리 | 장점 | 확인할 한계 |
|---|---|---|---|
| CARLA 같은 물리 기반 방식 | 사람이 구현한 도로·물리·센서 규칙 | 내부 상태와 정답을 얻기 쉽고 조건을 반복 가능 | 구현 비용, 현실과 다른 rendering·physics |
| Diffusion world model | 주행 데이터에서 noise 제거와 장면 변화를 학습 | 복잡한 영상을 데이터에서 생성 | 물리적 타당성, 긴 시간 일관성, 데이터 편향 |

Epona는 초기 주행 frame을 조건으로 미래 영상을 생성하는 diffusion world model입니다. 생성 영상이 자연스럽게 보여도 차량 운동과 안전 규칙이 정확하다는 보장은 없습니다. Sim-to-real 검증이 별도로 필요합니다.

<figure class="study-source-figure" id="final-review-diffusion-process">
  <a href="{{ "/assets/images/study/autonomous-driving/lecture-21/p24-diffusion-process.png" | relative_url }}"><img src="{{ "/assets/images/study/autonomous-driving/lecture-21/p24-diffusion-process.png" | relative_url }}" alt="깨끗한 이미지에 노이즈를 더하는 forward process와 U-Net으로 노이즈를 반복 제거하는 reverse diffusion process를 비교한 강의 슬라이드" loading="lazy"></a>
  <figcaption>Source: <a href="{{ "/assets/pdfs/study/autonomous-driving/lecture-21-simulation.pdf#page=24" | relative_url }}">Lecture 21, p. 24</a>. 위쪽은 학습용 forward noising, 아래쪽은 생성용 reverse denoising입니다. 주행 world model은 이 복원 과정에 과거 frame과 trajectory 조건을 더합니다.</figcaption>
</figure>

Epona의 공개 원본 개요는 <a href="https://arxiv.org/abs/2506.24113" target="_blank" rel="noopener">official paper, Figure 1</a>에서 확인할 수 있습니다. A–D 패널은 장기 미래 장면 생성, trajectory 조건 제어, 교통 지식, motion planning을 각각 보여 주므로 영상 품질과 planner 성능을 같은 주장으로 합치지 않습니다.

## 마지막 핵심 정리: 한 교차로에서 각 단계가 내리는 판단

교차로에서 앞 차량이 감속하고 보행자가 진입하는 상황을 생각해 보겠습니다.

1. Tracker가 앞 차량과 보행자의 ID를 유지합니다.
2. Predictor가 앞 차량의 정지·진행과 보행자의 횡단 후보를 만듭니다.
3. Behavior planner가 감속 또는 정지 행동을 고릅니다.
4. Motion planner가 충돌을 피하고 차량 제약을 만족하는 trajectory 후보를 비교합니다.
5. Controller가 steering과 brake command를 계산합니다.
6. Simulator 또는 실제 차량의 다음 관측에서 결과를 확인합니다.

앞 차량의 ID가 바뀌면 prediction history가 끊깁니다. 미래 후보가 하나뿐이면 횡단 가능성을 놓칠 수 있습니다. Planning cost가 imitation에만 치우치면 보행자보다 운전자 경로 복사를 우선할 수 있습니다. 각 단계의 평가지표와 실패 원인을 따로 확인해야 하는 이유입니다.

## 시험 직전 체크

- Detection과 tracking, prediction과 planning의 출력 차이를 말할 수 있습니까?
- Hungarian algorithm이 개별 최근접 선택보다 필요한 이유를 설명할 수 있습니까?
- Kalman filter, SORT, DeepSORT의 포함 관계를 설명할 수 있습니까?
- ADE와 FDE를 계산하고 서로 다른 실패를 설명할 수 있습니까?
- Route, path, trajectory, command를 구분할 수 있습니까?
- Open-loop와 closed-loop의 데이터 흐름을 그릴 수 있습니까?
- Cost volume에서 feasible trajectory를 먼저 만드는 이유를 설명할 수 있습니까?
- L2, collision rate, lane violation rate가 답하는 질문을 구분할 수 있습니까?
- 물리 기반 simulation과 diffusion world model의 장단점을 비교할 수 있습니까?

<details markdown="block">
<summary markdown="span">Review Answers: Final checklist</summary>

1. Detection은 한 frame의 객체를 찾고 tracking은 같은 객체의 ID를 시간축으로 유지합니다. Prediction은 다른 actor의 미래 후보를 만들고 planning은 ego vehicle의 trajectory를 선택합니다.
2. 개별 최근접 선택은 여러 track이 같은 detection을 고를 수 있습니다. Hungarian algorithm은 전체 비용합을 비교하면서 일대일 배정을 찾습니다.
3. Kalman filter는 상태를 예측·보정하는 추정기입니다. SORT는 이 예측을 detection과 배정·track 관리에 연결하고, DeepSORT는 appearance matching과 cascade를 더합니다.
4. ADE는 전체 horizon의 평균 위치 오차이고 FDE는 마지막 위치 오차입니다. 마지막 점을 맞혀 FDE가 작아도 중간 경로가 틀리면 ADE는 클 수 있습니다.
5. Route는 도로망의 큰 구간, path는 시간 없는 공간 곡선, trajectory는 시간 정보가 붙은 path, command는 steering·throttle·brake 입력입니다.
6. Open-loop는 기록된 입력과 정답 행동을 비교합니다. Closed-loop는 model action이 다음 상태를 바꾸고 그 관측이 다시 model에 들어옵니다.
7. 시각별 최저 cost 위치는 서로 독립적이어서 차량 동역학을 어길 수 있습니다. Steering·acceleration 조건을 만족하는 후보를 먼저 만든 뒤 경로 전체 cost를 합산해야 합니다.
8. L2는 운전자 trajectory와의 유사도, collision rate는 충돌, lane violation rate는 차선·주행 영역 위반을 봅니다. 한 지표가 다른 두 질문에 답하지 않습니다.
9. 물리 기반 simulation은 상태와 규칙을 명시해 반복하기 쉽지만 현실 차이가 남습니다. Diffusion world model은 데이터의 복잡한 장면을 생성하지만 물리적 타당성과 장기 일관성을 별도로 검증해야 합니다.

</details>

## Source Materials

기말 복습 범위는 **Lecture 12 Object Tracking I부터 Lecture 21 Simulation까지**입니다. eCampus 자료와 녹화는 로그인이 필요합니다.

| 회차 | 주제 | 열 수 있는 자료 |
|---:|---|---|
| 12 | Object Tracking I | [Lecture PDF](/assets/pdfs/study/autonomous-driving/lecture-12-object-tracking-01.pdf) · [Published study note](/study/autonomous-driving/lecture-12-object-tracking-01/) |
| 13 | Object Tracking II | [Lecture PDF](/assets/pdfs/study/autonomous-driving/lecture-13-object-tracking-02.pdf) · [Published study note](/study/autonomous-driving/lecture-13-object-tracking-02/) |
| 14 | Prediction I | [Lecture PDF](/assets/pdfs/study/autonomous-driving/lecture-14-prediction-01.pdf) · [Published study note](/study/autonomous-driving/lecture-14-prediction-01/) |
| 15 | Prediction II | [Lecture PDF](/assets/pdfs/study/autonomous-driving/lecture-15-prediction-02.pdf) · <a href="https://ecampus.kookmin.ac.kr/mod/xncommons/viewer.php?id=1995771" target="_blank" rel="noopener">Official eCampus recording</a> — login required |
| 16 | Prediction III | [Lecture PDF](/assets/pdfs/study/autonomous-driving/lecture-16-prediction-03.pdf) · [Published study note](/study/autonomous-driving/lecture-16-prediction-03/) |
| 17 | Planning and Control I | [Lecture PDF](/assets/pdfs/study/autonomous-driving/lecture-17-planning-control-01.pdf) · [Published study note](/study/autonomous-driving/lecture-17-planning-control-01/) |
| 18 | Planning and Control II | [Lecture PDF](/assets/pdfs/study/autonomous-driving/lecture-18-planning-control-02.pdf) · [Published study note](/study/autonomous-driving/lecture-18-planning-control-02/) |
| 19 | Planning and Control III | [Lecture PDF](/assets/pdfs/study/autonomous-driving/lecture-19-planning-control-03.pdf) · [Published study note](/study/autonomous-driving/lecture-19-planning-control-03/) |
| 20 | Planning and Control IV | [Lecture PDF](/assets/pdfs/study/autonomous-driving/lecture-20-planning-control-04.pdf) · [Published study note](/study/autonomous-driving/lecture-20-planning-control-04/) |
| 21 | Simulation | [Lecture PDF](/assets/pdfs/study/autonomous-driving/lecture-21-simulation.pdf) · <a href="https://ecampus.kookmin.ac.kr/mod/xncommons/viewer.php?id=2012943" target="_blank" rel="noopener">Official eCampus recording</a> — login required |

### Lab and assignment connection

별도 기말 실습·과제 범위는 확인되지 않았습니다. Lab 1–2와 Assignments 1–3은 중간고사 복습 자료입니다. 이 글의 LiDAR BEV 그림은 [Assignment 3: LiDAR 3D Object Detection]({{ "/assignment/autonomous-driving/assignment-03-lidar-3d-object-detection/" | relative_url }})에서 Neural Motion Planner 입력을 읽는 **선행 실습 연결**로만 재사용했으며, 기말 범위를 확장하지 않습니다.
