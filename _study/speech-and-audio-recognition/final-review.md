---
layout: default
title: "Speech and Audio Recognition: Final Review"
date: 2026-12-04 16:30:00 +0900
course: "Speech and Audio Recognition"
topic: "Source separation, beamforming, localization, and room acoustics"
order: 91
major_topic: "Speech and Audio Processing"
keywords: ["Source Separation", "PIT", "MVDR", "Spatial Covariance", "Sound Source Localization", "FDTD", "Room Impulse Response"]
---

# Speech and Audio Recognition: Final Review

마이크에 두 사람의 말이 함께 녹음됐습니다. **6–7강**에서는 녹음 하나에서 두 목소리를 나눕니다. **8–9강**에서는 여러 마이크에 같은 목소리가 조금씩 다르게 도착한다는 단서를 더합니다. **10강**에서는 그 차이로 말한 방향을 찾습니다. **11강**에서는 질문을 뒤집습니다. 방과 사람의 위치를 안다면, 각 마이크에 어떻게 녹음될지 미리 계산할 수 있을까요?

[SAR 기말 연습 퀴즈 풀기]({{ "/study/speech-and-audio-recognition/final-quiz/" | relative_url }}){: .button-link }

[손글씨 한 장 준비하기: 공식·기호·내 메모]({{ "/study/speech-and-audio-recognition/final-sheet/" | relative_url }}){: .button-link }

슬라이드를 누르면 전체 강의 PDF가 해당 쪽에서 열립니다. 아래 수치는 개념을 확인하기 위한 연습 예시입니다.

## 6–7강: 마이크 하나에서 누구의 목소리를 남길까요?

한 마이크에는 화자별 신호가 아니라 그 **합**이 기록됩니다. 마스크는 짧은 시간·주파수 칸이나 학습된 특징마다 목표 음원에 얼마나 기여시킬지 모델이 예측한 값입니다. 예를 들어 한 칸의 혼합 스펙트럼이 4이고 실수 마스크가 0.75라면 추정 결과는 3입니다. 양의 실수 마스크는 크기만 바꾸지만, 복소 마스크는 위상도 바꿀 수 있습니다. 마스크를 곱했다고 정답 음원이 복원됐다는 뜻은 아닙니다.

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-06.pdf#page=23" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/speech-and-audio-recognition/source-captures/speech-06-p23.png" | relative_url }}" alt="혼합 신호에서 마스크를 예측하고 스펙트럼에 적용한 뒤 파형을 복원하며 세 손실의 비교 위치를 표시한 강의 슬라이드" loading="lazy"></a>
  <figcaption>그림 읽기: 왼쪽부터 MA는 마스크, SA는 마스크 적용 결과, waveform loss는 최종 파형에서 비교합니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-06.pdf#page=23" | relative_url }}">Lecture 6 PDF, p. 23</a>.</figcaption>
</figure>

두 화자를 분리할 때는 **출력 순서**도 문제입니다. A와 B의 말을 정확히 분리해도 첫 출력이 매번 A일 이유는 없습니다. PIT는 가능한 출력–정답 짝의 손실을 계산해 가장 작은 값을 학습에 씁니다. 같은 구간에서 두 배치의 총손실이 1.2와 0.3이라면 0.3을 택합니다. PIT는 화자 이름을 알아내는 방법도, 마스크의 한 종류도 아닙니다. [6강: 마스크와 복원](/study/speech-and-audio-recognition/lecture-06-source-separation/) · [7강: 여러 음원 분리](/study/speech-and-audio-recognition/lecture-07-source-separation-2/)

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-07-v2.pdf#page=10" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/speech-and-audio-recognition/lecture-07/slide-10.png" | relative_url }}" alt="세 개의 분리 출력을 가능한 정답 순열과 비교해 가장 작은 손실의 짝을 고르는 PIT 강의 슬라이드" loading="lazy"></a>
  <figcaption>그림 읽기: 오른쪽 배열들은 서로 다른 화자 집합이 아니라 같은 정답의 순열입니다. 예측 출력과 각 순열의 손실을 계산해 가장 작은 짝을 고릅니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-07-v2.pdf#page=10" | relative_url }}">Lecture 7 PDF, p. 10</a>.</figcaption>
