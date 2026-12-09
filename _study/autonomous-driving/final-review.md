---
layout: default
date: 2026-12-01 22:20:00 +0900
last_modified_at: 2026-12-09 11:40:00 +0900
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

횡단보도 앞에서 앞차가 느려집니다. **추적**은 방금 본 차가 아까 그 차인지, **예측**은 그 차가 멈출지 묻습니다. **계획**은 내 차가 언제 감속할지 정하고, **제어**는 실제로 브레이크를 작동시킵니다. 바뀐 차간거리는 다음 판단의 입력이 됩니다.

> [**Open the Final Quiz**]({{ "/study/autonomous-driving/final-quiz/" | relative_url }})

## 전체 흐름

| 단계 | 입력 | 핵심 출력 | 가장 먼저 확인할 실패 |
|---|---|---|---|
| 추적(Tracking) | 매 화면에서 검출한 물체 | 같은 물체를 이은 이동 기록 | 가려졌다 나타난 차의 ID가 바뀌었는가? |
| 예측(Prediction) | 이동 기록, 차선, 주변 차량 | 가능한 미래 궤적들 | 직진과 좌회전을 평균 내서 존재하지 않는 경로를 만들었는가? |
| 계획(Planning) | 목적지, 주변 예측, 차량 제약 | 내 차가 시간별로 도달할 위치 | 충돌은 피하지만 실제로 돌 수 없는 경로인가? |
| 제어(Control) | 주어진 궤적, 현재 차량 상태 | 조향·가속·제동 명령 | 계획을 제때 따라가는가? |
| 시뮬레이션(Simulation) | 현재 상태, 행동, 환경 | 다음 상태와 센서 관측 | 모의 환경에서만 잘 달리는가? |


## 다섯 단계의 핵심 동작

### 1. Tracking: 같은 객체를 이어 붙입니다

검출기는 한 화면에서 물체를 사각형으로 표시하지만, 다음 화면의 사각형이 같은 차인지는 모릅니다. **칼만 필터**가 직전 위치와 속도로 다음 위치를 예상하면, **헝가리안 알고리즘**은 예측과 검출 사이의 전체 비용이 가장 작도록 일대일로 짝짓습니다. SORT는 위치 예측과 상자의 겹침을 쓰고, DeepSORT는 비슷한 위치에서 두 차가 교차할 때 외형도 비교합니다.


$$
\mathrm{MOTA}=1-\frac{\sum_t(FN_t+FP_t+IDSW_t)}{\sum_t GT_t}
$$

$$t$$는 화면 번호입니다. 분자는 그 화면에서 놓친 물체($$FN_t$$), 잘못 검출한 물체($$FP_t$$), 잘못 바뀐 ID($$IDSW_t$$)의 수를 모두 더합니다. 분모는 실제 물체 수($$GT_t$$)의 화면별 합입니다. 물체가 총 100번 등장하고 오류가 각각 5, 3, 2번이면 MOTA는 $$1-10/100=0.9$$입니다. 같은 차를 잘 따라갔는지 보는 지표이지, 위치가 몇 m 어긋났는지를 재는 식은 아닙니다.

<details markdown="block">
<summary>헝가리안 배정과 SORT의 추적 과정</summary>

#### Object Tracking: 검출을 시간축으로 연결합니다

Object detection은 현재 frame의 box를 찾습니다. Object tracking은 다음 frame의 box가 이전의 어느 객체인지 연결해 같은 ID를 유지합니다. 이를 **data association**이라고 합니다.

이전 track $i$와 현재 detection $j$의 연결 비용을 $C_{ij}$라고 하겠습니다. 중심점 거리, IoU, motion prediction, appearance feature 등을 비용에 사용할 수 있습니다. 각 track이 가장 가까운 detection을 따로 고르면 한 detection에 여러 ID가 몰릴 수 있습니다. Hungarian algorithm은 **행과 열을 한 번씩만 선택하면서 전체 비용합이 최소인 배정**을 찾습니다.

검출 수와 track 수가 다르면 dummy 행이나 열로 정사각 행렬을 만들 수 있습니다. Dummy는 계산 형태를 맞출 뿐입니다. 새 track 생성, 가림 유지, 연결 거절은 threshold와 track lifecycle 규칙이 따로 결정합니다.

Lecture 12의 Hungarian algorithm은 일대일 배정을 해결하지만, 검출 box가 흔들리거나 잠시 가려지면 거리만으로 연결하기 어렵습니다. 그래서 Lecture 13은 이전 움직임으로 현재 위치를 먼저 예측하는 Kalman filter와, 이를 배정 과정에 묶은 SORT·DeepSORT로 이어집니다.

