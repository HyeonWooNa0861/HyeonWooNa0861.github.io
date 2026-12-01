---
layout: default
title: "Autonomous Driving Computing: Final Quiz"
permalink: /study/autonomous-driving/final-quiz/
review_url: /study/autonomous-driving/final-review/
quiz_questions:
  - prompt: "Detection과 tracking의 차이를 가장 정확히 설명한 것은 무엇입니까?"
    choices:
      - "Detection은 현재 frame의 객체 위치를 찾고, tracking은 frame 사이에서 같은 객체의 ID를 연결합니다."
      - "Detection은 속도를 찾고, tracking은 class만 찾습니다."
      - "Detection과 tracking은 항상 같은 출력을 냅니다."
      - "Tracking은 GT가 있을 때만 실행할 수 있습니다."
    answer_index: 0
    explanation: "Class가 같아도 서로 다른 객체일 수 있습니다. Tracking은 시간에 걸친 동일 객체의 연결을 추가합니다."
  - prompt: "두 track이 같은 detection을 최근접 후보로 골랐습니다. Hungarian algorithm이 필요한 핵심 이유는 무엇입니까?"
    choices:
      - "각 track의 class를 다시 분류하기 위해서"
      - "행과 열이 중복되지 않는 전체 배정의 최소 비용을 찾기 위해서"
      - "모든 비용을 0으로 만들기 위해서"
      - "새 객체에 자동으로 올바른 ID를 만들기 위해서"
    answer_index: 1
    explanation: "개별 최근접 선택은 충돌할 수 있습니다. Hungarian algorithm은 전체 일대일 배정을 비교합니다. 새 ID 생성은 별도 track 관리 규칙입니다."
  - prompt: "Kalman filter와 DeepSORT의 관계를 가장 정확히 설명한 것은 무엇입니까?"
    choices:
      - "둘 다 image detector입니다."
      - "Kalman filter는 상태 추정기이고, DeepSORT는 motion·appearance·association을 결합한 tracking system입니다."
      - "DeepSORT는 Kalman filter 없이 GT만 사용합니다."
      - "Kalman filter는 appearance embedding만 계산합니다."
    answer_index: 1
    explanation: "Kalman filter는 위치와 속도 상태를 예측·보정합니다. DeepSORT는 이를 포함해 여러 tracking 단계를 묶습니다."
  - prompt: "전체 GT가 100, FN이 8, FP가 4, ID switch가 3이면 MOTA는 얼마입니까?"
    choices:
      - "0.15"
      - "0.81"
      - "0.85"
      - "0.97"
    answer_index: 2
    explanation: "MOTA = 1 - (8 + 4 + 3) / 100 = 0.85입니다."
  - prompt: "세 미래 시점의 위치 오차가 1 m, 2 m, 3 m일 때 ADE와 FDE는 각각 얼마입니까?"
    choices:
      - "ADE 2 m, FDE 3 m"
      - "ADE 3 m, FDE 2 m"
      - "ADE 6 m, FDE 3 m"
      - "ADE 2 m, FDE 2 m"
    answer_index: 0
    explanation: "ADE는 세 오차의 평균인 2 m입니다. FDE는 마지막 시점 오차인 3 m입니다."
  - prompt: "좌회전과 직진 가능성이 반반인 상황에서 하나의 평균 trajectory가 위험한 이유는 무엇입니까?"
    sample: "두 의도가 평균되어 차선 밖이나 교차로 중앙처럼 실제로는 가능하지 않은 경로가 될 수 있습니다. 서로 다른 미래를 별도 후보로 유지해야 합니다."
    explanation: "단일 평균이 multimodal future를 지운다는 점과, 다중 후보가 필요하다는 점을 포함하면 됩니다."
  - prompt: "TNT가 endpoint를 선택한 뒤 전체 trajectory를 다시 scoring하는 이유는 무엇입니까?"
    choices:
      - "끝점까지의 직선거리를 전체 궤적의 오차로 대신하기 위해서"
      - "끝점 확률이 가장 높으면 중간 궤적도 항상 최적이기 때문"
      - "시작점이 같으면 서로 다른 후보를 같은 궤적으로 취급하기 위해서"
      - "끝점만으로는 그곳까지 가는 중간 경로가 얼마나 그럴듯한지 판단할 수 없기 때문"
    answer_index: 3
    explanation: "도착 위치와 그곳까지 가는 과정은 다른 평가 대상입니다."
  - prompt: "Route, path, trajectory, control command의 차이를 순서대로 설명하세요."
    sample: "Route는 도로망에서 통과할 큰 구간의 순서입니다. Path는 시간 정보가 없는 공간 곡선입니다. Trajectory는 시간이 붙은 path입니다. Control command는 trajectory를 따라가기 위한 steering·throttle·brake입니다."
    explanation: "네 용어의 출력 수준과 시간 정보 유무를 구분하면 됩니다."
  - prompt: "기록된 영상에서 steering MSE가 낮은 모델이 실제 주행에서 차선을 벗어났습니다. 가장 관련 깊은 문제는 무엇입니까?"
    choices:
      - "테스트 영상의 길이가 길어질수록 평균 제곱 오차가 반드시 작아지는 현상"
      - "차량이 원래 경로를 벗어났어도 기록 영상의 다음 프레임에 그 결과가 이미 반영되는 현상"
      - "작은 조향 오차 뒤에 차량이 학습 때 보지 못한 위치로 이동하고, 다음 판단도 틀리는 현상"
      - "모델이 예측한 조향각과 전문가의 조향각이 조금만 달라도 무조건 충돌하는 현상"
    answer_index: 2
    explanation: "전문가가 방문한 상태에서의 낮은 imitation error는 모델이 만든 새로운 상태에서의 복구를 보장하지 않습니다."
  - prompt: "Neural Motion Planner가 각 timestep의 최소 cost pixel을 그대로 연결하지 않는 이유를 설명하세요."
    sample: "시점별 최저점은 서로 멀리 떨어져 차량이 따라갈 수 없는 경로가 될 수 있습니다. 조향과 가속도 제약을 만족하는 trajectory 후보를 먼저 만들고 누적 cost를 비교해야 합니다."
    explanation: "독립적인 최저점과 물리적으로 실행 가능한 trajectory의 차이를 포함하면 됩니다."
  - prompt: "운전자 trajectory L2는 낮지만 collision rate가 높은 모델을 어떻게 평가해야 합니까?"
    sample: "L2는 사람과의 유사성을, collision rate는 안전의 다른 측면을 측정합니다. 한 지표만으로 우열을 단정할 수 없고, open-loop인지 closed-loop인지도 확인해야 합니다."
    explanation: "지표가 답하는 질문의 차이와 평가 환경을 모두 언급하면 됩니다."
  - prompt: "GPT-Driver와 LMDrive의 입력 차이를 가장 정확히 설명한 것은 무엇입니까?"
    choices:
      - "GPT-Driver는 구조화된 장면 설명을 글로 받고, LMDrive는 sensor feature와 navigation instruction을 함께 사용합니다."
      - "GPT-Driver만 camera와 LiDAR raw feature를 직접 받습니다."
      - "LMDrive는 navigation instruction을 사용하지 않습니다."
      - "두 모델 모두 Hungarian cost matrix만 입력받습니다."
    answer_index: 0
    explanation: "GPT-Driver는 앞 단계가 만든 언어화된 장면 정보를 사용합니다. LMDrive는 sensor feature와 instruction을 모델 안에서 연결합니다."
  - prompt: "Physics-based simulation과 diffusion world model을 비교하세요."
    sample: "물리 기반 방식은 사람이 구현한 환경과 물리 규칙으로 다음 상태를 계산하며 구현 비용과 reality gap이 있습니다. Diffusion world model은 데이터에서 장면 변화 분포를 학습해 미래 영상을 생성하며 물리적 타당성과 긴 시간 일관성을 검증해야 합니다."
    explanation: "각 방식의 생성 원리와 대표 한계를 하나씩 포함하면 됩니다."
  - prompt: "가림 뒤 앞 차량의 ID가 바뀌고 predictor의 속도 예측도 갑자기 달라졌습니다. 어느 단계부터 점검해야 합니까?"
    choices:
      - "예측 단계에서 가능한 미래 경로의 개수가 충분했는지"
      - "추적 단계에서 다른 차량의 이동 이력이 앞 차량의 이력에 섞였는지"
      - "계획 단계에서 충돌 비용의 가중치를 너무 작게 두었는지"
      - "제어 단계에서 목표 속도를 따라가는 데 지연이 있었는지"
    answer_index: 1
    explanation: "앞 단계의 ID 오류로 prediction history가 끊겼을 수 있습니다. Tracking부터 중간 출력을 순서대로 확인합니다."
---

# Autonomous Driving Computing: Final Quiz

Select an answer to check multiple-choice questions. Write a response before comparing written questions with the sample and criteria.

[Back to the final review]({{ "/study/autonomous-driving/final-review/" | relative_url }})

{% include final-quiz.html %}