</figure>

## 8–9강: 두 마이크가 생기면 어떤 정보가 늘어날까요?

목표 음성이 첫째 마이크보다 둘째 마이크에 한 샘플 늦게 도착한다고 해 보겠습니다. 두 녹음을 그대로 더하면 파형의 봉우리가 어긋납니다. **DAS**는 목표 방향의 지연을 맞춘 뒤 평균합니다. 목표음은 겹쳐 더해지고 다른 방향의 소리는 덜 겹칠 수 있습니다. 모든 잡음이 사라진다는 보장은 없습니다.

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-08-1.pdf#page=21" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/speech-and-audio-recognition/lecture-08/slide-21.png" | relative_url }}" alt="목표 방향의 세 마이크 신호는 지연을 보정해 정렬하고 다른 방향의 간섭은 정렬되지 않는 Delay-and-Sum 강의 슬라이드" loading="lazy"></a>
  <figcaption>그림 읽기: 위쪽 목표 신호는 지연 보정 뒤 파형 봉우리가 맞지만, 아래쪽 간섭 신호는 같은 보정을 거쳐도 어긋납니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-08-1.pdf#page=21" | relative_url }}">Lecture 8-1 PDF, p. 21</a>.</figcaption>
</figure>

**MVDR**에서 그대로 통과시키겠다고 약속하는 것은 목표 방향의 소리뿐입니다. 다른 방향의 간섭과 잡음은 출력에서 가장 작아지도록 마이크별 가중치를 정합니다. 조향 벡터는 어느 소리를 지킬지, 간섭·잡음 공분산은 무엇을 줄일지 알려 줍니다. 같은 제약이라도 목표음까지 섞인 **전체 출력 전력**을 최소화하면 8강에서 구분한 **MPDR**입니다. 어느 방식이든 목표 방향을 잘못 주면 보호하려던 목소리까지 약해질 수 있습니다. [8-1강: 배열](/study/speech-and-audio-recognition/lecture-08-multichannel-source-separation-01/) · [8-2강: MVDR](/study/speech-and-audio-recognition/lecture-08-multichannel-source-separation-02/)

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-08-2.pdf#page=8" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/speech-and-audio-recognition/lecture-08-2/slide-08.png" | relative_url }}" alt="목표 화자 방향의 응답은 보존하고 간섭 화자 방향의 출력 전력은 줄이는 MVDR 제약 최적화 강의 슬라이드" loading="lazy"></a>
  <figcaption>그림 읽기: 화자 1 방향의 이득은 1로 유지하고, 화자 2가 크게 들어오는 방향에는 작은 응답을 만드는 두 조건을 함께 읽습니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-08-2.pdf#page=8" | relative_url }}">Lecture 8-2 PDF, p. 8</a>.</figcaption>
</figure>

**9강에서는 무엇을 섞는지 구분하면 방법을 구별할 수 있습니다.** 6강에서는 마스크를 혼합 스펙트럼에 곱해 소리를 복원했습니다. 마스크 기반 MVDR에서는 잡음이 우세한 프레임에 큰 비중을 줘서 **잡음 공분산**을 추정합니다. FaSNet은 채널 사이의 유사도 특징을 모아 **마이크별 필터**를 예측합니다. 처음부터 파형을 평균하는 것이 아니라, 각 파형을 필터링한 뒤에 합합니다. [9-1강: 공분산](/study/speech-and-audio-recognition/lecture-09-multichannel-source-separation-01/) · [9-2강: 신경망 기반 빔포밍](/study/speech-and-audio-recognition/lecture-09-multichannel-source-separation-02/)

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-1.pdf#page=23" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/speech-and-audio-recognition/lecture-09-1/slide-23.png" | relative_url }}" alt="음성 마스크와 잡음 마스크를 프레임 가중치로 사용해 각각의 공간 공분산을 추정하는 강의 슬라이드" loading="lazy"></a>
  <figcaption>그림 읽기: 이 마스크는 최종 스펙트럼이 아니라 각 프레임의 외적에 곱하는 가중치입니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-1.pdf#page=23" | relative_url }}">Lecture 9-1 PDF, p. 23</a>.</figcaption>