<figure class="study-source-figure" id="final-review-data-association">
  <a href="{{ "/assets/images/study/autonomous-driving/source-captures/adc-12-p16.png" | relative_url }}"><img src="{{ "/assets/images/study/autonomous-driving/source-captures/adc-12-p16.png" | relative_url }}" alt="이전 frame의 두 track과 현재 frame의 두 detection 사이 가능한 연결 네 개와 거리 비용을 나타낸 이분 그래프" loading="lazy"></a>
  <figcaption>Source: <a href="{{ "/assets/pdfs/study/autonomous-driving/lecture-12-object-tracking-01.pdf#page=16" | relative_url }}">Lecture 12, p. 16</a>. 왼쪽 track과 오른쪽 detection 사이 모든 후보를 비용과 함께 만든 뒤, 한 행과 한 열을 한 번씩 쓰는 전체 배정을 고릅니다.</figcaption>
</figure>

#### Kalman filter, SORT, DeepSORT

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

</details>

### 2. Prediction: 여러 미래를 남깁니다

교차로에서 앞차는 직진할 수도, 좌회전할 수도 있습니다. 두 경로의 평균은 인도 위를 지날 수 있으므로 여러 후보를 남깁니다. 래스터 방식은 차선과 이동 기록을 격자 그림으로 바꾸고, VectorNet은 선분을 이은 형태로 보존합니다. TNT는 **도착점 후보를 먼저 고르고**, 각 도착점까지의 궤적을 만든 뒤 경로 전체에 다시 점수를 매깁니다.


$$
\mathrm{ADE}=\frac{1}{H}\sum_{t=1}^{H}\lVert\hat{\mathbf p}_t-\mathbf p_t\rVert_2,
\qquad
\mathrm{FDE}=\lVert\hat{\mathbf p}_H-\mathbf p_H\rVert_2
$$

$$H$$번 예측할 때 $$\hat{\mathbf p}_t$$는 시각 $$t$$에 예상한 위치, $$\mathbf p_t$$는 실제 위치입니다. 두 점 사이 거리를 매번 재서 **평균**을 내면 ADE, **마지막 값**만 쓰면 FDE입니다. 오차가 차례로 2 m, 1 m, 0 m라면 ADE는 1 m, FDE는 0 m입니다. 도착점은 맞혔지만 중간 경로는 달랐습니다.

<details markdown="block">
<summary>VectorNet과 TNT가 도착점·경로를 고르는 과정</summary>

#### Motion Prediction: 하나가 아닌 여러 미래를 다룹니다

Tracking은 과거에서 현재까지의 궤적을 줍니다. Prediction은 이 궤적, 주변 actor, lane과 map을 사용해 미래 위치를 예측합니다. 같은 차량도 직진, 좌회전, 감속처럼 여러 의도를 가질 수 있으므로 단일 평균 경로만 내면 실제로는 불가능한 중간 경로가 생길 수 있습니다.

#### Raster와 vector 표현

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

#### TNT가 가능한 미래를 줄이는 순서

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

</details>

### 3. Planning: 내 차가 실제로 달릴 궤적을 고릅니다

경로(path)가 ‘어디로’ 달릴지 그린 선이라면, 궤적(trajectory)은 ‘언제’ 각 위치를 지날지까지 정합니다. Neural Motion Planner는 위치와 시각마다 비용을 매깁니다. 실제 조향·가속 범위 안에서 만든 궤적마다 그 위의 비용을 더해, 총비용이 낮은 궤적을 고릅니다.

각 시각에서 가장 싼 칸만 고르면 차가 한순간에 옆 차선으로 튀는 결과가 나올 수 있습니다. **먼저 실행 가능한 궤적을 만들고 그다음 비용을 비교하는** 이유입니다.

$$
\mathcal L=\max\bigl(0,\;m+C(\tau_h)-C(\tau_n)\bigr)
$$

이 식은 학습 때 **운전자 궤적 하나와 대안 하나**를 비교합니다. $$C(\tau_h)$$는 운전자 궤적의 비용, $$C(\tau_n)$$은 대안의 비용, $$m$$은 둘 사이에 원하는 최소 차이입니다. 비용이 각각 2와 2.5이고 $$m=1$$이라면 차이는 0.5뿐이므로 손실 $$\mathcal L$$은 0.5입니다. 대안의 비용이 3 이상이면 필요한 차이를 채웠으므로 손실은 0입니다. 대안이라는 이유만으로 실제 주행이 불가능하다는 뜻은 아닙니다.

### 4. Control과 평가: 계획을 실행하고 결과를 다시 봅니다

제어기는 현재 차의 상태와 목표 궤적을 비교해 핸들·가속·브레이크 명령을 냅니다. **개루프(open-loop)**에서는 내가 늦게 제동해도 다음 입력은 이미 녹화된 화면입니다. **폐루프(closed-loop)**에서는 늦은 제동으로 차간거리가 줄고 그 결과가 다음 화면에 나타납니다. 운전자 경로와의 거리, 충돌률, 차선 이탈률을 따로 보는 이유입니다.

