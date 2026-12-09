---
layout: default
date: 2026-11-30 10:53:35 +0900
title: "Lecture 15: Prediction II"
course: "Autonomous Driving"
topic: "VectorNet and Trajectory Prediction Metrics"
order: 15
major_topic: "Autonomous Systems"
keywords:
  - "Motion Prediction"
  - "VectorNet"
  - "Polyline"
  - "ADE"
  - "FDE"
---

# Lecture 15: Prediction II

옆 차가 차선 중앙을 따라 움직인다는 단서를 모델에 어떻게 줄까요? 차선과 차량의 이동 흔적을 한 장의 그림에 그릴 수도 있지만, 이번 강의에서는 **차선의 모양과 차량이 지나온 경로를 각각 짧은 선분들의 묶음(polyline)으로 표현**합니다. 도로와 차량을 같은 좌표계에서 비교할 수 있고, 비어 있는 공간을 픽셀로 채울 필요도 없습니다.

## 선분들이 어떻게 한 차량의 미래 경로가 될까요?

강의자료 14–16쪽 그림은 두 단계로 읽습니다. 먼저 한 차선 안의 선분끼리, 한 차량의 이동 흔적 안의 선분끼리 특징을 모읍니다. 그림의 max pooling은 특징마다 가장 큰 값을 골라 **한 묶음을 하나의 벡터로 요약**하는 단계입니다. 그다음에는 묶음과 묶음 사이의 관계를 계산합니다. 차량의 과거 움직임만 보던 모델이 인접 차선이나 다른 차량도 참고할 수 있게 되는 지점입니다. 이 문맥을 이용해 관심 차량의 미래 위치를 예측합니다.

<figure class="study-source-figure">
  <a href="/assets/pdfs/study/autonomous-driving/lecture-15-prediction-02.pdf#page=16" target="_blank" rel="noopener"><img src="/assets/images/study/autonomous-driving/lecture-15/p16-vectornet-interaction.png" alt="VectorNet이 선분을 차선·차량별로 모은 뒤 각 묶음 사이의 관계를 계산하는 구조" loading="lazy"></a>
  <figcaption><a href="/assets/pdfs/study/autonomous-driving/lecture-15-prediction-02.pdf#page=16" target="_blank" rel="noopener">Lecture 15, p. 16</a>. 왼쪽에서는 한 차선이나 한 차량 안의 선분을 모읍니다. 오른쪽 그래프에서는 차량과 주변 차선처럼 서로 다른 묶음이 정보를 주고받습니다.</figcaption>
</figure>

## 왜 일부 도로 정보를 가리고 학습할까요?

20–21쪽에서는 폴리라인 하나의 특징을 가리고, 나머지 차선과 차량을 보고 원래 특징을 복원하게 합니다. 이 보조 과제의 목적은 가려진 차선을 출력하는 데 있지 않습니다. 주변 요소의 관계를 읽지 않고는 빈칸을 맞힐 수 없도록 해, 미래 위치를 예측하는 데 쓸 장면 표현을 학습하는 것입니다.

23쪽은 복원 오차 0.8, 0.5, 3.0으로 손실을 비교합니다. 세 값을 그대로 더하면 4.3이지만, 각각 제곱해 합의 절반을 취하면 4.945가 됩니다. **큰 오차 하나가 학습을 지나치게 좌우하지 않게 하려면** Huber 손실을 쓸 수 있습니다. 기준값이 1일 때 작은 오차에는 제곱값의 절반을, 기준보다 큰 오차에는 절댓값에서 0.5를 뺀 값을 씁니다. 이 예에서는 0.32 + 0.125 + 2.5 = 2.945입니다. 이는 **가린 특징의 복원 손실**입니다. 24쪽에서 미래 궤적 자체를 학습할 때는 실제 미래 위치에 높은 확률을 주도록 가우시안 음의 로그우도를 줄입니다.

## 중간 경로가 틀려도 마지막 점이 맞으면 될까요?

26쪽의 두 지표는 다른 질문에 답합니다. ADE는 예측 시점마다 실제 위치와 얼마나 떨어졌는지 평균을 내고, FDE는 마지막 시점의 거리만 봅니다. 예를 들어 세 시점의 오차가 2 m, 1 m, 0 m이면 ADE는 1 m이고 FDE는 0 m입니다. 도착점을 맞혔다는 사실만으로 그곳까지의 움직임도 맞혔다고 할 수 없습니다.

## Lecture Transcript

[Read the lecture transcript]({{ '/assets/transcripts/study/autonomous-driving/lecture-15-prediction-02-transcript.html' | relative_url }}){: target="_blank" rel="noopener"}

## Source Materials

- [Lecture PDF](/assets/pdfs/study/autonomous-driving/lecture-15-prediction-02.pdf){: target="_blank" rel="noopener" data-no-resource-reader="true" }
