---
layout: default
title: "Speech and Audio Recognition: Final Quiz"
permalink: /study/speech-and-audio-recognition/final-quiz/
review_url: /study/speech-and-audio-recognition/final-review/
quiz_questions:
  - topic: "Lecture 6"
    prompt: "Magnitude mask 기반 음원 분리의 흐름으로 가장 알맞은 것은?"
    choices:
      - "혼합 파형에서 화자 순서를 먼저 정한 뒤 mask를 만든다."
      - "모델이 mask를 추정하고, 혼합 표현에 적용한 뒤 decoder 또는 iSTFT로 파형을 복원한다."
      - "Mel spectrogram만 만들면 위상까지 자동 복원된다."
      - "정답 파형 없이도 학습 때 정답 mask를 직접 계산한다."
    answer_index: 1
    explanation: "Mask는 magnitude, complex spectrum, 학습된 feature 등 모델이 정의한 표현에 적용됩니다. 표현과 복원 방식을 함께 확인해야 합니다."
  - topic: "Lecture 6"
    prompt: "한 time-frequency bin의 혼합 magnitude가 8이고 예측 mask가 0.25라면, masked magnitude는?"
    answer: 2
    tolerance: 0.001
    unit_label: "(숫자)"
    answer_display: "2"
    response_label: "Masked magnitude"
    explanation: "8 × 0.25 = 2입니다. Mask 적용 위치의 값이 바뀌며, 이것만으로 파형 위상이 새로 추정되는 것은 아닙니다."
  - topic: "Lecture 7"
    prompt: "PIT(Permutation Invariant Training)가 해결하는 핵심 문제는?"
    choices:
      - "두 마이크의 도착 시간차를 보정한다."
      - "모든 frame에서 출력 화자의 수를 자동으로 늘린다."
      - "모델 출력과 정답 source의 가능한 할당 중 loss가 가장 작은 대응을 선택한다."
      - "파형의 sample alignment를 임의로 이동한다."
    answer_index: 2
    explanation: "PIT는 source 출력 순서의 모호성을 처리합니다. 파형 내부의 시간 순서나 sample alignment를 바꾸는 방법은 아닙니다."
  - topic: "Lecture 8"
    prompt: "MVDR의 제약식 wᴴa = 1이 뜻하는 것은?"
    choices:
      - "가정한 목표 방향의 steering vector에 대한 gain을 1로 유지한다."
      - "모든 방향의 소리를 같은 크기로 통과시킨다."
      - "공분산 행렬의 모든 원소를 1로 만든다."
      - "출력 신호의 에너지를 항상 1로 정규화한다."
    answer_index: 0
    explanation: "이 distortionless constraint 아래에서 출력 잡음 전력을 최소화합니다. Steering vector가 실제 목표와 다르면 보존 대상도 어긋날 수 있습니다."
  - topic: "Lectures 8–9"
    prompt: "DAS와 MVDR를 가장 정확히 비교한 것은?"
    choices:
      - "DAS는 공분산 역행렬이 필수이고, MVDR는 지연만 맞춘다."
      - "둘은 steering vector를 사용하지 않는다."
      - "MVDR는 조향 오차와 공분산 추정에 영향을 받지 않는다."
      - "DAS는 조향한 채널을 더하고, MVDR는 목표 방향을 보존하면서 관측 공분산에 맞춰 간섭을 줄인다."
    answer_index: 3
    explanation: "MVDR의 적응 가중치는 장점이지만, 표본 부족·역행렬 불안정·steering mismatch에는 민감합니다."
  - topic: "Lecture 9"
    prompt: "관측 벡터 x로 만든 x xᴴ에서 비대각 원소가 주로 담는 정보는?"
    choices:
      - "각 채널 하나의 전력만 담는다."
      - "서로 다른 채널 사이의 복소 상관 관계를 담는다."
      - "화자의 정답 문자열을 담는다."
      - "주파수 bin 수만 담는다."
    answer_index: 1
    explanation: "대각 원소는 채널별 전력입니다. 비대각 원소는 상대 크기와 위상 관계를 포함하며, H는 켤레 전치입니다."
  - topic: "Lecture 9"
    prompt: "신경망 기반 빔포밍의 일반적인 처리 순서는?"
    choices:
      - "필터 출력 → mask 추정 → 공분산 삭제"
      - "화자 문자열 생성 → steering vector 제거 → 파형 합산"
      - "음성·잡음 mask 추정 → mask로 공간 공분산 가중 추정 → 빔포머 가중치 계산 → 다채널 관측에 적용"
      - "각 채널의 magnitude만 더하면 학습이 끝난다."
    answer_index: 2
    explanation: "Mask는 time-frequency bin의 기여도를 가중합니다. 가중 합은 mask 합 등으로 정규화해 규모가 frame 수에 따라 달라지지 않게 합니다."
  - topic: "Lecture 10"
    prompt: "GCC-PHAT, SRP, MUSIC의 출력 관계로 알맞은 것은?"
    choices:
      - "GCC-PHAT은 마이크 쌍의 지연 후보를, SRP는 방향별 빔포밍 전력을, MUSIC은 noise subspace 기반 pseudo-spectrum을 만든다."
      - "셋 모두 실제 음압 power를 같은 식으로 계산한다."
      - "MUSIC은 공분산이나 source 수 가정이 필요 없다."
      - "GCC-PHAT은 최종 방위각만 출력하고 TDOA는 사용하지 않는다."
    answer_index: 0
    explanation: "MUSIC의 봉우리는 noise subspace와 거의 직교하는 steering vector를 뜻합니다. 높이를 실제 출력 power로 해석하면 안 됩니다."
  - topic: "Lecture 10"
    prompt: "마이크 간격이 0.20 m이고 음속이 343 m/s일 때 가능한 최대 TDOA의 크기는 약 얼마인가?"
    answer: 0.583
    tolerance: 0.003
    unit: "ms"
    answer_display: "약 0.583"
    response_label: "Maximum TDOA"
    explanation: "0.20 / 343 s ≈ 0.000583 s = 0.583 ms입니다. 실제 TDOA는 배열 기하와 입사 방향에 따라 이 범위 안에서 달라집니다."
  - topic: "Lecture 11"
    prompt: "FDTD와 기하음향의 선택을 가장 정확히 설명한 것은?"
    choices:
      - "FDTD는 반사와 회절을 표현할 수 없고 직선 경로만 계산한다."
      - "기하음향은 모든 저주파 파동 현상을 정확히 푼다."
      - "두 방법의 계산량과 가정은 주파수·공간 크기와 무관하다."
      - "FDTD는 파동 현상을 표현하지만 고주파·3차원에서 비싸고, 기하음향은 파장이 물체보다 충분히 짧을 때 경로로 근사한다."
    answer_index: 3
    explanation: "높은 주파수는 더 촘촘한 공간·시간 격자를 요구합니다. 회절과 간섭이 중요한 저주파는 파동 계산이 유리할 수 있습니다."
  - topic: "Lecture 11"
    prompt: "Room impulse response(RIR)를 마른 음성과 convolution하면 무엇을 얻는가?"
    choices:
      - "원래 음성의 transcript"
      - "해당 음원–마이크 배치의 직접음·반사·잔향이 적용된 수음 신호"
      - "모든 마이크에서 같은 SNR의 잡음"
      - "원래 음성보다 항상 짧은 신호"
    answer_index: 1
    explanation: "RIR은 경로별 지연과 감쇠를 시간축에 모읍니다. 위치나 방 조건이 달라지면 RIR도 달라집니다."
  - topic: "Lecture 11"
    prompt: "EDC의 −5 dB부터 −35 dB까지 감소하는 데 0.30 s가 걸렸다. T30 방식의 RT60 추정값은?"
    answer: 0.6
    tolerance: 0.001
    unit: "s"
    answer_display: "0.60"
    response_label: "Estimated RT60"
    explanation: "관측 구간은 30 dB 감소입니다. 같은 기울기를 60 dB로 외삽하므로 0.30 × 2 = 0.60 s입니다."
  - topic: "Lecture 11"
    prompt: "직접음 에너지가 2, 반사·잔향 에너지가 6이면 DRR은 약 얼마인가? 10 log₁₀(직접음/나머지)을 사용한다."
    answer: -4.77
    tolerance: 0.03
    unit: "dB"
    answer_display: "약 −4.77"
    response_label: "DRR"
    explanation: "10 log₁₀(2/6) = 10 log₁₀(1/3) ≈ −4.77 dB입니다. DRR은 시간 길이가 아니라 에너지 비입니다."
  - topic: "Lecture 11"
    prompt: "RT60이 같은 두 방에서 C50이 서로 다를 수 있는 이유를 한 문장으로 설명하라."
    sample: "RT60은 전체 감쇠 기울기에서 잔향 시간을 보지만, C50은 직접음 기준 50 ms 전후의 에너지 비를 보므로 초기 반사의 분포가 다르면 RT60이 같아도 C50은 달라질 수 있습니다."
    explanation: "두 지표의 입력 구간이 다르다는 점과 초기·후기 에너지 분포가 달라질 수 있다는 점을 모두 썼는지 확인합니다."
  - topic: "Lecture 11"
    prompt: "기준 마이크에서 음성 에너지 Pₓ=1, 잡음 에너지 Pᵥ=0.25이다. 목표 SNR이 10 dB일 때 잡음 진폭 계수 g는 약 얼마인가?"
    answer: 0.632
    tolerance: 0.003
    unit_label: "(숫자)"
    answer_display: "약 0.632"
    response_label: "Noise amplitude coefficient"
    explanation: "g = √(Pₓ/(10^(10/10)Pᵥ)) = √(1/(10×0.25)) = √0.4 ≈ 0.632입니다. 같은 g를 모든 채널 잡음에 적용하면 채널 간 상대 관계를 보존합니다."
---

# Speech and Audio Recognition: Final Quiz

Practice Lectures 6–11 with multiple-choice, numeric, and written-response questions. Numeric answers are checked with the displayed unit and a small rounding tolerance. These are author-created study questions, not official exam questions.

[Back to the final review]({{ "/study/speech-and-audio-recognition/final-review/" | relative_url }})

{% include final-quiz.html %}