<details markdown="block">
<summary>비용 지도와 언어 지시가 주행 결정에 쓰이는 과정</summary>

#### Planning과 Control: 경로를 실제 차량 입력으로 바꿉니다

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

Route planning은 도로망을 weighted directed graph로 보고 Dijkstra나 A*로 경로를 찾을 수 있습니다. A*는 현재까지의 비용 $g$와 남은 비용 추정 $h$를 합친 $f=g+h$로 탐색 순서를 정합니다. Behavior planning의 FSM은 전환 조건을 읽기 쉽지만, 정의하지 않은 상태와 guard 충돌을 자동으로 없애지 않습니다.

Motion planning은 선택한 behavior를 실제로 움직일 수 있는 trajectory로 바꿉니다. 충돌 회피만 보는 것이 아니라 차량의 steering·acceleration 제약, 승차감, 목표 진행도도 함께 봐야 합니다. Control은 이 trajectory를 차량이 따라가게 합니다.

#### Modular, End-to-End, Open-Loop, Closed-Loop

**Modular pipeline**은 perception, prediction, planning, control을 나눕니다. 중간 결과를 조사하기 쉽지만, 앞 단계의 error·latency·uncertainty가 뒤로 전달됩니다.

**End-to-end model**은 센서 입력에서 command 또는 trajectory까지 하나의 학습 목표로 연결합니다. 이는 모든 중간 표현이 사라지거나 모든 가중치를 한꺼번에 학습한다는 뜻은 아닙니다.

**Open-loop learning**은 기록된 전문가 상태와 행동을 학습합니다. 학습이 쉽지만 모델의 작은 실수가 다음 입력을 바꾸는 상황을 데이터에서 보지 못할 수 있습니다. **Closed-loop learning**은 행동이 다음 상태를 바꾸고, 그 결과가 다시 입력으로 돌아옵니다. Distribution shift를 직접 다룰 수 있지만 실제 도로에서 위험한 exploration을 하기 어렵습니다.

<figure class="study-source-figure" id="final-review-closed-loop">
  <a href="{{ "/assets/images/study/autonomous-driving/lecture-18/p28-closed-loop-rl.jpg" | relative_url }}"><img src="{{ "/assets/images/study/autonomous-driving/lecture-18/p28-closed-loop-rl.jpg" | relative_url }}" alt="Model의 action이 environment를 바꾸고 observation과 reward가 다시 model로 돌아오는 closed-loop reinforcement learning 강의 슬라이드" loading="lazy"></a>
  <figcaption>Source: <a href="{{ "/assets/pdfs/study/autonomous-driving/lecture-18-planning-control-02.pdf#page=28" | relative_url }}">Lecture 18, p. 28</a>. Model의 action이 environment를 바꾸고, 바뀐 상태의 observation과 reward가 다시 model로 돌아오는 원을 따라 읽습니다.</figcaption>
</figure>

Actor–critic에서는 actor가 행동을 만들고 critic이 state–action의 장기 return을 평가합니다. Reward가 잘못 정의되면 높은 return이 곧 안전한 운전을 뜻하지 않을 수 있습니다.

#### Neural Motion Planner: 예측과 계획을 비용으로 연결합니다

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

#### Language-Guided Planning과 평가지표

GPT-Driver는 주변 객체, 주행 목표, 예상 움직임을 글로 받고 reasoning과 trajectory 좌표를 출력합니다. 중간 판단을 읽을 수 있지만 설명이 그럴듯하다는 사실만으로 안전을 보장하지 않습니다.

LMDrive는 camera·LiDAR 특징과 navigation instruction을 함께 사용합니다. Instruction은 **어디로 갈지**, 센서는 **지금 갈 수 있는지** 알려 줍니다. Q-Former나 adapter는 sensor feature를 language model이 사용할 표현으로 연결합니다.

<figure class="study-source-figure" id="final-review-lmdrive-architecture">
  <a href="{{ "/assets/images/study/autonomous-driving/lecture-20/p37-lmdrive-architecture.png" | relative_url }}"><img src="{{ "/assets/images/study/autonomous-driving/lecture-20/p37-lmdrive-architecture.png" | relative_url }}" alt="여러 시각의 camera와 LiDAR 특징 및 navigation instruction을 Q-Former와 adapter로 language model에 넣어 control signal을 출력하는 LMDrive 강의 슬라이드" loading="lazy"></a>
  <figcaption>Source: <a href="{{ "/assets/pdfs/study/autonomous-driving/lecture-20-planning-control-04.pdf#page=37" | relative_url }}">Lecture 20, p. 37</a>. 아래에서 multi-view sensor와 instruction을 각각 token으로 만들고, 가운데 language model을 거쳐 위쪽 control signal과 instruction 완료 여부를 출력합니다.</figcaption>
