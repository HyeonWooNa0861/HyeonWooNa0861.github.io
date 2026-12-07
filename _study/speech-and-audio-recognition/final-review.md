---
layout: default
title: "Speech and Audio Recognition: Final Review"
date: 2026-12-04 16:30:00 +0900
last_modified_at: 2026-12-07 14:53:00 +0900
course: "Speech and Audio Recognition"
topic: "Source separation, beamforming, localization, and room acoustics"
order: 91
major_topic: "Speech and Audio Processing"
keywords: ["Source Separation", "PIT", "MVDR", "Spatial Covariance", "Sound Source Localization", "FDTD", "Room Impulse Response", "RT60", "C50"]
---

# Speech and Audio Recognition: Final Review

마이크에 두 사람의 말이 함께 녹음됐습니다. **6–7강**에서는 녹음 하나에서 두 목소리를 나눕니다. **8–9강**에서는 여러 마이크에 같은 목소리가 조금씩 다르게 도착한다는 단서를 더합니다. **10강**에서는 그 차이로 말한 방향을 찾습니다. **11강**에서는 질문을 뒤집습니다. 방과 사람의 위치를 안다면, 각 마이크에 어떻게 녹음될지 미리 계산할 수 있을까요?

[SAR 기말 연습 퀴즈 풀기]({{ "/study/speech-and-audio-recognition/final-quiz/" | relative_url }}){: .button-link }

[한페이지 요약: 공식·기호·내 메모]({{ "/study/speech-and-audio-recognition/final-sheet/" | relative_url }}){: .button-link }

슬라이드를 누르면 전체 강의 PDF가 해당 쪽에서 열립니다. 아래 수치는 개념을 확인하기 위한 연습 예시입니다.

## 6–7강: 마이크 하나에서 누구의 목소리를 남길까요?

한 마이크에는 화자별 신호가 아니라 그 **합**이 기록됩니다. 마스크는 짧은 시간·주파수 칸이나 학습된 특징마다 목표 음원에 얼마나 기여시킬지 모델이 예측한 값입니다. 예를 들어 한 칸의 혼합 스펙트럼이 4이고 실수 마스크가 0.75라면 추정 결과는 3입니다. 양의 실수 마스크는 크기만 바꾸지만, 복소 마스크는 위상도 바꿀 수 있습니다. 마스크를 곱했다고 정답 음원이 복원됐다는 뜻은 아닙니다.

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-06.pdf#page=23" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader><img src="{{ "/assets/images/study/speech-and-audio-recognition/source-captures/speech-06-p23.png" | relative_url }}" alt="혼합 신호에서 마스크를 예측하고 스펙트럼에 적용한 뒤 파형을 복원하며 세 손실의 비교 위치를 표시한 강의 슬라이드" loading="lazy"></a>
  <figcaption>그림 읽기: 왼쪽부터 MA는 마스크, SA는 마스크 적용 결과, waveform loss는 최종 파형에서 비교합니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-06.pdf#page=23" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader>Lecture 6 PDF, p. 23</a>.</figcaption>
</figure>

<details markdown="block">
<summary>6강에서는 같은 혼합음을 어디에서 비교하고 어떻게 복원합니까?</summary>

말을 **인식**할 때는 여러 주파수 칸의 에너지를 모아 만든 Mel spectrogram으로도 발음을 구분할 수 있습니다. 반면 **분리**한 소리는 다시 들어야 합니다. 예를 들어 257개 주파수 칸을 80개 대역으로 합치면 어느 칸에서 에너지가 왔는지 하나로 정할 수 없고, 에너지만 남기면 위상도 알 수 없습니다. 그래서 분리 모델은 복소 STFT나 파형을 사용하기도 합니다. Mel 특징을 쓸 수 없다는 뜻이 아니라, 그 특징만으로 원래 파형이 정해지지는 않는다는 뜻입니다.

**MA·SA·waveform loss는 순서대로 거치는 세 단계가 아니라, 정답과 비교할 위치가 다른 목적함수입니다.** MA는 예측 mask, SA는 mask를 적용한 spectrum, waveform loss는 iSTFT 또는 waveform decoder 뒤의 sample을 비교합니다. 하나를 고르거나 여러 loss를 가중합할 수 있습니다.

| 확인할 개념 | 무엇을 묻는가 | 해석할 때 주의할 점 |
|---|---|---|
| SNR | 정답 신호 에너지와 재구성 오차 에너지의 비는 얼마인가? | 출력 gain이 틀리면 파형 모양이 같아도 점수가 낮아집니다. |
| SI-SNR | 예측을 정답 방향으로 투영한 성분과 남은 왜곡의 비는 얼마인가? | Gain 차이를 제거하므로 점수가 높아도 실제 음량이 맞았다는 뜻은 아닙니다. Loss로 쓸 때는 보통 음수를 취합니다. |
| PESQ·STOI | 각각 지각적 음질과 음성 명료도는 어떤가? | SNR의 다른 이름이 아니며, 서로 같은 순위를 보장하지 않습니다. |
| Magnitude·phase | 주파수 성분의 크기와 파형이 놓인 각도를 모두 복원했는가? | Magnitude가 맞아도 phase가 틀리면 파형이 달라집니다. Real은 magnitude, imaginary는 phase 그 자체가 아닙니다. 두 좌표가 함께 magnitude와 phase를 정합니다. |

| 논문·모델 | 어떤 표현을 보고 무엇을 예측하는가 | 핵심 문제의식 |
|---|---|---|
| DCCRN | Complex STFT의 real·imaginary를 복소 연산으로 교차 결합하고 complex mask를 예측합니다. | Magnitude만 처리할 때 부족했던 phase 관련 좌표를 network 내부에서도 보존합니다. |
| FullSubNet | Noisy magnitude의 full-band 문맥과 한 주파수 주변의 sub-band 문맥을 결합해 compressed complex ratio mask를 예측합니다. | 전체 대역 정보와 국소 주파수 정보를 함께 사용합니다. |
| FullSubNet+ | Magnitude·real·imaginary 입력, MulCA와 full-band TCN을 더해 같은 종류의 complex mask를 예측합니다. | FullSubNet의 직접 확장입니다. DCCRN의 후속 모델은 아닙니다. |
| Demucs Denoiser | 파형 encoder, sequence model, decoder로 목표 파형을 직접 복원합니다. | 중간 특징을 바꾼다고 해서 항상 element-wise mask를 명시적으로 예측하는 것은 아닙니다. |
| Hybrid Demucs | Waveform branch와 spectrogram branch의 정보를 주고받아 복원합니다. | 시간영역의 파형 구조와 주파수영역의 harmonic 구조를 함께 이용합니다. |

Complex mask는 noisy complex STFT에 곱한 뒤 iSTFT로 파형을 만듭니다. 반면 waveform model은 learned basis 또는 waveform decoder가 복원 경로를 맡을 수 있습니다. **Architecture, mask, loss는 같은 말이 아닙니다.** Architecture는 정보를 처리하는 구조, mask는 추정 표현, loss는 학습 중 정답과 비교하는 규칙입니다. [6강 전체 해설](/study/speech-and-audio-recognition/lecture-06-source-separation/)