</figure>

<figure>
  <a href="/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-2.pdf#page=16" target="_blank" rel="noopener"><img src="/assets/images/study/speech-and-audio-recognition/lecture-09-2/slide-16.png" alt="실수 마스크부터 복소 스펙트럼 직접 예측까지, 네 가지 방법의 출력과 제약을 비교한 표" loading="lazy"></a>
  <figcaption>9-2강에서는 ‘신경망이 무엇을 내놓는가’를 기준으로 표를 읽습니다. 마스크로 공간 필터를 계산하는 방식은 필터에 목표 방향 보존 조건을 걸 수 있습니다. 반면 목표 스펙트럼을 직접 예측하면 표현은 더 자유롭지만, 그 조건이 자동으로 지켜지지는 않습니다. <a href="/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-2.pdf#page=16">Lecture 9-2 PDF, p. 16</a>.</figcaption>
</figure>

9강 실습은 같은 혼합음에 방향 기반 필터와 마스크 기반 필터를 적용한 뒤, 출력 음질과 인식 결과를 함께 비교합니다. 아래 결과에서는 SI-SDR은 높을수록, WER은 낮을수록 좋습니다. 추정 마스크 Souden MVDR은 SepFormer 파형을 그대로 쓴 경우보다 두 지표가 모두 나았지만, 한 방과 한 혼합음의 결과이므로 방법 전체의 순위로 일반화할 수 없습니다. 실제 청취에서는 목표 발음이 보존됐는지와 간섭이 얼마나 남았는지를 따로 확인해야 합니다. [9강 MVDR 실습](/study/speech-and-audio-recognition/lecture-09-mvdr-lab/)

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-mvdr-lab-guide.pdf#page=8" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/speech-and-audio-recognition/final-review/lecture-09-lab-p08-sisdr-wer.png" | relative_url }}" alt="동일한 혼합음에서 방향 기반, oracle 마스크, 추정 마스크, 단일 채널 DNN 출력의 SI-SDR과 WER을 비교한 MVDR 실습 결과" loading="lazy"></a>
  <figcaption>그림 읽기: 왼쪽 SI-SDR은 오른쪽으로 길수록 좋고, 오른쪽 WER은 짧을수록 좋습니다. 색은 필터 입력 정보가 방향인지, oracle 마스크인지, 추정 마스크인지, DNN 파형 직접 출력인지 구분합니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-mvdr-lab-guide.pdf#page=8" | relative_url }}">Lecture 9 MVDR lab guide, p. 8</a>.</figcaption>
</figure>

<details markdown="block">
<summary>두 마이크로 만든 행렬을 직접 읽어 보기</summary>

한 주파수·한 프레임에서 두 마이크의 복소 관측을 열벡터 **x = [1, i]ᵀ**로 두겠습니다. 켤레전치한 행벡터는 **[1, −i]**입니다. 두 벡터의 외적 xxᴴ의 첫 행은 **[1, −i]**, 둘째 행은 **[i, 1]**입니다. 대각의 1과 1은 각 채널의 전력이고, 비대각의 −i와 i는 두 관측의 상대 위상을 담은 켤레쌍입니다. 한 프레임의 외적 하나를 구한 것이지, 이것만으로 잡음 통계를 충분히 추정한 것은 아닙니다.

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-1.pdf#page=11" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/speech-and-audio-recognition/lecture-09-1/slide-11.png" | relative_url }}" alt="네 마이크 공간 공분산 행렬의 크기와 위상을 히트맵으로 나타내고 대각과 비대각의 의미를 구분한 강의 슬라이드" loading="lazy"></a>
  <figcaption>그림 읽기: 왼쪽 히트맵의 대각은 마이크별 전력, 오른쪽 위상 히트맵의 비대각은 마이크 쌍의 지연 단서입니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-1.pdf#page=11" | relative_url }}">Lecture 9-1 PDF, p. 11</a>.</figcaption>
