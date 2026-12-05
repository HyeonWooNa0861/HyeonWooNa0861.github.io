---
layout: default
title: "Speech and Audio Recognition: Final Quiz"
permalink: /study/speech-and-audio-recognition/final-quiz/
review_url: /study/speech-and-audio-recognition/final-review/
quiz_questions:
  - topic: "마스크 기반 음원 분리"
    prompt: "Magnitude mask 기반 음원 분리의 흐름으로 가장 알맞은 것은?"
    choices:
      - "혼합 파형에서 화자 순서를 먼저 정한 뒤 mask를 만든다."
      - "모델이 mask를 추정하고, 혼합 표현에 적용한 뒤 decoder 또는 iSTFT로 파형을 복원한다."
      - "Mel spectrogram만 만들면 위상까지 자동 복원된다."
      - "정답 파형 없이도 학습 때 정답 mask를 직접 계산한다."
    answer_index: 1
    wrong_reasons:
      - "화자를 1번과 2번으로 나누는 순서와 각 성분을 얼마나 남길지는 다른 문제입니다. 마스크는 혼합음의 성분을 얼마나 통과시킬지 추정합니다."
      - null
      - "Mel 대역의 크기에는 원래 복소 스펙트럼의 위상이 저장되지 않습니다. 파형을 만들 때는 혼합 위상을 쓰거나 위상을 따로 추정해야 합니다."
      - "정답 마스크를 직접 계산하려면 목표 음원 같은 참조 정보가 필요합니다. 혼합음만으로 각 화자의 기여도를 바로 알 수는 없습니다."
    explanation: "Mask는 magnitude, complex spectrum, 학습된 feature 등 모델이 정의한 표현에 적용됩니다. 표현과 복원 방식을 함께 확인해야 합니다."
  - topic: "마스크 기반 음원 분리"
    prompt: "한 time-frequency bin의 혼합 magnitude가 8이고 예측 mask가 0.25라면, masked magnitude는?"
    answer: 2
    tolerance: 0.001
    unit_label: "(숫자)"
    answer_display: "2"
    response_label: "Masked magnitude"
    explanation: "8 × 0.25 = 2입니다. Mask 적용 위치의 값이 바뀌며, 이것만으로 파형 위상이 새로 추정되는 것은 아닙니다."
  - topic: "PIT 출력 순열"
    prompt: "PIT(Permutation Invariant Training)가 해결하는 핵심 문제는?"
    choices:
      - "두 마이크의 도착 시간차를 보정한다."
      - "모든 frame에서 출력 화자의 수를 자동으로 늘린다."
      - "모델 출력과 정답 source의 가능한 할당 중 loss가 가장 작은 대응을 선택한다."
      - "파형의 sample alignment를 임의로 이동한다."
    answer_index: 2
    wrong_reasons:
      - "도착 시간차는 마이크 사이의 차이입니다. PIT가 비교하는 것은 예측한 화자와 정답 화자 사이의 짝입니다."
      - "PIT는 주어진 출력들의 짝을 바꿔 손실을 비교합니다. 출력 개수를 늘리는 기능은 아닙니다."
      - null
      - "바꾸는 것은 화자의 배정 순서이지, 한 화자의 파형 안에서 샘플이 놓인 시각이 아닙니다."
    explanation: "PIT는 source 출력 순서의 모호성을 처리합니다. 파형 내부의 시간 순서나 sample alignment를 바꾸는 방법은 아닙니다."
  - topic: "MVDR 빔포밍"
    prompt: "MVDR의 제약식 wᴴa = 1이 뜻하는 것은?"
    choices:
      - "가정한 목표 방향의 steering vector에 대한 gain을 1로 유지한다."
      - "모든 방향의 소리를 같은 크기로 통과시킨다."
      - "공분산 행렬의 모든 원소를 1로 만든다."
      - "출력 신호의 에너지를 항상 1로 정규화한다."
    answer_index: 0
    wrong_reasons:
      - null
      - "이득을 1로 고정하는 대상은 목표 방향뿐입니다. 다른 방향의 간섭까지 같은 크기로 보존하면 잡음을 줄일 수 없습니다."
      - "공분산은 관측한 신호에서 추정합니다. 제약식이 제한하는 것은 공분산의 원소가 아니라 필터가 목표 방향에 보이는 응답입니다."
      - "1은 출력 에너지가 아니라 목표 방향의 이득입니다. 목표 화자가 더 크게 말하면 출력도 커질 수 있습니다."
    explanation: "왜곡 없이 통과시킨다는 조건은 지정한 목표 방향에만 적용됩니다. 다른 방향의 반응은 간섭을 줄이려고 바뀝니다. 조향 방향이 틀리면 실제 화자의 목소리도 약해질 수 있습니다."
  - topic: "DAS와 조향 벡터"
    prompt: "DAS와 MVDR를 가장 정확히 비교한 것은?"
    choices:
      - "DAS는 공분산 역행렬이 필수이고, MVDR는 지연만 맞춘다."
      - "둘은 steering vector를 사용하지 않는다."
      - "MVDR는 조향 오차와 공분산 추정에 영향을 받지 않는다."
      - "DAS는 목표 방향에 맞춰 신호를 더하고, MVDR는 그 방향의 응답을 유지하면서 간섭·잡음 공분산에 맞춰 가중치를 정한다."
    answer_index: 3
    wrong_reasons:
      - "두 방법의 역할이 반대입니다. DAS는 목표 방향에 맞게 채널을 정렬해 더하고, MVDR는 공분산을 이용해 채널별 가중치를 정합니다."
      - "DAS의 지연 보정에도 어디에서 오는 신호를 맞출지 알아야 합니다. MVDR도 그 방향의 응답을 유지하도록 가중치를 구합니다."
      - "틀린 방향을 지정하면 MVDR는 실제 화자가 아니라 지정한 방향을 보존합니다. 공분산을 부정확하게 추정해도 가중치가 달라집니다."
      - null
    explanation: "8강에서 MVDR는 목표를 뺀 간섭·잡음의 출력 전력을 줄입니다. 같은 목표 보존 조건에서 목표까지 포함한 혼합 신호의 출력 전력을 줄이는 방식은 MPDR입니다."
  - topic: "공간 공분산과 마스크 기반 빔포밍"
    prompt: "관측 벡터 x로 만든 x xᴴ에서 비대각 원소가 주로 담는 정보는?"
    choices:
      - "각 채널 하나의 전력만 담는다."
      - "서로 다른 채널 사이의 복소 상관 관계를 담는다."
      - "화자의 정답 문자열을 담는다."
      - "주파수 bin 수만 담는다."
    answer_index: 1
    wrong_reasons:
      - "채널 하나의 전력은 대각에서 읽습니다. 비대각에서는 서로 다른 두 마이크의 값을 곱하므로 둘 사이의 위상차도 남습니다."
      - null
      - "이 행렬은 마이크 신호만으로 계산합니다. 화자가 무슨 말을 했는지 나타내는 문자열은 입력에 없습니다."
      - "한 주파수에서 주파수 번호를 고정해도 비대각 값은 변합니다. 그 값은 주파수 개수가 아니라 두 채널의 관측값에 달려 있습니다."
    explanation: "대각 원소는 채널별 전력입니다. 비대각 원소는 상대 크기와 위상 관계를 포함하며, H는 켤레 전치입니다."
  - topic: "공간 공분산과 마스크 기반 빔포밍"
    prompt: "신경망 기반 빔포밍의 일반적인 처리 순서는?"
    choices:
      - "필터 출력 → mask 추정 → 공분산 삭제"
      - "화자 문자열 생성 → steering vector 제거 → 파형 합산"
      - "음성·잡음 mask 추정 → mask로 공간 공분산 가중 추정 → 빔포머 가중치 계산 → 다채널 관측에 적용"
      - "각 채널의 magnitude만 더하면 학습이 끝난다."
    answer_index: 2
    wrong_reasons:
      - "필터를 먼저 적용하려면 이미 가중치가 있어야 합니다. 여기서는 마스크로 공분산을 추정한 뒤 그 가중치를 구합니다."
      - "빔포머는 화자가 한 말의 글자가 아니라 마이크 사이의 공간 정보를 사용합니다. 전사문을 생성하는 단계는 필요하지 않습니다."
      - null
      - "크기만 더하면 마이크 사이의 위상차를 잃습니다. 이 방식은 복소 다채널 관측을 가중합해 방향에 따른 간섭을 줄입니다."
    explanation: "Mask는 time-frequency bin의 기여도를 가중합니다. 가중 합은 mask 합 등으로 정규화해 규모가 frame 수에 따라 달라지지 않게 합니다."
  - topic: "GCC-PHAT·SRP·TDOA"
    prompt: "GCC-PHAT, SRP, MUSIC의 출력 관계로 알맞은 것은?"
    choices:
      - "GCC-PHAT은 지연별 상관값의 피크로 마이크 쌍의 시간차를 고른다. SRP는 방향별 빔포밍 전력을, MUSIC은 잡음 부분공간 기반의 의사 스펙트럼을 구한다."
      - "셋 모두 실제 음압 power를 같은 식으로 계산한다."
      - "MUSIC은 공분산이나 source 수 가정이 필요 없다."
      - "GCC-PHAT은 최종 방위각만 출력하고 TDOA는 사용하지 않는다."
    answer_index: 0
    wrong_reasons:
      - null
      - "세 방법의 봉우리가 모두 방향을 찾는 데 쓰일 수는 있지만 값의 뜻은 다릅니다. 특히 MUSIC 봉우리의 높이는 실제 음압 전력이 아닙니다."
      - "표준 MUSIC은 공분산 행렬을 분해하고, 음원 수를 정하거나 추정해 잡음 부분공간을 구해야 합니다."
      - "GCC-PHAT의 상관함수에서 바로 읽는 것은 두 채널 사이의 시간차입니다. 방향으로 바꾸려면 마이크 배치 정보가 더 필요합니다."
    explanation: "MUSIC의 봉우리는 noise subspace와 거의 직교하는 steering vector를 뜻합니다. 높이를 실제 출력 power로 해석하면 안 됩니다."
  - topic: "GCC-PHAT·SRP·TDOA"
    prompt: "그림의 end-fire 배치에서 가능한 최대 TDOA의 크기는 약 얼마입니까?"
    input_figure:
      src: "/assets/images/study/speech-and-audio-recognition/final-quiz/tdoa-maximum-geometry.svg"
      alt: "음원이 두 마이크와 같은 직선 위에 있으며 파동이 M1을 지나 0.20 m 떨어진 M2로 진행하는 입력 배치. 음속은 343 m/s로 표시되어 있습니다."
      caption: "입력 배치: 파동은 M1을 지난 뒤 0.20 m 떨어진 M2에 도착합니다."
    answer: 0.583
    tolerance: 0.003
    unit: "ms"
    answer_display: "약 0.583"
    response_label: "Maximum TDOA"
    explanation: "0.20 / 343 s ≈ 0.000583 s = 0.583 ms입니다. 실제 TDOA는 배열 기하와 입사 방향에 따라 이 범위 안에서 달라집니다."
    solution_table:
      caption: "최대 지연 계산"
      headers: ["계산 단계", "값"]
      rows:
        - ["최대 경로 길이 차이", "0.20 m"]
        - ["시간 차이 d/c", "0.20/343 s"]
        - ["단위 변환 결과", "0.583 ms"]
  - topic: "FDTD와 기하음향"
    prompt: "FDTD와 기하음향의 선택을 가장 정확히 설명한 것은?"
    choices:
      - "FDTD는 반사와 회절을 표현할 수 없고 직선 경로만 계산한다."
      - "기하음향은 모든 저주파 파동 현상을 정확히 푼다."
      - "두 방법의 계산량과 가정은 주파수·공간 크기와 무관하다."
      - "FDTD는 파동 현상을 표현하지만 고주파·3차원에서 비싸고, 기하음향은 파장이 물체보다 충분히 짧을 때 경로로 근사한다."
    answer_index: 3
    wrong_reasons:
      - "FDTD는 격자에서 파동 방정식을 시간에 따라 풀기 때문에 반사와 회절을 나타낼 수 있습니다. 직선 경로를 추적하는 쪽은 기하음향입니다."
      - "파장이 물체와 비슷하거나 더 길면 회절을 무시하기 어렵습니다. 단순한 광선 경로만으로 저주파의 파동 거동을 정확히 설명할 수 없습니다."
      - "같은 방에서도 더 짧은 파장을 나타내려면 FDTD 격자를 더 촘촘히 나눠야 합니다. 공간이 커지면 계산할 격자점도 늘어납니다."
      - null
    explanation: "높은 주파수는 더 촘촘한 공간·시간 격자를 요구합니다. 회절과 간섭이 중요한 저주파는 파동 계산이 유리할 수 있습니다."
  - topic: "RIR 합성과 경로"
    prompt: "Room impulse response(RIR)를 마른 음성과 convolution하면 무엇을 얻는가?"
    choices:
      - "원래 음성의 transcript"
      - "해당 음원–마이크 배치의 직접음·반사·잔향이 적용된 수음 신호"
      - "모든 마이크에서 같은 SNR의 잡음"
      - "원래 음성보다 항상 짧은 신호"
    answer_index: 1
    wrong_reasons:
      - "컨볼루션은 소리가 방에서 어떻게 바뀌는지 계산합니다. 음성을 글자로 바꾸는 음성 인식 연산은 아닙니다."
      - null
      - "RIR은 해당 위치에서 음원이 마이크에 전달되는 경로를 나타냅니다. 잡음의 세기나 각 마이크의 SNR을 같게 정하지 않습니다."
      - "반사음은 직접음보다 늦게 도착합니다. 원래 발화가 끝난 뒤에도 잔향이 남아 오히려 출력이 길어질 수 있습니다."
    explanation: "RIR은 경로별 지연과 감쇠를 시간축에 모읍니다. 위치나 방 조건이 달라지면 RIR도 달라집니다."
  - topic: "EDC와 T30·EDT"
    prompt: "EDC의 −5 dB부터 −35 dB까지 감소하는 데 0.30 s가 걸렸다. T30 방식의 RT60 추정값은?"
    answer: 0.6
    tolerance: 0.001
    unit: "s"
    answer_display: "0.60"
    response_label: "Estimated RT60"
    explanation: "관측 구간은 30 dB 감소입니다. 같은 기울기를 60 dB로 외삽하므로 0.30 × 2 = 0.60 s입니다."
  - topic: "DRR과 C50"
    prompt: "직접음 에너지가 2, 반사·잔향 에너지가 6이면 DRR은 약 얼마인가? 10 log₁₀(직접음/나머지)을 사용한다."
    answer: -4.77
    tolerance: 0.03
    unit: "dB"
    answer_display: "약 −4.77"
    response_label: "DRR"
    explanation: "10 log₁₀(2/6) = 10 log₁₀(1/3) ≈ −4.77 dB입니다. DRR은 시간 길이가 아니라 에너지 비입니다."
  - topic: "DRR과 C50"
    prompt: "RT60이 같은 두 방에서 C50이 서로 다를 수 있는 이유를 한 문장으로 설명하라."
    sample: "RT60은 전체 감쇠 기울기에서 잔향 시간을 보지만, C50은 직접음 기준 50 ms 전후의 에너지 비를 보므로 초기 반사의 분포가 다르면 RT60이 같아도 C50은 달라질 수 있습니다."
    explanation: "두 지표의 입력 구간이 다르다는 점과 초기·후기 에너지 분포가 달라질 수 있다는 점을 모두 썼는지 확인합니다."
  - topic: "다채널 혼합의 목표 SNR"
    prompt: "기준 마이크에서 음성 에너지 Pₓ=1, 잡음 에너지 Pᵥ=0.25이다. 목표 SNR이 10 dB일 때 잡음 진폭 계수 g는 약 얼마인가?"
    answer: 0.632
    tolerance: 0.003
    unit_label: "(숫자)"
    answer_display: "약 0.632"
    response_label: "Noise amplitude coefficient"
    explanation: "g = √(Pₓ/(10^(10/10)Pᵥ)) = √(1/(10×0.25)) = √0.4 ≈ 0.632입니다. 같은 g를 모든 채널 잡음에 적용하면 채널 간 상대 관계를 보존합니다."
  - topic: "PIT 출력 순열"
    prompt: "두 출력과 두 정답의 손실 행렬이 [[0.8, 0.2], [0.1, 0.9]]라면 PIT가 선택하는 총손실은 얼마입니까?"
    answer: 0.3
    tolerance: 0.001
    unit_label: "(숫자)"
    answer_display: "0.3"
    response_label: "PIT total loss"
    explanation: "대각 배정은 0.8+0.9=1.7이고, 교차 배정은 0.2+0.1=0.3입니다. PIT는 두 배정 중 작은 0.3을 사용합니다."
  - topic: "분리 손실 MA·SA·Waveform"
    prompt: "MA, SA, waveform loss의 차이를 가장 정확히 설명한 것은 무엇입니까?"
    choices:
      - "세 손실은 항상 같은 수치와 gradient를 만듭니다."
      - "MA는 mask, SA는 mask를 적용한 spectrum, waveform loss는 복원 파형에서 정답과 비교합니다."
      - "SA는 파형 sample만 비교하고, waveform loss는 mask만 비교합니다."
      - "세 손실은 추론 때 clean target을 입력으로 요구합니다."
    answer_index: 1
    wrong_reasons:
      - "비교 위치와 단위가 다르므로 같은 오차를 주지 않습니다. 특히 SA는 혼합 magnitude가 큰 칸의 오차를 더 크게 반영할 수 있습니다."
      - null
      - "역할이 바뀌었습니다. SA는 spectrum에 mask를 적용한 결과를, waveform loss는 decoder 뒤의 sample을 비교합니다."
      - "Clean target은 학습 loss를 계산할 때 필요합니다. 추론에서는 혼합 신호만으로 출력을 만듭니다."
    explanation: "같은 모델 출력도 어느 지점에서 어떤 정답과 비교하느냐에 따라 학습 신호가 달라집니다."
  - topic: "분리 손실 MA·SA·Waveform"
    prompt: "두 bin의 mask 오차가 모두 0.1이고 혼합 magnitude가 각각 2와 10입니다. squared SA에서 두 bin의 오차 기여도 비율은 큰 bin:작은 bin으로 얼마입니까?"
    answer: 25
    tolerance: 0.001
    unit_label: "(배)"
    answer_display: "25"
    response_label: "SA contribution ratio"
    explanation: "SA의 squared error는 혼합 magnitude의 제곱에 비례합니다. 따라서 10²/2²=25배입니다."
  - topic: "SI-SNR과 scale invariance"
    prompt: "SI-SNR이 일반적인 waveform MSE와 다르게 처리하는 것은 무엇입니까?"
    choices:
      - "예측을 정답 방향에 투영해 전체 gain 차이를 제거한 뒤 residual을 비교합니다."
      - "화자의 출력 순열을 모두 검사합니다."
      - "주파수별 위상을 모두 0으로 만듭니다."
      - "예측 파형의 시간 순서를 뒤집습니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "출력 순열은 PIT가 처리합니다. SI-SNR은 한 예측과 한 정답 사이의 scale 차이를 다룹니다."
      - "SI-SNR은 시간영역 투영과 residual 에너지로 계산하며 위상을 0으로 만들지 않습니다."
      - "Sample 순서는 유지합니다. 시간 반전은 scale invariance와 관계없습니다."
    explanation: "SI-SNR은 정답과 같은 방향의 성분을 target으로, 나머지를 residual로 나누어 파형 모양의 오차를 봅니다."
  - topic: "SI-SNR과 scale invariance"
    prompt: "예측 파형이 정답 파형의 정확히 0.5배이고 다른 오차가 없다면 SI-SNR의 residual은 어떻게 됩니까?"
    choices:
      - "0이 됩니다."
      - "정답 에너지의 0.5배가 됩니다."
      - "항상 −6 dB가 됩니다."
      - "PIT를 적용하기 전에는 계산할 수 없습니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "0.5배 예측 전체가 정답 방향으로 투영되므로 직교 residual은 남지 않습니다."
      - "−6 dB는 진폭비 0.5를 표현한 값입니다. SI-SNR은 그 전체 gain 차이를 제거합니다."
      - "한 source의 SI-SNR은 PIT 없이도 계산할 수 있습니다. 여러 출력의 대응을 정할 때만 PIT가 필요합니다."
    explanation: "완전한 비례 관계에서는 투영 뒤 residual이 0입니다. 실제 구현에서는 0으로 나누지 않도록 작은 상수를 씁니다."
  - topic: "DPCL 임베딩과 군집"
    prompt: "Deep Clustering(DPCL)이 직접 학습하는 관계는 무엇입니까?"
    choices:
      - "각 time-frequency bin의 임베딩이 같은 source면 가깝고 다른 source면 멀어지게 합니다."
      - "각 출력에 고정 화자 이름을 붙입니다."
      - "모든 마이크의 지연을 0으로 만듭니다."
      - "RIR의 RT60만 예측합니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "DPCL은 화자 신원 label이 아니라 bin끼리 같은 source인지 나타내는 affinity를 학습합니다."
      - "마이크 지연 보정은 beamforming 문제입니다."
      - "DPCL은 source separation용 임베딩 학습이며 방의 감쇠 지표를 예측하지 않습니다."
    explanation: "DPCL은 출력 slot의 순서를 고정하는 대신 bin 임베딩을 군집해 source를 나눕니다."
  - topic: "DPCL 임베딩과 군집"
    prompt: "두 time-frequency bin이 같은 화자에 속한다면 DPCL의 정답 affinity 값은 보통 얼마입니까?"
    answer: 1
    tolerance: 0.001
    unit_label: "(숫자)"
    answer_display: "1"
    response_label: "Target affinity"
    explanation: "같은 source에 속한 두 bin의 정답 affinity는 1이고, 서로 다른 source면 0입니다."
  - topic: "DAS와 조향 벡터"
    prompt: "그림처럼 같은 목표 파형이 두 채널에서 다른 sample 위치에 관측됐습니다. DAS 전에 해야 할 일은 무엇입니까?"
    input_figure:
      src: "/assets/images/study/speech-and-audio-recognition/final-quiz/das-two-channel-delay.svg"
      alt: "같은 목표 파형의 봉우리가 첫째 채널에서는 sample 1, 둘째 채널에서는 sample 0에 관측된 두 개의 sample plot. 보정 이동은 표시하지 않았습니다."
      caption: "입력 파형: 같은 봉우리가 첫째 채널에서는 sample 1, 둘째 채널에서는 sample 0에 있습니다."
    choices:
      - "더 늦은 채널 기준으로 시간 또는 위상을 맞춘 뒤 합칩니다."
      - "두 채널의 magnitude만 더하고 위상은 버립니다."
      - "각 채널에 서로 다른 transcript를 붙입니다."
      - "잡음 공분산의 모든 원소를 0으로 만듭니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "위상을 버리면 목표 파형을 정렬해 보강하는 DAS의 핵심이 사라집니다."
      - "DAS는 문자 정보가 아니라 배열 기하와 도착 지연을 사용합니다."
      - "DAS에는 공분산을 0으로 만드는 단계가 없습니다."
    explanation: "Steering delay 또는 그에 해당하는 복소 위상 회전으로 목표 방향 성분을 정렬한 뒤 평균합니다."
  - topic: "빔 패턴과 공간 aliasing"
    prompt: "같은 배열에서 주파수가 높아질수록 main lobe가 대체로 좁아지는 이유는 무엇입니까?"
    choices:
      - "같은 물리적 aperture가 파장 단위로 더 커지기 때문입니다."
      - "마이크 수가 자동으로 늘어나기 때문입니다."
      - "음속이 주파수와 같은 비율로 커지기 때문입니다."
      - "모든 side lobe가 사라지기 때문입니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "마이크 수는 그대로여도 파장이 짧아지면 배열의 상대적 크기가 커집니다."
      - "일반적인 공기 중 음속은 이 범위에서 주파수에 거의 무관하게 봅니다."
      - "Main lobe가 좁아져도 side lobe나 grating lobe가 남을 수 있습니다."
    explanation: "방향 변화가 더 큰 채널 간 위상 차이를 만들므로 각도 분해능이 좋아질 수 있습니다."
  - topic: "빔 패턴과 공간 aliasing"
    prompt: "파장이 0.20 m일 때 grating lobe를 피하기 위한 대표적인 ULA 마이크 간격 상한은 얼마입니까?"
    answer: 0.1
    tolerance: 0.001
    unit: "m"
    answer_display: "0.10"
    response_label: "Maximum spacing"
    explanation: "대표 조건 d≤λ/2를 적용하면 0.20/2=0.10 m입니다."
  - topic: "MVDR 빔포밍"
    prompt: "두 마이크에 목표음은 동일하게 들어오고 잡음 전력이 각각 1과 4이며 서로 독립입니다. 합이 1인 MVDR 가중치는 첫째:둘째로 얼마입니까?"
    choices:
      - "0.8 : 0.2"
      - "0.5 : 0.5"
      - "0.2 : 0.8"
      - "1.0 : 1.0"
    answer_index: 0
    wrong_reasons:
      - null
      - "같은 평균은 잡음이 큰 둘째 마이크를 너무 많이 반영합니다. 역분산 비례 가중치를 사용하면 0.8과 0.2입니다."
      - "잡음이 큰 둘째 마이크에 더 큰 가중치를 주면 출력 잡음이 증가합니다."
      - "두 가중치의 합이 2이면 목표 gain 1 조건을 만족하지 않습니다."
    explanation: "역잡음전력 1과 1/4을 정규화하면 0.8과 0.2입니다. 출력 잡음 전력은 0.8입니다."
  - topic: "MWF와 MVDR"
    prompt: "MWF와 MVDR의 목적 차이를 가장 정확히 설명한 것은 무엇입니까?"
    choices:
      - "MVDR는 목표 응답을 보존하며 잡음 전력을 줄이고, MWF는 기준 목표와의 MSE를 줄이면서 목표도 감쇠할 수 있습니다."
      - "MWF는 목표 방향 gain을 반드시 1로 고정합니다."
      - "MVDR는 transcript 오류만 최소화합니다."
      - "두 방법은 항상 같은 gain과 같은 출력을 냅니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "Gain 1의 distortionless constraint는 MVDR의 특징입니다. MWF는 MSE 절충에서 목표를 줄일 수 있습니다."
      - "MVDR의 기본 목적은 출력 잡음 전력 최소화입니다. ASR loss와 결합한 별도 시스템과 구분해야 합니다."
      - "Rank-one 조건에서도 방향은 같을 수 있지만 MWF에는 추가 Wiener gain이 생길 수 있습니다."
    explanation: "MWF는 noise reduction과 target distortion을 MSE 관점에서 절충합니다."
  - topic: "MWF와 MVDR"
    prompt: "Rank-one 조건에서 λ=3이면 MWF가 Souden MVDR 출력에 추가로 곱하는 Wiener gain λ/(1+λ)은 얼마입니까?"
    answer: 0.75
    tolerance: 0.001
    unit_label: "(숫자)"
    answer_display: "0.75"
    response_label: "Wiener gain"
    explanation: "3/(1+3)=3/4=0.75입니다. 이 감쇠 때문에 MWF는 목표 응답을 정확히 1로 유지하지 않을 수 있습니다."
  - topic: "MUSIC 부분공간 음원 추정"
    prompt: "MUSIC pseudo-spectrum의 peak가 생기는 조건은 무엇입니까?"
    choices:
      - "후보 steering vector가 noise subspace에 거의 직교해 투영 길이가 작을 때입니다."
      - "후보 방향의 실제 음압이 반드시 1 Pa일 때입니다."
      - "모든 고유값이 정확히 같을 때입니다."
      - "마이크가 음원보다 적을 때입니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "Pseudo-spectrum 높이는 실제 음압 단위가 아닙니다. Peak 위치를 방향으로 읽습니다."
      - "신호와 잡음 부분공간이 구별돼야 합니다. 같은 소리의 직접음과 반사음처럼 강하게 연관된 경로는 두 방향에서 와도 독립된 신호 성분 두 개를 만들지 못할 수 있습니다."
      - "표준 MUSIC에서 noise subspace를 남기려면 일반적으로 마이크 수가 음원 수보다 많아야 합니다."
    explanation: "분모는 steering vector를 noise subspace에 투영한 길이의 제곱이며, 그 역수가 pseudo-spectrum입니다."
  - topic: "MUSIC 부분공간 음원 추정"
    prompt: "후보 A와 B의 noise-subspace 투영 에너지가 각각 0.04와 0.25라면 MUSIC 점수 1/에너지가 더 큰 후보와 그 점수는 무엇입니까?"
    choices:
      - "A, 25"
      - "A, 4"
      - "B, 25"
      - "B, 4"
    answer_index: 0
    wrong_reasons:
      - null
      - "A의 점수는 1/0.04=25입니다."
      - "B의 투영 에너지가 더 크므로 역수 점수는 더 작습니다."
      - "4는 B의 점수 1/0.25입니다. 가장 큰 후보는 A입니다."
    explanation: "MUSIC은 noise subspace와 가장 덜 겹치는 후보를 큰 역수 점수로 표시합니다."
  - topic: "DoA 기반 음원 분리"
    prompt: "추정한 DoA를 음원 분리에 쓰는 방법으로 알맞지 않은 것은 무엇입니까?"
    choices:
      - "LCMV에서 목표 방향은 보존하고 다른 화자 방향에는 null 제약을 둡니다."
      - "예상 phase difference와 관측 IPD의 일치도를 DNN feature로 줍니다."
      - "Cone of Silence처럼 선택한 각도 구간의 source만 출력하도록 학습합니다."
      - "DoA 숫자만으로 화자의 transcript를 정답 없이 확정합니다."
    answer_index: 3
    wrong_reasons:
      - "LCMV는 여러 선형 제약으로 방향별 통과와 null을 지정할 수 있습니다."
      - "방향에 따른 예상 위상차는 target mask를 추정하는 단서가 될 수 있습니다."
      - "각도 조건을 주어 localization과 separation을 함께 좁히는 방법입니다."
      - null
    explanation: "방향은 공간적 선택 단서이지 발화 내용을 자동으로 알려 주는 transcript label이 아닙니다."
  - topic: "DoA 기반 음원 분리"
    prompt: "두 화자가 20°와 70°에 있고 20° 화자를 보존하며 70° 화자를 억제하려면 LCMV 제약을 어떻게 둘 수 있습니까?"
    choices:
      - "20° gain=1, 70° gain=0"
      - "20° gain=0, 70° gain=1"
      - "두 방향 gain=0"
      - "두 방향 gain=1"
    answer_index: 0
    wrong_reasons:
      - null
      - "이 제약은 70° 화자를 보존하고 20° 화자를 억제합니다."
      - "목표 방향까지 0으로 두면 듣고 싶은 화자도 제거합니다."
      - "두 방향을 모두 보존하면 70° 간섭을 null로 만들지 못합니다."
    explanation: "LCMV는 목표 방향의 distortionless constraint와 간섭 방향의 null constraint를 함께 둘 수 있습니다."
  - topic: "SELDnet과 ACCDOA"
    prompt: "SELDnet이 짧은 시간마다 함께 추정하는 것은 무엇입니까?"
    choices:
      - "Sound event의 종류·활성 시각과 그 event의 방향입니다."
      - "음성의 transcript와 번역문만입니다."
      - "RIR의 RT60과 C50만입니다."
      - "모든 source의 clean waveform만입니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "SELD는 sound event localization and detection으로, 문자 전사 모델과 목적이 다릅니다."
      - "RT60과 C50은 방 음향 지표이며 SELD 출력이 아닙니다."
      - "SELD는 사건의 종류와 위치를 찾으며 source separation waveform을 반드시 출력하지 않습니다."
    explanation: "Detection 출력이 활성인 event에 대해 localization 출력을 해석해야 합니다."
  - topic: "SELDnet과 ACCDOA"
    prompt: "같은 종류의 개 짖는 소리가 서로 다른 두 방향에서 동시에 나면 기본 ACCDOA보다 Multi-ACCDOA가 유리한 이유는 무엇입니까?"
    choices:
      - "같은 class에도 여러 벡터 출력을 두어 여러 방향을 표현할 수 있기 때문입니다."
      - "음속을 두 배로 가정하기 때문입니다."
      - "모든 event를 하나의 방향으로 평균하기 때문입니다."
      - "마이크를 사용하지 않기 때문입니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "Multi-ACCDOA의 장점은 음속 변경이 아니라 같은 class의 중복 event 표현입니다."
      - "하나로 평균하면 두 동시 방향을 잃습니다. 이를 피하려고 여러 track을 둡니다."
      - "여전히 다채널 음향 특징을 입력으로 사용합니다."
    explanation: "10강 자료 29쪽의 예처럼, 기본 ACCDOA는 같은 종류의 소리에 방향 벡터를 하나만 둡니다. 같은 종류의 두 소리가 동시에 서로 다른 곳에서 나면 여러 트랙이 필요합니다."
  - topic: "FDTD와 기하음향"
    prompt: "음속 343 m/s, 최고 주파수 2 kHz, 파장당 격자 8개를 사용할 때 FDTD 공간 간격은 약 얼마입니까?"
    answer: 0.0214
    tolerance: 0.0005
    unit: "m"
    answer_display: "약 0.0214"
    response_label: "Grid spacing"
    explanation: "파장은 343/2000=0.1715 m이고 이를 8로 나누면 약 0.0214 m, 즉 2.14 cm입니다."
  - topic: "RIR 합성과 경로"
    prompt: "그림의 직접 경로와 반사 경로는 도착 시각이 약 얼마나 다릅니까?"
    input_figure:
      src: "/assets/images/study/speech-and-audio-recognition/final-quiz/rir-two-paths.svg"
      alt: "음원에서 마이크까지 3.43 m인 파란 직접 경로와 벽에서 한 번 반사되어 6.86 m가 되는 주황 경로. 두 경로 모두 음속 343 m/s로 이동합니다."
      caption: "입력 경로: 파란 직접 경로는 3.43 m, 주황 반사 경로는 6.86 m입니다."
    answer: 10
    tolerance: 0.05
    unit: "ms"
    answer_display: "약 10"
    response_label: "Arrival-time difference"
    explanation: "두 경로 차이는 3.43 m이므로 3.43/343=0.01 s=10 ms입니다."
  - topic: "EDC와 T30·EDT"
    prompt: "EDC의 0 dB부터 −10 dB까지 감소하는 데 0.08 s가 걸렸다면 EDT 추정값은 얼마입니까?"
    answer: 0.48
    tolerance: 0.001
    unit: "s"
    answer_display: "0.48"
    response_label: "Estimated EDT"
    explanation: "초기 10 dB 감소 시간을 60 dB로 외삽하므로 0.08×6=0.48 s입니다."
  - topic: "다채널 혼합의 목표 SNR"
    prompt: "다채널 합성에서 음성과 잡음의 RIR을 적용한 뒤 기준 마이크에서 한 번 구한 잡음 계수 g를 모든 채널에 같이 쓰는 이유는 무엇입니까?"
    choices:
      - "목표 SNR을 맞추면서 잡음 채널 사이의 상대 크기와 위상 관계를 보존하기 위해서입니다."
      - "각 채널의 잡음을 서로 독립적인 새 방향으로 바꾸기 위해서입니다."
      - "모든 채널의 waveform을 완전히 같게 만들기 위해서입니다."
      - "RIR convolution을 취소하기 위해서입니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "채널마다 다른 계수를 임의로 쓰면 원래 공간 관계가 바뀔 수 있습니다."
      - "같은 scalar를 곱해도 각 채널에 적용된 RIR이 다르므로 waveform이 같아지지 않습니다."
      - "Scalar gain은 RIR의 지연과 반사 구조를 되돌리지 않습니다."
    explanation: "기준 마이크가 SNR의 기준을 정하고, 공통 gain은 다채널 잡음의 공간 구조를 유지합니다."
  - topic: "합성 데이터의 wav_spatial·wav_direct"
    prompt: "RIR 기반 합성 데이터에서 wav_spatial과 wav_direct를 구분하는 핵심은 무엇입니까?"
    choices:
      - "wav_spatial은 전체 반사·잔향을 포함하고, wav_direct는 직접음부터 그 뒤 50 ms까지의 초기 성분을 포함합니다."
      - "wav_spatial은 transcript이고 wav_direct는 번역문입니다."
      - "wav_spatial은 항상 잡음만, wav_direct는 항상 음성만 담습니다."
      - "두 파일은 이름만 다르고 반드시 sample 단위로 같습니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "두 이름은 음향 waveform target의 공간 범위를 구분하며 문자 자료가 아닙니다."
      - "구분 기준은 source 종류가 아니라 반사·잔향을 정답에 포함하는 시간 범위입니다."
      - "반사 경로를 포함하는지에 따라 파형과 길이, 에너지 분포가 달라질 수 있습니다."
    explanation: "강의자료 68쪽의 wav_direct는 직접 경로만이 아니라 직접음 뒤 50 ms까지의 초기 반사도 포함합니다."
  - topic: "합성 데이터의 wav_spatial·wav_direct"
    prompt: "직접음 뒤 40 ms와 80 ms에 반사음이 하나씩 도착합니다. 강의자료 정의의 wav_direct에 포함되는 반사음은 무엇입니까?"
    choices:
      - "40 ms 반사음만 포함됩니다."
      - "80 ms 반사음만 포함됩니다."
      - "두 반사음이 모두 포함됩니다."
      - "두 반사음이 모두 제외됩니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "80 ms는 직접음 뒤 50 ms 창 밖입니다. 40 ms 반사음이 포함됩니다."
      - "wav_direct의 초기 성분 창은 50 ms까지이므로 80 ms 반사음은 제외됩니다."
      - "직접음만 남기는 정의가 아닙니다. 50 ms 안의 40 ms 반사음은 포함됩니다."
    explanation: "직접음 기준 50 ms 안의 40 ms 반사음은 wav_direct에 들어가고, 80 ms 반사음은 wav_spatial에만 남습니다."
  - topic: "9강 · MIMO-Speech"
    prompt: "MIMO-Speech에서 CTC-PIT가 맡는 역할로 가장 알맞은 것은?"
    choices:
      - "마이크별 신호의 도착 시간차를 직접 추정한다."
      - "화자별 mask로 공간 공분산을 계산한다."
      - "여러 ASR 출력과 정답 전사의 가능한 대응 중 CTC loss가 가장 작은 순열을 선택한다."
      - "평가 단계의 WER를 그대로 역전파한다."
    answer_index: 2
    wrong_reasons:
      - "도착 시간차 추정은 공간 단서를 얻는 과정입니다. CTC-PIT는 이미 나온 여러 출력과 정답의 순서를 맞춥니다."
      - "화자별 mask와 공분산은 beamforming 앞단에서 만듭니다. CTC-PIT는 출력과 전사의 할당 규칙입니다."
      - null
      - "WER는 최종 전사의 평가 지표입니다. 학습에서는 CTC loss로 정렬 가능성을 합산하고 순열을 비교합니다."
    explanation: "MIMO-Speech는 화자별 mask와 MVDR 출력을 만든 뒤 ASR stream을 생성합니다. CTC-PIT는 이 stream과 정답 전사의 순서 모호성을 처리합니다."
  - topic: "9강 · MIMO-Speech"
    prompt: "화자 3명의 MIMO-Speech 출력과 정답 전사를 CTC-PIT로 일대일 대응할 때 비교해야 하는 순열 수는?"
    answer: 6
    tolerance: 0.000001
    unit_label: "(개)"
    answer_display: "6"
    response_label: "Permutation count"
    explanation: "3개 출력의 일대일 대응은 3! = 3 × 2 × 1 = 6가지입니다. 화자 수가 늘면 순열 비교 비용도 빠르게 증가합니다."
  - topic: "9강 · FaSNet"
    prompt: "FaSNet의 핵심 출력과 처리 방식으로 가장 알맞은 것은?"
    choices:
      - "STFT magnitude mask를 예측하고 mixture phase를 그대로 사용한다."
      - "프레임마다 마이크별 시간영역 FIR filter를 예측해 filter-and-sum을 수행한다."
      - "고정된 지연 하나만 보상한 뒤 모든 채널을 같은 가중치로 평균한다."
      - "화자별 문자열을 먼저 예측한 뒤 그 문자열로 파형을 만든다."
    answer_index: 1
    wrong_reasons:
      - "FaSNet은 STFT mask와 PSD를 거치지 않고 시간영역 filter를 직접 예측합니다."
      - null
      - "FaSNet의 filter는 내용과 프레임에 따라 달라집니다. 고정 지연과 동일 가중치만 쓰는 DAS와 다릅니다."
      - "FaSNet은 음성 인식 문자열이 아니라 마이크 파형에 적용할 filter coefficient를 예측합니다."
    explanation: "FaSNet 그림에서 평균을 내는 대상은 원래 파형이 아니라 채널 사이의 유사도 특징입니다. 이를 이용해 기준 마이크부터 필터를 구하고, 마지막에 각 마이크의 필터링된 파형을 더합니다."
  - topic: "9강 · FaSNet"
    prompt: "한 프레임에서 길이 1인 FaSNet filter가 두 마이크에 각각 0.75와 0.25를 주고, 현재 sample이 2와 6이라면 filter-and-sum 출력은?"
    answer: 3
    tolerance: 0.001
    unit_label: "(숫자)"
    answer_display: "3"
    response_label: "Filtered sample"
    explanation: "0.75 × 2 + 0.25 × 6 = 1.5 + 1.5 = 3입니다. 실제 FaSNet은 여러 tap과 프레임별 filter를 사용할 수 있습니다."
  - topic: "9강 · Beam-TasNet"
    prompt: "Beam-TasNet에서 MC-Conv-TasNet의 화자별 source image를 사용하는 방식으로 가장 알맞은 것은?"
    choices:
      - "Source image를 최종 파형으로 그대로 출력한다."
      - "Source image에서 공간 PSD를 추정하고, 그 통계로 구한 MVDR를 원래 다채널 mixture에 적용한다."
      - "Source image를 문자 token으로 바꿔 CTC loss만 계산한다."
      - "모든 마이크의 source image를 한 채널 magnitude로 평균해 위상을 버린다."
    answer_index: 1
    wrong_reasons:
      - "DNN source image는 최종 출력이 아니라 공간 통계를 만드는 중간 추정입니다. 최종 출력은 원 mixture의 선형 결합입니다."
      - null
      - "Beam-TasNet의 핵심은 source estimate와 MVDR의 결합입니다. CTC 기반 ASR 출력 할당이 아닙니다."
      - "MVDR에 필요한 공간 PSD는 마이크 사이의 복소 상관을 포함해야 합니다. 한 채널 magnitude로 줄이면 그 정보를 잃습니다."
    explanation: "DNN 추정을 통계에 사용하고 원 mixture를 다시 필터링하면 최종 출력을 선형 결합으로 제한할 수 있습니다."
  - topic: "9강 · Beam-TasNet"
    prompt: "Beam-TasNet의 한 화자 source image에 다른 화자의 성분이 여러 프레임에서 계속 섞였다. 이 오차가 최종 출력에 미치는 영향을 한 문장으로 설명해 보세요."
    sample: "지속적인 화자 누출은 평균해도 사라지지 않고 화자·간섭 PSD를 오염시키므로, 그 PSD로 계산한 MVDR filter와 최종 mixture 출력도 잘못될 수 있습니다."
    explanation: "무작위 오차 일부는 평균으로 줄 수 있지만, 방향성 있는 누출은 공간 통계에 남습니다. Source-image 오류와 최종 filter 오류를 연결했는지 확인합니다."
  - topic: "9강 · SpatialNet"
    prompt: "SpatialNet의 narrow-band block과 cross-band block이 처리하는 축의 조합으로 알맞은 것은?"
    choices:
      - "Narrow-band는 각 주파수에서 시간축을, cross-band는 각 프레임에서 주파수축을 처리한다."
      - "Narrow-band는 문자축을, cross-band는 화자 이름축을 처리한다."
      - "두 block 모두 명시적인 covariance만 계산하며 complex spectrum은 예측하지 않는다."
      - "Narrow-band는 모든 주파수를 한 값으로 합치고, cross-band는 시간 순서를 제거한다."
    answer_index: 0
    wrong_reasons:
      - null
      - "SpatialNet의 입력은 다채널 complex STFT입니다. 문자나 화자 이름은 처리 축이 아닙니다."
      - "두 block은 학습된 end-to-end complex mapping의 일부입니다. 명시적인 covariance 계산이나 고전 beamformer가 필수 출력은 아닙니다."
      - "Narrow-band는 주파수 bin마다 시간 sequence를 보존하고, cross-band는 프레임마다 주파수 관계를 학습합니다."
    explanation: "두 block을 반복해 한 주파수에서 이어지는 공간 패턴과 여러 주파수에 걸친 phase·spectrum 관계를 결합합니다."
  - topic: "9강 · SpatialNet"
    prompt: "두 마이크의 직접경로 지연이 0.25 ms일 때, 1 kHz에서 cross-product phase −2πfτ는 몇 도인가?"
    answer: -90
    tolerance: 0.1
    unit: "°"
    answer_display: "−90"
    response_label: "Cross-product phase"
    explanation: "−2π × 1000 × 0.00025 = −π/2 rad = −90°입니다. 실제 관측에서는 phase wrapping, 잔향, 잡음 때문에 이상적인 직선 관계가 흐려질 수 있습니다."
  - topic: "7·9강 · TF-GridNet"
    prompt: "7강에서 소개한 TF-GridNet의 입력·출력과 세 처리 방향을 가장 정확히 설명한 것은?"
    choices:
      - "파형을 입력받아 고정된 시간영역 filter 하나만 출력한다."
      - "Complex STFT를 입력받아 target complex spectrum을 직접 추정하고, full-band·sub-band temporal·cross-frame 문맥을 결합한다."
      - "Magnitude mask만 예측하므로 mixture phase를 반드시 그대로 유지한다."
      - "주파수 bin을 독립적으로 처리하고 시간 frame 사이의 정보는 사용하지 않는다."
    answer_index: 1
    wrong_reasons:
      - "TF-GridNet은 시간영역의 고정 filter가 아니라 complex STFT mapping을 사용합니다."
      - null
      - "TF-GridNet은 real·imaginary target을 직접 추정하므로 mixture phase에 고정된 magnitude-only mask가 아닙니다."
      - "Sub-band temporal module과 cross-frame attention이 시간 문맥을 처리합니다. Intra-frame full-band module은 주파수 관계를 처리합니다."
    explanation: "TF-GridNet은 STFT 자체를 버리는 모델이 아닙니다. Magnitude-only masking의 제약을 피하면서 시간·주파수 문맥을 함께 학습합니다."
  - topic: "7·9강 · TF-GridNet"
    prompt: "9-2강 19쪽의 6채널 SMS-WSJ 표에서 TF-GridNet DNN1의 SI-SDR은 19.9 dB, DNN1+MCMFWF+DNN2는 22.8 dB입니다. 얼마나 개선됐으며, 그 차이를 MCMFWF 단독 효과라고 할 수 없는 이유는 무엇인가요?"
    sample: "증가는 2.9 dB이며, 2-stage 구성에는 MCMFWF뿐 아니라 두 번째 DNN의 보정도 함께 들어가므로 전체 차이를 filter 하나의 기여로 분리할 수 없습니다."
    explanation: "22.8 − 19.9 = 2.9 dB입니다. 두 번째 구성은 공간 필터와 두 번째 신경망을 함께 추가했습니다. 필터만 추가한 결과와 비교하지 않으면, 2.9 dB 중 얼마가 필터 덕분인지는 알 수 없습니다."
  - topic: "6강 · FullSubNet+"
    prompt: "FullSubNet+이 full-band 경로와 sub-band 경로를 함께 사용하는 이유로 가장 알맞은 것은?"
    choices:
      - "전체 주파수의 전역 문맥과 중심 주파수 주변의 국소·시간 문맥을 함께 사용하기 위해서다."
      - "두 경로에서 서로 다른 원본 녹음을 입력받기 위해서다."
      - "Full-band 특징만 iSTFT에 직접 넣고 noisy STFT를 버리기 위해서다."
      - "화자 수에 따라 출력 순열을 자동으로 늘리기 위해서다."
    answer_index: 0
    wrong_reasons:
      - null
      - "두 경로는 같은 noisy spectrogram에서 서로 다른 범위의 문맥을 봅니다. 서로 다른 녹음을 뜻하지 않습니다."
      - "FullSubNet+은 예측한 complex mask를 noisy complex STFT에 적용한 뒤 iSTFT합니다. Full-band 특징 자체가 복원 spectrum은 아닙니다."
      - "출력 순열은 PIT 같은 학습 규칙의 문제입니다. FullSubNet+은 단일 target enhancement에서 full/sub-band 문맥 결합을 다룹니다."
    explanation: "Full-band 경로는 harmonic처럼 넓은 대역 관계를 전달하고, sub-band 경로는 한 bin 주변의 세부 변화와 시간 문맥을 처리합니다."
  - topic: "6강 · FullSubNet+"
    prompt: "두 noisy frame의 중심 bin 주변 magnitude가 같지만 전체 주파수의 harmonic 배치가 다르다. FullSubNet+이 두 frame에 다른 mask를 낼 수 있는 이유를 한 문장으로 설명해 보세요."
    sample: "Sub-band의 국소 입력이 같아도 full-band 경로가 서로 다른 전체 주파수 문맥을 전달하므로, 결합된 특징과 예측 complex mask가 달라질 수 있습니다."
    explanation: "국소 이웃만이 아니라 full-band 특징도 sub-band 모델에 결합된다는 점을 썼는지 확인합니다."
  - topic: "6강 · DCCRN"
    prompt: "DCCRN의 complex convolution에서 실수·허수 출력의 결합으로 알맞은 것은?"
    choices:
      - "실수 출력은 실수 입력만, 허수 출력은 허수 입력만 사용한다."
      - "실수 출력은 Wr∗Xr−Wi∗Xi, 허수 출력은 Wr∗Xi+Wi∗Xr로 두 입력을 교차 결합한다."
      - "허수부는 항상 위상각 자체를 rad 단위로 저장한다."
      - "Complex convolution을 쓰면 마지막 mask와 loss 정의에 관계없이 위상이 정확히 복원된다."
    answer_index: 1
    wrong_reasons:
      - "복소수 곱에서는 두 출력 모두 실수·허수 입력을 함께 사용합니다. 두 경로를 독립 처리하면 복소 곱의 결합이 아닙니다."
      - null
      - "허수부는 복소 좌표의 한 성분입니다. 위상각은 실수부와 허수부의 쌍에서 atan2로 계산합니다."
      - "Complex representation은 표현 범위를 넓히지만 정확한 복원은 출력 정의, 학습 loss, 데이터와 추정 오차에도 달려 있습니다."
    explanation: "DCCRN은 real·imaginary 특징을 복소수 곱 규칙에 맞게 교차 결합해 network 내부까지 phase-related 정보를 다룹니다."
  - topic: "6강 · DCCRN"
    prompt: "DCCRN의 한 점 complex 연산에서 W=1+j, X=2−j라면 출력 WX의 실수부는?"
    answer: 3
    tolerance: 0.001
    unit_label: "(숫자)"
    answer_display: "3"
    response_label: "Real part"
    explanation: "(1+j)(2−j) = 2−j+2j−j² = 3+j이므로 실수부는 3입니다. 허수부까지 포함한 좌표 쌍에서 크기와 위상을 계산합니다."
  - topic: "6강 · MDX-Net"
    prompt: "MDX-Net 계열과 TFC-TDF 구조의 설명으로 가장 알맞은 것은?"
    choices:
      - "TFC는 각 frame의 모든 주파수를 완전연결하고, TDF는 인접 시간·주파수에 convolution을 적용한다."
      - "TFC-TDF와 MDX-Net은 이름만 다른 동일한 단일 모델이다."
      - "TFC는 인접 시간·주파수 구조를 처리하고, TDF는 각 frame에서 주파수 방향 관계를 처리하며, MDX-Net 계열은 source별 추정과 mixer의 통합을 구분할 수 있다."
      - "모든 music separator는 source마다 완전히 독립된 network를 반드시 사용한다."
    answer_index: 2
    wrong_reasons:
      - "TFC와 TDF의 역할이 뒤바뀌었습니다. TFC가 시간·주파수의 국소 구조를, TDF가 frame별 주파수 관계를 처리합니다."
      - "TFC-TDF는 중간 block 구조이고 MDX-Net은 여러 추정 stream과 mixer를 포함할 수 있는 별도 계열입니다."
      - null
      - "Source별 network는 소개된 MDX 계열의 한 구성입니다. 모든 음악 분리기에 필수인 일반 규칙은 아닙니다."
    explanation: "TFC-TDF block의 국소·전역 처리와 MDX-Net의 source 특화 stream·mixer를 같은 개념으로 합치지 않아야 합니다."
  - topic: "6강 · MDX-Net"
    prompt: "TFC-TDF와 MDX-Net을 같은 모델명으로 취급하면 안 되는 이유를 두 문장 이내로 설명해 보세요."
    sample: "TFC-TDF는 convolution과 frame별 주파수 fully connected 연산을 결합한 중간 구조입니다. MDX-Net은 source별로 특화된 추정 stream과 그 결과를 합치는 mixer를 포함할 수 있는 별도 모델 계열입니다."
    explanation: "TFC-TDF의 block 역할과 MDX-Net의 stream·mixer 구성을 구분했는지 확인합니다."
  - topic: "6강 · Demucs Denoiser"
    prompt: "Demucs Denoiser의 처리 흐름을 가장 정확히 설명한 것은?"
    choices:
      - "CNN encoder가 파형에서 latent feature를 만들고, LSTM이 시간 문맥을 처리하며, transposed-convolution decoder가 파형을 복원한다."
      - "고정 STFT magnitude에 0 또는 1의 mask만 곱한 뒤 mixture phase로 복원한다."
      - "Mel spectrogram을 transcript로 변환한 뒤 음성을 합성한다."
      - "Encoder와 decoder는 항상 서로의 엄밀한 역함수이므로 skip connection이 필요 없다."
    answer_index: 0
    wrong_reasons:
      - null
      - "Demucs Denoiser는 학습된 waveform representation을 변환합니다. 항상 명시적 element-wise mask를 예측한다고 볼 수 없습니다."
      - "Demucs Denoiser는 음성 인식 모델이 아니라 waveform enhancement 모델입니다. Transcript를 중간 표현으로 사용하지 않습니다."
      - "Transposed convolution은 학습된 합성 연산이지 encoder의 수학적 역함수로 보장되지 않습니다. Skip connection은 세밀한 시간 정보를 전달합니다."
    explanation: "Demucs Denoiser는 waveform encoder–recurrent–decoder 구조입니다. 중앙 처리 위치를 모두 명시적 mask 추정으로 해석하면 안 됩니다."
  - topic: "6강 · Demucs Denoiser"
    prompt: "Demucs Denoiser 도식만 보고 실시간 처리가 가능하다고 단정할 수 없는 이유를 설명해 보세요."
    sample: "실시간 가능성은 LSTM의 방향, convolution padding, look-ahead와 chunk 처리 조건에 달려 있습니다. 도식의 순차 처리만으로 causal 또는 streaming 동작이 보장되지는 않습니다."
    explanation: "Causality를 결정하는 구체 조건을 하나 이상 쓰고, 도식만으로 보장되지 않는다고 설명했는지 확인합니다."
  - topic: "6강 · Hybrid Transformer Demucs"
    prompt: "Hybrid Transformer Demucs의 self-attention과 cross-attention 역할로 가장 알맞은 것은?"
    choices:
      - "Self-attention은 각 branch 내부 문맥을 처리하고, cross-attention은 waveform과 spectrogram branch 사이의 정보를 교환한다."
      - "Self-attention은 waveform을 STFT로 바꾸고, cross-attention은 iSTFT를 계산한다."
      - "Cross-attention은 spectrogram branch를 제거해 waveform branch만 남긴다."
      - "두 attention 모두 물리적 source waveform의 위상을 일정 각도로 직접 회전한다."
    answer_index: 0
    wrong_reasons:
      - null
      - "STFT와 iSTFT는 표현 변환 연산입니다. Attention은 각 표현의 특징 문맥과 branch 간 관계를 처리합니다."
      - "Cross-attention의 목적은 두 branch를 없애는 것이 아니라 서로 다른 표현의 정보를 주고받게 하는 것입니다."
      - "Attention과 feature scaling은 내부 특징을 변환합니다. 물리적 waveform 위상을 고정 각도로 직접 회전하는 연산으로 해석할 수 없습니다."
    explanation: "Hybrid Transformer Demucs는 waveform과 spectrogram의 dual-domain 정보를 branch 내부와 branch 사이에서 함께 처리합니다."
  - topic: "6강 · Hybrid Transformer Demucs"
    prompt: "‘위상 정보는 waveform branch에만 있다’는 설명이 부정확한 이유를 설명해 보세요."
    sample: "Waveform이 정해지면 그 STFT의 위상도 계산할 수 있으므로 시간 영역 표현은 위상 정보를 암묵적으로 포함합니다. Spectrogram branch도 complex representation을 사용하면 위상 관련 정보를 담을 수 있어 두 영역을 단순 이분할 수 없습니다."
    explanation: "Waveform과 complex spectrogram 모두 위상 관련 복원 정보를 담을 수 있음을 구분했는지 확인합니다."
  - topic: "6강 · Band-Split RNN"
    prompt: "Band-Split RNN의 처리 순서로 가장 알맞은 것은?"
    choices:
      - "복소 STFT를 band로 나누고, 시간 방향과 band 방향 RNN으로 처리한 뒤, band별 complex mask를 합쳐 원래 STFT에 적용한다."
      - "Mel power를 한 값으로 합친 뒤 원래 주파수 bin 없이 waveform을 정확히 역복원한다."
      - "각 band를 서로 독립적으로 처리하므로 band 사이 관계는 사용하지 않는다."
      - "Waveform sample을 문자 token으로 바꾸고 RNN으로 transcript를 생성한다."
    answer_index: 0
    wrong_reasons:
      - null
      - "BSRNN은 원래 bin 대응과 mask를 적용할 STFT를 복원 경로에 남깁니다. Mel band sum과 같은 영구 집계가 아닙니다."
      - "Band path RNN은 같은 시간 위치에서 서로 다른 band의 관계를 처리합니다. Band 간 문맥을 버리지 않습니다."
      - "BSRNN은 음원 분리 모델입니다. 문자 token이나 transcript를 출력하는 ASR 모델이 아닙니다."
    explanation: "핵심은 complex STFT의 band 구조화, temporal path, band path, complex mask와 원래 STFT의 결합입니다."
  - topic: "6강 · Band-Split RNN"
    prompt: "Band-Split RNN의 band 분할이 Mel 집계와 같은 정보 손실이라고 단정할 수 없는 이유를 설명해 보세요."
    sample: "Mel power는 여러 bin을 band sum으로 집계해 원래 bin을 일반적으로 유일하게 복원할 수 없습니다. BSRNN은 band별 특징을 학습하면서도 bin 대응과 mask를 적용할 원래 complex STFT를 복원 경로에 유지합니다."
    explanation: "Band embedding의 내부 압축과 최종 복원 경로에 보존되는 원래 STFT를 구분했는지 확인합니다."
  - topic: "7강 · MixIT"
    prompt: "Dynamic Mixing과 MixIT의 supervision 차이로 가장 알맞은 것은?"
    choices:
      - "Dynamic Mixing은 clean source를 재조합하고, MixIT는 clean component 대신 두 mixture를 target으로 삼아 latent output을 두 그룹으로 배정한다."
      - "Dynamic Mixing과 MixIT 모두 각 clean source의 정답 파형이 반드시 필요하다."
      - "Dynamic Mixing은 source 수를 자동 추정하고, MixIT는 화자 신원을 추적한다."
      - "MixIT는 출력 순서만 바꾸는 PIT와 완전히 같으며 output grouping은 하지 않는다."
    answer_index: 0
    wrong_reasons:
      - null
      - "Dynamic Mixing에는 clean source가 필요하지만 MixIT는 원래 두 mixture만 reconstruction target으로 사용합니다."
      - "두 방법 모두 source-count 추정이나 장기 화자 신원 추적을 자동으로 해결하지 않습니다."
      - "MixIT는 여러 latent output을 두 target mixture에 배정하고 그룹별 합을 재구성합니다. 일대일 source 순열만 고르는 PIT와 다릅니다."
    explanation: "Dynamic Mixing은 clean source 조합을 늘리고, MixIT는 clean component 없이 mixture-of-mixtures를 재구성합니다."
  - topic: "7강 · MixIT"
    prompt: "MixIT의 scalar 예에서 model output이 [1, 2, 4], target mixture가 [3, 4]이다. 출력들을 두 그룹으로 배정할 때 가능한 최소 제곱오차 합은?"
    answer: 0
    tolerance: 0.001
    unit_label: "(숫자)"
    answer_display: "0"
    response_label: "Minimum grouped reconstruction error"
    explanation: "출력 1과 2를 합쳐 첫 target 3을 만들고, 출력 4를 둘째 target 4에 배정하면 두 오차가 모두 0입니다. 이는 clean component별 정답 없이 grouped reconstruction이 가능함을 보여 줍니다."
  - topic: "7강 · TasNet/Conv-TasNet"
    prompt: "TasNet과 Conv-TasNet의 공통 틀과 separator 차이를 가장 정확히 설명한 것은?"
    choices:
      - "둘 다 학습된 시간영역 encoder–mask–decoder 틀을 쓰며, TasNet은 recurrent separator를, Conv-TasNet은 dilated TCN separator를 사용한다."
      - "TasNet은 STFT magnitude mask만 쓰고, Conv-TasNet은 고전 MVDR만 사용한다."
      - "Conv-TasNet은 mask를 사용하지 않고 encoder 출력을 그대로 파형으로 복원한다."
      - "두 모델의 차이는 PIT를 쓰는지 여부뿐이며 separator 구조는 같다."
    answer_index: 0
    wrong_reasons:
      - null
      - "두 모델 모두 학습된 waveform basis에서 분리할 수 있습니다. Conv-TasNet은 고전 MVDR 구조가 아닙니다."
      - "Conv-TasNet도 학습된 latent coefficient에 source별 mask를 적용한 뒤 decoder로 복원합니다."
      - "PIT는 출력과 정답의 순서를 맞추는 학습 규칙입니다. TasNet과 Conv-TasNet의 핵심 구조 차이는 recurrent separator와 TCN separator입니다."
    explanation: "Conv-TasNet은 TasNet의 learned analysis–mask–synthesis 틀을 유지하면서 separator를 convolutional TCN으로 바꿉니다."
  - topic: "7강 · TasNet/Conv-TasNet"
    prompt: "같은 비인과 표에서 BLSTM-TasNet의 SI-SNRi가 13.2 dB, Conv-TasNet이 15.3 dB였다. Conv-TasNet의 증가량은?"
    answer: 2.1
    tolerance: 0.001
    unit: "dB"
    answer_display: "2.1"
    response_label: "SI-SNRi difference"
    explanation: "15.3 − 13.2 = 2.1 dB입니다. 이는 두 전체 configuration의 차이이며 convolution 하나의 독립 효과나 정확도 2.1% 상승으로 해석하면 안 됩니다."
  - topic: "7강 · DPRNN"
    prompt: "DPRNN의 intra-chunk와 inter-chunk RNN이 처리하는 축으로 알맞은 것은?"
    choices:
      - "Intra는 한 chunk 안의 K개 시간 위치를, inter는 같은 내부 위치에서 S개 chunk를 순회한다."
      - "Intra는 화자 1만, inter는 화자 2만 처리한다."
      - "Intra는 feature 채널 N을 시간축으로 바꾸고, inter는 원래 시간 순서를 삭제한다."
      - "두 RNN 모두 전체 L개 frame을 하나의 긴 chain으로 그대로 순회한다."
    answer_index: 0
    wrong_reasons:
      - null
      - "Intra와 inter는 화자별 경로가 아니라 같은 feature tensor를 서로 다른 시간 조직으로 읽는 경로입니다."
      - "N은 각 frame의 feature 차원으로 남습니다. 축 전환은 chunk 내부 위치 K와 chunk 번호 S 사이에서 일어납니다."
      - "긴 L축을 K와 S로 나누는 것이 DPRNN의 목적입니다. 각 경로가 전체 L을 그대로 순회하지 않습니다."
    explanation: "Intra는 국소 음성 패턴을, inter는 chunk 사이의 먼 문맥을 처리합니다. Chunk 수 S는 출력 화자 수와 다른 값입니다."
  - topic: "7강 · DPRNN"
    prompt: "DPRNN 원 논문의 50% overlap과 padding 규칙에서 L=32,000 frames, K=250 frames이면 S=ceil(2L/K)+1인 chunk 수는?"
    answer: 257
    tolerance: 0.001
    unit_label: "(개)"
    answer_display: "257"
    response_label: "Chunk count"
    explanation: "ceil(2×32,000/250)+1 = ceil(256)+1 = 257개입니다. 이 계산은 recurrent chain 길이를 설명하며 전체 연산량이 제곱근으로 줄었다는 뜻은 아닙니다."
  - topic: "7강 · SepFormer"
    prompt: "SepFormer가 DPRNN의 dual-path 틀에서 바꾼 핵심 구성은?"
    choices:
      - "Intra·inter RNN을 intra·inter Transformer의 self-attention으로 바꿔 chunk 내부와 chunk 사이 문맥을 처리한다."
      - "Waveform encoder를 없애고 GCC-PHAT으로 TDOA만 계산한다."
      - "모든 source를 하나의 Mel coefficient로 합친다."
      - "PIT를 spatial covariance 행렬로 교체한다."
    answer_index: 0
    wrong_reasons:
      - null
      - "SepFormer는 neural waveform separation 모델입니다. GCC-PHAT 기반 위치 추정 모델이 아닙니다."
      - "SepFormer는 source별 mask와 waveform을 복원하며 모든 source를 한 값으로 합치지 않습니다."
      - "PIT는 출력 순서를 맞추는 학습 규칙으로 계속 사용할 수 있습니다. Self-attention이 바꾸는 대상은 separator의 문맥 처리 block입니다."
    explanation: "Intra-Transformer는 chunk 내부를, inter-Transformer는 여러 chunk 사이를 연결합니다. 두 축을 반복한 뒤 source별 mask를 만듭니다."
  - topic: "7강 · SepFormer"
    prompt: "표준 SepFormer를 실시간 스트리밍 서비스에 그대로 넣기 전에 가장 먼저 확인하거나 바꿔야 할 것은?"
    choices:
      - "미래 frame을 보는 양방향 self-attention을 causal mask·제한된 look-ahead·chunk state 처리로 제한해야 하는지 확인한다."
      - "출력 waveform을 모두 역순으로 재생한다."
      - "Self-attention을 쓰므로 별도 확인 없이 지연이 0이라고 가정한다."
      - "마이크 수를 늘리면 양방향 attention의 미래 참조가 자동으로 사라진다고 가정한다."
    answer_index: 0
    wrong_reasons:
      - null
      - "파형의 시간 순서를 뒤집는 것은 streaming causality를 해결하지 않으며 음성을 손상합니다."
      - "표준 양방향 self-attention은 미래 frame을 참조할 수 있습니다. Attention 사용 자체가 zero-latency를 보장하지 않습니다."
      - "미래 참조는 attention mask와 chunk schedule의 문제입니다. 마이크 수를 바꿔도 자동으로 causal해지지 않습니다."
    explanation: "Streaming 가능성은 architecture 이름이 아니라 causal path, look-ahead, state 관리와 chunk boundary 처리로 판단합니다."
  - topic: "9강 · ICA/IVA"
    prompt: "Frequency-domain ICA와 IVA의 주파수별 출력 순서 처리 차이로 가장 알맞은 것은?"
    choices:
      - "ICA는 bin을 독립적으로 풀어 binwise permutation이 생길 수 있고, IVA는 같은 source의 여러 주파수를 한 벡터로 묶어 주파수 전체의 index를 결합한다."
      - "ICA는 모든 bin의 output label을 자동으로 고정하지만 IVA는 bin마다 독립적으로 순서를 섞는다."
      - "IVA는 전역적으로 speaker A를 반드시 output 1로 식별한다."
      - "두 방법 모두 DoA 정답을 입력받아야만 source를 분리한다."
    answer_index: 0
    wrong_reasons:
      - null
      - "관계가 반대입니다. Bin별 ICA의 독립 최적화가 주파수 순열 문제를 만들고, IVA가 주파수 성분을 묶어 다룹니다."
      - "IVA도 전역 출력 label 자체는 임의일 수 있습니다. 핵심은 같은 source의 주파수 성분이 bin마다 뒤섞이는 문제를 함께 다룬다는 점입니다."
      - "ICA·IVA는 source 간 통계적 독립성을 사용하는 blind source separation입니다. 명시적인 DoA 정답은 필수 입력이 아닙니다."
    explanation: "Binwise 순서를 맞추지 않은 ICA 출력은 iSTFT 뒤 한 waveform에 여러 화자의 서로 다른 주파수 성분을 섞을 수 있습니다."
  - topic: "9강 · ICA/IVA"
    prompt: "두 화자를 분리한 ICA에서 저주파 bin의 output 1은 화자 A, 고주파 bin의 output 1은 화자 B가 되었다. iSTFT 전에 필요한 조치는?"
    choices:
      - "주파수 bin 사이의 source 순서를 정렬해 output 1이 모든 bin에서 같은 화자를 나타내게 한다."
      - "각 bin의 두 출력을 더해 하나의 mixture로 되돌린다."
      - "고주파 bin을 모두 삭제해 순열 문제를 없앤다."
      - "Bin별 label이 달라도 독립성만 높으면 그대로 iSTFT한다."
    answer_index: 0
    wrong_reasons:
      - null
      - "두 출력을 더하면 분리 결과를 다시 섞게 됩니다. 문제는 source 성분 자체가 아니라 bin별 output label의 불일치입니다."
      - "주파수 대역을 삭제하면 음성 정보를 잃습니다. 필요한 것은 삭제가 아니라 source index 정렬입니다."
      - "그대로 합성하면 한 출력 waveform에 화자 A의 저주파와 화자 B의 고주파가 섞입니다."
    explanation: "ICA 목적함수는 source label 교환에 불변이므로 독립성이 높아도 bin별 순서가 다를 수 있습니다. IVA는 이 결합을 모델 안에서 다루려는 방법입니다."
  - topic: "9강 · Differentiable MVDR"
    prompt: "Differentiable MVDR를 end-to-end ASR와 함께 학습할 때 gradient가 흐르는 경로로 알맞은 것은?"
    choices:
      - "ASR loss에서 feature extraction, beamformer, PSD 계산을 거쳐 mask network까지 전달된다."
      - "ASR loss는 문자 decoder에만 머물고 beamformer 앞단에는 전달되지 않는다."
      - "WER의 정수 오류 개수를 그대로 공분산 행렬에 더한다."
      - "MVDR 가중치는 미분할 수 없으므로 매 step 무작위로 다시 정한다."
    answer_index: 0
    wrong_reasons:
      - null
      - "Matrix solve, 곱, trace와 normalization을 계산 그래프에 포함하면 앞단 mask network까지 gradient를 전달할 수 있습니다."
      - "학습에서는 미분 가능한 ASR objective를 사용합니다. 평가용 WER의 정수 오류를 PSD에 직접 더하지 않습니다."
      - "Souden MVDR의 주요 행렬 연산은 안정적인 조건과 구현에서 미분 가능하며 end-to-end 최적화에 포함할 수 있습니다."
    explanation: "이 구조의 mask는 이상적인 binary mask를 그대로 복제하기보다 최종 인식에 유용한 PSD와 beamformed feature를 만들도록 학습될 수 있습니다."
  - topic: "9강 · Differentiable MVDR"
    prompt: "End-to-end ASR 학습에서 특정 자음 구간의 인식 loss가 크게 증가했다. Differentiable MVDR 앞단 mask에 가능한 변화로 가장 알맞은 것은?"
    choices:
      - "그 자음 구간이 speech PSD와 beamformed feature에 더 잘 보존되도록 mask가 조정될 수 있다."
      - "모든 시간·주파수 bin의 speech mask를 무조건 0으로 만든다."
      - "ASR loss와 관계없이 ideal binary mask 모양만 정확히 복사해야 한다."
      - "인식 loss가 줄면 waveform 품질과 perceptual quality도 모든 조건에서 자동으로 최적이 된다."
    answer_index: 0
    wrong_reasons:
      - null
      - "Speech mask를 모두 0으로 만들면 목표 PSD와 자음 단서를 보존할 수 없습니다."
      - "End-to-end objective는 최종 인식 오류를 줄이는 방향으로 mask를 바꿀 수 있습니다. Ideal binary mask 자체가 유일한 목표는 아닙니다."
      - "ASR objective는 인식에 유리한 출력을 최적화합니다. 신호 품질과 지각 품질은 별도 지표로 확인해야 합니다."
    explanation: "Gradient는 자음 단서를 보존하는 통계 추정에 영향을 줄 수 있습니다. 다만 이 변화가 항상 자연스러운 waveform이나 더 높은 지각 품질을 보장하지는 않습니다."
  - topic: "GCC-PHAT 지연 선택과 안정성"
    prompt: "그림의 GCC-PHAT 결과에서 선택할 지연은 몇 sample입니까?"
    input_figure:
      src: "/assets/images/study/speech-and-audio-recognition/final-quiz/gcc-phat-lag-scores.svg"
      alt: "지연 −2, −1, 0, +1, +2 sample의 GCC-PHAT 값이 차례로 0.10, 0.35, 0.42, 0.86, 0.31인 stem plot."
      caption: "입력 값: 다섯 후보 지연의 GCC-PHAT 상관값을 stem plot으로 나타냈습니다."
    answer: 1
    tolerance: 0.001
    unit: "sample"
    answer_display: "+1"
    response_label: "Selected lag"
    explanation: "GCC-PHAT은 후보 지연 중 상관값이 최대인 위치를 선택합니다. 최대값 0.86은 +1 sample에서 나타납니다."
  - topic: "GCC-PHAT 지연 선택과 안정성"
    prompt: "어떤 주파수 bin에서 두 채널의 cross-spectrum 크기가 0에 매우 가깝습니다. PHAT 정규화를 안정적으로 처리하는 방법은 무엇입니까?"
    choices:
      - "분모에 작은 양수 ε를 더하거나 신뢰도가 낮은 bin을 제외합니다."
      - "해당 bin의 비율을 무한대로 두어 peak를 강화합니다."
      - "Cross-spectrum의 위상을 모두 0으로 바꿉니다."
      - "모든 후보 지연의 상관값을 같은 값으로 고정합니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "0에 가까운 크기로 나누면 수치 오차가 크게 증폭됩니다. 무한대 값은 지연 근거가 아니라 불안정성을 키웁니다."
      - "위상을 모두 0으로 바꾸면 채널 사이의 지연 정보가 사라집니다."
      - "후보를 모두 같은 값으로 만들면 argmax로 지연을 선택할 수 없습니다."
    explanation: "강의의 PHAT 식을 코드로 옮기는 응용입니다. 크기가 거의 0인 칸의 위상은 신뢰하기 어렵습니다. 작은 양수 ε로 분모를 보호하거나 그 칸을 제외할 수 있습니다."

  - topic: "SRP-PHAT 마이크 쌍 집계"
    prompt: "후보 방향 20°에서 세 마이크 쌍의 PHAT 상관값이 0.70, 0.50, 0.40입니다. 단순 합을 쓰는 SRP-PHAT 점수는 얼마입니까?"
    answer: 1.6
    tolerance: 0.001
    unit_label: "(점수)"
    answer_display: "1.60"
    response_label: "SRP-PHAT score"
    explanation: "후보 방향이 예측하는 각 마이크 쌍의 지연에서 상관값을 읽어 합합니다. 0.70+0.50+0.40=1.60입니다."
  - topic: "SRP-PHAT 마이크 쌍 집계"
    prompt: "후보 A의 세 마이크 쌍 점수는 0.95, −0.10, 0.05이고 후보 B의 점수는 0.55, 0.60, 0.50입니다. 단순 합 SRP-PHAT이 선택하는 후보와 이유는 무엇입니까?"
    choices:
      - "후보 A입니다. 한 쌍의 최대값 0.95만 비교하기 때문입니다."
      - "후보 A입니다. 음수 점수는 절댓값으로 바꾸기 때문입니다."
      - "후보 B입니다. 여러 쌍의 지지가 일관되어 합이 1.65로 A의 0.90보다 크기 때문입니다."
      - "두 후보가 같습니다. 마이크 쌍의 수만 같으면 점수도 같기 때문입니다."
    answer_index: 2
    wrong_reasons:
      - "SRP-PHAT은 한 쌍의 가장 큰 값만 고르지 않고 후보 방향에 해당하는 여러 마이크 쌍의 값을 집계합니다."
      - "일반적인 단순 합에서는 상관값의 부호를 임의로 절댓값으로 바꾸지 않습니다. A의 합은 0.90입니다."
      - null
      - "마이크 쌍의 수가 같아도 각 쌍이 후보 방향을 지지하는 정도가 다르므로 합산 점수도 달라집니다."
    explanation: "한 마이크 쌍의 큰 우연 peak보다 여러 쌍이 같은 방향을 지지하는지가 중요합니다. A의 합은 0.90이고 B의 합은 1.65입니다."

  - topic: "MVDR 방향 스캔과 고정 빔포머"
    prompt: "MVDR 방향 스캔과 하나의 고정 MVDR 빔포머를 가장 정확히 비교한 것은 무엇입니까?"
    choices:
      - "방향 스캔은 후보마다 steering vector를 바꾸어 Capon 점수를 비교하고, 고정 빔포머는 미리 정한 한 방향의 신호를 출력합니다."
      - "방향 스캔은 모든 후보에 같은 steering vector를 쓰고, 고정 빔포머만 방향을 바꿉니다."
      - "방향 스캔은 공분산을 쓰지 않지만, 고정 빔포머는 GCC-PHAT peak만 사용합니다."
      - "두 방법 모두 후보 방향의 점수를 만들지 않고 transcript를 직접 출력합니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "후보 방향을 구분하려면 방향마다 steering vector가 달라져야 합니다. 고정 빔포머는 선택한 방향을 유지합니다."
      - "MVDR 방향 스캔도 관측 공분산과 그 역행렬을 사용합니다. GCC-PHAT은 별도의 지연 추정 방법입니다."
      - "MVDR은 다채널 신호의 공간 필터 또는 방향별 점수를 만들며 문자 전사를 직접 생성하지 않습니다."
    explanation: "방향 스캔에서는 같은 관측 공분산을 재사용할 수 있지만 후보별 steering vector와 MVDR 가중치는 달라집니다. 고정 빔포머는 이미 선택한 방향의 시간 신호를 얻는 데 사용합니다."
  - topic: "MVDR 방향 스캔과 고정 빔포머"
    prompt: "후보 방향 −30°, 0°, +30°에서 q(θ)=h(θ)ᴴR⁻¹h(θ)가 각각 0.50, 0.20, 1.00입니다. Capon 점수 1/q(θ)가 가장 큰 후보 방향은 몇 도입니까?"
    answer: 0
    tolerance: 0.001
    unit: "°"
    answer_display: "0°"
    response_label: "Peak direction"
    explanation: "세 점수는 각각 2, 5, 1입니다. 최대 Capon 점수 5가 나타나는 0°가 추정 방향입니다."

  - topic: "DRR과 C50"
    prompt: "그림의 두 조건에서 C50(A)−C50(B)는 약 몇 dB입니까?"
    input_figure:
      src: "/assets/images/study/speech-and-audio-recognition/final-quiz/c50-boundary-timeline.svg"
      alt: "두 조건 모두 0 ms의 직접음 에너지는 4, 후기 에너지는 2입니다. 반사음 에너지 4만 조건 A에서는 49 ms, 조건 B에서는 51 ms에 있으며 50 ms 경계선이 두 시각 사이에 있습니다."
      caption: "입력 조건: 반사음 에너지는 같고 도착 시각만 49 ms와 51 ms로 다릅니다."
    answer: 7.78
    tolerance: 0.03
    unit: "dB"
    answer_display: "약 7.78"
    response_label: "C50 difference"
    explanation: "A에서는 반사음이 50 ms 안이므로 C50=10log₁₀((4+4)/2)≈6.02 dB입니다. B에서는 50 ms 뒤이므로 C50=10log₁₀(4/(4+2))≈−1.76 dB입니다. 차이는 약 7.78 dB입니다."
    solution_table:
      caption: "50 ms 경계에 따른 에너지 분류"
      headers: ["조건", "초기 에너지", "후기 에너지", "C50"]
      rows:
        - ["A · 반사음 49 ms", "4+4", "2", "6.02 dB"]
        - ["B · 반사음 51 ms", "4", "4+2", "−1.76 dB"]
        - ["차이 A−B", "—", "—", "7.78 dB"]
  - topic: "DRR과 C50"
    prompt: "직접음과 반사음의 에너지는 그대로이고, 한 반사음의 도착 시각만 49 ms에서 51 ms로 이동할 때 DRR은 같고 C50은 감소하는 이유를 한 문장으로 설명하십시오."
    sample: "반사음은 두 조건 모두 직접음 창 밖에 있어 DRR의 분모에 남지만, 50 ms 경계를 넘으면 C50에서는 초기 에너지의 분자에서 후기 에너지의 분모로 이동하기 때문입니다."
    explanation: "DRR은 두 조건 모두 10log₁₀(4/(4+2))로 같습니다. C50은 반사음이 50 ms 경계를 넘으면서 약 6.02 dB에서 −1.76 dB로 감소합니다."

  - topic: "EDC와 T30·EDT"
    prompt: "한 RIR의 EDC가 0 dB에서 −10 dB까지 0.05 s, −5 dB에서 −35 dB까지 0.40 s에 감소합니다. T30 방식의 RT60 추정값에서 EDT를 뺀 값은 몇 s입니까?"
    answer: 0.5
    tolerance: 0.001
    unit: "s"
    answer_display: "0.50"
    response_label: "T30 estimate minus EDT"
    explanation: "EDT는 0.05×6=0.30 s이고 T30 방식의 RT60 추정은 0.40×2=0.80 s입니다. 따라서 차이는 0.50 s입니다."
  - topic: "EDC와 T30·EDT"
    prompt: "조건 A와 B에서 −5 dB부터 −35 dB까지의 감소 시간은 모두 0.40 s입니다. 0 dB부터 −10 dB까지의 시간만 A의 0.05 s에서 B의 0.10 s로 늘어났습니다. 두 지표의 변화로 알맞은 것은 무엇입니까?"
    choices:
      - "EDT는 0.30 s에서 0.60 s로 늘고, T30 방식의 RT60 추정은 0.80 s로 같습니다."
      - "EDT는 0.30 s로 같고, T30 방식의 RT60 추정만 0.80 s에서 1.60 s로 늘어납니다."
      - "EDT와 T30 방식의 RT60 추정이 모두 0.30 s 증가합니다."
      - "두 지표 모두 0.80 s로 같습니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "초기 0∼−10 dB 구간의 시간이 바뀌었으므로 EDT가 변합니다. −5∼−35 dB 구간은 같아서 T30 추정은 유지됩니다."
      - "EDT와 T30은 서로 다른 EDC 구간을 외삽하므로 한 구간의 변화가 두 지표에 같은 크기로 적용되지 않습니다."
      - "조건 A의 EDT는 0.30 s이고 조건 B의 EDT는 0.60 s입니다. T30 추정만 두 조건에서 0.80 s입니다."
    explanation: "EDT는 초기 10 dB 감소 시간의 6배이므로 A에서 0.30 s, B에서 0.60 s입니다. T30은 두 조건 모두 30 dB 감소 시간 0.40 s의 2배인 0.80 s입니다."
  - topic: "Mel 스펙트로그램과 신호 복원"
    prompt: "이웃한 두 주파수 칸의 전력을 단순히 더해 한 밴드에 담습니다. 원래 값이 (1, 3)이었는지 (2, 2)였는지 합계만 보고 구분할 수 있을까요?"
    sample: "두 입력 모두 합계가 4입니다. 각 주파수 칸에 전력이 얼마나 있었는지는 합계만으로 알 수 없습니다."
    explanation: "여러 주파수 칸을 하나로 모으는 순간 서로 다른 입력이 같은 출력이 됩니다. 실제 Mel 필터는 가중합을 쓰지만, 더 적은 밴드에 모으면 이와 같은 구별의 한계가 생깁니다."
  - topic: "Mel 스펙트로그램과 신호 복원"
    prompt: "로그 Mel 전력값에서 로그만 정확히 되돌리면 바로 원래 파형을 얻을 수 있을까요? 복원되지 않는 정보 두 가지를 짚어 보세요."
    sample: "아닙니다. 각 밴드 안에서 주파수별 전력이 어떻게 나뉘었는지와 원래 위상은 되돌아오지 않습니다."
    explanation: "로그의 역변환은 밴드 전력을 복구할 뿐입니다. 원래 파형을 추정하려면 없어진 세부 구조와 위상을 별도로 추정해야 합니다."
  - topic: "MVDR의 null과 제약"
    prompt: "목표 화자와 간섭 화자가 배열에서 완전히 같은 조향 벡터를 갖습니다. 선형 빔포머 하나로 목표는 그대로 통과시키고 간섭만 정확히 0으로 만들 수 있을까요?"
    sample: "아닙니다. 같은 벡터에 같은 가중치를 적용한 응답이 동시에 1과 0일 수 없습니다."
    explanation: "Null은 특정 방향에 대한 배열 응답이 0인 지점입니다. 서로 다른 사람이라는 사실만으로는 공간 필터가 둘을 구별할 수 없습니다."
  - topic: "MVDR의 null과 제약"
    prompt: "마이크 4개에서 목표 방향의 응답을 1로 고정했습니다. 나머지 조향 벡터들이 선형 독립이고 추정 오차가 없다면, 별도의 독립적인 null 조건을 최대 몇 개 더 지정할 수 있습니까?"
    answer: 3
    tolerance: 0.001
    explanation: "독립 가중치 4개 중 한 자유도를 목표 보존에 사용해서 3개가 남습니다. 이는 지정할 수 있는 독립 제약의 상한이지, 일반 MVDR이 실제 소음원 세 곳에 항상 완벽한 null을 만든다는 뜻은 아닙니다."
  - topic: "공간 공분산과 마스크 기반 빔포밍"
    prompt: "한 주파수에서 두 마이크의 관측이 x=(1, j)입니다. 외적 xxᴴ의 첫째 행·둘째 열 원소의 허수부는 얼마입니까? j²=−1입니다."
    answer: -1
    tolerance: 0.001
    explanation: "첫째 채널 값 1에 둘째 채널의 켤레 −j를 곱하면 −j입니다. 반대쪽 원소는 +j입니다. 마이크의 순서나 켤레 위치를 바꾸면 부호도 바뀝니다."
  - topic: "공간 공분산과 마스크 기반 빔포밍"
    prompt: "두 프레임에서 첫째 마이크의 전력이 1과 9이고 잡음 마스크는 각각 0.75와 0.25입니다. 마스크 합으로 정규화한 잡음 공분산의 첫 대각 원소는 얼마입니까?"
    answer: 3
    tolerance: 0.001
    explanation: "(0.75×1+0.25×9)/(0.75+0.25)=3입니다. 마스크는 잡음 통계를 낼 때 각 프레임을 얼마나 신뢰할지 정합니다. 마이크 파형 자체에 마스크를 곱해 듣는 문제와 다릅니다."
  - topic: "Souden MVDR 실습"
    prompt: "실습에서 SepFormer의 출력을 얻고도 왜 다시 원래 다채널 혼합 신호에 필터를 적용할까요?"
    sample: "분리 모델은 목표음이 강한 구간을 찾는 데 도움을 줍니다. 이 정보로 음성과 잡음의 공간 공분산을 추정하고, 그 통계로 만든 빔포머를 원래 다채널 관측에 적용합니다."
    explanation: "어떤 구간을 통계에 넣는지와 최종 파형이 어디에서 나오는지를 구분하면 됩니다. 신경망의 출력을 그대로 듣는 구조가 아닙니다."
  - topic: "Souden MVDR 실습"
    prompt: "같은 음성·잡음 공분산을 사용하면서 기준 마이크 선택 벡터를 (1, 0)에서 (0, 1)로 바꿨습니다. 무엇이 바뀌며, 이것이 첫째 마이크를 버린다는 뜻일까요?"
    sample: "둘째 마이크에 도달한 목표음을 기준으로 복원하도록 참조가 바뀝니다. 필터를 적용할 때는 여전히 두 마이크의 관측을 모두 쓸 수 있습니다."
    explanation: "기준 마이크를 고르는 것과 입력 채널을 한 개만 쓰는 것은 다릅니다. 기준을 바꾸면 목표 출력의 상대 크기와 위상이 달라질 수 있습니다."
---

# Speech and Audio Recognition: Final Quiz

Practice Lectures 6–11 with multiple-choice, numeric, and written-response questions. Numeric answers are checked with the displayed unit and a small rounding tolerance.

[Back to the final review]({{ "/study/speech-and-audio-recognition/final-review/" | relative_url }})

{% include final-quiz.html %}