</details>

**DPCL은 각 시간–주파수 칸을 바로 화자 번호로 분류하지 않습니다.** 같은 화자에서 온 칸은 가까워지고 다른 화자의 칸은 멀어지도록 embedding을 학습합니다. 추론 때 k-means로 embedding을 $$K$$개 군집으로 나눠 mask를 만듭니다. 따라서 화자 label 순서를 바꿔도 같은 칸끼리의 관계는 유지되지만, 군집 수 $$K$$는 주거나 별도로 추정해야 합니다. Clustering과 waveform 복원이 나뉘어 있다는 점도 원형 DPCL의 한계입니다.

두 화자를 분리할 때는 **출력 순서**도 문제입니다. A와 B의 말을 정확히 분리해도 첫 출력이 매번 A일 이유는 없습니다. PIT는 가능한 출력–정답 짝의 손실을 계산해 가장 작은 값을 학습에 씁니다. 같은 구간에서 두 배치의 총손실이 1.2와 0.3이라면 0.3을 택합니다. PIT는 화자 이름을 알아내는 방법도, 마스크의 한 종류도 아닙니다. [6강: 마스크와 복원](/study/speech-and-audio-recognition/lecture-06-source-separation/) · [7강: 여러 음원 분리](/study/speech-and-audio-recognition/lecture-07-source-separation-2/)

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-07-v2.pdf#page=10" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader><img src="{{ "/assets/images/study/speech-and-audio-recognition/lecture-07/slide-10.png" | relative_url }}" alt="세 개의 분리 출력을 가능한 정답 순열과 비교해 가장 작은 손실의 짝을 고르는 PIT 강의 슬라이드" loading="lazy"></a>
  <figcaption>그림 읽기: 오른쪽 배열들은 서로 다른 화자 집합이 아니라 같은 정답의 순열입니다. 예측 출력과 각 순열의 손실을 계산해 가장 작은 짝을 고릅니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-07-v2.pdf#page=10" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader>Lecture 7 PDF, p. 10</a>.</figcaption>
</figure>

**TasNet 계열은 STFT mask 대신 학습 가능한 분석·합성 basis를 사용합니다.** Encoder가 혼합 파형을 latent feature로 바꾸고, separator가 화자별 mask를 만들며, decoder가 각 masked feature를 파형으로 되돌립니다. TasNet은 LSTM separator를 사용하고, Conv-TasNet은 이를 dilated temporal convolution network(TCN)로 바꿔 먼 문맥을 병렬로 읽습니다. 이때 causal 모델은 현재와 과거만, non-causal 모델은 미래까지 사용하므로 서로 다른 설정의 점수를 architecture 차이로만 비교하면 안 됩니다.

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-07-v2.pdf#page=16" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader><img src="{{ "/assets/images/study/speech-and-audio-recognition/lecture-07/slide-16.png" | relative_url }}" alt="긴 encoder feature를 겹치는 chunk로 나누고 chunk 내부와 chunk 사이를 번갈아 처리하는 DPRNN 구조" loading="lazy"></a>
  <figcaption>그림 읽기: DPRNN은 긴 시간축을 겹치는 chunk로 나눕니다. Intra-chunk RNN은 한 chunk 안을, inter-chunk RNN은 여러 chunk의 같은 상대 위치를 읽습니다. 마지막 overlap-add는 같은 원래 시간 위치에 해당하는 출력을 다시 모읍니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-07-v2.pdf#page=16" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader>Lecture 7 PDF, p. 16</a>.</figcaption>
</figure>

**DPRNN의 chunking은 화자를 나누는 작업이 아닙니다.** 긴 sequence를 `chunk 안의 짧은 문맥`과 `chunk 사이의 긴 문맥`이라는 두 축으로 읽기 위한 재배열입니다. 강의 그림에서 $$N$$은 encoder feature 수, $$L$$은 전체 시간 frame 수입니다. Chunk 길이가 너무 길면 한 RNN이 읽는 순서가 길어지고, 너무 짧으면 chunk 안 문맥이 부족해지므로 계산량·장기 문맥·경계 정보 사이의 절충이 생깁니다. SepFormer는 이 dual-path 틀에서 RNN을 self-attention으로 바꿉니다.

<details markdown="block">
<summary>7강 모델은 어떤 분리 문제를 다음 단계로 넘겼습니까?</summary>

| 강의에서 다룬 개념 | 무엇이 바뀌는가 | 놓치면 안 되는 점 |
|---|---|---|
| TF-GridNet | 복소 STFT를 직접 입력받아 주파수축 full-band, 시간축 sub-band, frame 사이 attention으로 읽습니다. | STFT로 돌아간 이유는 시간영역 모델을 단순히 폐기해서가 아닙니다. Magnitude mask와 mixture phase에 묶인 과거 STFT 방법 대신 복소 스펙트럼을 직접 추정할 수 있게 됐기 때문입니다. |
| TIGER·SepMamba | 비슷한 분리 성능을 더 적은 계산량·메모리로 얻는 방향을 탐색합니다. | 최신 모델의 목표에는 SI-SNR뿐 아니라 연산량, parameter 수와 긴 입력 처리 비용도 포함됩니다. |
| WHAM!·WHAMR!·LibriMix | Clean two-speaker mixture에 잡음·잔향·더 다양한 조건을 더합니다. | 쉬운 합성 데이터의 높은 점수가 실제 녹음 성능을 보장하지 않습니다. 학습 조건과 시험 조건을 함께 봐야 합니다. |
| 고정 출력·반복 분리·화자 수 추정 | 최대 출력 수를 정하거나, 한 화자와 나머지를 반복 분리하거나, 별도 count model로 출력 수를 정합니다. | DPRNN 자체가 두 화자만 처리하도록 제한된 것은 아닙니다. 반복 방식은 앞 단계 오류가 다음 단계에 쌓이고, count 방식은 화자 수 오류가 분리 결과 전체에 영향을 줍니다. |
| Dynamic Mixing·MixIT | Dynamic Mixing은 clean source를 매번 다시 섞습니다. MixIT는 clean source 없이 mixture 두 개를 더 섞고, 출력들을 두 원래 mixture에 가장 잘 대응하도록 묶습니다. | 둘 다 데이터 다양성을 늘리지만, 정답 source가 필요한지와 학습 목표가 다릅니다. |
| Diffusion·flow matching 기반 분리 | 하나의 평균적인 출력을 바로 회귀하는 대신 조건에 맞는 source 분포에서 복원 과정을 학습합니다. | 강의에서는 최근 연구 방향으로 소개했습니다. 기존 mask·PIT 계열을 모두 대체한다고 단정하지 않습니다. |

강의 전사는 위 흐름을 `두 화자 mask → 긴 문맥 처리 → 복소 STFT 직접 추정 → 효율·현실 데이터 → 알 수 없는 화자 수 → 약한 감독·생성 모델` 순으로 연결했습니다. 개별 방법은 직렬 pipeline이 아니라 서로 다른 병목을 푸는 대안 또는 추가 구성요소입니다.

</details>

