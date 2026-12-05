---
layout: default
title: "Autonomous Driving Computing: Final Quiz"
permalink: /study/autonomous-driving/final-quiz/
review_url: /study/autonomous-driving/final-review/
quiz_questions:
  - topic: "추적 파이프라인 진단"
    prompt: "Detection과 tracking의 차이를 가장 정확히 설명한 것은 무엇입니까?"
    input_figure:
      src: "/assets/images/study/autonomous-driving/supplementary/tracking-two-frames.svg"
      alt: "연속된 두 frame에 파란 차량과 주황 차량의 detection box가 있습니다. 두 번째 frame의 box에는 지속 ID가 표시되어 있지 않습니다."
      caption: "각 frame에는 box와 class만 표시되어 있습니다. 두 frame을 비교해 아직 표시되지 않은 정보를 찾아보세요."
    choices:
      - "Detection은 현재 frame의 객체 위치를 찾고, tracking은 frame 사이에서 같은 객체의 ID를 연결합니다."
      - "Detection은 속도를 찾고, tracking은 class만 찾습니다."
      - "Detection과 tracking은 항상 같은 출력을 냅니다."
      - "Tracking은 GT가 있을 때만 실행할 수 있습니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "Detection은 객체의 속도만 찾지 않으며 위치·class 등을 현재 frame에서 추정합니다. Tracking도 class만 찾는 단계가 아니라 같은 객체의 ID를 시간축으로 연결합니다."
      - "Detection과 tracking의 출력은 같지 않습니다. Detection은 frame별 객체를 내고, tracking은 여기에 시간에 걸친 ID와 이동 이력을 더합니다."
      - "Tracking은 추론할 때 GT 없이 detector 출력과 이전 track 상태를 사용해 실행할 수 있습니다. GT는 주로 학습이나 평가에 사용합니다."
    explanation: "Class가 같아도 서로 다른 객체일 수 있습니다. Tracking은 시간에 걸친 동일 객체의 연결을 추가합니다."
  - topic: "SORT와 DeepSORT"
    prompt: "두 track이 같은 detection을 최근접 후보로 골랐습니다. Hungarian algorithm이 필요한 핵심 이유는 무엇입니까?"
    input_figure:
      src: "/assets/images/study/autonomous-driving/supplementary/assignment-conflict.svg"
      alt: "기존 track T1과 T2에서 새 detection D1과 D2로 연결된 비용 그래프입니다. 비용은 T1-D1이 1, T1-D2가 6, T2-D1이 2, T2-D2가 4입니다."
      caption: "두 track–detection 쌍을 한꺼번에 배정할 때의 총비용을 비교해 보세요."
    choices:
      - "각 track의 class를 다시 분류하기 위해서"
      - "행과 열이 중복되지 않는 전체 배정의 최소 비용을 찾기 위해서"
      - "모든 비용을 0으로 만들기 위해서"
      - "새 객체에 자동으로 올바른 ID를 만들기 위해서"
    answer_index: 1
    wrong_reasons:
      - "Hungarian algorithm은 객체 class를 다시 분류하는 알고리즘이 아닙니다. 이미 계산한 track–detection 비용으로 일대일 배정을 찾습니다."
      - null
      - "비용을 0으로 바꾸는 것이 아니라 주어진 비용 행렬에서 전체 배정 비용이 최소인 조합을 선택합니다."
      - "배정되지 않은 detection으로 새 track을 만드는 일은 별도의 track 관리 규칙입니다. Hungarian algorithm만으로 새 ID의 정체가 자동 보장되지는 않습니다."
    explanation: "개별 최근접 선택은 충돌할 수 있습니다. Hungarian algorithm은 전체 일대일 배정을 비교합니다. 새 ID 생성은 별도 track 관리 규칙입니다."
    solution_table:
      caption: "가능한 일대일 배정의 총비용"
      headers: ["배정", "총비용"]
      rows:
        - ["T1–D1, T2–D2", "1 + 4 = 5"]
        - ["T1–D2, T2–D1", "6 + 2 = 8"]
  - topic: "SORT와 DeepSORT"
    prompt: "Kalman filter와 DeepSORT의 관계를 가장 정확히 설명한 것은 무엇입니까?"
    choices:
      - "둘 다 image detector입니다."
      - "Kalman filter는 상태 추정기이고, DeepSORT는 motion·appearance·association을 결합한 tracking system입니다."
      - "DeepSORT는 Kalman filter 없이 GT만 사용합니다."
      - "Kalman filter는 appearance embedding만 계산합니다."
    answer_index: 1
    wrong_reasons:
      - "Kalman filter는 image에서 객체를 검출하는 detector가 아니라 동적 상태를 예측·보정하는 추정기입니다. DeepSORT는 detector 출력에서 track을 유지하는 tracking system입니다."
      - null
      - "DeepSORT는 GT만으로 동작하지 않습니다. Kalman filter의 motion 예측과 appearance embedding을 실제 detection과 연결합니다."
      - "Kalman filter는 위치·속도 같은 상태와 불확실성을 계산합니다. Appearance embedding은 DeepSORT의 별도 시각 특징 모델이 계산합니다."
    explanation: "Kalman filter는 위치와 속도 상태를 예측·보정합니다. DeepSORT는 이를 포함해 여러 tracking 단계를 묶습니다."
  - topic: "MOTA"
    prompt: "전체 GT가 100, FN이 8, FP가 4, ID switch가 3이면 MOTA는 얼마입니까?"
    choices:
      - "0.15"
      - "0.81"
      - "0.85"
      - "0.97"
    answer_index: 2
    wrong_reasons:
      - "0.15는 FN·FP·ID switch의 합을 GT로 나눈 오류율입니다. MOTA는 이 오류율을 1에서 빼므로 0.85입니다."
      - "0.81은 주어진 FN 8, FP 4, ID switch 3을 MOTA 식에 대입한 결과가 아닙니다. 세 오류의 합은 15입니다."
      - null
      - "0.97은 ID switch 3만 반영했을 때의 값입니다. MOTA에는 FN과 FP도 함께 포함해야 합니다."
    explanation: "MOTA = 1 - (8 + 4 + 3) / 100 = 0.85입니다."
  - topic: "Kalman Filter"
    prompt: "Kalman filter가 이전 위치와 속도로 예측한 현재 위치는 x=12 m이고, detector 측정은 x=10 m입니다. 측정 잡음이 매우 크다고 판단할 때 보정 결과는 어느 쪽에 더 가까워야 합니까?"
    input_figure:
      src: "/assets/images/study/autonomous-driving/supplementary/kalman-prediction-measurement.svg"
      alt: "1차원 위치축에 detector 측정 10 m와 motion model 예측 12 m가 표시되어 있고, 측정값 주변에는 측정 잡음이 크다는 넓은 범위가 표시됩니다."
      caption: "두 점의 중간값을 기계적으로 고르지 않습니다. 어느 정보를 더 신뢰해야 하는지 판단하세요."
    choices:
      - "예측값 12 m에 더 가까워야 합니다."
      - "측정값 10 m에 정확히 같아야 합니다."
      - "두 값과 무관하게 항상 0 m가 됩니다."
      - "객체 class에 따라 10 m 또는 12 m 중 하나를 임의로 고릅니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "측정 잡음이 크면 filter는 detector 측정을 덜 신뢰합니다. 따라서 측정값에 정확히 맞추기보다 motion prediction에 더 가까운 상태를 유지합니다."
      - "Kalman filter는 상태와 불확실성을 이용해 예측과 측정을 결합합니다. 원점으로 강제 초기화하지 않습니다."
      - "보정 비율은 class가 아니라 예측 공분산과 측정 잡음 공분산의 상대적 크기에 따라 달라집니다."
    explanation: "Kalman gain은 예측과 측정의 불확실성을 비교합니다. 측정 잡음이 클수록 측정값의 보정 영향이 작아집니다."
  - topic: "Kalman Filter"
    prompt: "앞 차량이 두 frame 동안 가려져 detection이 없을 때 Kalman filter의 역할과 한계를 가장 정확히 설명한 것은 무엇입니까?"
    choices:
      - "Motion model로 상태를 잠시 예측할 수 있지만, 긴 가림이나 급격한 운동에서는 오차와 불확실성이 커질 수 있습니다."
      - "Detection이 없으면 실제 차량의 위치를 오차 없이 계속 알 수 있습니다."
      - "Appearance embedding만으로 다음 위치와 속도를 계산합니다."
      - "가림이 시작되면 해당 track을 반드시 같은 frame에서 삭제합니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "측정이 없으면 예측을 보정할 관측값도 없습니다. Motion model이 실제 운동과 다르면 시간이 지날수록 상태 오차가 커질 수 있습니다."
      - "Appearance embedding은 DeepSORT의 시각 특징입니다. Kalman filter는 위치·속도 같은 동적 상태와 공분산을 사용합니다."
      - "Track 삭제 시점은 별도 lifecycle 규칙이 결정합니다. Kalman filter 자체가 detection 누락 즉시 삭제를 명령하지 않습니다."
    explanation: "Kalman prediction은 짧은 detection 누락을 이어 주지만 관측 없는 장기 예측을 확정된 위치로 만들지는 못합니다."
  - topic: "MOTA"
    prompt: "두 tracker의 MOTA가 같지만 A는 ID switch가 많고 B는 FN이 많습니다. 이 결과를 어떻게 해석해야 합니까?"
    choices:
      - "MOTA가 같으므로 두 tracker의 실패 양상도 같습니다."
      - "MOTA는 FN·FP·ID switch를 한 식에 합치므로, 같은 점수라도 오류 구성과 실제 영향은 따로 확인해야 합니다."
      - "ID switch는 MOTA에 포함되지 않으므로 A의 값은 잘못 계산되었습니다."
      - "FN은 box 위치 오차이므로 MOTA와 관계없습니다."
    answer_index: 1
    wrong_reasons:
      - "같은 합계 점수는 오류 종류별 개수가 같다는 뜻이 아닙니다. ID 유지 실패와 객체 누락은 downstream prediction에 서로 다른 영향을 줄 수 있습니다."
      - null
      - "MOTA 식에는 FN, FP, ID switch가 모두 포함됩니다. 다만 하나의 값으로 합쳐지므로 각 항목을 별도로 읽어야 합니다."
      - "FN은 존재하는 GT 객체를 놓친 횟수입니다. Box 위치 정밀도와는 다른 오류이며 MOTA의 분자에 포함됩니다."
    explanation: "MOTA 하나만으로 오류의 종류와 box 위치 품질을 모두 설명할 수 없습니다. FN·FP·ID switch의 구성도 함께 보고해야 합니다."
  - topic: "ADE와 FDE"
    prompt: "그림에서 같은 시점의 예측 위치와 실제 위치를 짝지어 보세요. 이 예측의 ADE와 FDE는 각각 얼마입니까?"
    input_figure:
      src: "/assets/images/study/autonomous-driving/supplementary/ade-fde-three-steps.svg"
      alt: "t1, t2, t3의 정답 위치와 예측 위치 사이 오차가 각각 1 m, 2 m, 3 m로 표시됩니다."
      caption: "각 선분에 표시된 값의 단위는 미터입니다."
    choices:
      - "ADE 2 m, FDE 3 m"
      - "ADE 3 m, FDE 2 m"
      - "ADE 6 m, FDE 3 m"
      - "ADE 2 m, FDE 2 m"
    answer_index: 0
    wrong_reasons:
      - null
      - "ADE와 FDE를 서로 바꾼 값입니다. ADE는 세 시점 평균 2 m이고 FDE는 마지막 시점 3 m입니다."
      - "6 m는 세 위치 오차의 합이며 평균이 아닙니다. ADE는 합을 시점 수 3으로 나눠 2 m가 됩니다."
      - "ADE는 2 m가 맞지만 FDE는 평균이 아니라 마지막 시점의 3 m입니다."
    explanation: "ADE는 세 오차의 평균인 2 m입니다. FDE는 마지막 시점 오차인 3 m입니다."
    solution_table:
      caption: "ADE와 FDE 계산"
      headers: ["지표", "사용하는 오차", "계산", "결과"]
      rows:
        - ["ADE", "t1, t2, t3", "(1 + 2 + 3) / 3", "2 m"]
        - ["FDE", "마지막 t3", "3", "3 m"]
  - topic: "ADE와 FDE"
    prompt: "모델 A의 ADE/FDE는 1.0 m/3.0 m이고 모델 B는 1.8 m/0.5 m입니다. 가장 정확한 해석은 무엇입니까?"
    choices:
      - "모델 A는 평균 중간 경로가 더 가깝고, 모델 B는 마지막 위치가 더 가깝습니다."
      - "모델 B가 두 지표에서 모두 더 좋습니다."
      - "FDE가 작으면 모든 중간 시점 오차도 반드시 작습니다."
      - "ADE와 FDE는 같은 식이므로 두 모델의 결과는 모순입니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "모델 B는 FDE가 작지만 ADE는 모델 A보다 큽니다. 평가 목적에 따라 중간 경로와 최종 위치의 중요도를 나누어 봐야 합니다."
      - "FDE는 마지막 시점만 측정합니다. 마지막 점을 맞혀도 중간 경로가 크게 돌아가면 ADE는 클 수 있습니다."
      - "ADE는 전체 horizon의 평균 위치 오차이고 FDE는 마지막 시점의 위치 오차입니다. 서로 다른 실패를 측정합니다."
    explanation: "ADE와 FDE는 어느 하나가 다른 하나를 대신하지 않습니다. 전체 움직임과 도착 위치를 각각 비교해야 합니다."
  - topic: "TNT"
    prompt: "좌회전과 직진 가능성이 반반인 상황에서 하나의 평균 trajectory가 위험한 이유는 무엇입니까?"
    input_figure:
      src: "/assets/images/study/autonomous-driving/supplementary/multimodal-average-trajectory.svg"
      alt: "교차로에서 하나의 후보는 좌회전하고 다른 후보는 직진합니다. 두 좌표를 평균한 점선 경로는 두 주행 모드 사이의 교차로 중앙을 대각선으로 지납니다."
      caption: "좌회전, 직진, 두 후보의 좌표별 평균을 같은 교차로 위에서 비교하세요."
    sample: "두 의도가 평균되어 차선 밖이나 교차로 중앙처럼 실제로는 가능하지 않은 경로가 될 수 있습니다. 서로 다른 미래를 별도 후보로 유지해야 합니다."
    explanation: "단일 평균이 multimodal future를 지운다는 점과, 다중 후보가 필요하다는 점을 포함하면 됩니다."
  - topic: "TNT"
    prompt: "TNT가 endpoint를 선택한 뒤 전체 trajectory를 다시 scoring하는 이유는 무엇입니까?"
    choices:
      - "끝점까지의 직선거리를 전체 궤적의 오차로 대신하기 위해서"
      - "끝점 확률이 가장 높으면 중간 궤적도 항상 최적이기 때문"
      - "시작점이 같으면 서로 다른 후보를 같은 궤적으로 취급하기 위해서"
      - "끝점만으로는 그곳까지 가는 중간 경로가 얼마나 그럴듯한지 판단할 수 없기 때문"
    answer_index: 3
    wrong_reasons:
      - "끝점까지의 직선거리는 중간 시점의 곡률·차선 준수·충돌 가능성을 나타내지 못합니다. 따라서 전체 궤적 평가를 대신할 수 없습니다."
      - "끝점 확률이 높아도 그곳까지 가는 중간 경로가 비현실적이거나 충돌할 수 있습니다. Endpoint와 trajectory의 타당성은 따로 평가해야 합니다."
      - "같은 시작점에서 출발해도 중간 경로와 끝점이 다른 후보는 서로 다른 궤적입니다. TNT는 이 차이를 scoring에 반영합니다."
      - null
    explanation: "도착 위치와 그곳까지 가는 과정은 다른 평가 대상입니다."
  - topic: "VectorNet"
    prompt: "HD map의 차선과 actor history를 VectorNet 입력으로 표현하는 방법을 가장 정확히 설명한 것은 무엇입니까?"
    choices:
      - "차선과 이동 이력을 선분들의 polyline으로 묶고, polyline 내부 특징과 polyline 사이 관계를 계산합니다."
      - "전체 장면을 한 개의 scalar 속도로 줄입니다."
      - "모든 빈 공간을 고정 해상도 pixel로 채우는 것만 허용합니다."
      - "미래 endpoint의 정답만 입력하고 map은 사용하지 않습니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "한 개의 속도 값으로는 차선 기하, actor별 이동 이력, 상호작용을 보존할 수 없습니다. VectorNet은 여러 polyline feature를 유지합니다."
      - "고정 격자를 채우는 방식은 raster 표현입니다. VectorNet은 지도와 actor trajectory의 선분 구조를 직접 표현합니다."
      - "미래 endpoint는 예측할 대상입니다. VectorNet의 입력은 현재까지의 actor history와 map geometry 같은 장면 맥락입니다."
    explanation: "VectorNet은 선분을 polyline별로 모은 뒤 global interaction graph에서 lane·crosswalk·actor 사이 관계를 계산합니다."
  - topic: "VectorNet"
    prompt: "교차로 장면을 raster 대신 VectorNet으로 처리할 때 기대하는 장점과 필요한 조건의 조합은 무엇입니까?"
    choices:
      - "빈 격자 계산을 줄이고 차선 구조를 보존할 수 있지만, vector map과 polyline 관계 모델링이 필요합니다."
      - "Map 없이도 모든 교통 규칙을 자동으로 완벽히 복원하며 계산량은 항상 0이 됩니다."
      - "Actor 사이 관계를 제거하므로 각 차량을 독립적으로만 예측합니다."
      - "영상 해상도를 높이는 것만으로 polyline의 순서가 정해집니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "Vector 표현도 입력 지도와 학습된 관계 모델이 필요합니다. 모든 교통 규칙과 미래를 자동으로 보장하지 않습니다."
      - "VectorNet의 global graph는 오히려 lane과 actor, actor와 actor 사이의 상호작용을 모델링합니다."
      - "Polyline은 vector map과 actor history에서 구성합니다. Raster 영상 해상도만 높인다고 polyline 구조가 생기지 않습니다."
    explanation: "VectorNet은 희소한 도로 구조를 직접 다루지만, 올바른 vectorization과 polyline 사이 상호작용 계산이 전제됩니다."
  - topic: "주행 계획 기초"
    prompt: "Route, path, trajectory, control command의 차이를 순서대로 설명하세요."
    solution_figure:
      src: "/assets/images/study/autonomous-driving/supplementary/planning-output-levels.svg"
      alt: "Route는 도로 구간의 순서, path는 공간 곡선, trajectory는 시간점이 붙은 곡선, control은 steering·throttle·brake 신호로 그려집니다."
      caption: "네 패널의 공간 정보, 시간 정보, 차량 신호를 순서대로 비교하세요."
    sample: "Route는 도로망에서 통과할 큰 구간의 순서입니다. Path는 시간 정보가 없는 공간 곡선입니다. Trajectory는 시간이 붙은 path입니다. Control command는 trajectory를 따라가기 위한 steering·throttle·brake입니다."
    explanation: "네 용어의 출력 수준과 시간 정보 유무를 구분하면 됩니다."
  - topic: "주행 계획 기초"
    prompt: "Route planner가 A*로 도로망을 탐색할 때 admissible heuristic을 사용하는 주된 이유는 무엇입니까?"
    choices:
      - "남은 실제 비용을 절대로 초과하지 않게 추정하여 최적 경로 보장을 유지하면서 탐색을 줄이기 위해서"
      - "모든 간선의 가중치를 같은 값으로 바꾸기 위해서"
      - "주변 차량의 미래 trajectory를 직접 생성하기 위해서"
      - "선택한 route를 steering command로 즉시 변환하기 위해서"
    answer_index: 0
    wrong_reasons:
      - null
      - "A*는 서로 다른 간선 비용을 그대로 사용할 수 있습니다. Heuristic은 간선 가중치를 같게 만드는 값이 아니라 목표까지 남은 비용의 추정값입니다."
      - "주변 차량의 미래 trajectory 생성은 prediction의 역할입니다. Route planning의 A*는 도로망에서 ego vehicle이 통과할 큰 구간을 찾습니다."
      - "Route는 도로망 수준의 결과입니다. 실제 steering command를 만들려면 behavior·motion planning과 control 단계가 더 필요합니다."
    explanation: "Admissible heuristic은 실제 남은 최소 비용보다 크지 않습니다. 따라서 최적성을 유지하면서 유망한 정점을 먼저 확장할 수 있습니다."
  - topic: "End-to-End 주행"
    prompt: "기록된 영상에서 steering MSE가 낮은 모델이 실제 주행에서 차선을 벗어났습니다. 가장 관련 깊은 문제는 무엇입니까?"
    choices:
      - "테스트 영상의 길이가 길어질수록 평균 제곱 오차가 반드시 작아지는 현상"
      - "차량이 원래 경로를 벗어났어도 기록 영상의 다음 프레임에 그 결과가 이미 반영되는 현상"
      - "작은 조향 오차 뒤에 차량이 학습 때 보지 못한 위치로 이동하고, 다음 판단도 틀리는 현상"
      - "모델이 예측한 조향각과 전문가의 조향각이 조금만 달라도 무조건 충돌하는 현상"
    answer_index: 2
    wrong_reasons:
      - "영상 길이가 길어진다고 MSE가 반드시 작아지지는 않습니다. 문제의 핵심은 평균 방식이 아니라 모델 행동이 만든 새로운 상태입니다."
      - "기록 영상의 다음 frame은 전문가가 실제로 수행한 행동의 결과입니다. 모델이 다른 조향을 했을 때 생길 상태는 그 영상에 반영되지 않습니다."
      - null
      - "작은 조향 오차가 항상 즉시 충돌을 뜻하지는 않습니다. 다만 오차가 누적되어 학습 분포 밖 상태로 이동하면 이후 판단 실패가 커질 수 있습니다."
    explanation: "전문가가 방문한 상태에서의 낮은 imitation error는 모델이 만든 새로운 상태에서의 복구를 보장하지 않습니다."
  - topic: "End-to-End 주행"
    prompt: "Closed-loop actor–critic 주행에서 critic의 값은 높지만 차량이 보도에 가까이 붙는 행동을 반복합니다. 가장 먼저 점검할 것은 무엇입니까?"
    choices:
      - "Actor가 camera 입력을 받는지 여부만 확인합니다."
      - "Reward가 진행 속도만 크게 보상하고 안전 여유나 차선 준수를 충분히 벌점 주지 않았는지 확인합니다."
      - "Critic을 object detector로 교체합니다."
      - "전문가 steering MSE만 낮추면 reward 정의와 무관하게 문제가 해결됩니다."
    answer_index: 1
    wrong_reasons:
      - "입력 확인도 필요할 수 있지만, 높은 critic 값과 위험 행동이 함께 나타났다면 critic이 학습한 return의 기준인 reward 정의를 먼저 점검해야 합니다."
      - null
      - "Critic은 state–action의 장기 return을 평가합니다. Object detector는 장면의 객체를 찾는 모듈이므로 같은 역할을 대신하지 않습니다."
      - "Open-loop steering MSE는 전문가 행동과의 차이를 측정합니다. Reward가 위험 행동을 높게 평가하는 문제를 자동으로 바로잡지 못합니다."
    explanation: "Actor는 행동을 만들고 critic은 reward에 따른 장기 return을 평가합니다. Reward가 안전 목표를 빠뜨리면 높은 return도 안전한 주행을 뜻하지 않습니다."
  - topic: "Neural Motion Planner"
    prompt: "Neural Motion Planner가 각 timestep의 최소 cost pixel을 그대로 연결하지 않는 이유를 설명하세요."
    input_figure:
      src: "/assets/images/study/autonomous-driving/supplementary/per-timestep-cost-minima.svg"
      alt: "네 미래 시각의 cost grid에서 가장 낮은 cost cell을 각각 고르면 위치가 아래, 위, 가운데, 위로 크게 뛰며 점선 연결이 급격히 꺾입니다."
      caption: "파란 cell은 각 미래 시각에서 따로 고른 최소 cost 위치입니다. 네 위치를 시간 순서대로 읽어 보세요."
    sample: "시점별 최저점은 서로 멀리 떨어져 차량이 따라갈 수 없는 경로가 될 수 있습니다. 조향과 가속도 제약을 만족하는 trajectory 후보를 먼저 만들고 누적 cost를 비교해야 합니다."
    explanation: "독립적인 최저점과 물리적으로 실행 가능한 trajectory의 차이를 포함하면 됩니다."
  - topic: "Neural Motion Planner"
    prompt: "Neural Motion Planner의 학습에서 사람 trajectory의 cost가 4이고 sampled negative trajectory의 cost가 5입니다. 요구 margin이 2라면 이 쌍을 어떻게 해석해야 합니까?"
    choices:
      - "사람 trajectory가 더 낮으므로 margin 조건도 이미 만족합니다."
      - "두 cost의 차이가 1뿐이므로 negative cost가 사람 cost보다 최소 2 높아지도록 추가 loss가 필요합니다."
      - "Negative trajectory의 cost를 4보다 낮추어야 합니다."
      - "정답 cost volume이 있으므로 두 trajectory의 cost 차이는 학습에 사용하지 않습니다."
    answer_index: 1
    wrong_reasons:
      - "순서만 맞는 것으로는 부족합니다. 요구 margin이 2이면 negative cost는 사람 cost 4보다 최소 2 큰 6 이상이어야 합니다."
      - null
      - "Negative trajectory는 사람 trajectory보다 선호되지 않아야 하므로 cost를 더 낮추는 방향은 학습 목적과 반대입니다."
      - "Neural Motion Planner에는 위치마다 정답인 cost volume이 없습니다. 사람 trajectory와 sampled negative의 상대 cost를 max-margin loss로 학습합니다."
    explanation: "Max-margin 학습은 사람 trajectory를 negative보다 단순히 낮게 두는 데 그치지 않고 정해진 간격만큼 낮게 만들도록 요구합니다."
  - topic: "End-to-End 주행"
    prompt: "운전자 trajectory L2는 낮지만 collision rate가 높은 모델을 어떻게 평가해야 합니까?"
    sample: "L2는 사람과의 유사성을, collision rate는 안전의 다른 측면을 측정합니다. 한 지표만으로 우열을 단정할 수 없고, open-loop인지 closed-loop인지도 확인해야 합니다."
    explanation: "지표가 답하는 질문의 차이와 평가 환경을 모두 언급하면 됩니다."
  - topic: "GPT-Driver"
    prompt: "GPT-Driver와 LMDrive의 입력 차이를 가장 정확히 설명한 것은 무엇입니까?"
    choices:
      - "GPT-Driver는 구조화된 장면 설명을 글로 받고, LMDrive는 sensor feature와 navigation instruction을 함께 사용합니다."
      - "GPT-Driver만 camera와 LiDAR raw feature를 직접 받습니다."
      - "LMDrive는 navigation instruction을 사용하지 않습니다."
      - "두 모델 모두 Hungarian cost matrix만 입력받습니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "GPT-Driver는 camera와 LiDAR의 raw feature를 직접 받는 구조로 설명되지 않습니다. 앞 단계가 만든 구조화된 장면 정보를 언어 형태로 입력받습니다."
      - "LMDrive는 navigation instruction을 sensor feature와 함께 사용합니다. Instruction은 목표 방향을, sensor는 현재 주행 가능 상태를 제공합니다."
      - "Hungarian cost matrix는 tracking의 data association 입력입니다. GPT-Driver와 LMDrive의 주행 장면·명령 입력을 설명하지 못합니다."
    explanation: "GPT-Driver는 앞 단계가 만든 언어화된 장면 정보를 사용합니다. LMDrive는 sensor feature와 instruction을 모델 안에서 연결합니다."
  - topic: "GPT-Driver"
    prompt: "GPT-Driver가 '앞 보행자가 횡단할 수 있으므로 감속한다'는 reasoning과 trajectory를 출력했습니다. 이 설명을 안전성 증거로 사용할 때 필요한 태도는 무엇입니까?"
    choices:
      - "설명이 자연스러우면 trajectory의 충돌 가능성을 더 검사할 필요가 없습니다."
      - "Reasoning의 객체·위치 근거와 실제 trajectory의 충돌·차선 위반을 별도로 검증해야 합니다."
      - "언어 설명만 평가하고 trajectory 좌표는 버려야 합니다."
      - "GPT-Driver는 raw sensor를 직접 읽으므로 앞 단계의 장면 설명 오류는 발생할 수 없습니다."
    answer_index: 1
    wrong_reasons:
      - "그럴듯한 설명이 실제 장면과 일치하거나 안전한 trajectory를 보장하지 않습니다. 설명과 주행 결과를 각각 확인해야 합니다."
      - null
      - "GPT-Driver의 출력에는 reasoning과 trajectory가 모두 포함됩니다. 실제 주행 가능성과 안전을 평가하려면 좌표 결과도 필요합니다."
      - "GPT-Driver는 앞 단계가 구조화한 장면 정보를 글로 받습니다. 그 변환에서 누락되거나 잘못 표현된 정보가 planning에 전달될 수 있습니다."
    explanation: "언어화된 reasoning은 판단을 조사하는 단서입니다. 충돌률·차선 위반과 장면 근거 검증을 대신하지 않습니다."
  - topic: "LMDrive"
    prompt: "Navigation instruction은 좌회전을 요구하지만, 왼쪽 차선이 공사 차량으로 막힌 상황입니다. LMDrive 구조에서 두 입력의 역할을 가장 정확히 설명한 것은 무엇입니까?"
    choices:
      - "Instruction만 따르면 되므로 sensor feature는 무시합니다."
      - "Sensor feature가 목적지를 정하고 instruction은 장애물의 3D 위치를 측정합니다."
      - "Instruction은 목표 방향을 제공하고 sensor feature는 현재 좌회전이 가능한지 판단할 장면 근거를 제공합니다."
      - "두 입력은 Hungarian algorithm의 cost matrix로만 변환됩니다."
    answer_index: 2
    wrong_reasons:
      - "Instruction은 어디로 갈지 알려 주지만 현재 경로가 막혔는지는 보여 주지 않습니다. 안전한 행동을 위해 sensor feature가 필요합니다."
      - "두 역할이 반대입니다. Navigation instruction이 목표를 주고 camera·LiDAR feature가 현재 장면의 장애물과 주행 가능 상태를 나타냅니다."
      - null
      - "Hungarian cost matrix는 tracking의 일대일 data association에 사용합니다. LMDrive는 sensor token과 instruction을 결합해 주행 출력을 만듭니다."
    explanation: "LMDrive는 navigation instruction의 목표와 multi-view camera·LiDAR의 현재 장면 정보를 함께 사용합니다. 목표와 실행 가능성을 구분해야 합니다."
  - topic: "LMDrive"
    prompt: "LMDrive에서 Q-Former와 adapter가 필요한 이유를 가장 정확히 설명한 것은 무엇입니까?"
    choices:
      - "Camera·LiDAR feature를 language model이 사용할 token 표현으로 연결하기 위해서"
      - "Navigation instruction을 삭제하고 sensor 입력만 남기기 위해서"
      - "모든 frame의 detection ID를 Hungarian algorithm으로 재배정하기 위해서"
      - "Closed-loop 행동이 다음 관측에 미치는 영향을 제거하기 위해서"
    answer_index: 0
    wrong_reasons:
      - null
      - "LMDrive는 sensor feature와 navigation instruction을 함께 사용합니다. 연결 모듈의 목적은 instruction을 삭제하는 것이 아닙니다."
      - "Data association은 tracker의 역할입니다. Q-Former와 adapter는 시각·LiDAR 특징과 language model 표현 사이를 연결합니다."
      - "Closed-loop에서는 행동이 다음 관측을 바꾸는 관계를 보존해야 합니다. 표현 연결 모듈이 이 인과 관계를 제거하지 않습니다."
    explanation: "LMDrive는 sensor encoder의 출력을 Q-Former와 adapter로 변환해 language model이 instruction과 함께 읽도록 합니다."
  - topic: "Epona와 폐루프 시뮬레이션"
    prompt: "Physics-based simulation과 diffusion world model을 비교하세요."
    sample: "물리 기반 방식은 사람이 구현한 환경과 물리 규칙으로 다음 상태를 계산하며 구현 비용과 reality gap이 있습니다. Diffusion world model은 데이터에서 장면 변화 분포를 학습해 미래 영상을 생성하며 물리적 타당성과 긴 시간 일관성을 검증해야 합니다."
    explanation: "각 방식의 생성 원리와 대표 한계를 하나씩 포함하면 됩니다."
  - topic: "Epona와 폐루프 시뮬레이션"
    prompt: "Epona가 생성한 20초 주행 영상이 매우 자연스럽지만, 같은 차량의 크기와 위치가 중간에 갑자기 바뀝니다. 가장 타당한 판단은 무엇입니까?"
    choices:
      - "영상이 자연스러우므로 물리적 타당성과 planner 평가도 자동으로 통과합니다."
      - "Diffusion world model의 장기 시간 일관성과 차량 운동의 물리적 타당성을 별도로 검증해야 합니다."
      - "CARLA의 렌더링이 아니므로 closed-loop 평가에는 항상 더 정확합니다."
      - "초기 frame을 조건으로 사용했으므로 이후 객체 상태는 반드시 보존됩니다."
    answer_index: 1
    wrong_reasons:
      - "시각적 사실감과 물리적 일관성은 다른 조건입니다. 자연스러운 frame도 시간축에서 객체 상태나 운동 법칙을 어길 수 있습니다."
      - null
      - "데이터 기반 영상 생성이 물리 기반 simulation보다 항상 정확하다는 보장은 없습니다. 두 방식 모두 reality gap과 평가 조건을 확인해야 합니다."
      - "초기 frame은 생성 조건이지만 긴 horizon의 객체 정체성과 기하 구조를 자동으로 보장하지 않습니다."
    explanation: "Epona 같은 diffusion world model은 미래 영상을 만들 수 있지만, 장기 일관성과 물리적 안전성을 시각 품질과 분리해 평가해야 합니다."
  - topic: "추적 파이프라인 진단"
    prompt: "가림 뒤 앞 차량의 ID가 바뀌고 predictor의 속도 예측도 갑자기 달라졌습니다. 어느 단계부터 점검해야 합니까?"
    input_figure:
      src: "/assets/images/study/autonomous-driving/supplementary/track-occlusion-timeline.svg"
      alt: "앞 차량이 ID 7, 속도 8 m/s로 보이다가 두 frame 동안 가려지고, 다시 나타났을 때 ID 12와 속도 3 m/s로 표시됩니다."
      caption: "네 frame에서 ID와 속도 출력이 어떻게 달라졌는지 시간 순서대로 확인하세요."
    choices:
      - "예측 단계에서 가능한 미래 경로의 개수가 충분했는지"
      - "추적 단계에서 다른 차량의 이동 이력이 앞 차량의 이력에 섞였는지"
      - "계획 단계에서 충돌 비용의 가중치를 너무 작게 두었는지"
      - "제어 단계에서 목표 속도를 따라가는 데 지연이 있었는지"
    answer_index: 1
    wrong_reasons:
      - "미래 경로 후보 수는 prediction의 multimodality 문제입니다. 여기서는 가림 직후 ID가 먼저 바뀌었으므로 predictor보다 upstream tracking 이력을 점검해야 합니다."
      - null
      - "충돌 비용 가중치는 ego planning 후보 선택에 영향을 줍니다. 다른 차량의 ID와 속도 이력이 갑자기 바뀐 원인을 설명하지 못합니다."
      - "제어 지연은 선택된 ego trajectory를 따라가는 과정의 문제입니다. 앞 차량의 track ID와 predictor 입력 이력이 바뀐 현상보다 downstream 단계입니다."
    explanation: "앞 단계의 ID 오류로 prediction history가 끊겼을 수 있습니다. Tracking부터 중간 출력을 순서대로 확인합니다."
---

# Autonomous Driving Computing: Final Quiz

Select an answer to check multiple-choice questions. Write a response before comparing written questions with the sample and criteria.

[Back to the final review]({{ "/study/autonomous-driving/final-review/" | relative_url }})

{% include final-quiz.html %}