</figure>

실제로는 잡음이 뚜렷한 프레임에 더 큰 비중을 줍니다. [9-1강 23쪽의 식](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-1.pdf#page=23)은 같은 주파수에서 프레임별 외적에 잡음 마스크를 곱해 더한 뒤, 마스크 합이 양수이면 그 합으로 나눕니다. [11쪽 히트맵](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-1.pdf#page=11)에서는 대각에서 각 마이크의 전력을, 대각 밖에서 마이크 쌍 사이의 관계를 읽습니다.

MVDR의 목표 보존 조건 **wᴴa = 1**에서 a는 목표음의 채널별 응답, w는 필터 가중치입니다. 입력이 목표음만 담은 a·s라면 출력은 wᴴa·s = s입니다. 이 조건 때문에 모든 가중치를 0으로 만들어 잡음을 없애는 해는 허용되지 않습니다.

</details>

## 10강: 잘 들리는 방향과 실제 음원 방향은 같을까요?

8강에서는 목표 방향을 **입력**으로 주었습니다. 10강에서는 마이크 사이의 도착 시간차에서 방향을 **추정**합니다. 시간차가 0.2 ms라면 음속 343 m/s에서 두 경로의 길이 차이는 약 6.86 cm입니다. 이것은 음원까지의 거리가 아닙니다. 같은 경로 차이를 만드는 위치가 여러 개일 수 있고, 강한 반사음은 직접음과 다른 방향을 가리킬 수도 있습니다.

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-10-sound-source-localization.pdf#page=5" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/speech-and-audio-recognition/final-review/lecture-10-p05-gcc-phat.png" | relative_url }}" alt="일반 상호상관과 GCC-PHAT의 지연 추정 곡선을 비교하고 실제 시간차의 뾰족한 피크를 표시한 강의 슬라이드" loading="lazy"></a>
  <figcaption>그림 읽기: 회색 상호상관보다 빨간 GCC-PHAT 곡선에서 초록 점선의 실제 지연 약 0.38 ms가 더 뾰족한 피크로 나타납니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-10-sound-source-localization.pdf#page=5" | relative_url }}">Lecture 10 PDF, p. 5</a>.</figcaption>
</figure>

| 방법 | 무엇을 비교하나요? |
| --- | --- |
| GCC-PHAT | 두 채널의 주파수별 위상 차이를 이용해, 어느 시간 지연에서 상관이 큰지 찾습니다. |
| SRP-PHAT | 위치·방향 후보마다 예상되는 지연을 계산하고, 여러 마이크 쌍이 그 후보를 얼마나 지지하는지 합합니다. |
| MVDR 공간 스펙트럼 | 방향을 하나씩 바꿔 가며, 그 방향을 보존할 때의 최소 출력 전력을 비교합니다. 소리를 복원하는 대신 피크의 **방향**을 읽습니다. |
| MUSIC | 후보 방향의 조향 벡터가 잡음 부분공간에 얼마나 적게 겹치는지 봅니다. 피크는 방향의 단서이지, 그 소리의 전력이 아닙니다. |

왜 직접음과 반사음이 두 방향에서 오는데 MUSIC은 하나를 놓칠까요? 기본 모델은 음원 수가 마이크 수보다 적고, 음원끼리는 비상관이며 마이크 잡음은 공간적으로 백색이라고 가정합니다. 같은 말의 강한 반사음은 독립된 두 번째 음원이 아닙니다. 두 방향에 해당하는 신호가 같은 패턴으로 변하면 공분산에서 두 개의 독립 성분으로 갈라지지 않을 수 있습니다.

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-10-sound-source-localization.pdf#page=17" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/speech-and-audio-recognition/final-review/lecture-10-p17-das-mvdr-music.png" | relative_url }}" alt="같은 두 음원 방향을 DAS, MVDR, MUSIC 공간 스펙트럼으로 비교한 강의 슬라이드" loading="lazy"></a>
  <figcaption>그림 읽기: 두 초록 점선 사이에서 DAS는 넓게 뭉치고 MVDR과 MUSIC은 더 좁은 피크를 만듭니다. MUSIC 곡선의 높이는 파워가 아니라 피크 위치만 의미합니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-10-sound-source-localization.pdf#page=17" | relative_url }}">Lecture 10 PDF, p. 17</a>.</figcaption>
</figure>

[10강: 음원 방향 추정](/study/speech-and-audio-recognition/lecture-10-sound-source-localization/)

## 11강: 같은 말이 방마다 다르게 들리는 이유는 무엇일까요?

**12월 1일: 파동을 계산합니다.** FDTD는 공간을 격자로 나누고 이웃 지점의 압력 차이로 다음 시각의 압력을 근사합니다. Taylor 전개를 쓰는 이유는 연속적인 미분을 실제 계산할 수 있는 유한한 차이로 바꾸기 위해서입니다. 높은 주파수는 파장이 짧아 더 촘촘한 격자와 더 작은 시간 간격이 필요합니다. (11강 자료 25–33쪽)

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=29" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/speech-and-audio-recognition/final-review/lecture-11-p29-fdtd-grid.png" | relative_url }}" alt="방 평면을 격자로 나누고 음원 마이크 가구와 격자 간격을 표시한 FDTD 강의 슬라이드" loading="lazy"></a>
  <figcaption>그림 읽기: 2 kHz까지 계산하려면 파장당 약 8개 격자가 필요해 Δx가 약 2.1 cm가 됩니다. 음원 격자점에 impulse를 넣고 마이크 격자점의 시간 기록을 읽으면 RIR이 됩니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=29" | relative_url }}">Lecture 11 PDF, p. 29</a>.</figcaption>