## 8–9강: 두 마이크가 생기면 어떤 정보가 늘어날까요?

목표 음성이 첫째 마이크보다 둘째 마이크에 한 샘플 늦게 도착한다고 해 보겠습니다. 두 녹음을 그대로 더하면 파형의 봉우리가 어긋납니다. **DAS**는 목표 방향의 지연을 맞춘 뒤 평균합니다. 목표음은 겹쳐 더해지고 다른 방향의 소리는 덜 겹칠 수 있습니다. 모든 잡음이 사라진다는 보장은 없습니다.

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-08-1.pdf#page=21" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader><img src="{{ "/assets/images/study/speech-and-audio-recognition/lecture-08/slide-21.png" | relative_url }}" alt="목표 방향의 세 마이크 신호는 지연을 보정해 정렬하고 다른 방향의 간섭은 정렬되지 않는 Delay-and-Sum 강의 슬라이드" loading="lazy"></a>
  <figcaption>그림 읽기: 위쪽 목표 신호는 지연 보정 뒤 파형 봉우리가 맞지만, 아래쪽 간섭 신호는 같은 보정을 거쳐도 어긋납니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-08-1.pdf#page=21" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader>Lecture 8-1 PDF, p. 21</a>.</figcaption>
</figure>

**MVDR**에서 그대로 통과시키겠다고 약속하는 것은 목표 방향의 소리뿐입니다. 다른 방향의 간섭과 잡음은 출력에서 가장 작아지도록 마이크별 가중치를 정합니다. 조향 벡터는 어느 소리를 지킬지, 간섭·잡음 공분산은 무엇을 줄일지 알려 줍니다. 같은 제약으로 목표음까지 포함한 **전체 출력 전력**을 최소화하는 방식은 **MPDR**로 구분합니다. 어느 방식이든 목표 방향을 잘못 주면 보호하려던 목소리까지 약해질 수 있습니다. [8-1강: 배열](/study/speech-and-audio-recognition/lecture-08-multichannel-source-separation-01/) · [8-2강: MVDR](/study/speech-and-audio-recognition/lecture-08-multichannel-source-separation-02/)

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-08-2.pdf#page=8" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader><img src="{{ "/assets/images/study/speech-and-audio-recognition/lecture-08-2/slide-08.png" | relative_url }}" alt="목표 화자 방향의 응답은 보존하고 간섭 화자 방향의 출력 전력은 줄이는 MVDR 제약 최적화 강의 슬라이드" loading="lazy"></a>
  <figcaption>그림 읽기: 화자 1 방향의 이득은 1로 유지하고, 화자 2가 크게 들어오는 방향에는 작은 응답을 만드는 두 조건을 함께 읽습니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-08-2.pdf#page=8" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader>Lecture 8-2 PDF, p. 8</a>.</figcaption>
</figure>

<details markdown="block">
<summary>경로차가 MVDR 가중치까지 어떻게 이어집니까?</summary>

| 개념 | 무엇을 이해해야 합니까? |
|---|---|
| 경로차·도착 시간차 | 먼 거리의 평면파를 가정하면 인접 마이크의 경로차는 $$d\sin\theta$$이고, 이를 음속으로 나누면 지연이 됩니다. 각도는 마이크 배열의 기준에 따라 정의가 달라지므로 식과 그림의 각도 기준을 함께 봅니다. |
| 전달함수와 convolution | 각 채널은 같은 음원이 서로 다른 전달함수 $$h_m$$을 거쳐 녹음된 $$x_m=h_m*s$$로 봅니다. 전달 시스템이 선형이고 시간 불변일 때 impulse response와 convolution으로 표현할 수 있습니다. |
| STFT의 narrow-band 근사 | 긴 time-domain convolution을 각 주파수 bin의 곱으로 다루기 위해 STFT를 씁니다. 프레임 안에서 전달 특성이 거의 고정되고 window·hop 조건이 맞아야 하는 근사입니다. |
| steering vector | 한 방향의 소리가 마이크마다 갖는 상대 지연·위상을 모은 벡터입니다. DAS와 MVDR가 어느 방향을 보존할지 지정하는 기준입니다. |
| beam pattern | 빔포머가 방향별 소리를 얼마나 통과시키는지 나타냅니다. 같은 배열이라도 주파수가 높아지면 위상이 더 빨리 변해 main lobe와 side lobe 모양이 달라집니다. |
| main lobe·side lobe·grating lobe | main lobe는 목표 방향의 통과 구간, side lobe는 다른 방향에 남은 작은 통과 구간입니다. grating lobe는 서로 다른 방향이 같은 위상차처럼 보이는 공간 aliasing의 강한 가짜 봉우리입니다. |
| 공간 aliasing | 마이크 간격이 반파장보다 커지면 서로 다른 방향을 같은 방향처럼 해석할 수 있습니다. 따라서 관심 최고 주파수에 대해 보통 $$d\le\lambda/2$$ 조건을 확인합니다. |
| 공간 공분산 | 대각 원소는 채널별 평균 전력, 비대각 원소는 채널 사이의 복소 관계를 담습니다. MVDR는 이 행렬로 가중합 출력의 평균 전력을 계산합니다. |
| MVDR·MPDR *(자료 보충)* | 둘 다 목표 응답을 1로 고정합니다. MVDR는 간섭·잡음 공분산을, MPDR는 목표음까지 포함한 관측 공분산을 최소화합니다. MPDR 비교는 8강 전사의 직접 강조가 아니라 강의자료와 개별 해설을 대조한 보충입니다. |
| null과 자유도 | MVDR는 강한 간섭 방향의 응답을 0에 가깝게 만들 수 있습니다. 그러나 목표 응답 제약에 자유도 하나를 쓰므로, 독립적으로 제어할 수 있는 null 수는 마이크 수와 제약 수에 제한됩니다. |
| 깊은 null의 대가 | 가까운 두 방향을 억지로 구분하거나 공분산 추정이 불안정하면 큰 가중치가 sensor noise를 증폭할 수 있습니다. diagonal loading은 이 민감도를 낮추지만 null을 덜 깊게 만들 수 있습니다. |
| 공간 분리의 한계 | 두 화자가 같거나 매우 가까운 방향에 있고 공간 패턴도 비슷하면 방향 단서만으로 구별하기 어렵습니다. 잡음과 반향, 잘못된 steering 방향도 목표음 왜곡을 키웁니다. |

</details>

**9강에서는 무엇을 섞는지 구분하면 방법을 구별할 수 있습니다.** 6강에서는 마스크를 혼합 스펙트럼에 곱해 소리를 복원했습니다. 마스크 기반 MVDR에서는 잡음이 우세한 프레임에 큰 비중을 줘서 **잡음 공분산**을 추정합니다. FaSNet은 채널 사이의 유사도 특징을 모아 **마이크별 필터**를 예측합니다. 처음부터 파형을 평균하는 것이 아니라, 각 파형을 필터링한 뒤에 합합니다. [9-1강: 공분산](/study/speech-and-audio-recognition/lecture-09-multichannel-source-separation-01/) · [9-2강: 신경망 기반 빔포밍](/study/speech-and-audio-recognition/lecture-09-multichannel-source-separation-02/)

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-1.pdf#page=23" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader><img src="{{ "/assets/images/study/speech-and-audio-recognition/lecture-09-1/slide-23.png" | relative_url }}" alt="음성 마스크와 잡음 마스크를 프레임 가중치로 사용해 각각의 공간 공분산을 추정하는 강의 슬라이드" loading="lazy"></a>
  <figcaption>그림 읽기: 이 마스크는 최종 스펙트럼이 아니라 각 프레임의 외적에 곱하는 가중치입니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-1.pdf#page=23" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader>Lecture 9-1 PDF, p. 23</a>.</figcaption>