</figure>

원본 구조도는 <a href="https://openaccess.thecvf.com/content/CVPR2024/papers/Shao_LMDrive_Closed-Loop_End-to-End_Driving_with_Large_Language_Models_CVPR_2024_paper.pdf#page=5" target="_blank" rel="noopener">LMDrive paper, Figure 4</a>에서 확인할 수 있습니다. 왼쪽의 multi-view camera·LiDAR encoder에서 visual token을 만들고, 가운데 Q-Former와 adapter를 거쳐 오른쪽 language model이 instruction과 history를 함께 읽는 순서입니다.

운전자 trajectory와의 L2 distance는 imitation 정도를 봅니다. Collision rate와 lane violation rate는 안전과 규칙 준수를 봅니다. 운전자와 조금 달라도 충돌이 적을 수 있으므로 한 지표만으로 모델을 평가하면 안 됩니다. 녹화된 장면에서 평가한 충돌률은 행동이 다음 장면을 바꾸는 완전한 closed-loop 결과와도 다릅니다.

</details>

### 5. Simulation: 행동 뒤의 장면을 만듭니다

물리 기반 시뮬레이터는 도로·차량·센서의 규칙으로 다음 상태를 계산합니다. 반면 확산 기반 세계 모델은 과거 화면과 내 차의 움직임을 조건으로 잡음에서 다음 장면을 생성합니다. 드문 사고 상황도 반복해 볼 수 있지만 영상이 자연스럽다는 것만으로 제동거리나 충돌 결과까지 정확하다고 볼 수는 없습니다.


<details markdown="block">
<summary>물리 시뮬레이터와 확산 모델의 차이</summary>

#### Simulation: 위험한 다음 상태를 안전하게 만듭니다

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

</details>

## Source Materials

기말 복습 범위는 **Lecture 12 Object Tracking I부터 Lecture 21 Simulation까지**입니다.

- Lecture 12: [Lecture PDF](/assets/pdfs/study/autonomous-driving/lecture-12-object-tracking-01.pdf) · [Object Tracking I study note](/study/autonomous-driving/lecture-12-object-tracking-01/)
- Lecture 13: [Lecture PDF](/assets/pdfs/study/autonomous-driving/lecture-13-object-tracking-02.pdf) · [Object Tracking II study note](/study/autonomous-driving/lecture-13-object-tracking-02/)
- Lecture 14: [Lecture PDF](/assets/pdfs/study/autonomous-driving/lecture-14-prediction-01.pdf) · [Prediction I study note](/study/autonomous-driving/lecture-14-prediction-01/)
- Lecture 15: [Lecture PDF](/assets/pdfs/study/autonomous-driving/lecture-15-prediction-02.pdf) · Prediction II
- Lecture 16: [Lecture PDF](/assets/pdfs/study/autonomous-driving/lecture-16-prediction-03.pdf) · [Prediction III study note](/study/autonomous-driving/lecture-16-prediction-03/)
- Lecture 17: [Lecture PDF](/assets/pdfs/study/autonomous-driving/lecture-17-planning-control-01.pdf) · [Planning and Control I study note](/study/autonomous-driving/lecture-17-planning-control-01/)
- Lecture 18: [Lecture PDF](/assets/pdfs/study/autonomous-driving/lecture-18-planning-control-02.pdf) · [Planning and Control II study note](/study/autonomous-driving/lecture-18-planning-control-02/)
- Lecture 19: [Lecture PDF](/assets/pdfs/study/autonomous-driving/lecture-19-planning-control-03.pdf) · [Planning and Control III study note](/study/autonomous-driving/lecture-19-planning-control-03/)
- Lecture 20: [Lecture PDF](/assets/pdfs/study/autonomous-driving/lecture-20-planning-control-04.pdf) · [Planning and Control IV study note](/study/autonomous-driving/lecture-20-planning-control-04/)
- Lecture 21: [Lecture PDF](/assets/pdfs/study/autonomous-driving/lecture-21-simulation.pdf) · Simulation

### Lab and assignment connection

별도 기말 실습·과제 범위는 확인되지 않았습니다. Lab 1–2와 Assignments 1–3은 중간고사 복습 자료입니다. 이 글의 LiDAR BEV 그림은 [Assignment 3: LiDAR 3D Object Detection]({{ "/assignment/autonomous-driving/assignment-03-lidar-3d-object-detection/" | relative_url }})에서 Neural Motion Planner 입력을 읽는 **선행 실습 연결**로만 재사용했으며, 기말 범위를 확장하지 않습니다.