</figure>

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=30" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/speech-and-audio-recognition/final-review/lecture-11-p30-fdtd-update.png" | relative_url }}" alt="한 격자점의 압력을 네 이웃과 이전 두 시각의 값으로 갱신하며 파동이 퍼지는 수치 예시 강의 슬라이드" loading="lazy"></a>
  <figcaption>그림 읽기: n=0의 중앙 impulse가 n=1, 2, 3에서 네 이웃으로 번지는 수치를 따라가면 FDTD의 시간 갱신을 볼 수 있습니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=30" | relative_url }}">Lecture 11 PDF, p. 30</a>.</figcaption>
</figure>

**12월 3일: 도착 경로를 계산합니다.** 파장이 물체보다 충분히 짧으면 직접음과 반사음을 경로로 근사할 수 있습니다. 3.43 m 경로는 약 10 ms 뒤에 도착하고, 6.86 m 경로는 약 20 ms 뒤에 도착합니다. 위치가 고정된 선형 공간에서 각 도착의 시각과 세기를 모은 응답이 **RIR**입니다. 마른 음성과 RIR을 컨볼루션하면 그 마이크에서 들릴 음성을 합성합니다. 분리 학습용 혼합을 만들 때는 음성과 잡음에 **각 위치의 RIR을 따로** 적용한 뒤 기준 마이크에서 목표 SNR을 맞춥니다. [기하음향과 RIR 강의 글](/study/speech-and-audio-recognition/2026-12-03-room-impulse-response/)

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=59" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/speech-and-audio-recognition/final-review/lecture-11-p59-rir.png" | relative_url }}" alt="직접음 초기 반사 후기 잔향을 시간축에서 구분한 Room Impulse Response 강의 슬라이드" loading="lazy"></a>
  <figcaption>그림 읽기: 가장 먼저 도착한 파란 직접음, 약 50 ms 안의 주황 초기 반사, 조밀하게 감쇠하는 초록 후기 잔향을 시간 순서로 읽습니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=59" | relative_url }}">Lecture 11 PDF, p. 59</a>.</figcaption>
</figure>