</figure>

<figure>
  <a href="/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-2.pdf#page=16" target="_blank" rel="noopener" data-no-resource-reader><img src="/assets/images/study/speech-and-audio-recognition/lecture-09-2/slide-16.png" alt="실수 마스크부터 복소 스펙트럼 직접 예측까지, 네 가지 방법의 출력과 제약을 비교한 표" loading="lazy"></a>
  <figcaption>9-2강에서는 ‘신경망이 무엇을 내놓는가’를 기준으로 표를 읽습니다. 마스크로 공간 필터를 계산하는 방식은 필터에 목표 방향 보존 조건을 걸 수 있습니다. 반면 목표 스펙트럼을 직접 예측하면 표현은 더 자유롭지만, 그 조건이 자동으로 지켜지지는 않습니다. <a href="/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-2.pdf#page=16" target="_blank" rel="noopener" data-no-resource-reader>Lecture 9-2 PDF, p. 16</a>.</figcaption>
</figure>

<details markdown="block">
<summary>공분산에서 신경망 빔포밍까지 어떻게 이어집니까?</summary>

| 개념·방법 | 복습 핵심 |
|---|---|
| DoA 없는 빔포밍 | 목표 방향을 미리 주는 대신, 관측에서 목표음·잡음의 공간 통계를 추정해 필터를 만듭니다. 방향 숫자가 없어도 채널 사이 위상과 크기 관계라는 공간 정보는 사용합니다. |
| 복소 공간 공분산 | $$\mathbf R=E[\mathbf x\mathbf x^H]$$의 대각은 채널 전력, 비대각은 채널 간 크기와 위상 관계를 담습니다. 단순한 phase 차이 평균과 같은 값은 아닙니다. |
| coherence | 공분산의 비대각 관계를 두 채널의 파워로 정규화합니다. 전사에서는 계산 자체보다, 채널들이 얼마나 일관되게 움직이는지 읽는 개념으로 다뤘습니다. |
| rank-one 목표음 | 한 좁은 주파수 bin에서 하나의 coherent 음원이 하나의 steering vector로 관측된다는 이상적 조건에서는 목표 공분산이 rank one이 됩니다. 잔향·여러 음원·추정 오차가 있으면 full-rank에 가까워질 수 있습니다. |
| 고유분해와 RTF | rank-one에 가까운 목표 공분산의 가장 큰 고유벡터에서 채널 간 상대 전달 특성(RTF)을 추정할 수 있습니다. RTF는 절대 크기보다 기준 마이크에 대한 상대 응답을 나타냅니다. |
| MWF | 다채널 위너 필터는 출력과 기준 마이크의 목표 신호 사이 평균제곱오차를 최소화합니다. 목표 왜곡도 허용해 잡음 감소와 균형을 잡습니다. |
| MVDR와 MWF의 관계 | rank-one 목표 공분산 등 필요한 조건에서는 둘이 같은 공간 필터 방향을 가지며, MWF는 MVDR 출력에 Wiener 이득을 더한 형태로 해석할 수 있습니다. 일반적인 full-rank 추정 행렬에서 무조건 같은 것은 아닙니다. |
| mask 가중 공분산 | mask를 최종 혼합 스펙트럼에 직접 곱하지 않습니다. 각 frame의 $$\mathbf x\mathbf x^H$$에 가중치로 곱해 목표·잡음 공분산을 따로 추정합니다. mask 누출은 두 통계와 최종 필터를 모두 오염시킬 수 있습니다. |
| neural mask beamforming | DNN이 mask를 추정하고, mask로 공간 공분산과 선형 필터를 계산한 뒤, 필터는 원래 다채널 mixture에 적용됩니다. 신경망 추정 파형과 최종 빔포머 출력은 같은 것이 아닙니다. |
| MIMO-Speech · end-to-end ASR | 화자별 마스크로 각각의 MVDR 출력을 만든 뒤 말을 글자로 인식합니다. 어느 출력이 어느 화자인지는 정해져 있지 않으므로, 두 인식 결과와 두 정답 문장을 짝지어 CTC 손실이 가장 작은 순서를 택합니다(PIT). 인식 오차는 빔포머를 거쳐 마스크 추정에도 반영됩니다. |
| FaSNet | 채널 사이의 유사도와 지연 단서를 이용해 time-domain 마이크별 FIR filter를 직접 예측합니다. STFT mask를 먼저 만드는 방식과 처리 영역이 다릅니다. |
| DASformer | 다채널 STFT에서 시간·주파수·채널 관계를 attention으로 처리하고 분리된 complex STFT를 직접 예측합니다. 이름에 DAS가 있지만 고정 delay-and-sum만 수행하는 방법은 아닙니다. |
| Beam-TasNet | MC-Conv-TasNet의 source image 추정을 최종 출력으로 끝내지 않고, 그 추정에서 공간 통계를 구해 MVDR로 원래 mixture를 다시 필터링합니다. DNN 추정과 선형 빔포밍이 합쳐지는 예입니다. |
| TF-GridNet·복소 mapping | mask가 아니라 화자별 complex spectrum을 직접 추정해 magnitude와 phase를 더 자유롭게 고칩니다. 대신 MVDR의 distortionless constraint가 자동으로 생기지는 않습니다. |
| SpatialNet | narrow-band block은 같은 주파수에서 시간·채널의 공간 패턴을, cross-band block은 주파수 사이의 구조를 처리합니다. 서로 다른 위치의 화자를 구분하는 공간 정보를 단일 네트워크 안에서 학습합니다. |
| 성능표 읽기 | SI-SDR·WER은 microphone 수, causal 여부, 화자 위치와 언어 등 조건이 같을 때만 직접 비교합니다. 강의의 소개 순서를 곧바로 성능 순위로 해석하지 않습니다. |

</details>

