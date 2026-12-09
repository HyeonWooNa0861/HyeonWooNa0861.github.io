---
layout: default
title: "Speech and Audio Recognition: Final Review"
date: 2026-12-04 16:30:00 +0900
last_modified_at: 2026-12-09 15:41:00 +0900
course: "Speech and Audio Recognition"
review_graph: speech-and-audio-recognition
topic: "Source separation, beamforming, localization, and room acoustics"
order: 91
major_topic: "Speech and Audio Processing"
keywords: ["Source Separation", "PIT", "MVDR", "Spatial Covariance", "Sound Source Localization", "FDTD", "Room Impulse Response", "RT60", "C50"]
---

# Speech and Audio Recognition: Final Review

한 마이크의 혼합음에서 목소리를 나누는 방법부터, 여러 마이크로 원하는 방향을 남기고 음원의 위치와 방의 울림을 추정하는 방법까지 연결합니다. 각 방법은 **무엇을 입력받아 무엇을 출력하는지** 먼저 확인하면 구분하기 쉽습니다.

[SAR 기말 연습 퀴즈 풀기]({{ "/study/speech-and-audio-recognition/final-quiz/" | relative_url }}){: .button-link }

[공식·기호 정리]({{ "/study/speech-and-audio-recognition/final-sheet/" | relative_url }}){: .button-link }

<nav class="review-paths" aria-labelledby="review-paths-title" lang="ko">
  <h2 id="review-paths-title">개념 사이의 연결</h2>
  <ol class="review-path" aria-label="목표 음성의 마스크에서 시작하는 경로">
    <li><span class="review-path-edge">혼합음에서 목표음을 남깁니다</span><a href="#sar-lec-6"><small>6</small> 목표 음성의 마스크</a></li>
    <li><span class="review-path-edge">목표가 여러 화자라면</span><a href="#sar-lec-7"><small>7</small> 다중 화자 분리</a></li>
  </ol>
  <ol class="review-path" aria-label="마이크 배열과 시간차에서 시작하는 경로">
    <li><span class="review-path-edge">마이크 간 도착 시간차를 봅니다</span><a href="#sar-lec-8-1"><small>8-1</small> 마이크 배열과 시간차</a></li>
    <li><span class="review-path-edge">한 방향을 보존하고 간섭을 줄이면</span><a href="#sar-lec-8-2"><small>8-2</small> 빔 패턴과 MVDR</a></li>
    <li><span class="review-path-edge">필터에 필요한 채널 간 관계를 추정하면</span><a href="#sar-lec-9-1"><small>9-1</small> 공간 공분산</a></li>
  </ol>
  <ol class="review-path" aria-label="목표 음성의 마스크에서 시작하는 경로">
    <li><span class="review-path-edge">시간·주파수 칸의 비중을 추정합니다</span><a href="#sar-lec-6"><small>6</small> 목표 음성의 마스크</a></li>
    <li><span class="review-path-edge">마스크를 공간 공분산의 가중치로 쓰면</span><a href="#sar-lec-9-2"><small>9-2</small> 마스크 기반 빔포밍</a></li>
    <li><span class="review-path-edge">계산한 가중치를 실제 신호에 적용하면</span><a href="#sar-lec-9-lab"><small>9 실습</small> MVDR 청취 실습</a></li>
  </ol>
  <ol class="review-path" aria-label="공간 공분산에서 시작하는 경로">
    <li><span class="review-path-edge">필터에 목표음과 잡음의 공분산이 필요합니다</span><a href="#sar-lec-9-1"><small>9-1</small> 공간 공분산</a></li>
    <li><span class="review-path-edge">두 공분산을 혼합음에서 따로 추정하려면</span><a href="#sar-lec-9-2"><small>9-2</small> 마스크 기반 빔포밍</a></li>
  </ol>
  <ol class="review-path" aria-label="공간 공분산에서 시작하는 경로">
    <li><span class="review-path-edge">채널 사이의 공간 정보를 얻습니다</span><a href="#sar-lec-9-1"><small>9-1</small> 공간 공분산</a></li>
    <li><span class="review-path-edge">파형 대신 도착 방향을 구한다면</span><a href="#sar-lec-10"><small>10</small> 음원 방향 추정</a></li>
  </ol>
  <ol class="review-path" aria-label="파동과 경계 반사에서 시작하는 경로">
    <li><span class="review-path-edge">벽에 닿은 파동이 반사됩니다</span><a href="#sar-lec-11-1"><small>11-1</small> 파동과 경계 반사</a></li>
    <li><span class="review-path-edge">마이크에 도착한 반사음을 시간순으로 모으면</span><a href="#sar-lec-11-2"><small>11-2</small> 방 임펄스 응답과 잔향</a></li>
  </ol>
</nav>

## 강의별 핵심 설명

각 수업이 어떤 문제에서 출발했고, 다음 방법이 왜 필요해졌는지 강의 순서대로 연결합니다.

### Lecture 6 — 한 채널 분리의 출력과 손실 {#sar-lec-6}

