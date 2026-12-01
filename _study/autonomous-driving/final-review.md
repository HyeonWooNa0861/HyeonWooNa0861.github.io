---
layout: default
date: 2026-12-01 22:20:00 +0900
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

> **핵심:** 기말 범위는 **Lecture 12 Object Tracking부터 Lecture 21 Simulation까지**입니다. 흐름은 현재 객체를 시간축으로 연결하고, 미래 움직임을 여러 후보로 예측하고, 실행 가능한 ego trajectory를 선택하고, control로 실행한 뒤, closed-loop 환경에서 결과를 다시 관찰하는 과정입니다.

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

### Kalman filter, SORT, DeepSORT

| 방법 | 맡는 일 | 추가 단서 | 남는 한계 |
|---|---|---|---|
| Kalman filter | 이전 상태에서 현재 위치와 속도를 추정 | motion model과 measurement | 비선형 운동, 긴 가림, 잘못된 noise 가정 |
| SORT | Kalman prediction과 Hungarian association을 연결 | motion과 box overlap | 객체가 교차하면 ID switch 가능 |
| DeepSORT | SORT에 appearance feature와 matching cascade 추가 | motion과 appearance | domain shift와 외형 유사성에 영향 |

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

Route planning은 도로망을 weighted directed graph로 보고 Dijkstra나 A*로 경로를 찾을 수 있습니다. A*는 현재까지의 비용 $$g$$와 남은 비용 추정 $$h$$를 합친 $$f=g+h$$로 탐색 순서를 정합니다. Behavior planning의 FSM은 전환 조건을 읽기 쉽지만, 정의하지 않은 상태와 guard 충돌을 자동으로 없애지 않습니다.

Motion planning은 선택한 behavior를 실제로 움직일 수 있는 trajectory로 바꿉니다. 충돌 회피만 보는 것이 아니라 차량의 steering·acceleration 제약, 승차감, 목표 진행도도 함께 봐야 합니다. Control은 이 trajectory를 차량이 따라가게 합니다.

Lecture 17의 세 단계 구조는 중간 판단을 확인하기 쉽지만, 모듈마다 별도 목표와 계산 시간이 필요하고 앞 단계 오류가 뒤로 전달됩니다. Lecture 18은 이 문제를 줄이려는 end-to-end 방식과 open-loop·closed-loop 학습을 비교합니다.

## 4. Modular, End-to-End, Open-Loop, Closed-Loop

**Modular pipeline**은 perception, prediction, planning, control을 나눕니다. 중간 결과를 조사하기 쉽지만, 앞 단계의 error·latency·uncertainty가 뒤로 전달됩니다.

**End-to-end model**은 센서 입력에서 command 또는 trajectory까지 하나의 학습 목표로 연결합니다. 이는 모든 중간 표현이 사라지거나 모든 가중치를 한꺼번에 학습한다는 뜻은 아닙니다.

**Open-loop learning**은 기록된 전문가 상태와 행동을 학습합니다. 학습이 쉽지만 모델의 작은 실수가 다음 입력을 바꾸는 상황을 데이터에서 보지 못할 수 있습니다. **Closed-loop learning**은 행동이 다음 상태를 바꾸고, 그 결과가 다시 입력으로 돌아옵니다. Distribution shift를 직접 다룰 수 있지만 실제 도로에서 위험한 exploration을 하기 어렵습니다.

Actor–critic에서는 actor가 행동을 만들고 critic이 state–action의 장기 return을 평가합니다. Reward가 잘못 정의되면 높은 return이 곧 안전한 운전을 뜻하지 않을 수 있습니다.

End-to-end model이 command만 바로 내면 빠르게 연결할 수 있지만, 무엇을 보고 그 결정을 했는지 조사하기 어렵습니다. Lecture 19의 Neural Motion Planner는 주변 actor의 box와 cost volume을 중간 출력으로 함께 보여 이 판단 근거를 확인하려고 합니다.

## 5. Neural Motion Planner: 예측과 계획을 비용으로 연결합니다

Neural Motion Planner는 여러 LiDAR sweep과 HD map을 BEV grid에서 처리합니다.

- **Perception head:** 주변 actor의 현재·미래 box를 예측합니다.
- **Cost volume head:** 미래 시각과 위치마다 ego vehicle이 지나갈 비용을 예측합니다.

각 미래 시각에서 cost가 가장 낮은 pixel만 이어 붙이면 차량이 갑자기 방향을 바꾸는 경로가 될 수 있습니다. 그래서 steering과 acceleration 조건을 사용해 **실행 가능한 trajectory 후보를 먼저 만들고**, 각 후보가 지나가는 위치의 cost를 시간축으로 합산합니다.

