---
layout: default
title: "Autonomous Driving Computing: Final Quiz – Set 2"
permalink: /study/autonomous-driving/final-quiz-2/
review_url: /study/autonomous-driving/final-review/
quiz_questions:
  - topic: "Hungarian/SORT association"
    prompt: "두 track T1, T2와 두 detection D1, D2의 association cost가 T1–D1=3, T1–D2=4, T2–D1=2, T2–D2=9입니다. Hungarian algorithm이 고르는 최소 비용 일대일 배정은 무엇입니까?"
    input_figure:
      src: "/assets/images/study/autonomous-driving/supplementary/hungarian-cost-set-2.svg"
      alt: "행은 track T1과 T2, 열은 detection D1과 D2인 비용표입니다. 비용은 T1–D1 3, T1–D2 4, T2–D1 2, T2–D2 9입니다."
      caption: "각 행과 열을 정확히 한 번씩 선택하여 두 완전 배정의 총비용을 비교하세요."
    choices:
      - "T1–D1, T2–D2이며 총비용은 12입니다."
      - "T1–D2, T2–D1이며 총비용은 6입니다."
      - "두 track을 모두 D1에 배정하며 총비용은 5입니다."
      - "각 track의 최소 비용만 고를 수 없으므로 배정이 존재하지 않습니다."
    answer_index: 1
    wrong_reasons:
      - "이 배정은 일대일 조건을 만족하지만 총비용이 3+9=12입니다. 다른 일대일 배정의 비용 6보다 큽니다."
      - null
      - "D1을 두 번 사용하므로 일대일 배정이 아닙니다. Hungarian algorithm은 각 행과 열을 한 번씩만 선택합니다."
      - "개별 최솟값이 충돌해도 전체 일대일 조합을 비교할 수 있습니다. 이 경우 유효한 완전 배정이 두 개 있습니다."
    explanation: "유효한 완전 배정은 비용 12와 6 두 가지입니다. Hungarian algorithm은 전체 합이 작은 T1–D2, T2–D1을 선택합니다."
    solution_table:
      caption: "두 일대일 완전 배정의 총비용"
      headers: ["배정", "총비용"]
      rows:
        - ["T1–D1, T2–D2", "3 + 9 = 12"]
        - ["T1–D2, T2–D1", "4 + 2 = 6"]
  - topic: "Hungarian/SORT association"
    prompt: "SORT에서 한 차량의 detection이 한 frame 누락되었다가 다음 frame에 다시 나타났습니다. Kalman prediction, IoU cost, Hungarian assignment, track lifecycle이 어떤 순서로 ID를 유지하는지 설명하고, 외형이 비슷한 두 차량이 교차할 때 남는 한계도 쓰세요."
    sample: "SORT는 이전 상태를 Kalman filter로 현재 frame까지 예측하고, 예측 box와 새 detection 사이의 IoU cost matrix를 만듭니다. Hungarian assignment가 유효한 일대일 쌍을 고르면 detection으로 상태를 보정하고 같은 ID를 유지합니다. 누락된 한 frame에서는 예측만 진행하며, 허용된 미검출 기간을 넘지 않으면 track을 바로 삭제하지 않습니다. 그러나 SORT는 appearance feature를 쓰지 않으므로 비슷한 차량이 가까이 교차하면 motion과 IoU만으로 잘못 연결해 ID switch가 날 수 있습니다."
    explanation: "평가 기준: prediction, IoU cost, Hungarian 일대일 배정, 보정과 lifecycle을 순서대로 설명해야 합니다. SORT에 appearance 구분이 없어 교차 상황에서 ID switch가 생길 수 있다는 한계도 포함해야 합니다."
  - topic: "Kalman 상태 추정"
    prompt: "1차원 위치의 Kalman prediction이 20 m, 예측 분산 P가 4, detector 측정이 14 m, 측정 잡음 분산 R이 12입니다. K=P/(P+R)일 때 보정 위치를 미터 단위로 쓰세요."
    answer: 18
    tolerance: 0.001
    unit: "m"
    response_label: "Kalman 보정 위치"
    explanation: "Kalman gain은 4/(4+12)=0.25입니다. 보정 위치는 20+0.25×(14−20)=18 m입니다. 측정 잡음이 더 크므로 결과가 측정값보다 prediction에 가깝습니다."
  - topic: "Kalman 상태 추정"
    prompt: "등속도 Kalman model로 고속도로 차량을 추적하던 중 차량이 갑자기 급회전했습니다. 다음 설명 중 가장 정확한 것은 무엇입니까?"
    choices:
      - "Kalman filter가 appearance embedding을 다시 학습하면 회전 반경을 정확히 복원합니다."
      - "Kalman filter는 어떤 운동에서도 미래 위치를 정확히 계산하므로 급회전은 영향을 주지 않습니다."
      - "급회전이 생기면 covariance는 항상 0이 되어 prediction을 완전히 신뢰합니다."
      - "Motion model과 실제 운동의 불일치로 prediction error가 커질 수 있으며, measurement update가 돌아와도 noise 설정에 따라 보정 속도가 달라집니다."
    answer_index: 3
    wrong_reasons:
      - "Appearance embedding은 DeepSORT의 시각 특징입니다. Kalman filter는 동적 상태와 covariance를 추정합니다."
      - "등속도 가정과 다른 급회전은 model mismatch입니다. 관측이 없거나 잡음 설정이 부적절하면 예측 오차가 커질 수 있습니다."
      - "불확실성은 0으로 고정되지 않습니다. 일반적으로 관측 없이 prediction을 반복하면 covariance가 커집니다."
      - null
    explanation: "Kalman filter의 결과는 motion model과 process·measurement noise 가정에 의존합니다. 급회전은 등속도 model의 한계를 드러내며 measurement가 상태를 다시 보정합니다."
  - topic: "MOTA 평가"
    prompt: "세 frame의 GT 객체 수가 각각 8, 10, 12이고, 전체 FN=3, FP=2, ID switch=1입니다. 전체 sequence의 MOTA를 쓰세요."
    answer: 0.8
    tolerance: 0.0001
    response_label: "Sequence MOTA"
    explanation: "전체 GT는 8+10+12=30이고 전체 오류는 3+2+1=6입니다. MOTA=1−6/30=0.8입니다. Frame별 MOTA를 단순 평균하지 않고 합산된 GT와 오류를 사용합니다."
  - topic: "MOTA 평가"
    prompt: "Tracker A는 FN=8, FP=0, ID switch=2이고 Tracker B는 FN=2, FP=6, ID switch=2입니다. 두 tracker는 같은 sequence에서 같은 MOTA를 얻었습니다. 이 동점이 box 위치 품질과 실제 실패 양상까지 같다는 뜻이 아닌 이유를 설명하세요."
    sample: "두 tracker는 MOTA 분자의 오류 합이 모두 10이므로 GT 합이 같으면 같은 MOTA를 얻습니다. 그러나 A는 주로 객체를 놓치고 B는 주로 존재하지 않는 객체를 냅니다. 두 실패는 prediction과 planning에 다른 영향을 줍니다. 또한 MOTA 식에는 matched box의 위치 오차가 직접 들어가지 않으므로 같은 MOTA라도 localization 품질이 다를 수 있습니다. FN, FP, ID switch와 위치 지표를 함께 봐야 합니다."
    explanation: "평가 기준: MOTA가 FN·FP·ID switch의 합을 사용한다는 점, 두 tracker의 오류 구성이 다르다는 점, localization 품질이 MOTA에 직접 포함되지 않는다는 점을 모두 설명해야 합니다."
  - topic: "Raster 입력 표현"
    prompt: "Prediction 입력이 300×300 pixel이고 해상도가 0.2 m/pixel입니다. 정사각형 raster가 한 변에서 나타내는 실제 길이를 쓰세요."
    answer: 60
    tolerance: 0.001
    unit: "m"
    response_label: "Raster 한 변의 실제 길이"
    explanation: "한 변은 300 pixel×0.2 m/pixel=60 m입니다. 관심 차량이 정중앙에 있으면 단순 기하 범위는 중심에서 각 방향으로 30 m이지만, 문항은 전체 한 변 길이를 묻습니다."
  - topic: "Raster 입력 표현"
    prompt: "관심 차량의 과거 위치와 주변 차량의 과거 위치가 같은 raster channel에 같은 색으로 겹쳐 있습니다. 가장 직접적인 문제와 개선 방법은 무엇입니까?"
    choices:
      - "관심 차량을 지도 북쪽에 고정하고 실제 진행 방향은 버립니다."
      - "모든 위치를 한 pixel로 줄이면 객체 관계가 더 명확해집니다."
      - "객체 역할과 시간 순서를 구분하기 어려우므로 ego·주변 actor와 과거 시점을 channel 또는 색·밝기로 분리합니다."
      - "HD map을 제거하면 겹친 actor의 ID와 시간이 자동 복원됩니다."
    answer_index: 2
    wrong_reasons:
      - "관심 차량의 진행 방향을 화면 위로 정규화해야 서로 다른 지도 방위의 유사 상황을 맞춰 볼 수 있습니다."
      - "공간 정보를 한 pixel로 줄이면 위치와 이동 방향을 더 많이 잃습니다. 객체와 시점을 구분하는 표현이 필요합니다."
      - null
      - "HD map 제거는 actor의 역할과 시간 정보를 복원하지 못하며 차선·횡단보도 문맥까지 잃게 합니다."
    explanation: "Raster는 map 요소, 관심 actor, 주변 actor, 과거 시점을 channel과 색·밝기로 구분해야 합니다. 차량 중심 좌표와 heading 정규화도 장면 간 비교를 쉽게 합니다."
  - topic: "VectorNet 표현"
    prompt: "VectorNet이 차선 polyline의 여러 선분과 멀리 떨어진 차량 이력을 처리하는 두 단계 구조를 설명하세요. 가린 polyline feature 복원이 최종 trajectory 정답을 대신하지 않는 이유도 포함하세요."
    input_figure:
      src: "/assets/images/study/autonomous-driving/lecture-15/p16-vectornet-interaction.png"
      alt: "차선과 횡단보도 및 차량 이동 이력을 선분으로 만든 뒤 polyline별로 묶고, 전체 interaction graph에서 관계를 계산하는 VectorNet 구조입니다."
      caption: "먼저 한 polyline 안의 선분을 모으고, 그다음 서로 다른 polyline 사이 관계를 계산하는 순서로 읽으세요."
    sample: "VectorNet은 subgraph에서 같은 차선이나 actor history에 속한 선분 feature를 MLP와 pooling으로 모아 polyline feature를 만듭니다. Global graph의 self-attention은 차선·횡단보도·actor polyline 사이의 먼 관계를 계산합니다. 가린 feature 복원은 주변 문맥을 배우게 하는 보조 과제일 뿐입니다. 복원 손실이 낮아도 미래 trajectory가 맞는 것은 아니므로 실제 미래 위치에 대한 prediction loss와 ADE·FDE를 별도로 확인해야 합니다."
    explanation: "평가 기준: polyline 내부 subgraph와 polyline 사이 global interaction을 구분해야 합니다. Masked feature 복원은 보조 신호이며 trajectory supervision과 평가를 대신하지 않는다는 점도 포함해야 합니다."
  - topic: "VectorNet 표현"
    prompt: "좁은 차선 두 개가 raster에서 같은 pixel 열에 합쳐지고, 먼 횡단보도와 차량의 관계도 중요합니다. VectorNet을 선택할 근거로 가장 정확한 것은 무엇입니까?"
    choices:
      - "도로 기하를 선분 좌표로 보존하고, polyline 사이 self-attention으로 먼 요소의 관계를 계산할 수 있습니다."
      - "모든 선분을 하나의 평균 좌표로 바꾸므로 좁은 차선의 구분이 더 선명해집니다."
      - "VectorNet은 지도 요소를 버리고 actor 속도만 사용하므로 pixel 충돌이 없습니다."
      - "VectorNet은 미래 정답 endpoint를 입력으로 받아 먼 요소를 볼 필요가 없습니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "전체 평균은 개별 차선의 모양과 위치를 잃습니다. VectorNet은 polyline별 feature를 따로 유지합니다."
      - "VectorNet은 lane과 crosswalk 같은 지도 요소도 polyline으로 표현합니다. Actor history만 쓰는 구조가 아닙니다."
      - "미래 endpoint는 예측 대상이지 입력 정답이 아닙니다. 현재까지의 map과 actor history로 관계를 추론합니다."
    explanation: "Vector 표현은 고정 격자의 quantization으로 사라질 수 있는 선형 구조를 보존합니다. Global interaction은 공간적으로 떨어진 polyline 관계를 직접 학습합니다."
  - topic: "ADE/FDE 평가"
    prompt: "네 예측 시점의 위치 오차가 1 m, 1 m, 5 m, 1 m입니다. ADE를 미터 단위로 쓰고, 마지막 시점만 보는 FDE와 왜 다른지도 확인하세요."
    answer: 2
    tolerance: 0.001
    unit: "m"
    response_label: "ADE"
    explanation: "ADE=(1+1+5+1)/4=2 m입니다. FDE는 마지막 오차만 사용하므로 1 m입니다. 마지막 위치가 가까워도 중간에 크게 벗어난 시점이 ADE를 높일 수 있습니다."
  - topic: "ADE/FDE 평가"
    prompt: "같은 3-step 장면에서 후보 A의 시점별 오차는 0, 0, 4 m이고 후보 B는 2, 2, 1 m입니다. 두 후보를 ADE와 FDE로 비교한 설명 중 옳은 것은 무엇입니까?"
    choices:
      - "A는 FDE가 더 작고, B는 ADE가 더 작습니다."
      - "B는 ADE와 FDE가 모두 더 작습니다."
      - "A는 ADE가 더 작고, B는 FDE가 더 작습니다."
      - "두 후보의 ADE와 FDE가 모두 같습니다."
    answer_index: 2
    wrong_reasons:
      - "두 지표의 우열이 뒤바뀌었습니다. A는 중간 두 시점을 정확히 맞혀 ADE가 작고, B는 마지막 위치가 가까워 FDE가 작습니다."
      - "B의 FDE 1 m는 A의 4 m보다 작지만, B의 ADE는 5/3 m로 A의 4/3 m보다 큽니다."
      - null
      - "A의 ADE/FDE는 4/3 m와 4 m이고, B는 5/3 m와 1 m이므로 두 지표 모두 같지 않습니다."
    explanation: "ADE는 전체 시점 평균이라 A가 더 좋고, FDE는 마지막 시점만 보므로 B가 더 좋습니다. 두 지표는 서로 다른 실패를 드러냅니다."
    solution_table:
      caption: "후보별 ADE와 FDE 계산"
      headers: ["후보", "시점별 오차", "ADE", "FDE"]
      rows:
        - ["A", "0, 0, 4 m", "4/3 m", "4 m"]
        - ["B", "2, 2, 1 m", "5/3 m", "1 m"]
  - topic: "TNT 다중 미래"
    prompt: "TNT의 target prediction이 1000개 후보 중 상위 50개만 motion estimation으로 보냅니다. 전달되는 target의 비율을 퍼센트로 쓰세요."
    answer: 5
    tolerance: 0.001
    unit: "%"
    response_label: "전달되는 TNT target 비율"
    explanation: "50/1000×100=5%입니다. TNT는 많은 endpoint 후보를 먼저 scoring하고 일부만 trajectory 생성 단계로 보내 계산량을 줄입니다. 이후에도 완성된 trajectory를 다시 scoring합니다."
  - topic: "TNT 다중 미래"
    prompt: "교차로에서 직진과 좌회전이 모두 가능한데 단일 회귀 모델은 두 경로의 좌표별 평균을 출력했습니다. 평균 경로가 위험한 이유와 TNT의 target prediction, motion estimation, trajectory scoring이 여러 실행 가능한 미래를 남기는 과정을 설명하세요."
    input_figure:
      src: "/assets/images/study/autonomous-driving/supplementary/multimodal-average-trajectory.svg"
      alt: "교차로에서 서로 다른 주행 의도를 나타내는 여러 경로와, 그 경로를 평균해 실제 차선을 벗어나는 점선 경로가 함께 표시되어 있습니다."
      caption: "파란 좌회전과 초록 직진은 가능한 두 mode입니다. 주황 점선은 두 mode의 좌표별 평균입니다."
    sample: "서로 다른 의도의 좌표를 평균하면 어느 차선도 따르지 않는 교차로 중앙 경로가 생길 수 있습니다. TNT는 차선이나 보행 가능 영역에서 여러 endpoint target을 만들고 가능성을 scoring합니다. 선택한 target마다 motion estimation으로 전체 trajectory를 만든 뒤 trajectory scoring에서 중간 경로의 타당성까지 다시 평가합니다. 마지막에는 중복 후보를 줄이되 직진과 좌회전 같은 서로 다른 mode를 남겨 multimodal future를 표현합니다."
    explanation: "평가 기준: mode averaging의 문제, 여러 endpoint target 생성과 선택, target별 trajectory 생성, 전체 경로 재평가와 mode 다양성 유지를 순서대로 설명해야 합니다."
  - topic: "Lecture 17 · Planning"
    prompt: "반지름 18 m인 원호 path를 6 m/s로 일정하게 주행합니다. 횡가속도 a_lat = v²/R를 계산하세요."
    answer: 2.0
    tolerance: 0.001
    unit: "m/s²"
    response_label: "횡가속도"
    answer_display: "2.0"
    explanation: "같은 path라도 속도가 붙어야 차량 동역학을 평가할 수 있습니다. 6²/18 = 2.0 m/s²입니다. Lecture 17, pp. 31–32는 path와 time trajectory를 구분하고 motion planning의 차량 제약을 다룹니다."
  - topic: "Lecture 17 · Planning"
    prompt: "그림의 교육용 FSM을 실제 차량에 그대로 적용하려 합니다. Velocity ≥ 0 self-loop와 Velocity = 0이고 Position = At인 전이가 동시에 참인 순간에 가장 먼저 보완할 설계는 무엇입니까?"
    input_figure:
      src: "/assets/images/study/autonomous-driving/lecture-17/p27-vehicle-fsm.jpg"
      alt: "Decelerate to Stop, Stop, Track Speed 상태와 여러 전이 조건이 표시된 차량 행동 FSM입니다."
      caption: "두 guard가 동시에 참이 될 수 있는 정지 위치 도달 순간을 확인하세요."
    choices:
      - "모든 상태를 하나의 Track Speed 상태로 합칩니다."
      - "두 전이 중 어느 것을 우선할지 정하고 guard가 상호 배타적이 되도록 조건을 고칩니다."
      - "FSM 출력이 곧바로 안전한 steering·brake command라고 가정합니다."
      - "전이 조건을 없애고 매 frame 무작위로 상태를 고릅니다."
    answer_index: 1
    wrong_reasons:
      - "상태를 하나로 합치면 감속·정지·재출발이라는 behavior 차이를 표현하지 못합니다. 문제는 상태 수가 아니라 동시에 참인 guard의 처리 규칙입니다."
      - null
      - "FSM은 행동 전환을 나타냅니다. 차량 동역학, 충돌 회피, actuator command는 motion planning과 control에서 별도로 검증해야 합니다."
      - "전이 조건을 없애면 같은 상황에서 같은 행동을 재현하거나 안전 규칙을 검사할 수 없습니다."
    explanation: "Lecture 17, pp. 25–30의 FSM은 behavior를 명시하지만 guard 우선순위와 완전성을 자동으로 보장하지 않습니다. 동시에 참인 조건은 우선순위 또는 상호 배타 조건으로 해결해야 합니다."
  - topic: "Lecture 18 · Open-loop / Closed-loop"
    prompt: "세 frame의 전문가 steering은 [0.10, -0.10, 0.20] rad이고 모델 출력은 [0.20, -0.10, 0.10] rad입니다. 세 frame의 평균 제곱 오차(MSE)를 계산하세요."
    answer: 0.0066667
    tolerance: 0.00001
    unit: "rad²"
    response_label: "Steering MSE"
    answer_display: "0.00667"
    explanation: "오차는 [0.10, 0, -0.10]이고 제곱합은 0.02입니다. 따라서 MSE는 0.02/3 = 0.006666… rad²입니다. Lecture 18, pp. 16–23의 open-loop loss는 frame별 imitation error이며 누적 위치 오차를 직접 측정하지 않습니다."
  - topic: "Lecture 18 · Open-loop / Closed-loop"
    prompt: "NVIDIA behavior cloning 학습에서 left camera image를 차선 중심에서 왼쪽으로 벗어난 상황으로 사용합니다. 해당 image에 center camera의 기록 steering label을 그대로 붙이면 생기는 핵심 문제는 무엇입니까?"
    input_figure:
      src: "/assets/images/study/autonomous-driving/lecture-18/p20-training-pipeline.jpg"
      alt: "Left, center, right camera image에 shift와 rotation을 적용하고 조정한 steering label로 CNN을 학습하는 pipeline입니다."
      caption: "Shifted view와 그 장면에서 필요한 복구 steering label을 함께 보세요."
    choices:
      - "Camera 위치가 달라도 모든 pixel과 필요한 steering이 항상 같습니다."
      - "세 camera를 쓰면 open-loop 학습이 자동으로 closed-loop RL로 바뀝니다."
      - "Left camera는 차량 속도만 측정하므로 steering label을 사용할 수 없습니다."
      - "벗어난 위치에서 중심으로 복구해야 하는 방향과 맞지 않는 supervision을 줄 수 있습니다."
    answer_index: 3
    wrong_reasons:
      - "Camera 위치가 바뀌면 보이는 차선 위치가 달라지고 중심으로 돌아오기 위한 steering도 달라집니다."
      - "여러 camera로 복구 상태를 보강해도 학습 observation은 기록된 dataset에서 옵니다. 모델 action이 다음 observation을 만드는 closed-loop interaction은 생기지 않습니다."
      - "Left camera도 road image를 기록합니다. 문제는 steering label 사용 가능 여부가 아니라 shifted view에 맞게 목표 steering을 조정해야 한다는 점입니다."
      - null
    explanation: "Lecture 18, pp. 17–22는 left·right camera를 복구 상태 보강에 사용하고 shift·rotation에 맞춰 steering label도 조정합니다. Image만 옮기고 label을 그대로 두면 잘못된 복구 행동을 학습할 수 있습니다."
  - topic: "Lecture 18 · Open-loop / Closed-loop"
    prompt: "같은 초기 frame에서 모델이 전문가보다 오른쪽으로 크게 조향했다고 가정하세요. Open-loop 평가와 closed-loop 평가에서 다음 입력이 어떻게 달라지며, 어느 평가가 복구 능력을 직접 확인할 수 있는지 설명하세요."
    sample: "Open-loop에서는 모델의 조향과 무관하게 기록된 전문가의 다음 frame을 사용합니다. Closed-loop에서는 모델의 오른쪽 조향이 차량 상태와 다음 sensor observation을 바꾸고, 그 바뀐 입력에서 모델이 다시 행동합니다. 따라서 자신의 오차 뒤에 복구하는 능력은 closed-loop에서 직접 확인할 수 있습니다."
    explanation: "채점 기준: 기록된 다음 frame과 action-dependent next observation의 차이, feedback 반복, 복구 능력을 closed-loop에서 본다는 결론을 포함해야 합니다. Lecture 18, pp. 23–33의 distribution shift와 interaction loop에 해당합니다."
  - topic: "Lecture 19 · Neural Motion Planner"
    prompt: "Neural Motion Planner가 만든 두 feasible trajectory의 timestep별 cost가 A=[0.2, 0.3, 1.4, 0.4], B=[0.5, 0.4, 0.4, 0.3]입니다. 선택되는 후보와 두 누적 cost의 차이(A-B)를 쓰세요."
    input_figure:
      src: "/assets/images/study/autonomous-driving/lecture-19/p23-trajectory-sampling.png"
      alt: "Steering angle과 acceleration 조건으로 여러 feasible trajectory를 먼저 생성하는 강의 슬라이드입니다."
      caption: "각 후보는 같은 경로를 시간 순서대로 따라가며 해당 timestep의 cost를 읽습니다."
    sample: "A의 누적 cost는 2.3, B는 1.6이므로 B를 선택합니다. A-B는 0.7입니다. 각 timestep의 전역 argmin을 섞지 않고 후보별로 합산합니다."
    explanation: "채점 기준: A=2.3, B=1.6, 선택 B, 차이 0.7을 모두 포함해야 합니다. Lecture 19, pp. 20–25는 feasible 후보를 먼저 만들고 경로 전체의 누적 cost를 비교합니다."
  - topic: "Lecture 19 · Neural Motion Planner"
    prompt: "Neural Motion Planner 학습에서 sampled negative trajectory를 가장 정확히 설명한 것은 무엇입니까?"
    choices:
      - "차량 동역학상 반드시 실행 불가능한 trajectory입니다."
      - "모든 grid cell에 제공되는 절대 정답 cost입니다."
      - "그 장면에서 사람이 선택하지 않은 비교 후보이며, feasible할 수도 있지만 human trajectory보다 높은 cost를 받도록 학습합니다."
      - "Perception head가 놓친 actor의 ground-truth box입니다."
    answer_index: 2
    wrong_reasons:
      - "Negative라는 이름은 물리적 불가능을 뜻하지 않습니다. 실행 가능한 좌회전 후보도 운전자가 직진한 장면에서는 비교 negative가 될 수 있습니다."
      - "Training data에는 모든 위치의 절대 정답 cost volume이 없습니다. Human trajectory와 sampled candidate의 상대 순위를 이용합니다."
      - null
      - "Actor box는 perception supervision입니다. Sampled negative trajectory는 planning cost 순위를 학습하는 비교 경로입니다."
    explanation: "Lecture 19, pp. 26–28의 max-margin 학습은 human trajectory와 비교 후보의 상대 cost를 사용합니다. Negative와 infeasible을 같은 뜻으로 읽으면 안 됩니다."
  - topic: "Lecture 19 · Neural Motion Planner"
    prompt: "Perception box와 cost volume을 검사했더니 위험 지역은 높은 cost를 받고 있었지만, 최종 trajectory는 장애물을 피하지 못했습니다. Neural Motion Planner의 어느 부분을 다음으로 점검해야 하며, 그 이유는 무엇입니까?"
    sample: "Feasible candidate sampler의 coverage를 점검해야 합니다. Cost head가 위험 경로를 올바르게 비싸게 평가해도 sampler가 실제로 안전한 회피 trajectory를 만들지 않았다면 모델은 후보 집합 밖의 경로를 선택할 수 없습니다. 입력·perception·learned cost·sampling을 분리해 진단해야 합니다."
    explanation: "채점 기준: candidate sampler 또는 coverage, 안전 후보 부재가 cost ranking으로 복구되지 않는다는 점을 포함해야 합니다. Lecture 19, pp. 14–28의 intermediate output은 진단 단서이지 안전 보증이 아닙니다."
  - topic: "Lecture 20 · GPT-Driver"
    prompt: "GPT-Driver의 next-token loss가 낮아졌지만 출력 trajectory의 L2 distance는 커졌습니다. 가장 정확한 해석은 무엇입니까?"
    input_figure:
      src: "/assets/images/study/autonomous-driving/lecture-20/p26-gpt-driver-cot.png"
      alt: "GPT-Driver가 notable objects와 predicted effects를 글로 추론한 뒤 meta action과 trajectory 좌표 token을 출력하는 예시입니다."
      caption: "문장 token 예측과 완성된 좌표 trajectory의 기하 오차를 구분하세요."
    choices:
      - "Token 예측 정확도와 완성된 좌표열의 기하·안전 품질은 다른 지표이므로 둘을 별도로 평가해야 합니다."
      - "Token loss가 낮으면 좌표의 미터 단위 오차도 반드시 낮아야 하므로 측정 오류입니다."
      - "GPT-Driver는 좌표를 출력하지 않으므로 L2 distance를 계산할 수 없습니다."
      - "Reasoning 문장이 자연스러우면 trajectory L2와 충돌률은 평가할 필요가 없습니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "Next-token loss는 문자와 숫자 token의 조건부 예측 오차입니다. 완성된 좌표열의 미터 단위 오차와 같은 식이 아닙니다."
      - "GPT-Driver는 reasoning과 meta action 뒤에 trajectory 좌표를 token으로 출력합니다. 좌표를 읽어 기하 지표를 계산할 수 있습니다."
      - "읽기 쉬운 reasoning은 진단 단서일 뿐 경로의 충돌·차선 위반·위치 오차를 보장하지 않습니다."
    explanation: "Lecture 20, pp. 24–30은 GPT-Driver의 text input, reasoning, trajectory token 학습과 별도 planning metric을 보여 줍니다. Language loss와 driving quality를 같은 값으로 취급하면 안 됩니다."
  - topic: "Lecture 20 · GPT-Driver"
    prompt: "Perception 결과에는 자전거가 있었지만 GPT-Driver에 전달된 장면 문장에는 자전거가 누락됐습니다. GPT-Driver가 자전거를 고려하지 않은 trajectory를 냈을 때 가장 먼저 점검할 경계는 어디입니까?"
    choices:
      - "Trajectory 좌표를 actuator command로 바꾼 뒤의 타이어 마찰 계수만"
      - "Perception·prediction 결과를 notable object와 predicted effect 문장으로 바꾸는 입력 직렬화 단계"
      - "Language model의 자연어 문법 검사만"
      - "A*의 admissible heuristic만"
    answer_index: 1
    wrong_reasons:
      - "타이어 마찰은 control 실행에 영향을 줄 수 있지만, 이 사례에서는 자전거 정보가 planner 입력 전에 이미 사라졌습니다. 먼저 누락이 생긴 upstream 변환을 점검해야 합니다."
      - null
      - "문장이 문법적으로 자연스러워도 중요한 객체가 빠질 수 있습니다. 문법 품질은 장면 정보의 완전성을 보장하지 않습니다."
      - "A* heuristic은 road graph의 route 탐색 조건입니다. GPT-Driver의 구조화된 장면 문장 누락을 설명하지 못합니다."
    explanation: "GPT-Driver는 raw sensor를 다시 확인하지 않고 앞 단계가 언어화한 장면을 사용합니다. Lecture 20, pp. 12–26에서 perception·prediction 결과가 text prompt로 바뀌는 경계의 정보 손실을 먼저 검사해야 합니다."
  - topic: "Lecture 20 · LMDrive"
    prompt: "LMDrive 구조도에서 vision encoder와 language model에는 눈송이 표시가 있고 Q-Former·adapter에는 학습 표시가 있습니다. 이 구조에서 end-to-end의 뜻을 가장 정확히 설명한 것은 무엇입니까?"
    input_figure:
      src: "/assets/images/study/autonomous-driving/lecture-20/p37-lmdrive-architecture.png"
      alt: "Camera와 LiDAR feature, navigation instruction이 Q-Former와 adapter를 거쳐 language model에 연결되고 control signal과 instruction 완료 여부를 출력하는 LMDrive 구조입니다."
      caption: "고정된 module과 학습되는 연결부를 구분해 보세요."
    choices:
      - "Navigation instruction 없이 sensor feature만으로 route를 정한다는 뜻입니다."
      - "모든 vision·language 가중치를 처음부터 무작위로 학습해야 한다는 뜻입니다."
      - "Sensor 입력부터 주행 출력까지 하나의 처리 경로로 연결되지만 모든 module의 가중치를 반드시 갱신한다는 뜻은 아닙니다."
      - "GPT-Driver와 동일하게 sensor를 먼저 완전한 자연어 문장으로 바꾼다는 뜻입니다."
    answer_index: 2
    wrong_reasons:
      - "LMDrive는 navigation instruction과 sensor feature를 함께 사용합니다. Instruction은 목표를, sensor는 현재 실행 가능성을 제공합니다."
      - "구조도의 눈송이는 일부 pretrained module을 고정할 수 있음을 나타냅니다. End-to-end 연결과 모든 parameter의 공동 학습은 같은 조건이 아닙니다."
      - null
      - "LMDrive는 Q-Former와 adapter로 sensor feature를 language model token 공간에 연결합니다. 완전한 장면 문장을 먼저 만드는 GPT-Driver pipeline과 같지 않습니다."
    explanation: "Lecture 20, pp. 35–39의 LMDrive는 sensor-to-control 경로를 연결하면서 pretrained encoder와 language model을 고정하고 연결부를 학습할 수 있습니다."
  - topic: "Lecture 20 · LMDrive"
    prompt: "LMDrive에 현재 시각의 '좌회전' instruction과 0.8초 전 camera·LiDAR feature가 함께 들어갔습니다. 현재 교차로에는 새 장애물이 나타났습니다. 가장 먼저 의심할 실패와 대응은 무엇입니까?"
    choices:
      - "출력의 instruction-completion flag를 항상 true로 고정합니다."
      - "Instruction이 있으므로 sensor feature의 시각은 안전 판단에 영향을 주지 않습니다."
      - "Q-Former가 모든 미래 장애물을 자동 예측하므로 입력 지연은 무시합니다."
      - "Instruction과 sensor feature의 시간 정렬 실패를 의심하고 timestamp·buffer synchronization을 확인합니다."
    answer_index: 3
    wrong_reasons:
      - "완료 flag를 고정하면 지시 진행 상태가 왜곡됩니다. Sensor와 instruction의 시간 기준을 맞추는 문제를 해결하지 못합니다."
      - "Instruction은 목표 방향을 알려 주지만 현재 장애물 상태는 sensor feature가 제공합니다. 오래된 feature는 현재 실행 가능성을 잘못 나타낼 수 있습니다."
      - "Q-Former는 sensor feature를 language model 표현에 연결합니다. 입력에 없는 새 장애물을 항상 복원하거나 지연을 제거한다는 보장은 없습니다."
      - null
    explanation: "LMDrive는 instruction의 목표와 sensor의 현재 장면을 함께 읽으므로 두 입력의 시간 정렬이 필요합니다. Lecture 20, pp. 35–39의 architecture를 구현할 때 feature timestamp와 instruction 적용 시각을 함께 검증해야 합니다."
  - topic: "Lecture 21 · Epona"
    prompt: "Diffusion 기반 Epona를 이해할 때 forward process와 생성 시 reverse process의 관계를 가장 정확히 설명한 것은 무엇입니까?"
    input_figure:
      src: "/assets/images/study/autonomous-driving/lecture-21/p24-diffusion-process.png"
      alt: "깨끗한 데이터에 단계별로 노이즈를 더하는 forward process와 노이즈에서 장면을 복원하는 reverse process가 나란히 표시된 diffusion 도식입니다."
      caption: "학습용 noising 방향과 생성용 denoising 방향을 구분하세요."
    choices:
      - "Forward process는 깨끗한 데이터에 알려진 노이즈를 더하고, 모델은 제거할 노이즈를 학습해 생성 때 단계적으로 denoising합니다."
      - "Forward process가 steering command를 직접 실행하고 reverse process가 충돌률만 계산합니다."
      - "학습과 생성 모두 깨끗한 정답 영상에서 시작해 노이즈를 계속 더합니다."
      - "Reverse process는 물리 엔진의 차량 방정식을 정확히 적분하므로 영상의 물리성이 보장됩니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "Steering 적용과 충돌 측정은 closed-loop simulator의 상태 전이·평가 역할입니다. Diffusion forward/reverse는 noising과 denoising 과정입니다."
      - "생성은 보통 noise에서 시작해 단계적으로 제거합니다. 깨끗한 정답 영상을 입력해야만 생성할 수 있는 과정이 아닙니다."
      - "Diffusion model은 데이터에서 denoising 분포를 학습합니다. 명시적 차량 동역학을 정확히 적분한다는 보장이나 자동 물리 보장은 없습니다."
    explanation: "Lecture 21, pp. 19–24는 forward noising과 U-Net 기반 reverse denoising을 설명합니다. Epona는 이 생성 원리를 주행 world model에 사용하지만 물리 일관성은 별도 검증 대상입니다."
  - topic: "Lecture 21 · Epona"
    prompt: "Epona가 초기 frame 뒤의 영상을 autoregressive하게 생성합니다. 첫 2초는 정확하지만 15초 뒤 차량 위치가 크게 떠밀렸습니다. 이런 장기 오차가 커질 수 있는 이유와 평가 방법을 설명하세요."
    sample: "Autoregressive 생성은 앞서 만든 frame을 다음 생성의 조건으로 다시 사용하므로 작은 위치·형상 오차가 이후 입력에 남아 누적될 수 있습니다. 여러 horizon에서 객체 정체성, 차량 운동, 충돌, 차선 관계를 측정하고 같은 action 조건의 실제 또는 물리 기반 reference와 비교해야 합니다. 영상의 자연스러움만으로 closed-loop planner 평가를 통과시키면 안 됩니다."
    explanation: "채점 기준: 생성 frame의 재입력, error accumulation, 장·단기 horizon별 물리·객체 일관성 평가를 포함해야 합니다. Lecture 21, pp. 25–28의 Epona는 초기 frame 조건의 diffusion world model이며 시각 품질과 동역학 정확도는 별개입니다."
---

# Autonomous Driving Computing: Final Quiz – Set 2

Practice tracking vehicles, predicting their paths, and evaluating driving plans from Lectures 12–21. Submit a choice or calculation for immediate feedback. For written responses, compare your reasoning with the sample answer and grade it yourself. Answers are not saved.

[Return to Autonomous Driving Computing Final Review]({{ "/study/autonomous-driving/final-review/" | relative_url }}) · [Open Final Quiz – Set 1]({{ "/study/autonomous-driving/final-quiz/" | relative_url }})

{% include final-quiz.html %}