Lecture 6은 denoising, source separation, diarization의 출력이 각각 깨끗한 파형, 여러 source 파형, 화자 활동 구간으로 다르다는 문제에서 시작합니다. 그 뒤 encoder가 혼합음을 표현으로 바꾸고, mask가 목표 성분의 비율을 정하며, decoder가 다시 들을 수 있는 파형을 만드는 흐름을 설명합니다. 이 순서가 필요한 이유는 log-Mel처럼 인식에 유용한 압축 특징만으로는 원래 주파수별 크기와 위상을 유일하게 복원할 수 없기 때문입니다. [Lecture 6 PDF, pp. 2–17](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-06.pdf#page=2){: target="_blank" rel="noopener" data-no-resource-reader="true" }

PDF 21–28쪽은 MA, SA, waveform loss를 세 단계의 알고리즘이 아니라 **오차를 비교하는 위치가 다른 목적함수**로 나눕니다. MA는 mask, SA는 mask를 적용한 spectrum, waveform loss는 iSTFT 또는 decoder 뒤의 파형을 정답과 비교합니다. 같은 magnitude라도 phase가 다르면 합성 파형이 바뀌므로, PSA·complex mask·waveform 모델이 필요한 이유도 여기서 이어집니다. PDF 29–48쪽의 DCCRN, FullSubNet+, Demucs, Hybrid Transformer Demucs, Band-Split RNN은 이름을 외우기보다 복소 STFT, 파형, 주파수 대역 중 어디에서 정보를 보존하고 문맥을 처리하는지 비교해야 합니다. [Lecture 6 PDF, pp. 21–48](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-06.pdf#page=21){: target="_blank" rel="noopener" data-no-resource-reader="true" }

### Lecture 7 — 순열 문제에서 긴 문맥과 실제 혼합으로 {#sar-lec-7}

Lecture 7 앞부분의 블라인드 분리에서는 출력 1과 출력 2에 어느 화자가 들어갈지 정해져 있지 않습니다. Deep Clustering은 시간–주파수 칸을 embedding으로 바꾸고 같은 화자의 칸끼리 가깝게 만들어 고정된 출력 번호를 피합니다. PIT는 분리된 출력과 정답의 가능한 순열을 모두 비교해 손실이 가장 작은 대응을 선택합니다. 따라서 DPCL은 칸 사이의 소속 관계를, PIT는 출력과 정답의 대응을 푸는 서로 다른 장치입니다. [Lecture 7 PDF, pp. 7–12](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-07-v2.pdf#page=7){: target="_blank" rel="noopener" data-no-resource-reader="true" }

Lecture 7 후반은 TasNet의 learned encoder가 만든 latent vector에 화자별 soft mask를 적용하는 흐름을 다룹니다. 이어서 DPRNN이 긴 sequence를 겹치는 chunk로 나누고, chunk 안과 chunk 사이를 번갈아 처리하는 이유를 설명합니다. SepFormer는 같은 dual-path 틀에서 RNN을 self-attention으로 바꾸고, TF-GridNet은 복소 STFT의 시간축과 주파수축을 함께 읽습니다. 후반의 unknown source count, Dynamic Mixing, MixIT는 단순한 최신 모델 목록이 아니라, 고정 출력 수와 clean source 정답이 실제 녹음에서 성립하지 않을 때 학습 문제를 어떻게 다시 정의하는지 보여 줍니다. [Lecture 7 PDF, pp. 13–26](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-07-v2.pdf#page=13){: target="_blank" rel="noopener" data-no-resource-reader="true" }

### Lecture 8-1 — 도착 거리 차이를 공간 필터로 바꾸기 {#sar-lec-8-1}

Lecture 8-1은 ULA 그림에서 기준 마이크까지 남은 거리 차이를 $$d\sin\theta$$의 배수로 계산한 뒤, 그 거리를 음속으로 나눠 채널별 delay를 얻습니다. 이 계산은 방향을 이미 안다는 가정 아래 각 마이크의 파형을 같은 시각에 맞추기 위한 것입니다. 단순한 scalar 합으로는 주파수마다 다른 위상 지연을 보정할 수 없으므로, Dirac delta와 convolution으로 delay를 표현하고 LTI filter의 출력으로 beamforming을 정의합니다. [Lecture 8-1 PDF, pp. 4–24](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-08-1.pdf#page=4){: target="_blank" rel="noopener" data-no-resource-reader="true" }

Delay-and-Sum은 목표 방향의 성분을 정렬해 평균하지만 다른 방향을 완전히 제거하지는 않습니다. STFT로 가면 시간 convolution이 주파수별 곱으로 바뀌어 steering vector를 적용하기 쉬워집니다. 같은 배열에서도 주파수가 높을수록 main lobe가 좁아지지만, 마이크 간격이 $$\lambda/2$$보다 커지면 서로 다른 방향이 같은 위상 패턴을 만드는 spatial aliasing이 생깁니다. 따라서 마이크 수, aperture, 간격, 최고 사용 주파수는 독립적으로 고를 수 없습니다. [Lecture 8-1 PDF, pp. 25–29](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-08-1.pdf#page=25){: target="_blank" rel="noopener" data-no-resource-reader="true" }

### Lecture 8-2 — 고정된 DAS에서 관측 적응형 MVDR로 {#sar-lec-8-2}

Lecture 8-2는 먼저 DAS beam pattern의 side lobe를 짚습니다. Side lobe가 작아도 간섭 자체가 강하면 출력에 남고, main lobe가 넓으면 가까운 두 방향을 구분하기 어렵습니다. 이 한계 때문에 MVDR는 목표 방향의 응답을 1로 고정한 채, 실제 관측의 공분산으로 계산한 출력 power $$\mathbf w^H\mathbf R\mathbf w$$를 최소화합니다. 이 제약이 없으면 모든 가중치를 0으로 두는 해가 생깁니다. MVDR는 관측 통계와 steering vector가 충분히 정확할 때 강한 간섭 방향의 응답을 null에 가깝게 줄일 수 있습니다. [Lecture 8-2 PDF, pp. 4–11](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-08-2.pdf#page=4){: target="_blank" rel="noopener" data-no-resource-reader="true" }

여기서는 용어를 구분해야 합니다. 혼합 공분산 $$\mathbf R_x$$를 최소화하면 엄밀히 MPDR이고, 잡음 공분산 $$\mathbf R_n$$을 사용하면 MVDR입니다. 등방성 잡음처럼 $$\mathbf R_n=\sigma^2\mathbf I$$이면 MVDR 해는 DAS와 같은 방향이 됩니다. 마이크가 제공하는 자유도에는 한계가 있고, 가까운 방향에 지나치게 깊은 null을 만들면 센서 잡음과 steering mismatch가 커질 수 있습니다. 마지막에는 후보 각도마다 필터를 만들어 출력 power를 비교하는 Capon 방향 추정으로 이어집니다. [Lecture 8-2 PDF, pp. 12–17](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-08-2.pdf#page=12){: target="_blank" rel="noopener" data-no-resource-reader="true" }

### Lecture 9-1 — 공간 공분산으로 목표와 잡음을 나누기 {#sar-lec-9-1}

11월 10일과 12일 자료를 함께 보면, 이 회차는 DoA를 직접 주지 않아도 다채널 관측에서 공간 통계를 얻는 방법을 설명합니다. ICA는 주파수 bin별 독립성을 사용하지만 bin마다 출력 순서가 바뀔 수 있고, IVA는 한 source의 여러 주파수 성분을 벡터로 묶어 이 permutation 문제를 줄입니다. 이후 핵심은 공간 공분산입니다. 대각 원소는 채널별 power, 비대각 원소는 두 채널의 크기와 위상 관계를 담습니다. 목표와 잡음이 비상관일 때만 혼합 공분산을 두 공분산의 합으로 나눌 수 있습니다. [Lecture 9-1 PDF, pp. 4–12](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-1.pdf#page=4){: target="_blank" rel="noopener" data-no-resource-reader="true" }

Lecture 9-1 후반의 MWF는 기준 마이크의 목표와 출력 사이 MSE를 줄이므로 잡음과 음성 왜곡을 함께 절충합니다. Souden MVDR는 목표·잡음 공분산과 기준 마이크를 사용해 목표 gain을 보존합니다. Rank-one 목표 공분산 조건에서는 MWF와 MVDR의 필터 방향이 같아도 gain은 다릅니다. Mask는 혼합 spectrum을 바로 잘라 내는 값이 아니라, 목표 또는 잡음 공분산을 계산할 때 각 시간–주파수 관측의 외적에 주는 가중치입니다. 잡음 mask에 목표 음성이 새면 필터가 목표 방향을 잡음으로 배워 target cancellation을 만들 수 있습니다. [Lecture 9-1 PDF, pp. 11–24](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-1.pdf#page=11){: target="_blank" rel="noopener" data-no-resource-reader="true" }

### Lecture 9-2 — 신경망이 mask, filter, spectrum 중 무엇을 예측하는가 {#sar-lec-9-2}

Lecture 9-2 전반은 IPD 같은 채널 간 위상 특징을 입력으로 사용하고, 신경망 mask로 목표·잡음 공분산을 추정한 뒤, 미분 가능한 Souden MVDR를 거쳐 ASR loss를 앞단까지 전달합니다. MIMO-Speech는 여러 화자에 대해 beamforming과 ASR을 함께 수행하고, CTC loss에 PIT를 적용해 출력 화자 순서를 맞춥니다. 이 흐름의 요점은 신경망이 직접 최종 파형을 만들지 않아도 **선형 필터에 필요한 통계**를 예측할 수 있다는 것입니다. FaSNet은 11월 12일에는 예고만 되었고, 11월 17일 후속 수업에서 다뤘습니다. [Lecture 9-2 PDF, pp. 2–11](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-2.pdf#page=2){: target="_blank" rel="noopener" data-no-resource-reader="true" }

11월 17일 수업은 후반 방법들을 이어 설명합니다. FaSNet은 시간영역의 채널별 filter를 직접 예측하고, Beam-TasNet은 DNN 출력으로 공분산을 만든 뒤 원래 혼합 신호에 MVDR를 적용합니다. 슬라이드의 같은 조건에서는 TasNet 직접 출력이 SDR 12.7 dB·WER 21.8%이고, MVDR 출력은 17.2 dB·14.0%입니다. 이는 DNN 추정치를 통계로 평균한 뒤 mixture를 선형 필터링하는 이점을 보여 주는 해당 실험 결과이지, 모든 데이터에서의 우위를 뜻하지 않습니다. TF-GridNet과 SpatialNet은 복소 spectrum을 직접 추정하면서 시간·주파수·채널 문맥을 결합합니다. 따라서 방법을 비교할 때는 입력 표현, 예측 대상, mixture를 다시 필터링하는지, 데이터와 마이크 수가 같은지를 함께 확인해야 합니다. [Lecture 9-2 PDF, pp. 12–25](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-2.pdf#page=12){: target="_blank" rel="noopener" data-no-resource-reader="true" }

### Lecture 9 Lab — 같은 혼합음에서 DoA와 mask 기반 MVDR 비교 {#sar-lec-9-lab}

11월 19일 실습은 이론식을 같은 합성 장면에 적용해 비교합니다. 6 × 5 × 3 m 방, 4 cm 간격의 8채널 ULA, $$RT60=0.25\,\mathrm{s}$$, 목표 20°, 간섭 −40°, SIR 0 dB, 기준 마이크의 센서 잡음 SNR 20 dB를 고정합니다. DoA 기반 MPDR·oracle 잡음 공분산 MVDR, oracle mask 기반 Souden MVDR·MWF, SepFormer 추정 mask 기반 필터가 모두 같은 혼합음을 처리하므로, 입력 조건 차이가 아니라 공간 통계와 필터 선택의 차이를 볼 수 있습니다. [Lecture 9 Lab Guide, pp. 1–7](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-mvdr-lab-guide.pdf#page=1){: target="_blank" rel="noopener" data-no-resource-reader="true" }

결과표에서는 SepFormer의 단일 채널 직접 출력이 SI-SDR 0.67 dB·WER 27.8%였지만, 그 출력으로 mask만 만들고 Souden MVDR를 적용하면 7.73 dB·5.6%가 됩니다. Oracle mask의 Souden MVDR는 SI-SDR 10.29–10.33 dB였지만 WER은 11.1%였고, oracle 잡음 공분산을 쓴 DoA MVDR는 SI-SDR 7.90 dB·WER 5.6%였습니다. 따라서 SI-SDR이 높으면 WER도 반드시 낮다는 결론은 성립하지 않습니다. 또한 이 실습의 평가 target은 건조한 원음이 아니라 기준 마이크에 도달한 **반향 포함 목표 음성**입니다. [Lecture 9 Lab Guide, pp. 8–10](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-mvdr-lab-guide.pdf#page=8){: target="_blank" rel="noopener" data-no-resource-reader="true" }

### Lecture 10 — 빔포머를 방향 탐색기로 뒤집기 {#sar-lec-10}

11월 24일 수업은 두 마이크의 TDOA에서 시작합니다. GCC-PHAT은 cross-spectrum의 크기를 정규화해 위상차가 지지하는 지연 peak를 찾고, SRP-PHAT은 후보 방향이 예측한 여러 마이크 쌍의 지연 점수를 합칩니다. DAS 기반 SRP는 peak가 넓을 수 있어 가까운 두 음원을 합쳐 보지만, Capon spectrum은 각 후보 방향의 gain을 1로 유지하면서 다른 성분을 줄여 더 좁은 peak를 만듭니다. 다만 공분산 역행렬이 필요해 frame 수가 부족하면 불안정합니다. 슬라이드는 경험칙으로 snapshot 수 $$T\ge2M$$일 때 약 3 dB의 SNR 손실을 제시합니다. [Lecture 10 PDF, pp. 2–11](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-10-sound-source-localization.pdf#page=2){: target="_blank" rel="noopener" data-no-resource-reader="true" }

Lecture 10 후반은 MUSIC을 반사와 광대역 조건으로 확장합니다. MUSIC은 공분산의 signal subspace와 noise subspace를 나누고, 후보 steering vector가 noise subspace에 직교하는 방향을 찾습니다. Pseudo-spectrum의 peak 위치가 DoA이며 높이를 음원 power로 읽으면 안 됩니다. 직접음과 반사음이 강하게 상관되면 두 방향이어도 signal covariance가 rank one처럼 보여 분리가 실패할 수 있고, 광대역 음성은 주파수별 결과를 결합해야 합니다. 이어서 GCC-PHAT 특징을 쓰는 학습 기반 SSL, DoA를 LCMV·IPD mask에 넣는 분리, 사건 종류·시각·방향을 함께 추정하는 SELD를 다룹니다. SELDnet은 SED와 DoA를 두 출력 branch로 예측합니다. ACCDOA는 class별 하나의 Cartesian vector에서 길이로 activity, 방향으로 DoA를 나타내며, Multi-ACCDOA는 class별 track을 여러 개 두어 같은 class의 동시 음원을 처리합니다. DCASE Task 3는 2019년부터 이어진 SELD benchmark이며, 실제 녹음·영상·거리 추정으로 조건을 확장해 왔습니다. [Lecture 10 PDF, pp. 12–30](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-10-sound-source-localization.pdf#page=12){: target="_blank" rel="noopener" data-no-resource-reader="true" }

### Lecture 11-1 · 12월 1일 — 파동 방정식을 FDTD 갱신식으로 바꾸기 {#sar-lec-11-1}

12월 1일 수업은 반사음이 DoA를 흐리는 현상에서 출발해, 그 반사 자체를 어떻게 계산하는지로 질문을 바꿨습니다. 공기 덩어리가 음원에서 마이크까지 이동하는 것이 아니라 압축과 팽창의 변화가 전파된다는 점을 설명하고, 진행파의 주파수·파장·파수와 파동 방정식으로 공간 변화와 시간 변화를 연결했습니다. 고정 경계와 자유 경계에서는 음압과 입자 속도의 반사 부호가 다르며, 실제 벽은 임피던스와 입사각에 따라 일부 에너지를 흡수합니다. [Lecture 11 PDF, pp. 2–24](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=2){: target="_blank" rel="noopener" data-no-resource-reader="true" }

FDTD는 시간과 공간의 2차 미분을 중앙차분으로 바꾸고, 인접 격자와 이전 두 시각의 압력으로 다음 상태를 계산합니다. 2 kHz까지 계산하려면 슬라이드 예시처럼 파장당 약 8개 격자를 두어 $$\Delta x\approx2.1\,\mathrm{cm}$$가 필요합니다. 격자를 절반으로 줄이면 3차원 공간 점이 약 8배가 되고 안정 조건 때문에 시간 단계도 약 2배 늘어, 같은 물리 시간을 계산하는 비용이 약 16배가 됩니다. 따라서 FDTD는 회절·간섭·방 모드를 직접 만들 수 있지만 고주파의 큰 방에서는 비쌉니다. 12월 1일 수업은 geometric 또는 ray-based method를 비교 대상으로 소개했으며, 자세한 경로 계산은 다음 수업으로 넘겼습니다. [Lecture 11 PDF, pp. 25–33](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=25){: target="_blank" rel="noopener" data-no-resource-reader="true" }

### Lecture 11-2 · 12월 3일 — 경로를 RIR로 모으고 잔향 지표를 구분하기 {#sar-lec-11-2}

12월 3일 수업은 FDTD의 고주파 계산 비용을 복습한 뒤 기하음향으로 넘어갑니다. Image Source Method는 벽 너머의 가상 음원으로 정반사 경로를 찾고, ray tracing은 많은 광선의 반사·흡수·확산을 추적합니다. 저주파의 회절과 방 모드는 파동 기반 계산이 더 잘 설명하고, 고주파에서는 경로 기반 근사가 효율적입니다. 두 접근의 공통 출력은 음원 위치의 impulse가 마이크에 도착한 시간 응답인 RIR입니다. 입력 파형과 RIR을 convolution하면 직접음, 초기 반사, 후기 잔향이 포함된 관측을 합성합니다. [Lecture 11 PDF, pp. 34–60](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=34){: target="_blank" rel="noopener" data-no-resource-reader="true" }

잔향 지표는 서로 다른 질문에 답합니다. **EDC**는 시각 $$t$$ 이후 남은 RIR 에너지를 전체 RIR 에너지로 나눈 감쇠 곡선입니다. **RT60**은 이 곡선이 60 dB 줄어드는 시간을 나타내며, 실측에서는 T30의 −5∼−35 dB 또는 EDT의 0∼−10 dB 기울기를 60 dB 감쇠 시간으로 외삽합니다. **DRR**은 직접음 도착 전후 ±2.5 ms의 에너지를 나머지 반사·잔향 에너지와 비교합니다. **$$C_{50}$$**은 직접음 도착부터 50 ms까지의 초기 에너지를 분자에 넣고, 그 이후 에너지를 분모에 넣습니다. 그러므로 DRR과 $$C_{50}$$은 분할 경계와 의미가 다르며, RT60처럼 감쇠 시간을 재는 지표도 아닙니다. [Lecture 11 PDF, pp. 61–64](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=61){: target="_blank" rel="noopener" data-no-resource-reader="true" }

마지막에는 음성·잡음 위치별 RIR을 적용하고 기준 마이크에서 목표 SNR을 맞춰 다채널 합성 데이터를 만드는 흐름을 설명했습니다. 모든 잡음 채널에 같은 gain을 적용해야 마이크 사이의 공간 관계가 보존됩니다. 방 크기, 재료, 배열, 음원 위치를 바꾸는 domain randomization은 한 방에만 맞춘 모델을 피하기 위한 것입니다. PDF 68쪽의 `wav_direct`는 이름과 달리 직접음만이 아니라 직접음 도착부터 50 ms까지의 early 성분을 포함하고, `wav_spatial`은 전체 잔향을 포함합니다. 어떤 파형을 target으로 삼는지는 분리, 잔향 제거, 원거리 ASR 중 어느 과제를 학습하는지에 따라 달라집니다. [Lecture 11 PDF, pp. 65–73](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=65){: target="_blank" rel="noopener" data-no-resource-reader="true" }

## 관측 신호에서 목표 출력까지

| 관측 조건 | 중간에 알아내는 것 | 대표 방법 | 최종 출력 |
|---|---|---|---|
| 마이크 1개 | 시간·주파수 또는 학습 특징에서 각 화자의 비중 | Masking, Deep Clustering, PIT, TasNet | 화자별 파형 |
| 마이크 여러 개 | 마이크 사이의 지연·위상·전력 관계 | Delay-and-Sum, Spatial Covariance, MVDR, MWF | 원하는 방향이 강조된 파형 |
| 마이크 여러 개 | 후보 방향과 실제 관측의 일치도 | GCC-PHAT, SRP-PHAT, Capon, MUSIC | 지연 또는 음원 방향 |
| 방의 형상·재료·위치 | 직접음과 반사음의 도착 시각·크기 | FDTD, ISM, Ray Tracing, RIR | 공간에서 녹음될 파형 |

[관측에서 출력까지: 신호 흐름도]({{ "/study/speech-and-audio-recognition/final-sheet/#sar-sheet-map-title" | relative_url }})

같은 `mask`라는 말도 쓰임이 다릅니다. 단일 채널 분리에서는 혼합 표현에 mask를 곱해 목표 표현을 만듭니다. 신경망 기반 MVDR에서는 mask를 시간 프레임의 가중치로 사용해 목표음·잡음의 공간 공분산을 추정합니다.

## 1. 한 마이크에서 목소리를 나눕니다

이 절의 mask·loss는 [Lecture 6](#sar-lec-6)에서, PIT와 분리 구조의 발전은 [Lecture 7](#sar-lec-7)에서 시작한 강의 흐름입니다.

### Masking: 혼합음의 각 칸에서 목표 성분을 고릅니다

STFT가 만든 한 시간–주파수 칸의 혼합값을 $$X_{t,f}$$, 목표 화자의 mask를 $$M_{t,f}$$라고 하면 추정값은 다음과 같습니다.

$$
\widehat{S}_{t,f}=M_{t,f}X_{t,f}
$$

$$t$$는 시간 프레임, $$f$$는 주파수 칸, $$X_{t,f}$$는 혼합 신호의 복소 STFT 값, $$M_{t,f}$$는 목표 성분의 비중, $$\widehat{S}_{t,f}$$는 추정한 목표 STFT입니다. 예를 들어 혼합 크기가 4이고 실수 mask가 0.75라면 추정 크기는 3입니다. 복소 mask는 크기뿐 아니라 위상도 바꿀 수 있습니다.

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-06.pdf#page=23" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader><img src="{{ "/assets/images/study/speech-and-audio-recognition/source-captures/speech-06-p23.png" | relative_url }}" alt="혼합 신호에서 마스크를 예측하고 스펙트럼에 적용한 뒤 파형을 복원하며 세 손실의 비교 위치를 표시한 강의 슬라이드" loading="lazy"></a>
  <figcaption>MA는 mask 자체, SA는 mask를 적용한 spectrum, waveform loss는 복원한 파형을 정답과 비교합니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-06.pdf#page=23" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader>Lecture 6 PDF, p. 23</a>.</figcaption>
</figure>

<details markdown="block">
<summary>손실 함수, PIT, 분리 모델과 논문 비교 자세히 보기</summary>

MA, SA, waveform loss는 순서대로 실행하는 세 알고리즘이 아닙니다. 같은 모델을 학습할 때 **어느 지점의 오차를 줄일지** 정하는 서로 다른 목적함수입니다.

| 비교 위치 | 모델이 맞혀야 하는 것 | 해석 |
|---|---|---|
| Mask Approximation | 정답 mask | 어떤 성분을 남길지 직접 학습합니다. |
| Spectrum Approximation | mask 적용 뒤의 spectrum | mask 오류가 실제 spectrum에 미친 결과를 비교합니다. |
| Waveform loss | iSTFT 또는 decoder가 만든 파형 | 최종 청취 신호의 오차를 비교합니다. |

Mel spectrogram은 여러 FFT 칸을 적은 수의 Mel band로 합칩니다. 발음 분류에는 유용하지만, 합쳐진 칸의 원래 크기와 위상을 하나로 복원할 수는 없습니다. 따라서 고품질 분리는 복소 STFT나 파형 표현을 함께 사용합니다.

<details markdown="block">
<summary>손실 함수와 위상까지 자세히 보기</summary>

일반 SNR은 정답 신호 전력과 오차 전력의 비를 봅니다. SI-SNR은 예측 파형을 정답 방향으로 투영한 뒤, 정답 방향 성분과 남은 오차의 비를 봅니다.

$$
s_{\mathrm{target}}=\frac{\langle \widehat{s},s\rangle}{\lVert s\rVert_2^2}s
$$

$$
e_{\mathrm{noise}}=\widehat{s}-s_{\mathrm{target}}
$$

$$
\mathrm{SI\text{-}SNR}=10\log_{10}\frac{\lVert s_{\mathrm{target}}\rVert_2^2}{\lVert e_{\mathrm{noise}}\rVert_2^2}
$$

$$s$$는 정답 파형, $$\widehat{s}$$는 예측 파형입니다. SI-SNR은 전체 gain 차이를 제거하므로 파형 모양의 분리 품질을 보기 좋지만, 실제 음량까지 맞았다는 뜻은 아닙니다.

복소 STFT 값 $$X=a+jb$$에서 실수부 $$a$$와 허수부 $$b$$는 위상 그 자체가 아닙니다. 두 좌표가 함께 크기 $$\sqrt{a^2+b^2}$$와 위상 $$\operatorname{atan2}(b,a)$$를 결정합니다. 크기가 같아도 위상이 다르면 iSTFT 뒤의 파형은 달라집니다.

</details>

### PIT: 출력 화자 순서를 정답과 가장 잘 맞춥니다

두 화자를 정확히 분리해도 첫 번째 출력이 언제나 같은 사람일 이유는 없습니다. PIT는 가능한 출력–정답 대응의 손실을 모두 계산하고 가장 작은 값을 사용합니다.

$$
\mathcal{L}_{\mathrm{PIT}}=\min_{\pi\in\mathcal{P}}\sum_{k=1}^{K}\ell\left(\widehat{s}_k,s_{\pi(k)}\right)
$$

$$K$$는 화자 수, $$\mathcal{P}$$는 가능한 순열 집합, $$\pi$$는 한 순열, $$\ell$$은 한 출력과 한 정답 사이의 손실입니다. 두 대응의 총손실이 1.2와 0.3이면 0.3인 대응으로 역전파합니다. PIT는 화자의 이름을 알아내는 방법이 아니라 **순서가 없는 정답을 학습하는 규칙**입니다.

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-07-v2.pdf#page=10" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader><img src="{{ "/assets/images/study/speech-and-audio-recognition/lecture-07/slide-10.png" | relative_url }}" alt="세 개의 분리 출력을 가능한 정답 순열과 비교해 가장 작은 손실의 짝을 고르는 PIT 강의 슬라이드" loading="lazy"></a>
  <figcaption>오른쪽 배열들은 다른 화자 집합이 아니라 같은 정답의 순열입니다. 각 순열과의 손실 중 가장 작은 값을 고릅니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-07-v2.pdf#page=10" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader>Lecture 7 PDF, p. 10</a>.</figcaption>
</figure>

### 분리 모델: 어떤 병목을 해결했는지 봅니다

| 방법 | 입력과 출력 | 해결하려는 병목 |
|---|---|---|
| Deep Clustering | 각 시간–주파수 칸을 embedding으로 바꾸고 군집 mask를 만듭니다. | 화자 label의 순서가 바뀌는 문제를 칸 사이 관계 학습으로 피합니다. |
| TasNet·Conv-TasNet | 파형을 학습 가능한 basis로 분석하고 화자별 mask 뒤 파형으로 합성합니다. | 고정 STFT 표현과 mixture phase 의존을 줄입니다. |
| DPRNN | 긴 특징을 겹치는 chunk로 나누고 chunk 안과 chunk 사이를 번갈아 읽습니다. | 긴 파형을 한 RNN이 처음부터 끝까지 읽는 부담을 줄입니다. |
| SepFormer | DPRNN의 dual-path 구조에서 RNN을 self-attention으로 바꿉니다. | 짧은 문맥과 긴 문맥을 병렬로 모델링합니다. |
| TF-GridNet | 복소 STFT의 시간축과 주파수축을 함께 처리합니다. | magnitude mask와 고정 mixture phase의 한계를 줄입니다. |

DCCRN은 complex STFT의 실수·허수 좌표를 복소 연산으로 함께 처리하고 complex mask를 예측합니다. FullSubNet은 full-band 문맥과 한 주파수 주변의 sub-band 문맥을 결합해 compressed complex ratio mask를 예측합니다. MDX-Net은 여러 시간·주파수 해상도의 예측을 결합하고, Band-Split RNN은 주파수 대역을 나눈 뒤 대역 안과 대역 사이의 관계를 학습합니다. Demucs Denoiser와 Hybrid Transformer Demucs는 파형 경로를 중심으로 복원하되, 후자는 spectrogram 경로와 Transformer 문맥을 함께 사용합니다.

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-07-v2.pdf#page=16" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader><img src="{{ "/assets/images/study/speech-and-audio-recognition/lecture-07/slide-16.png" | relative_url }}" alt="긴 encoder feature를 겹치는 chunk로 나누고 chunk 내부와 chunk 사이를 번갈아 처리하는 DPRNN 구조" loading="lazy"></a>
  <figcaption>DPRNN에서 intra-chunk RNN은 한 chunk 안을, inter-chunk RNN은 여러 chunk의 같은 상대 위치를 읽습니다. overlap-add는 같은 원래 시간 위치의 출력을 다시 모읍니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-07-v2.pdf#page=16" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader>Lecture 7 PDF, p. 16</a>.</figcaption>
</figure>

그림의 $$N$$은 encoder feature 수, $$L$$은 전체 시간 frame 수입니다. Chunk는 화자를 나누는 단위가 아니라 긴 시간축을 두 개의 짧은 축으로 재배열하는 단위입니다. Chunk가 너무 길면 내부 처리가 무거워지고, 너무 짧으면 국소 문맥이 부족해집니다.

<details markdown="block">
<summary>Deep Clustering과 최근 분리 방법 자세히 보기</summary>

Deep Clustering은 같은 화자의 칸끼리 가까운 embedding을 갖게 합니다.

$$
\mathcal{L}_{\mathrm{DC}}=\left\lVert VV^{\top}-YY^{\top}\right\rVert_F^2
$$

$$V$$는 각 시간–주파수 칸의 embedding 행렬, $$Y$$는 각 칸의 화자 소속을 나타내는 행렬입니다. $$VV^{\top}$$와 $$YY^{\top}$$는 화자 번호 자체가 아니라 두 칸이 같은 화자인지를 비교합니다. 추론 때는 embedding을 $$K$$개로 군집화하므로 화자 수가 필요하고, 군집 오류와 파형 복원 오류가 따로 생길 수 있습니다.

DPRNN 자체가 두 화자로 제한되지는 않습니다. 출력 수를 고정하거나 화자 수를 추정할 수 있습니다. 한 화자와 나머지를 반복해서 분리하면 앞 단계의 오류가 다음 단계에 누적될 수 있습니다. Dynamic Mixing은 정답 source를 계속 새로 섞고, MixIT는 clean source 없이 mixture의 mixture를 이용합니다. Diffusion과 flow matching은 하나의 평균 출력을 바로 회귀하기보다 조건에 맞는 source 분포에서 복원 과정을 학습합니다.

</details>

</details>

## 2. 여러 마이크로 원하는 방향을 남깁니다

도착 시각 정렬은 [Lecture 8-1](#sar-lec-8-1), 관측 적응형 MVDR는 [Lecture 8-2](#sar-lec-8-2), 공분산과 신경망 결합은 [Lecture 9-1](#sar-lec-9-1)·[Lecture 9-2](#sar-lec-9-2)·[Lecture 9 Lab](#sar-lec-9-lab)의 설명으로 이어집니다.

### Delay-and-Sum: 목표 방향의 도착 시각을 맞춰 더합니다

같은 소리가 마이크마다 조금 다른 시각에 도착합니다. 목표 방향에 맞는 지연을 보정하면 목표 파형은 같은 위치에서 더해지고, 다른 방향의 간섭은 완전히 정렬되지 않습니다.

$$
y[n]=\frac{1}{M}\sum_{m=1}^{M}x_m[n+\tau_m]
$$

$$M$$은 마이크 수, $$x_m$$은 $$m$$번째 마이크 파형, $$\tau_m$$은 목표 방향을 맞추는 지연, $$y$$는 출력입니다. 두 마이크의 목표 신호가 각각 2와 2로 정렬되면 평균은 2입니다. 간섭이 1과 -1로 어긋나면 평균은 0이 됩니다.

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-08-1.pdf#page=21" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader><img src="{{ "/assets/images/study/speech-and-audio-recognition/lecture-08/slide-21.png" | relative_url }}" alt="목표 방향의 세 마이크 신호는 지연을 보정해 정렬하고 다른 방향의 간섭은 정렬되지 않는 Delay-and-Sum 강의 슬라이드" loading="lazy"></a>
  <figcaption>목표 신호는 지연 보정 뒤 파형 봉우리가 맞지만, 간섭 신호는 같은 보정을 거쳐도 어긋납니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-08-1.pdf#page=21" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader>Lecture 8-1 PDF, p. 21</a>.</figcaption>
</figure>

마이크 간격이 너무 넓으면 서로 다른 방향이 같은 위상차를 만드는 spatial aliasing이 생깁니다. 사용하려는 최고 주파수의 반파장보다 간격을 작게 잡는 이유입니다. Main lobe는 남기려는 방향, side lobe는 원하지 않는 방향의 잔여 응답, null은 응답을 0에 가깝게 만든 방향입니다.

공간 공분산은 마이크 사이의 전력·위상 관계를 모읍니다. MVDR은 그 관계로 목표 방향의 이득은 1로 유지하면서 잡음 전력을 줄입니다.

<details markdown="block">
<summary>공간 공분산, MVDR 계열과 실습 지표 자세히 보기</summary>

### 공간 공분산: 마이크 사이의 관계를 행렬로 모읍니다

주파수 하나에서 마이크별 복소 STFT 값을 벡터 $$\mathbf{x}_t$$로 세웁니다. 목표음이 잘 들리는 프레임에 큰 mask를 주면 목표 공간 공분산은 다음처럼 추정합니다.

$$
\widehat{\mathbf{R}}_s=\frac{\sum_t m_t^{(s)}\mathbf{x}_t\mathbf{x}_t^H}{\sum_t m_t^{(s)}}
$$

$$m_t^{(s)}$$는 목표음 가중치, $$H$$는 켤레전치, $$\widehat{\mathbf{R}}_s$$는 목표음의 공간 공분산입니다. 대각 원소는 각 마이크의 전력, 대각 밖 원소는 마이크 쌍의 크기·위상 관계를 담습니다.

두 프레임에서 첫 마이크 값이 2와 4이고 mask가 1과 0.25라면 첫 대각 원소는 $$(1\times4+0.25\times16)/(1+0.25)=6.4$$입니다. 큰 값 16도 목표음이 덜 뚜렷한 프레임이면 작은 비중으로 들어갑니다.

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-1.pdf#page=23" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader><img src="{{ "/assets/images/study/speech-and-audio-recognition/lecture-09-1/slide-23.png" | relative_url }}" alt="음성 마스크와 잡음 마스크를 프레임 가중치로 사용해 각각의 공간 공분산을 추정하는 강의 슬라이드" loading="lazy"></a>
  <figcaption>이 mask는 최종 spectrum에 곱하는 값이 아니라 각 프레임의 외적을 평균할 때 쓰는 가중치입니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-1.pdf#page=23" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader>Lecture 9-1 PDF, p. 23</a>.</figcaption>
</figure>

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-1.pdf#page=11" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader><img src="{{ "/assets/images/study/speech-and-audio-recognition/lecture-09-1/slide-11.png" | relative_url }}" alt="네 마이크 공간 공분산 행렬의 크기와 위상을 히트맵으로 나타내고 대각과 비대각의 의미를 구분한 강의 슬라이드" loading="lazy"></a>
  <figcaption>왼쪽 히트맵의 대각은 마이크별 전력, 비대각은 마이크 쌍의 관계를 보여 줍니다. 오른쪽 위상 히트맵의 비대각에는 지연 단서가 들어 있습니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-1.pdf#page=11" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader>Lecture 9-1 PDF, p. 11</a>.</figcaption>
</figure>

<details markdown="block">
<summary>단일 화자와 다중 화자의 행렬 구조 자세히 보기</summary>

잡음과 잔향이 없는 협대역 단일 화자 모델에서는 관측을 $$\mathbf{x}_t=\mathbf{d}s_t$$로 씁니다. $$s_t$$는 그 순간의 음성 계수, $$\mathbf{d}$$는 마이크별 상대 크기와 위상을 담은 조향 벡터입니다.

$$
\mathbf{R}_s=\mathbb{E}[\mathbf{x}_t\mathbf{x}_t^H]=\sigma_s^2\mathbf{d}\mathbf{d}^H
$$

$$\sigma_s^2$$는 평균 음성 전력입니다. 독립적인 공간 패턴이 $$\mathbf{d}$$ 하나이므로 이상적인 행렬의 rank는 1입니다.

서로 비상관인 $$K$$명 화자를 함께 목표로 두면 다음 합으로 확장됩니다.

$$
\mathbf{R}_s=\sum_{k=1}^{K}\sigma_k^2\mathbf{d}_k\mathbf{d}_k^H
$$

Rank가 정확히 $$K$$가 되려면 전력이 양수인 조향 벡터 $$K$$개가 선형 독립이어야 합니다. 마이크가 $$M$$개면 rank는 최대 $$\min(K,M)$$입니다. 잔향, 움직임, mask 누설과 상관된 화자는 이 단순한 관계를 깨뜨립니다. 따라서 공분산의 rank만 보고 화자 수를 바로 세면 안 됩니다.

</details>

### MVDR: 목표는 보존하고 잡음 전력은 줄입니다

MVDR은 목표 방향의 이득을 1로 유지하면서 출력 잡음 전력이 가장 작은 가중치를 찾습니다.

$$
\mathbf{w}_{\mathrm{MVDR}}=\frac{\mathbf{R}_n^{-1}\mathbf{a}}{\mathbf{a}^H\mathbf{R}_n^{-1}\mathbf{a}}
$$

$$
\mathbf{w}_{\mathrm{MVDR}}^H\mathbf{a}=1
$$

$$\mathbf{R}_n$$은 잡음 공분산, $$\mathbf{a}$$는 목표 방향의 조향 벡터, $$\mathbf{w}$$는 채널별 복소 가중치입니다. 목표음이 두 마이크에 똑같이 도착하고 잡음 전력이 1과 4라면 가중치 0.8과 0.2를 줄 수 있습니다. 합이 1이라 목표음은 유지되고, 출력 잡음 전력은 $$0.8^2\times1+0.2^2\times4=0.8$$입니다. 반반 평균의 1.25보다 작습니다.

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-08-2.pdf#page=8" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader><img src="{{ "/assets/images/study/speech-and-audio-recognition/lecture-08-2/slide-08.png" | relative_url }}" alt="목표 화자 방향의 응답은 보존하고 간섭 화자 방향의 출력 전력은 줄이는 MVDR 제약 최적화 강의 슬라이드" loading="lazy"></a>
  <figcaption>목표 화자 방향의 이득은 1로 유지하고, 간섭이 크게 들어오는 방향의 응답은 줄입니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-08-2.pdf#page=8" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader>Lecture 8-2 PDF, p. 8</a>.</figcaption>
</figure>

| 방법 | 보존 기준 | 결과의 차이 |
|---|---|---|
| Classical MVDR | 명시한 조향 벡터의 이득을 1로 둡니다. | 목표 방향 정보가 필요합니다. |
| Souden MVDR | 목표·잡음 공분산과 기준 마이크를 사용합니다. | 조향 벡터를 직접 넣지 않아도 목표 공간 정보가 공분산에 들어갑니다. |
| MWF | 기준 마이크의 목표 신호와 출력 사이의 평균제곱오차를 줄입니다. | 오차를 줄이기 위해 목표 크기도 바꿀 수 있습니다. |
| LCMV | 여러 방향 또는 성분에 여러 선형 제약을 겁니다. | 한 목표 보존과 여러 null 같은 조건을 함께 지정할 수 있습니다. |
| FaSNet | 파형에서 채널별 시간영역 필터를 직접 예측합니다. | STFT 기반 공분산을 명시하지 않는 대안입니다. |

MPDR은 잡음 공분산 대신 혼합 관측 공분산을 최소화 대상으로 사용합니다. RTF(Relative Transfer Function)는 목표 신호가 각 마이크에 전달되는 비를 기준 마이크에 상대적으로 표현합니다. 절대 크기를 제거하고 목표의 채널 간 관계를 남기므로 조향 벡터를 얻는 한 방식이 됩니다.

MIMO-Speech는 다채널 enhancement와 음성 인식 목표를 연결합니다. SpatialNet은 채널 사이의 공간 정보와 시간·주파수 문맥을 함께 처리합니다. Beam-TasNet과 FaSNet은 시간영역에서 목표 신호 또는 채널별 filter를 학습합니다. 모델 이름보다 입력 표현, 출력 대상, distortionless constraint의 유무를 함께 봐야 합니다.

<figure>
  <a href="/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-2.pdf#page=16" target="_blank" rel="noopener" data-no-resource-reader><img src="/assets/images/study/speech-and-audio-recognition/lecture-09-2/slide-16.png" alt="실수 마스크부터 복소 스펙트럼 직접 예측까지 네 가지 방법의 출력과 제약을 비교한 표" loading="lazy"></a>
  <figcaption>신경망이 mask, complex spectrum, spatial filter 중 무엇을 출력하는지에 따라 보존 조건과 복원 경로가 달라집니다. Source: <a href="/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-2.pdf#page=16" target="_blank" rel="noopener" data-no-resource-reader>Lecture 9-2 PDF, p. 16</a>.</figcaption>
</figure>

<details markdown="block">
<summary>Mask 기반 MVDR의 전체 계산 흐름 자세히 보기</summary>

1. 각 마이크 파형을 STFT로 바꿔 $$\mathbf{x}_{t,f}$$를 만듭니다.
2. 신경망이 목표 mask와 잡음 mask를 예측합니다.
3. 두 mask로 $$\mathbf{R}_{s,f}$$와 $$\mathbf{R}_{n,f}$$를 추정합니다.
4. 각 주파수에서 MVDR 가중치 $$\mathbf{w}_f$$를 계산합니다.
5. $$\widehat{S}_{t,f}=\mathbf{w}_f^H\mathbf{x}_{t,f}$$로 채널을 하나로 합칩니다.
6. iSTFT로 출력 파형을 복원합니다.

Souden MVDR은 $$\mathbf{B}=\mathbf{R}_n^{-1}\mathbf{R}_s$$와 기준 마이크 선택 벡터 $$\mathbf{u}_r$$를 사용합니다.

$$
\mathbf{w}=\frac{\mathbf{B}\mathbf{u}_r}{\operatorname{tr}(\mathbf{B})}
$$

$$\operatorname{tr}$$는 행렬 대각합입니다. 목표 방향을 따로 입력하지 않아도 $$\mathbf{R}_s$$가 목표의 공간 패턴을 담습니다. 단, 공분산 추정이 틀리면 필터도 틀립니다.

</details>

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-mvdr-lab-guide.pdf#page=8" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader><img src="{{ "/assets/images/study/speech-and-audio-recognition/final-review/lecture-09-lab-p08-sisdr-wer.png" | relative_url }}" alt="동일한 혼합음에서 방향 기반 oracle 마스크 추정 마스크 단일 채널 DNN 출력의 SI-SDR과 WER을 비교한 MVDR 실습 결과" loading="lazy"></a>
  <figcaption>SI-SDR은 높을수록 파형 분리가 좋고, WER은 낮을수록 단어 인식 오류가 적습니다. 두 지표는 같은 질문에 답하지 않습니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-mvdr-lab-guide.pdf#page=8" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader>Lecture 9 MVDR lab guide, p. 8</a>.</figcaption>
</figure>

SI-SDR은 분리한 파형이 정답과 얼마나 잘 맞는지, STOI는 말의 명료도, PESQ는 지각적 음질, ASR WER은 단어 인식 오류를 봅니다. SI-SDR이 높아도 WER이 반드시 낮아지지는 않으므로 같은 실험 조건에서 여러 지표를 함께 읽습니다.

</details>

## 3. 도착 시간차로 음원의 방향을 찾습니다

### TDOA와 GCC-PHAT: 두 마이크 사이의 지연을 찾습니다

두 마이크에 같은 소리가 $$k$$샘플 차이로 도착하면 시간차와 경로 길이 차이는 다음과 같습니다.

$$
\tau=\frac{k}{f_s},\qquad \Delta \ell=c\tau
$$

$$k$$는 부호 있는 지연 샘플 수, $$f_s$$는 sampling rate, $$c$$는 음속, $$\Delta\ell$$은 두 경로의 길이 차이입니다. 16 kHz에서 2샘플은 0.125 ms이고, 음속 343 m/s를 곱하면 약 4.3 cm입니다. 이는 음원까지의 거리가 아니라 **두 마이크까지의 경로 차이**입니다.

마이크 간격이 $$d$$이면 물리적으로 가능한 시간차는 $$\lvert\tau\rvert\le d/c$$입니다. 간격 10 cm에서 최대 시간차는 약 0.29 ms입니다. 16 kHz에서 8샘플인 0.50 ms가 검출됐다면 직접음의 시간차로는 불가능합니다.

GCC-PHAT은 두 마이크의 교차 spectrum $$G(f)=X_1(f)X_2^*(f)$$를 크기로 나눠 위상차를 강조한 뒤 역푸리에 변환합니다.

$$
R_{12}^{\mathrm{PHAT}}(\tau)=\mathcal{F}^{-1}\left\{\frac{G(f)}{\lvert G(f)\rvert+\varepsilon}\right\}
$$

상관 곡선의 가장 큰 peak가 추정 지연입니다. $$\varepsilon$$은 0에 가까운 크기로 나누는 문제를 막는 작은 양수입니다.

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-10-sound-source-localization.pdf#page=5" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader><img src="{{ "/assets/images/study/speech-and-audio-recognition/final-review/lecture-10-p05-gcc-phat.png" | relative_url }}" alt="일반 상호상관과 GCC-PHAT의 지연 추정 곡선을 비교하고 실제 시간차의 뾰족한 피크를 표시한 강의 슬라이드" loading="lazy"></a>
  <figcaption>일반 상호상관보다 GCC-PHAT에서 실제 지연 약 0.38 ms가 더 뾰족한 peak로 나타납니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-10-sound-source-localization.pdf#page=5" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader>Lecture 10 PDF, p. 5</a>.</figcaption>
</figure>

<details markdown="block">
<summary>SRP, Capon, MUSIC과 방향 기반 분리 자세히 보기</summary>

### SRP, Capon, MUSIC: 여러 마이크의 정보를 한 방향 점수로 합칩니다

| 방법 | 후보 방향을 평가하는 방식 | 점수의 의미 |
|---|---|---|
| SRP-PHAT | 후보 방향이 각 마이크 쌍에 예측한 지연에서 GCC-PHAT 값을 읽어 합합니다. | 여러 쌍이 동시에 지지하는 방향이 큽니다. |
| Capon | 후보 방향을 이득 1로 보존할 때 가능한 최소 출력 전력을 구합니다. | 좁은 peak를 만들지만 공분산 역행렬에 민감합니다. |
| MUSIC | 후보 조향 벡터가 잡음 부분공간에 얼마나 직교하는지 봅니다. | Peak 위치가 방향이며 높이는 음원 전력이 아닙니다. |

Capon의 공간 spectrum은 다음과 같습니다.

$$
P_{\mathrm{Capon}}(\theta)=\frac{1}{\mathbf{h}(\theta)^H\mathbf{R}^{-1}\mathbf{h}(\theta)}
$$

$$\theta$$는 후보 각도, $$\mathbf{h}(\theta)$$는 그 방향의 조향 벡터, $$\mathbf{R}$$은 혼합 관측 공분산입니다. 잡음 억제용 MVDR의 $$\mathbf{R}_n$$과 달리 방향 검색에서는 관측 전체의 공분산을 사용합니다.

MUSIC은 공분산을 신호 부분공간과 잡음 부분공간으로 나눕니다.

$$
P_{\mathrm{MUSIC}}(\theta)=\frac{1}{\left\lVert\mathbf{U}_N^H\mathbf{h}(\theta)\right\rVert_2^2}
$$

$$\mathbf{U}_N$$은 잡음 부분공간의 정규직교 기저입니다. 분모가 0.01인 각도와 0.5인 각도의 점수는 100과 2이므로 첫 각도가 더 유력합니다. 점수가 50배라고 음원이 50배 강하다는 뜻은 아닙니다.

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-10-sound-source-localization.pdf#page=17" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader><img src="{{ "/assets/images/study/speech-and-audio-recognition/final-review/lecture-10-p17-das-mvdr-music.png" | relative_url }}" alt="같은 두 음원 방향을 DAS MVDR MUSIC 공간 스펙트럼으로 비교한 강의 슬라이드" loading="lazy"></a>
  <figcaption>같은 두 음원에서 DAS는 넓게 뭉치고 MVDR과 MUSIC은 더 좁은 peak를 만듭니다. MUSIC 곡선은 peak 위치를 읽습니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-10-sound-source-localization.pdf#page=17" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader>Lecture 10 PDF, p. 17</a>.</figcaption>
</figure>

추정한 방향은 다시 분리에 사용할 수 있습니다. LCMV는 목표 방향을 보존하고 간섭 방향에 null을 둘 수 있습니다. IPD는 마이크 사이의 위상차를 특징으로 사용합니다. SELD는 소리 종류와 방향을 함께 추정합니다. SELDnet은 SED와 DoA를 두 branch로 출력하지만, ACCDOA는 class $$c$$마다 $$\mathbf a_c(t)=p_c(t)\mathbf u_c(t)$$ 하나를 출력합니다. 벡터 길이 $$p_c(t)$$는 activity, 단위벡터 방향 $$\mathbf u_c(t)$$는 DoA입니다. 같은 class의 두 소리가 동시에 나면 벡터 하나로 부족하므로 Multi-ACCDOA는 class마다 여러 track을 둡니다. DCASE Task 3는 이 문제를 합성 데이터에서 STARSS 실제 녹음, stereo audio·video, azimuth·distance, 화면 안팎 음원까지 확장한 SELD benchmark입니다. [Lecture 10 PDF, pp. 27–30](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-10-sound-source-localization.pdf#page=27){: target="_blank" rel="noopener" data-no-resource-reader="true" }

</details>

## 4. 방이 소리를 바꾸는 과정을 계산합니다

파동과 격자의 관계는 [12월 1일 Lecture 11](#sar-lec-11-1), RIR과 잔향 지표의 구분은 [12월 3일 Lecture 11](#sar-lec-11-2)에서 설명한 순서로 확인할 수 있습니다.

### FDTD: 파동 방정식을 격자에서 시간순으로 계산합니다

FDTD는 방을 격자로 나누고 주변 점의 음압으로 다음 시각의 음압을 계산합니다. 한 단계에서 파동이 지나치게 많은 격자를 건너뛰지 않도록 CFL 안정 조건을 지켜야 합니다. 1차원 표준 격자에서는 다음 조건을 사용합니다.

$$
\frac{c\Delta t}{\Delta x}\le 1
$$

$$c$$는 음속, $$\Delta t$$는 시간 간격, $$\Delta x$$는 격자 간격입니다. $$\Delta x=3.43\,\mathrm{cm}$$이고 $$c=343\,\mathrm{m/s}$$이면 $$\Delta t$$는 최대 0.10 ms입니다. 0.20 ms를 쓰면 한 단계에 파동이 두 칸을 이동해 조건을 어깁니다.

계산된 impulse 응답이 RIR입니다. 입력과 RIR을 convolution하면 방에서 녹음될 파형을 얻습니다. 첫 도착은 직접음, 뒤의 반사와 긴 꼬리는 초기 반사와 후기 잔향입니다. RT60은 60 dB 감쇠 시간, DRR은 직접음과 나머지의 에너지 비, $$C_{50}$$은 직접음 도착부터 50 ms까지와 그 이후의 에너지 비입니다.

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=29" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader><img src="{{ "/assets/images/study/speech-and-audio-recognition/final-review/lecture-11-p29-fdtd-grid.png" | relative_url }}" alt="방 평면을 격자로 나누고 음원 마이크 가구와 격자 간격을 표시한 FDTD 강의 슬라이드" loading="lazy"></a>
  <figcaption>2 kHz까지 계산하려면 파장당 약 8개 격자가 필요해 격자 간격이 약 2.1 cm가 됩니다. 음원 격자점에 impulse를 넣고 마이크 격자점의 기록을 읽으면 RIR이 됩니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=29" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader>Lecture 11 PDF, p. 29</a>.</figcaption>
</figure>

<details markdown="block">
<summary>FDTD 유도, RIR 생성과 잔향 지표 자세히 보기</summary>

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=30" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader><img src="{{ "/assets/images/study/speech-and-audio-recognition/final-review/lecture-11-p30-fdtd-update.png" | relative_url }}" alt="한 격자점의 압력을 네 이웃과 이전 두 시각의 값으로 갱신하며 파동이 퍼지는 수치 예시 강의 슬라이드" loading="lazy"></a>
  <figcaption>중앙 impulse가 시간 단계마다 네 이웃으로 퍼지는 수치를 따라가면 FDTD의 갱신 방향을 볼 수 있습니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=30" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader>Lecture 11 PDF, p. 30</a>.</figcaption>
</figure>

3차원에서 격자 간격을 절반으로 줄이면 공간 점은 약 8배가 됩니다. 안정 조건 때문에 시간 단계도 약 2배 필요하므로 같은 방과 시간을 계산하는 비용은 약 16배가 됩니다.

<details markdown="block">
<summary>파동 방정식과 경계 조건 자세히 보기</summary>

음압 $$p(\mathbf{r},t)$$의 파동 방정식은 시간 변화와 공간 곡률을 연결합니다.

$$
\frac{\partial^2 p}{\partial t^2}=c^2\nabla^2p
$$

FDTD는 시간과 공간의 2차 미분을 이웃 시각·이웃 격자점의 차분으로 바꿉니다. [파동 방정식과 파장](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=12){: target="_blank" rel="noopener" data-no-resource-reader="true" }은 12–15쪽에서 확인할 수 있습니다. 강체 벽에서는 벽에 수직인 입자 속도가 0이 되도록 반사를 만듭니다. 압력 방출 경계에서는 음압이 0이 되도록 반사 음압의 부호가 바뀝니다. 실제 표면에서는 임피던스와 입사각에 따라 일부 에너지가 흡수되고, 정반사뿐 아니라 확산·굴절·회절도 생깁니다. 정반사만 가정하는 것은 파동 방정식 전체가 아니라 Image Source Method입니다. [경계 조건](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=16){: target="_blank" rel="noopener" data-no-resource-reader="true" }은 16–24쪽에 이어집니다.

안정 조건을 만족해도 정확도가 자동으로 보장되지는 않습니다. 표현하려는 가장 짧은 파장에 비해 격자가 충분히 촘촘해야 합니다. 저주파 회절과 방 모드가 중요하면 파동 기반 계산이 유리하고, 파장이 물체보다 충분히 짧으면 반사 경로를 추적하는 기하음향이 효율적입니다.

</details>

### RIR: 직접음과 반사음이 도착하는 모든 경로를 기록합니다

Room Impulse Response는 짧은 impulse를 냈을 때 마이크가 시간에 따라 기록한 방의 응답입니다. 입력 파형 $$x[n]$$과 RIR $$h[n]$$를 convolution하면 방에서 관측될 파형 $$y[n]$$을 만듭니다.

$$
y[n]=\sum_k h[k]x[n-k]
$$

직접음의 크기가 1이고 두 샘플 뒤에 0.5 크기의 반사가 오면 $$h=[1,0,0.5]$$이고, $$y[n]=x[n]+0.5x[n-2]$$입니다. 한 시각의 관측에 현재 소리와 과거 소리의 반사가 함께 들어갑니다.

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=59" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader><img src="{{ "/assets/images/study/speech-and-audio-recognition/final-review/lecture-11-p59-rir.png" | relative_url }}" alt="직접음 초기 반사 후기 잔향을 시간축에서 구분한 Room Impulse Response 강의 슬라이드" loading="lazy"></a>
  <figcaption>가장 먼저 도착한 직접음, 약 50 ms 안의 초기 반사, 조밀하게 감쇠하는 후기 잔향을 시간 순서로 읽습니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=59" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader>Lecture 11 PDF, p. 59</a>.</figcaption>
</figure>

ISM은 벽 너머의 거울 위치에 가상 음원을 두어 정반사 경로를 찾습니다. Ray tracing은 여러 방향의 경로가 표면에서 반사·흡수되는 과정을 추적합니다. FDTD는 경로를 따로 나누지 않고 격자에서 파동 자체를 계산합니다. 길이 3.43 m인 경로는 음속 343 m/s에서 약 10 ms 뒤에 도착합니다. [Lecture 11 PDF, pp. 34–41](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=34){: target="_blank" rel="noopener" data-no-resource-reader="true" }

방과 음원·마이크가 고정된 선형 시불변 조건에서는 모든 입력 샘플에 RIR을 겹쳐 더하는 convolution으로 관측 파형을 만듭니다. [Lecture 11 PDF, pp. 42–60](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=42){: target="_blank" rel="noopener" data-no-resource-reader="true" }

### 방의 울림을 서로 다른 지표로 읽습니다

| 지표 | 나누거나 측정하는 구간 | 답하는 질문 |
|---|---|---|
| EDC | 시각 $$t$$ 이후 남은 에너지 / 전체 RIR 에너지 | 남은 에너지가 시간에 따라 얼마나 줄어듭니까? |
| RT60 | 에너지가 60 dB 감소하는 시간 | 울림이 얼마나 오래 남습니까? |
| T30 | -5 dB부터 -35 dB까지의 기울기를 60 dB로 외삽 | 안정적인 중간 감쇠 구간은 얼마나 깁니까? |
| EDT | 처음 10 dB 감쇠를 60 dB로 외삽 | 처음 느끼는 울림은 얼마나 빠르게 줄어듭니까? |
| DRR | 직접음 에너지와 나머지 에너지의 비 | 직접음이 반사음보다 얼마나 강합니까? |
| $$C_{50}$$ | 직접음 도착부터 50 ms까지와 그 이후의 에너지 비 | 말소리의 초기 에너지가 후기 잔향보다 얼마나 강합니까? |

EDC는 RIR 뒤쪽부터 남은 에너지를 누적해 dB로 표시합니다. 분자는 현재 시각 $$t$$부터 끝까지 남은 에너지이고, 분모는 전체 RIR 에너지로 모든 $$t$$에서 같습니다.

$$
\operatorname{EDC}(t)=10\log_{10}\frac{\int_t^\infty h^2(\tau)\,d\tau}{\int_0^\infty h^2(\tau)\,d\tau}
$$

-5 dB에서 -35 dB까지 0.30초가 걸렸다면 30 dB 감소 시간입니다. 같은 기울기로 60 dB까지 외삽한 $$T_{30}$$은 0.60초입니다. 처음 10 dB가 0.08초라면 EDT는 $$6\times0.08=0.48$$초입니다.

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=61" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader><img src="{{ "/assets/images/study/speech-and-audio-recognition/final-review/lecture-11-p61-edc.png" | relative_url }}" alt="RIR 에너지에서 Schroeder 역적분으로 EDC를 만들고 T30과 EDT의 회귀 구간을 비교한 강의 슬라이드" loading="lazy"></a>
  <figcaption>T30은 -5 dB부터 -35 dB, EDT는 0 dB부터 -10 dB 구간의 기울기를 60 dB 감쇠 시간으로 외삽합니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=61" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader>Lecture 11 PDF, p. 61</a>.</figcaption>
</figure>

DRR과 $$C_{50}$$은 에너지를 나누는 경계가 다릅니다.

$$
\mathrm{DRR}=10\log_{10}\frac{E_{\mathrm{direct}}}{E_{\mathrm{rest}}}
$$

직접음 도착 시각을 $$t_0$$라고 하면 $$E_{\mathrm{direct}}$$는 슬라이드 기준 $$t_0\pm2.5\,\mathrm{ms}$$ 창의 에너지이고, $$E_{\mathrm{rest}}$$는 그 창 밖의 나머지 RIR 에너지입니다.

$$
C_{50}=10\log_{10}\frac{\int_{t_0}^{t_0+50\,\mathrm{ms}}h^2(t)\,dt}{\int_{t_0+50\,\mathrm{ms}}^\infty h^2(t)\,dt}
$$

직접음 에너지가 1, 20 ms 반사가 1, 80 ms 반사가 1이라고 합시다. DRR에서는 두 반사가 모두 분모에 들어가 약 -3 dB입니다. $$C_{50}$$에서는 20 ms 반사가 직접음과 함께 분자에 들어가 약 +3 dB입니다. 같은 RIR도 **무엇을 초기 에너지로 세는지**에 따라 값이 달라집니다.

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=63" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader><img src="{{ "/assets/images/study/speech-and-audio-recognition/final-review/lecture-11-p63-drr-c50.png" | relative_url }}" alt="직접음 창 50 ms 이내 초기 반사 후기 잔향의 에너지 구간으로 DRR과 C50을 정의한 강의 슬라이드" loading="lazy"></a>
  <figcaption>DRR은 직접음과 나머지를 나누지만, C50은 직접음 도착 뒤 50 ms까지의 초기 반사를 분자에 함께 넣습니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=63" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader>Lecture 11 PDF, p. 63</a>.</figcaption>
</figure>

<details markdown="block">
<summary>Sabine 근사와 합성 데이터 검증 자세히 보기</summary>

Sabine 식은 방 부피와 등가 흡음 면적으로 RT60을 근사합니다.

$$
T_{60}\approx\frac{0.161V}{\sum_i S_i\alpha_i}
$$

$$V$$는 방 부피, $$S_i$$는 $$i$$번째 표면 넓이, $$\alpha_i$$는 흡음률입니다. 100 m³ 방에서 등가 흡음 면적이 20 m²이면 약 0.805초입니다. 흡음 면적을 40 m²로 늘리면 약 0.403초입니다.

Sabine 값은 실제 RIR에서 측정한 T30이나 EDT와 반드시 같지 않습니다. 합성 RIR은 RT60뿐 아니라 초기·후기 에너지 비, 시간·주파수별 spectrum, 실제 녹음에서의 downstream 성능까지 비교해야 합니다. 목표 SNR로 혼합할 때는 기준 마이크에서 잡음 gain을 구한 뒤 모든 잡음 채널에 같은 gain을 적용해야 마이크 사이의 공간 단서가 보존됩니다.

방·재료·배열·음원 위치를 바꾸는 domain randomization은 한 공간에만 맞춘 모델을 피합니다. 분리와 잔향 제거는 서로 다른 정답 파형을 요구하므로 합성 데이터의 target도 과제에 맞춰 정해야 합니다. [Lecture 11 PDF, pp. 65–73](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=65){: target="_blank" rel="noopener" data-no-resource-reader="true" }

실습 자료의 `wav_direct`는 이름과 달리 직접음만이 아니라 직접음 도착부터 50 ms까지의 early 성분을 남깁니다. 50 ms 이후 반사는 빠지고, 전체 RIR을 적용한 `wav_spatial`에는 후기 잔향까지 남습니다. 이 50 ms 분할은 PDF 68쪽의 target 정의이며, 특정 반사가 40 ms에 있다는 예시와 혼동하면 안 됩니다. [Lecture 11 PDF, p. 68](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=68){: target="_blank" rel="noopener" data-no-resource-reader="true" }

</details>

</details>

## 핵심 연결

- 단일 채널 분리는 **혼합 표현에서 누구의 성분인지** 추정합니다. Mask와 PIT는 각각 성분 선택과 출력 순서 문제를 해결합니다.
- 다중 채널 분리는 **마이크 사이의 관계**를 더 사용합니다. 조향 벡터와 공간 공분산이 Delay-and-Sum과 MVDR을 연결합니다.
- 음원 위치 추정은 같은 공간 단서를 반대로 사용합니다. 알려진 방향으로 필터를 만드는 대신, 여러 후보 방향 중 관측과 가장 잘 맞는 방향을 찾습니다.
- 방 음향은 그 공간 단서가 생기는 원인을 설명합니다. 직접음과 반사음의 경로가 RIR을 만들고, RIR의 첫 도착은 TDOA에, 긴 꼬리는 RT60·DRR·$$C_{50}$$에 나타납니다.
- 좋은 결과는 한 지표로 결정되지 않습니다. 분리 파형은 SI-SDR, 인식 결과는 WER, 방향은 각도 오차, 방 응답은 감쇠·초기 반사 지표를 함께 확인합니다.

## Source Materials

- Lecture 6: [Lecture PDF](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-06.pdf){: target="_blank" rel="noopener" data-no-resource-reader="true" } · [Single-Channel Masking and Reconstruction study note](/study/speech-and-audio-recognition/lecture-06-source-separation/)
- Lecture 7: [Lecture PDF](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-07-v2.pdf){: target="_blank" rel="noopener" data-no-resource-reader="true" } · [Multi-Speaker Separation and PIT study note](/study/speech-and-audio-recognition/lecture-07-source-separation-2/)
- Lecture 8-1: [Lecture PDF](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-08-1.pdf){: target="_blank" rel="noopener" data-no-resource-reader="true" } · [Microphone Arrays and Delay Alignment study note](/study/speech-and-audio-recognition/lecture-08-multichannel-source-separation-01/)
- Lecture 8-2: [Lecture PDF](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-08-2.pdf){: target="_blank" rel="noopener" data-no-resource-reader="true" } · [Beam Patterns and MVDR study note](/study/speech-and-audio-recognition/lecture-08-multichannel-source-separation-02/)
- Lecture 9-1: [Lecture PDF](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-1.pdf){: target="_blank" rel="noopener" data-no-resource-reader="true" } · [Spatial Covariance and Filtering study note](/study/speech-and-audio-recognition/lecture-09-multichannel-source-separation-01/)
- Lecture 9-2: [Lecture PDF](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-2.pdf){: target="_blank" rel="noopener" data-no-resource-reader="true" } · [Neural Multichannel Separation study note](/study/speech-and-audio-recognition/lecture-09-multichannel-source-separation-02/)
- Lecture 9 Lab: [Lab Guide PDF](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-mvdr-lab-guide.pdf){: target="_blank" rel="noopener" data-no-resource-reader="true" } · [MVDR Lab study note](/study/speech-and-audio-recognition/lecture-09-mvdr-lab/)
- Lecture 10: [Lecture PDF](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-10-sound-source-localization.pdf){: target="_blank" rel="noopener" data-no-resource-reader="true" } · [Sound Source Localization study note](/study/speech-and-audio-recognition/lecture-10-sound-source-localization/)
- Lecture 11 (Dec 1): [Lecture PDF](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=2){: target="_blank" rel="noopener" data-no-resource-reader="true" } (pp. 2–33) · Wave Equation and FDTD
- Lecture 11 (Dec 3): [Lecture PDF](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=25){: target="_blank" rel="noopener" data-no-resource-reader="true" } (pp. 25–73) · [Geometric Acoustics and Room Impulse Response study note](/study/speech-and-audio-recognition/2026-12-03-room-impulse-response/)