**시간과 에너지 비를 구분하면 RIR 지표를 읽을 수 있습니다.** EDC는 특정 시각 **뒤에 남은** 에너지의 비율입니다. T30 방식과 EDT는 이 곡선의 서로 다른 구간에서 60 dB 감쇠 시간을 추정합니다. DRR과 C50은 시간이 아니라 에너지의 비를 dB로 나타냅니다.

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=61" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/speech-and-audio-recognition/final-review/lecture-11-p61-edc.png" | relative_url }}" alt="RIR 에너지에서 Schroeder 역적분으로 EDC를 만들고 T30과 EDT의 회귀 구간을 비교한 강의 슬라이드" loading="lazy"></a>
  <figcaption>그림 읽기: 파란 EDC에서 빨간 T30은 −5∼−35 dB, 초록 EDT는 0∼−10 dB 구간의 기울기를 각각 60 dB 감쇠 시간으로 외삽합니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=61" | relative_url }}">Lecture 11 PDF, p. 61</a>.</figcaption>
</figure>

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=63" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/speech-and-audio-recognition/final-review/lecture-11-p63-drr-c50.png" | relative_url }}" alt="직접음 창 50 ms 이내 초기 반사 후기 잔향의 에너지 구간으로 DRR과 C50을 정의한 강의 슬라이드" loading="lazy"></a>
  <figcaption>그림 읽기: DRR은 직접음과 나머지 에너지를 나누지만, C50은 직접음 도착 뒤 50 ms까지를 분자에 함께 넣습니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=63" | relative_url }}">Lecture 11 PDF, p. 63</a>.</figcaption>
</figure>

<details markdown="block">
<summary>같은 방에서 서로 다른 수치가 나오는 이유: 계산 두 가지</summary>

1. 11강 원자료 61쪽에서 감쇠 곡선의 가로축은 시간, 세로축은 남은 에너지의 상대 수준(dB)으로 읽습니다. EDC의 −5 dB부터 −35 dB까지 직선으로 맞춘 구간이 0.30초라면, 30 dB 감소에 0.30초이므로 T30 방식의 60 dB 추정은 **0.60초**입니다. 처음 10 dB가 0.08초에 줄었다면 EDT는 **0.48초**입니다. 같은 방이어도 초기와 후기의 기울기가 다를 수 있습니다.
2. 직접음 에너지 2, 첫 50 ms 안의 반사 에너지 4, 이후 에너지 2라면 DRR은 10 log₁₀(2/6) ≈ **−4.77 dB**, C50은 10 log₁₀(6/2) ≈ **+4.77 dB**입니다. 첫 50 ms의 반사는 DRR에서는 분모, C50에서는 분자에 들어갑니다. 직접음과 반사의 구간이 구분되는 예입니다.

이 50 ms 경계는 [실습 데이터 이름](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=68)을 읽을 때도 유용합니다. `wav_direct`는 이름과 달리 직접음만 담지 않습니다. 직접음 도착 뒤 40 ms의 반사는 남지만 80 ms의 반사는 빠집니다. 전체 방 응답을 적용한 `wav_spatial`에는 둘 다 남습니다.

</details>

## 마지막 핵심 정리

복습을 마치면 한 장면에 세 질문을 붙여 보세요. **누구의 소리를 남길까요? 어디에서 왔을까요? 그 방에서 어떻게 바뀌었을까요?** 답이 각각 분리된 신호, 방향, RIR이라면 방법 이름뿐 아니라 각 방법이 구하는 양을 구분한 것입니다.

## 복습 질문

<details markdown="block">
<summary>1. 6강의 마스크와 9강의 마스크 기반 MVDR에서 마스크는 같은 위치에 쓰입니까?</summary>

답변: 아닙니다. 6강의 예에서는 마스크를 혼합 스펙트럼에 적용해 음원을 추정합니다. 9강에서는 마스크를 프레임 가중치로 사용해 음성·잡음 공간 공분산을 추정하고, 그 행렬로 MVDR 필터를 만듭니다.

</details>