9강 실습은 같은 혼합음에 방향 기반 필터와 마스크 기반 필터를 적용한 뒤, 출력 음질과 인식 결과를 함께 비교합니다. 아래 결과에서는 SI-SDR은 높을수록, WER은 낮을수록 좋습니다. 추정 마스크 Souden MVDR은 SepFormer 파형을 그대로 쓴 경우보다 두 지표가 모두 나았지만, 한 방과 한 혼합음의 결과이므로 방법 전체의 순위로 일반화할 수 없습니다. 실제 청취에서는 목표 발음이 보존됐는지와 간섭이 얼마나 남았는지를 따로 확인해야 합니다. [9강 MVDR 실습](/study/speech-and-audio-recognition/lecture-09-mvdr-lab/)

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-mvdr-lab-guide.pdf#page=8" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader><img src="{{ "/assets/images/study/speech-and-audio-recognition/final-review/lecture-09-lab-p08-sisdr-wer.png" | relative_url }}" alt="동일한 혼합음에서 방향 기반, oracle 마스크, 추정 마스크, 단일 채널 DNN 출력의 SI-SDR과 WER을 비교한 MVDR 실습 결과" loading="lazy"></a>
  <figcaption>그림 읽기: 왼쪽 SI-SDR은 오른쪽으로 길수록 좋고, 오른쪽 WER은 짧을수록 좋습니다. 색은 필터 입력 정보가 방향인지, oracle 마스크인지, 추정 마스크인지, DNN 파형 직접 출력인지 구분합니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-mvdr-lab-guide.pdf#page=8" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader>Lecture 9 MVDR lab guide, p. 8</a>.</figcaption>
</figure>

<details markdown="block">
<summary>MVDR 실습은 같은 혼합음을 어떤 순서로 비교합니까?</summary>

1. <code>pyroomacoustics</code>로 두 화자와 white noise가 여러 마이크에 도착하는 혼합음을 만들고, 모든 채널을 STFT로 바꿉니다.
2. 목표음·간섭·잡음의 채널 snapshot에서 주파수별 공간 공분산을 계산합니다. 가장 큰 고유값의 비율은 rank-one에 얼마나 가까운지 확인하는 진단값입니다.
3. 목표 공분산의 고유분해로 RTF를 추정하고, 알려진 DoA로 만든 steering vector와 구분합니다. 잔향에서는 기하학적 방향과 실제 전달 패턴이 완전히 같지 않습니다.
4. **DoA MVDR**는 목표 방향의 steering vector와 잡음 공분산을 사용합니다. **Souden MVDR**는 목표·잡음 공분산과 기준 마이크를 사용하므로 각도 입력이 없습니다.
5. oracle IBM·IRM은 정답 source에서 만든 mask입니다. 실제 조건에서는 SepFormer의 분리 추정으로 mask를 만들지만, 그 파형을 그대로 출력하지 않고 공분산 추정에 사용한 뒤 원래 다채널 mixture를 필터링합니다.
6. MWF는 같은 공간 통계에서 목표 기준 채널과의 평균제곱오차를 줄이며, rank-one 조건에서는 Souden MVDR 출력에 Wiener 이득을 더한 관계를 확인할 수 있습니다.
7. SI-SDR은 파형 품질, WER은 인식 오류를 봅니다. 둘은 같은 순위를 보장하지 않으며, 수업 표는 한 방·한 혼합음의 결과입니다.
8. mask threshold를 높이면 선택 frame은 더 깨끗해질 수 있지만 표본 수가 줄어 공분산 추정이 불안정해집니다. 따라서 threshold를 높일수록 항상 좋아지지는 않습니다.

</details>

<details markdown="block">
<summary>두 마이크로 만든 행렬을 직접 읽어 보기</summary>

한 주파수·한 프레임에서 두 마이크의 복소 관측을 열벡터 **x = [1, i]ᵀ**로 두겠습니다. 켤레전치한 행벡터는 **[1, −i]**입니다. 두 벡터의 외적 xxᴴ의 첫 행은 **[1, −i]**, 둘째 행은 **[i, 1]**입니다. 대각의 1과 1은 각 채널의 전력이고, 비대각의 −i와 i는 두 관측의 상대 위상을 담은 켤레쌍입니다. 한 프레임의 외적 하나를 구한 것이지, 이것만으로 잡음 통계를 충분히 추정한 것은 아닙니다.

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-1.pdf#page=11" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader><img src="{{ "/assets/images/study/speech-and-audio-recognition/lecture-09-1/slide-11.png" | relative_url }}" alt="네 마이크 공간 공분산 행렬의 크기와 위상을 히트맵으로 나타내고 대각과 비대각의 의미를 구분한 강의 슬라이드" loading="lazy"></a>
  <figcaption>그림 읽기: 왼쪽 히트맵의 대각은 마이크별 전력, 오른쪽 위상 히트맵의 비대각은 마이크 쌍의 지연 단서입니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-1.pdf#page=11" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader>Lecture 9-1 PDF, p. 11</a>.</figcaption>
</figure>