정답 cost volume은 없습니다. 학습에서는 human trajectory의 cost가 sampled negative trajectory보다 충분히 낮아지게 max-margin loss를 사용합니다. 후보 집합과 cost가 잘못되면 낮은 비용의 경로도 위험할 수 있습니다.

해석 가능한 중간 출력에는 더 많은 label이 필요하고, 드문 상황에서는 cost와 box 자체가 틀릴 수 있습니다. Lecture 20은 먼저 L2·collision·lane violation으로 결과를 나누어 평가한 뒤, 일반 지식과 reasoning을 활용하려는 language-guided planning을 소개합니다.

## 6. Language-Guided Planning과 평가지표

GPT-Driver는 주변 객체, 주행 목표, 예상 움직임을 글로 받고 reasoning과 trajectory 좌표를 출력합니다. 중간 판단을 읽을 수 있지만 설명이 그럴듯하다는 사실만으로 안전을 보장하지 않습니다.

LMDrive는 camera·LiDAR 특징과 navigation instruction을 함께 사용합니다. Instruction은 **어디로 갈지**, 센서는 **지금 갈 수 있는지** 알려 줍니다. Q-Former나 adapter는 sensor feature를 language model이 사용할 표현으로 연결합니다.

운전자 trajectory와의 L2 distance는 imitation 정도를 봅니다. Collision rate와 lane violation rate는 안전과 규칙 준수를 봅니다. 운전자와 조금 달라도 충돌이 적을 수 있으므로 한 지표만으로 모델을 평가하면 안 됩니다. 녹화된 장면에서 평가한 충돌률은 행동이 다음 장면을 바꾸는 완전한 closed-loop 결과와도 다릅니다.

Lecture 20의 metric과 language model만으로는 드문 사고 장면을 충분히 수집하거나, 모델 행동이 다음 장면을 바꾸는 과정을 반복하기 어렵습니다. Lecture 21은 이 데이터·closed-loop 문제를 안전하게 실험하기 위해 simulation과 world model로 이어집니다.

## 7. Simulation: 위험한 다음 상태를 안전하게 만듭니다

실제 도로에서는 사고나 드문 edge case를 반복해서 수집하기 어렵습니다. Simulation은 차량의 행동을 다음 상태와 센서 관측으로 바꾸므로 closed-loop 학습과 평가에 사용할 수 있습니다.

| 방식 | 다음 장면을 만드는 원리 | 장점 | 확인할 한계 |
|---|---|---|---|
| CARLA 같은 물리 기반 방식 | 사람이 구현한 도로·물리·센서 규칙 | 내부 상태와 정답을 얻기 쉽고 조건을 반복 가능 | 구현 비용, 현실과 다른 rendering·physics |
| Diffusion world model | 주행 데이터에서 noise 제거와 장면 변화를 학습 | 복잡한 영상을 데이터에서 생성 | 물리적 타당성, 긴 시간 일관성, 데이터 편향 |

Epona는 초기 주행 frame을 조건으로 미래 영상을 생성하는 diffusion world model입니다. 생성 영상이 자연스럽게 보여도 차량 운동과 안전 규칙이 정확하다는 보장은 없습니다. Sim-to-real 검증이 별도로 필요합니다.

## 8. 한 문제를 끝까지 연결합니다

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

## Source Notes

- [Lecture 12: Object Tracking I]({{ "/study/autonomous-driving/lecture-12-object-tracking-01/" | relative_url }})
- [Lecture 13: Object Tracking II]({{ "/study/autonomous-driving/lecture-13-object-tracking-02/" | relative_url }})
- [Lecture 14: Prediction I]({{ "/study/autonomous-driving/lecture-14-prediction-01/" | relative_url }})
- {% include study-note-reference.html url="/study/autonomous-driving/lecture-15-prediction-02/" label="Lecture 15: Prediction II" %}
- [Lecture 16: Prediction III]({{ "/study/autonomous-driving/lecture-16-prediction-03/" | relative_url }})
- [Lecture 17: Planning and Control I]({{ "/study/autonomous-driving/lecture-17-planning-control-01/" | relative_url }})
- [Lecture 18: Planning and Control II]({{ "/study/autonomous-driving/lecture-18-planning-control-02/" | relative_url }})
- [Lecture 19: Planning and Control III]({{ "/study/autonomous-driving/lecture-19-planning-control-03/" | relative_url }})
- [Lecture 20: Planning and Control IV]({{ "/study/autonomous-driving/lecture-20-planning-control-04/" | relative_url }})
- {% include study-note-reference.html url="/study/autonomous-driving/lecture-21-simulation/" label="Lecture 21: Simulation" %}