<details markdown="block">
<summary>2. PIT가 가장 작은 손실의 순열을 고르면 화자 이름도 알아낸 것입니까?</summary>

답변: 아닙니다. PIT는 예측 출력과 정답 source의 대응을 정해 학습 손실을 계산합니다. 출력 1이 항상 특정 화자라는 이름이나 신원을 부여하지 않습니다.

</details>

<details markdown="block">
<summary>3. DAS와 MVDR은 목표 방향을 어떻게 다르게 사용합니까?</summary>

답변: DAS는 목표 방향의 도착 지연을 맞춘 뒤 채널을 합칩니다. MVDR은 목표 방향 응답을 1로 보존하는 제약 안에서 잡음 출력 전력을 최소화하는 가중치를 계산합니다.

</details>

<details markdown="block">
<summary>4. GCC-PHAT의 시간 지연에 음속을 곱하면 음원까지의 거리가 됩니까?</summary>

답변: 아닙니다. 시간 지연에 음속을 곱한 값은 두 마이크까지의 경로 길이 차이입니다. 음원 거리나 위치를 정하려면 배열 구조와 여러 마이크 쌍의 제약이 더 필요합니다.

</details>

<details markdown="block">
<summary>5. FDTD 격자를 촘촘하게 만들면 왜 계산량이 급격히 늘어납니까?</summary>

답변: 공간의 각 축에서 격자점 수가 늘고, 안정적인 계산을 위해 시간 간격도 더 작아져야 하기 때문입니다. 3차원에서는 공간 격자점 증가와 시간 단계 증가가 함께 곱해집니다.

</details>

<details markdown="block">
<summary>6. 같은 RIR에서 T30, EDT, DRR, C50이 서로 다른 값을 말하는 이유는 무엇입니까?</summary>

답변: T30과 EDT는 EDC의 서로 다른 감쇠 구간에서 시간을 추정합니다. DRR과 C50은 직접음·초기 반사·후기 잔향을 서로 다른 시간 구간으로 나누어 에너지 비를 계산합니다.

</details>

## Source Materials

- Lecture 6: [Lecture PDF](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-06.pdf) · [Single-Channel Masking and Reconstruction study note](/study/speech-and-audio-recognition/lecture-06-source-separation/)
- Lecture 7: [Lecture PDF](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-07-v2.pdf) · [Multi-Speaker Separation and PIT study note](/study/speech-and-audio-recognition/lecture-07-source-separation-2/)
- Lecture 8-1: [Lecture PDF](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-08-1.pdf) · [Microphone Arrays and Delay Alignment study note](/study/speech-and-audio-recognition/lecture-08-multichannel-source-separation-01/)
- Lecture 8-2: [Lecture PDF](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-08-2.pdf) · [Beam Patterns and MVDR study note](/study/speech-and-audio-recognition/lecture-08-multichannel-source-separation-02/)
- Lecture 9-1: [Lecture PDF](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-1.pdf) · [Spatial Covariance and Filtering study note](/study/speech-and-audio-recognition/lecture-09-multichannel-source-separation-01/)
- Lecture 9-2: [Lecture PDF](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-2.pdf) · [Neural Multichannel Separation study note](/study/speech-and-audio-recognition/lecture-09-multichannel-source-separation-02/)
- Lecture 9 Lab: [Lab Guide PDF](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-mvdr-lab-guide.pdf) · [MVDR Lab study note](/study/speech-and-audio-recognition/lecture-09-mvdr-lab/)
- Lecture 10: [Lecture PDF](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-10-sound-source-localization.pdf) · [Sound Source Localization study note](/study/speech-and-audio-recognition/lecture-10-sound-source-localization/)
- Lecture 11 (Dec 1): [Lecture PDF](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=2) (pp. 2–33) · Wave Equation and FDTD
- Lecture 11 (Dec 3): [Lecture PDF](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=25) (pp. 25–73) · [Geometric Acoustics and Room Impulse Response study note](/study/speech-and-audio-recognition/2026-12-03-room-impulse-response/)