실제로는 잡음이 뚜렷한 프레임에 더 큰 비중을 줍니다. [9-1강 23쪽의 식](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-1.pdf#page=23){: target="_blank" rel="noopener" data-no-resource-reader="true" }은 같은 주파수에서 프레임별 외적에 잡음 마스크를 곱해 더한 뒤, 마스크 합이 양수이면 그 합으로 나눕니다. [11쪽 히트맵](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-1.pdf#page=11){: target="_blank" rel="noopener" data-no-resource-reader="true" }에서는 대각에서 각 마이크의 전력을, 대각 밖에서 마이크 쌍 사이의 관계를 읽습니다.

MVDR의 목표 보존 조건 **wᴴa = 1**에서 a는 목표음의 채널별 응답, w는 필터 가중치입니다. 입력이 목표음만 담은 a·s라면 출력은 wᴴa·s = s입니다. 이 조건 때문에 모든 가중치를 0으로 만들어 잡음을 없애는 해는 허용되지 않습니다.

</details>

## 10강: 잘 들리는 방향과 실제 음원 방향은 같을까요?

8강에서는 목표 방향을 **입력**으로 주었습니다. 10강에서는 마이크 사이의 도착 시간차에서 방향을 **추정**합니다. 시간차가 0.2 ms라면 음속 343 m/s에서 두 경로의 길이 차이는 약 6.86 cm입니다. 이것은 음원까지의 거리가 아닙니다. 같은 경로 차이를 만드는 위치가 여러 개일 수 있고, 강한 반사음은 직접음과 다른 방향을 가리킬 수도 있습니다.

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-10-sound-source-localization.pdf#page=5" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader><img src="{{ "/assets/images/study/speech-and-audio-recognition/final-review/lecture-10-p05-gcc-phat.png" | relative_url }}" alt="일반 상호상관과 GCC-PHAT의 지연 추정 곡선을 비교하고 실제 시간차의 뾰족한 피크를 표시한 강의 슬라이드" loading="lazy"></a>
  <figcaption>그림 읽기: 회색 상호상관보다 빨간 GCC-PHAT 곡선에서 초록 점선의 실제 지연 약 0.38 ms가 더 뾰족한 피크로 나타납니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-10-sound-source-localization.pdf#page=5" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader>Lecture 10 PDF, p. 5</a>.</figcaption>
</figure>

| 방법 | 무엇을 비교하나요? |
| --- | --- |
| GCC-PHAT | 두 채널의 주파수별 위상 차이를 이용해, 어느 시간 지연에서 상관이 큰지 찾습니다. |
| SRP-PHAT | 위치·방향 후보마다 예상되는 지연을 계산하고, 여러 마이크 쌍이 그 후보를 얼마나 지지하는지 합합니다. |
| MVDR 공간 스펙트럼 | 방향을 하나씩 바꿔 가며, 그 방향을 보존할 때의 최소 출력 전력을 비교합니다. 소리를 복원하는 대신 피크의 **방향**을 읽습니다. |
| MUSIC | 후보 방향의 조향 벡터가 잡음 부분공간에 얼마나 적게 겹치는지 봅니다. 피크는 방향의 단서이지, 그 소리의 전력이 아닙니다. |

**10강의 계산 흐름은 시간차에서 끝나지 않습니다.** GCC-PHAT으로 마이크 쌍의 TDOA를 구하거나, SRP·Capon·MUSIC으로 후보 방향별 점수를 만듭니다. 방향을 찾은 뒤에는 그 방향을 LCMV의 제약으로 쓰거나, 목표 위상차와 실제 IPD의 차이를 mask estimator에 주어 목소리 분리를 돕습니다. SELD에서는 질문을 더 넓혀 **무슨 소리가, 언제, 어느 방향에서** 났는지 함께 찾습니다.

공분산을 추정할 때는 여러 프레임이 필요합니다. 마이크가 $$M$$개라면, 표본 공분산이 가역이려면 적어도 $$M$$개의 프레임이 필요하지만 개수만 채워서는 충분하지 않습니다. 관측 패턴이 거의 같으면 역행렬이 여전히 불안정합니다. 반대로 너무 오래 모으면 그사이 음원이 움직일 수 있습니다. 광대역 음성에 협대역 방법을 적용하는 한 가지 방법은 주파수별로 방향 점수를 구한 뒤 합치는 것입니다.

<details markdown="block">
<summary>방향을 구한 뒤, 어떻게 그쪽 소리만 꺼내거나 소리의 종류까지 찾습니까?</summary>

| 방법 | 입력과 계산 | 결과와 주의점 |
| --- | --- | --- |
| TDOA · cross-correlation | 한 신호를 시간축에서 옮겨 두 마이크 신호가 가장 잘 겹치는 지연을 찾습니다. | 출력은 거리나 각도가 아니라 **도착 시간차**입니다. 배열 구조와 음속을 알아야 방향으로 바꿀 수 있습니다. |
| GCC-PHAT | Cross-spectrum의 크기를 정규화해 큰 주파수 성분의 영향보다 위상 정렬을 봅니다. | 뾰족한 지연 peak를 얻을 수 있지만 잔향과 낮은 SNR 문제를 없애지는 않습니다. |
| DAS-SRP · SRP-PHAT | 후보 방향이 예측하는 지연에서 여러 마이크 쌍의 상관값을 합합니다. | Main lobe가 넓으면 가까운 두 음원의 peak가 하나로 합쳐집니다. |
| MVDR · Capon 공간 스펙트럼 | 후보 방향 이득을 1로 유지하면서 공분산으로 출력 전력을 최소화합니다. | DAS보다 peak가 날카롭지만 공분산 역행렬과 steering model 오차에 민감합니다. |
| 공분산의 rank와 frame 수 | 여러 frame의 $$\mathbf x\mathbf x^H$$를 평균합니다. Diagonal loading은 작은 고유값의 불안정을 줄입니다. | 적은 frame은 rank를 제한하고, 너무 긴 구간은 움직이는 음원을 하나의 고정 통계로 섞습니다. |
| MUSIC · 신호/잡음 부분공간 | 공분산 고유분해 뒤 후보 steering vector가 잡음 부분공간에 거의 직교하는 방향을 찾습니다. | 큰 peak의 **위치**만 방향입니다. 높이는 음원 power가 아닙니다. 음원 수 $$K<M$$과 정확한 공간 모델이 필요합니다. |
| 직접음·반사음과 wideband speech | Coherent 반사음은 독립 음원처럼 rank를 늘리지 않을 수 있습니다. 음성은 bin별 spectrum을 합칩니다. | 방향이 여러 개여도 MUSIC peak가 빠질 수 있고, 고주파에서는 spatial aliasing을 확인해야 합니다. |
| Learning-based SSL | 마이크 쌍의 GCC-PHAT을 입력하고 방향 bin마다 likelihood를 출력합니다. 정답 주변에 Gaussian 모양 label을 줍니다. | Peak 위치는 방향, 구별되는 peak 수는 음원 수 후보입니다. 학습하지 않은 방·배열로의 일반화는 별도 문제입니다. |
| LCMV · DoA 기반 분리 | 목표 방향에는 gain 1, 알려진 간섭 방향에는 gain 0의 null 제약을 둡니다. | DoA가 조금 틀리면 목표도 억제할 수 있습니다. 관측 전체 공분산을 쓰는 MPDR은 이런 mismatch에 특히 민감할 수 있고, 잡음 공분산을 쓰려면 먼저 잡음을 추정해야 합니다. |
| IPD · 목표 위상차 기반 mask | 실제 채널 간 위상차(IPD)와 목표 DoA가 예측한 위상차를 함께 DNN에 줍니다. | 방향을 필터에 고정하는 대신 mask 추정의 단서로 사용해 오차를 모델이 다루게 합니다. |
| Cone of Silence | 각도 창 안의 소리만 꺼내도록 학습하고, 넓은 창을 반복해서 좁힙니다. | 듣는 범위를 좁혀 가며 음원 방향을 찾고 그 소리를 분리합니다. |
| SELD · SELDnet | 소리의 종류와 발생 구간을 검출하면서 같은 사건의 방향도 추정합니다. | 문 닫는 소리가 검출된 프레임에서 그 소리의 방향을 읽습니다. 소리가 없는 때의 방향 숫자는 위치를 뜻하지 않습니다. |

**슬라이드 보충:** ACCDOA는 소리 종류별 벡터의 길이로 활성 정도를, 벡터가 가리키는 쪽으로 방향을 나타냅니다. 같은 종류의 두 소리가 서로 다른 방향에서 동시에 나면 벡터 하나로는 부족합니다. Multi-ACCDOA는 같은 종류에도 여러 출력을 둡니다. [10강 PDF, 29–30쪽](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-10-sound-source-localization.pdf#page=29){: target="_blank" rel="noopener" data-no-resource-reader="true" }

</details>

왜 직접음과 반사음이 두 방향에서 오는데 MUSIC은 하나를 놓칠까요? 기본 모델은 음원 수가 마이크 수보다 적고, 음원끼리는 비상관이며 마이크 잡음은 공간적으로 백색이라고 가정합니다. 같은 말의 강한 반사음은 독립된 두 번째 음원이 아닙니다. 두 방향에 해당하는 신호가 같은 패턴으로 변하면 공분산에서 두 개의 독립 성분으로 갈라지지 않을 수 있습니다.

반대로 마이크마다 독립적인 잡음이 있으면 관측 공분산은 전체 랭크가 될 수 있습니다. **전체 랭크라고 해서 마이크 수만큼 화자가 있다는 뜻은 아닙니다.** 백색 잡음 위로 두드러지는 고유값들이 신호 부분공간을 나타냅니다. 그 공간의 고유벡터 각각이 곧바로 한 화자의 방향인 것도 아닙니다. 그래서 MUSIC은 후보 방향의 조향 벡터가 *잡음 부분공간 전체*에 얼마나 적게 투영되는지 검사합니다.

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-10-sound-source-localization.pdf#page=17" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader><img src="{{ "/assets/images/study/speech-and-audio-recognition/final-review/lecture-10-p17-das-mvdr-music.png" | relative_url }}" alt="같은 두 음원 방향을 DAS, MVDR, MUSIC 공간 스펙트럼으로 비교한 강의 슬라이드" loading="lazy"></a>
  <figcaption>그림 읽기: 두 초록 점선 사이에서 DAS는 넓게 뭉치고 MVDR과 MUSIC은 더 좁은 피크를 만듭니다. MUSIC 곡선의 높이는 파워가 아니라 피크 위치만 의미합니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-10-sound-source-localization.pdf#page=17" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader>Lecture 10 PDF, p. 17</a>.</figcaption>
</figure>

[10강: 음원 방향 추정](/study/speech-and-audio-recognition/lecture-10-sound-source-localization/)

## 11강: 같은 말이 방마다 다르게 들리는 이유는 무엇일까요?

**방 안의 파동을 직접 계산하는 방법이 FDTD(유한차분 시간영역법)입니다.** 마이크 하나는 그 자리에서 공기가 압축·팽창하며 생긴 음압의 시간 변화를 기록합니다. 반대로 한순간에 여러 위치의 압력을 보면 파동이 공간을 따라 이동하는 모습이 보입니다. FDTD는 방을 격자로 나눠 이웃의 압력과 이전 시각의 값으로 다음 압력을 계산합니다.

<details markdown="block">
<summary>파장, 벽에서의 반사, 격자 간격은 어떻게 이어집니까?</summary>

**주기와 파장.** 한 지점에서 같은 위상이 돌아오기까지의 시간이 주기이고, 같은 시각에 같은 위상이 반복되는 거리가 파장입니다. 음속을 주파수로 나누면 파장, 파장으로 2π를 나누면 파수입니다. 파동 방정식은 공간에서 압력이 얼마나 휘어 있는지와 시간에 따라 압력이 어떻게 변하는지를 연결합니다. 사인·코사인 성분은 선형으로 중첩됩니다. 평면파와 달리 자유 공간의 점음원이 내는 구면파는 멀리 퍼지면서 압력 진폭이 거리에 반비례해 줄어듭니다. [11강 PDF, 12–15쪽](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=12){: target="_blank" rel="noopener" data-no-resource-reader="true" }

**벽에서 무엇이 0이 됩니까?** 이상적인 강체 벽에서는 벽에 수직인 입자 속도가 0입니다. 입사파와 반사파의 수직 속도는 상쇄되지만 음압은 더해집니다. 반대로 압력 방출 경계에서는 음압이 0이어야 하므로 반사 음압의 부호가 뒤집힙니다. 실제 표면의 임피던스와 입사각은 얼마나 반사되는지를 좌우합니다. 음압의 반사계수와 흡수된 **에너지** 비율은 같은 값이 아닙니다. [16–24쪽](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=16){: target="_blank" rel="noopener" data-no-resource-reader="true" }

**격자 간격과 시간 간격.** 양쪽 이웃의 Taylor 전개를 더하면 1차 항이 상쇄되어 압력의 공간 2차 미분을 근사할 수 있습니다. 벽 밖의 이웃이 없을 때는 가상의 격자점에 경계 조건을 반영합니다. 고주파의 짧은 파장을 표현하려면 공간 격자를 좁히고, 한 단계에 파동이 너무 멀리 가지 않도록 시간 간격도 줄여야 합니다(CFL 안정 조건). 3차원에서 세 축의 간격과 시간 간격을 모두 절반으로 줄이면 같은 방·같은 시간에 필요한 갱신 횟수는 약 16배입니다. [25–33쪽](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=25){: target="_blank" rel="noopener" data-no-resource-reader="true" }

</details>

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=29" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader><img src="{{ "/assets/images/study/speech-and-audio-recognition/final-review/lecture-11-p29-fdtd-grid.png" | relative_url }}" alt="방 평면을 격자로 나누고 음원 마이크 가구와 격자 간격을 표시한 FDTD 강의 슬라이드" loading="lazy"></a>
  <figcaption>그림 읽기: 2 kHz까지 계산하려면 파장당 약 8개 격자가 필요해 Δx가 약 2.1 cm가 됩니다. 음원 격자점에 impulse를 넣고 마이크 격자점의 시간 기록을 읽으면 RIR이 됩니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=29" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader>Lecture 11 PDF, p. 29</a>.</figcaption>
</figure>

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=30" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader><img src="{{ "/assets/images/study/speech-and-audio-recognition/final-review/lecture-11-p30-fdtd-update.png" | relative_url }}" alt="한 격자점의 압력을 네 이웃과 이전 두 시각의 값으로 갱신하며 파동이 퍼지는 수치 예시 강의 슬라이드" loading="lazy"></a>
  <figcaption>그림 읽기: n=0의 중앙 impulse가 n=1, 2, 3에서 네 이웃으로 번지는 수치를 따라가면 FDTD의 시간 갱신을 볼 수 있습니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=30" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader>Lecture 11 PDF, p. 30</a>.</figcaption>
</figure>

**12월 3일: 도착 경로를 계산합니다.** 파장이 물체보다 충분히 짧으면 직접음과 반사음을 경로로 근사할 수 있습니다. 3.43 m 경로는 약 10 ms 뒤에 도착하고, 6.86 m 경로는 약 20 ms 뒤에 도착합니다. 위치가 고정된 선형 공간에서 각 도착의 시각과 세기를 모은 응답이 **RIR**입니다. 마른 음성과 RIR을 컨볼루션하면 그 마이크에서 들릴 음성을 합성합니다. 분리 학습용 혼합을 만들 때는 음성과 잡음에 **각 위치의 RIR을 따로** 적용한 뒤 기준 마이크에서 목표 SNR을 맞춥니다. [기하음향과 RIR 강의 글](/study/speech-and-audio-recognition/2026-12-03-room-impulse-response/)

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=59" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader><img src="{{ "/assets/images/study/speech-and-audio-recognition/final-review/lecture-11-p59-rir.png" | relative_url }}" alt="직접음 초기 반사 후기 잔향을 시간축에서 구분한 Room Impulse Response 강의 슬라이드" loading="lazy"></a>
  <figcaption>그림 읽기: 가장 먼저 도착한 파란 직접음, 약 50 ms 안의 주황 초기 반사, 조밀하게 감쇠하는 초록 후기 잔향을 시간 순서로 읽습니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=59" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader>Lecture 11 PDF, p. 59</a>.</figcaption>
</figure>

### RT60과 C50: 울림이 얼마나 오래 남습니까, 말이 얼마나 또렷합니까?

**RT60(잔향 시간)**은 소리가 멈춘 뒤 잔향 레벨이 **60 dB 줄어드는 데 걸리는 시간**입니다. RIR의 각 시각 뒤에 남은 에너지를 전체 에너지로 나눠 dB로 그리면 **에너지 감쇠 곡선(EDC)**이 됩니다. 이 곡선이 −5 dB에서 −35 dB까지 내려가는 데 0.30초 걸렸다면, 같은 기울기로 60 dB 줄어드는 시간은 **0.60초**입니다. 이것이 **T30 방식으로 추정한 RT60**입니다. **EDT**는 처음 10 dB의 기울기를 사용하므로 초기 반사가 강하면 같은 방에서도 값이 다를 수 있습니다.

**C50(음성 명료도 지표)**에서는 시간과 에너지의 역할이 바뀝니다. 이번에는 **직접음 도착 뒤 50 ms**를 먼저 고정하고, 그 안에 도착한 에너지를 이후 에너지로 나눠 dB로 표시합니다. 초기 에너지가 후기의 두 배면 약 **+3 dB**입니다. 따라서 RT60이 같은 두 방도 초기 반사가 다르면 C50은 다를 수 있습니다. **DRR**은 초기 반사까지 분자에 넣는 C50과 달리 **직접음**과 나머지를 비교합니다.

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=61" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader><img src="{{ "/assets/images/study/speech-and-audio-recognition/final-review/lecture-11-p61-edc.png" | relative_url }}" alt="RIR 에너지에서 Schroeder 역적분으로 EDC를 만들고 T30과 EDT의 회귀 구간을 비교한 강의 슬라이드" loading="lazy"></a>
  <figcaption>그림 읽기: 파란 EDC에서 빨간 T30은 −5∼−35 dB, 초록 EDT는 0∼−10 dB 구간의 기울기를 각각 60 dB 감쇠 시간으로 외삽합니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=61" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader>Lecture 11 PDF, p. 61</a>.</figcaption>
</figure>

<figure>
  <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=63" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader><img src="{{ "/assets/images/study/speech-and-audio-recognition/final-review/lecture-11-p63-drr-c50.png" | relative_url }}" alt="직접음 창 50 ms 이내 초기 반사 후기 잔향의 에너지 구간으로 DRR과 C50을 정의한 강의 슬라이드" loading="lazy"></a>
  <figcaption>그림 읽기: DRR은 직접음과 나머지 에너지를 나누지만, C50은 직접음 도착 뒤 50 ms까지를 분자에 함께 넣습니다. Source: <a href="{{ "/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=63" | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader>Lecture 11 PDF, p. 63</a>.</figcaption>
</figure>

<details markdown="block">
<summary>같은 방에서 서로 다른 수치가 나오는 이유: 계산 두 가지</summary>

1. 11강 원자료 61쪽에서 감쇠 곡선의 가로축은 시간, 세로축은 남은 에너지의 상대 수준(dB)으로 읽습니다. EDC의 −5 dB부터 −35 dB까지 직선으로 맞춘 구간이 0.30초라면, 30 dB 감소에 0.30초이므로 T30 방식의 60 dB 추정은 **0.60초**입니다. 처음 10 dB가 0.08초에 줄었다면 EDT는 **0.48초**입니다. 같은 방이어도 초기와 후기의 기울기가 다를 수 있습니다.
2. 직접음 에너지 2, 첫 50 ms 안의 반사 에너지 4, 이후 에너지 2라면 DRR은 10 log₁₀(2/6) ≈ **−4.77 dB**, C50은 10 log₁₀(6/2) ≈ **+4.77 dB**입니다. 첫 50 ms의 반사는 DRR에서는 분모, C50에서는 분자에 들어갑니다. 직접음과 반사의 구간이 구분되는 예입니다.

이 50 ms 경계는 [실습 데이터 이름](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=68){: target="_blank" rel="noopener" data-no-resource-reader="true" }을 읽을 때도 유용합니다. `wav_direct`는 이름과 달리 직접음만 담지 않습니다. 직접음 도착 뒤 40 ms의 반사는 남지만 80 ms의 반사는 빠집니다. 전체 방 응답을 적용한 `wav_spatial`에는 둘 다 남습니다.

</details>

<details markdown="block">
<summary>파동과 광선 중 어느 방법으로 RIR을 만들고, 실제 방과 어떻게 비교합니까?</summary>

**경로를 구하는 방법.** 영상 음원법(Image Source Method)은 벽 너머의 거울 위치에 가상 음원을 두어 정반사 경로를 찾습니다. 광선 추적(ray tracing)은 여러 방향으로 광선을 보내 흡음 후 남은 에너지가 정반사·확산 반사로 어디에 도달하는지 모읍니다. 긴 경로일수록 늦고 약해집니다. 문 뒤까지 저음이 돌아드는 **회절**은 단순한 직선 경로로 놓치기 쉽습니다. 저주파의 파동 해석과 고주파의 기하음향을 대역별로 합치는 이유입니다. SoundSpaces 2.0, gpuRIR, pyroomacoustics와 GWA를 비교할 때도 필요한 방 형상·재료·수음 위치를 표현하는지부터 봅니다. [34–41쪽](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=34){: target="_blank" rel="noopener" data-no-resource-reader="true" }

**어떤 녹음이 만들어집니까?** 직접 경로가 열려 있으면 마이크별 첫 도착의 차이가 10강의 방향 단서가 됩니다. 경로가 길어 벽을 더 거친 복사본은 늦게 겹쳐 잔향을 만듭니다. 방과 음원·마이크가 고정된 선형 시불변(LTI) 조건에서는 입력의 각 샘플마다 크기와 시각을 바꾼 RIR을 더하는 계산이 바로 컨볼루션입니다. [42–60쪽](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=42){: target="_blank" rel="noopener" data-no-resource-reader="true" }

**RT60으로 시뮬레이터를 검사합니다.** 같은 위치의 실측·합성 RIR에서 RT60을 구해 울림이 너무 빨리 또는 늦게 사라지는지 봅니다. 녹음 전에 어림하려면 **Sabine 근사**를 씁니다. 소리가 고르게 퍼지는 방에서 부피가 같다면 등가 흡음 면적(각 면의 넓이 × 흡음률의 합)이 클수록 RT60은 짧습니다. RT60 하나가 같아도 같은 방 응답은 아닙니다. 초기·후기 에너지 비와 시간·주파수별 스펙트럼을 비교하고, 합성 데이터로 학습한 인식기가 실제 녹음에서도 잘 작동하는지 별도로 확인합니다. [61–65쪽](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=61){: target="_blank" rel="noopener" data-no-resource-reader="true" }

**합성 데이터의 정답은 과제에 따라 달라집니다.** 방·재료·배열·음원 위치를 바꾸는 도메인 무작위화(domain randomization)는 한 공간에만 맞춰 학습하지 않게 해 줍니다. 기준 마이크에서 정한 잡음 배율을 모든 채널에 똑같이 적용해야 공간 단서가 보존됩니다. 분리라면 화자별 잔향까지 남긴 파형이 정답일 수 있고, 잔향 제거라면 후기 잔향을 뺀 파형이 필요합니다. 그래서 성능도 거리·SNR·RT60 조건과 정답 신호를 함께 보고 해석합니다. [65–73쪽](/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-11-sound-propagation-and-synthesis.pdf#page=65){: target="_blank" rel="noopener" data-no-resource-reader="true" }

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
