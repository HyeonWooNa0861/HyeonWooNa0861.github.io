---
layout: default
date: 2026-11-30 10:53:14 +0900
last_modified_at: 2026-12-04 18:40:27 +0900
title: "Lecture 14: Minimum Spanning Tree"
course: "Algorithms"
topic: "Connecting a Graph with Kruskal and Prim"
order: 14
major_topic: "Data Structures & Algorithms"
keywords:
  - "Minimum Spanning Tree"
  - "Kruskal"
  - "Prim"
  - "Union-Find"
---

# Lecture 14: Minimum Spanning Tree

[13강]({{ "/study/algorithms/lecture-13-disjoint-sets/" | relative_url }})에서 서로소 집합으로 두 정점이 이미 같은 연결 요소에 있는지 확인했습니다. 이번 강의는 그 연산을 실제 그래프 최적화에 사용합니다. **최소 신장 트리(MST)**는 연결된 무방향 가중 그래프의 모든 정점을 연결하면서, 선택한 간선 가중치의 합을 최소화한 트리입니다.

> **핵심:** MST는 네트워크 전체를 가장 싸게 연결합니다. 한 출발점에서 각 목적지까지의 거리를 최소화하는 문제는 아닙니다. Kruskal은 전체 간선을 싼 순서로 검토하고, Prim은 현재 트리의 경계를 넘어가는 가장 싼 간선을 고릅니다.

<details markdown="block">
<summary markdown="span">강의자료 쪽수와 본문 대응 보기</summary>

| PDF 쪽 | 범위 | 핵심 질문 |
|---|---|---|
| 7–11 | 신장 트리, MST, 입력 조건과 응용 | 무엇을 최소화합니까? |
| 13–23 | Kruskal, 서로소 집합, 복잡도 | 싼 간선이 순환을 만들지 않는지 어떻게 확인합니까? |
| 25–36 | Prim, 후보 간선, 최소 힙 | 현재 트리에서 다음 정점을 어떻게 고릅니까? |
| 38–39 | 요약과 다음 강의 | MST와 최단 경로는 어떻게 다릅니까? |

</details>

## 1. 신장 트리와 최소 신장 트리

정점이 $$V$$개인 연결 무방향 그래프의 신장 트리는 다음 조건을 만족합니다.

- 모든 정점을 포함합니다.
- 연결되어 있습니다.
- 순환이 없습니다.
- 따라서 간선 수는 정확히 $$V-1$$개입니다.

신장 트리는 여러 개일 수 있습니다. 그중 간선 가중치 합이 가장 작은 것이 MST입니다. 강의자료 p. 10의 입력 조건도 이 정의와 맞습니다. 그래프는 **weighted, undirected, connected**여야 하며, 출력은 간선 $$V-1$$개로 이루어진 MST입니다.

### MST와 최단 경로는 다른 목표다

세 정점 A, B, C의 간선 비용을 AB=2, BC=3, AC=4라고 하겠습니다. MST는 AB와 BC를 선택하며 총비용은 5입니다. 그러나 이 트리에서 A부터 C까지의 경로 비용은 5이고, 원래 그래프의 직통 간선 AC 비용 4보다 큽니다.

**전체 연결 비용이 최소라는 말은 모든 정점 쌍의 경로가 최단이라는 뜻이 아닙니다.** 다음 [15강]({{ "/study/algorithms/lecture-15-single-source-shortest-path/" | relative_url }})은 바로 한 출발점에서 각 정점까지의 경로 비용을 최소화합니다.

## 2. Kruskal: 전체 간선을 싼 순서로 본다

강의자료 p. 13의 절차는 다음과 같습니다.

1. 모든 간선을 가중치 오름차순으로 정렬합니다.
2. 가장 싼 미검토 간선 $$(u,v)$$를 꺼냅니다.
3. u와 v가 서로 다른 연결 요소에 있으면 간선을 선택하고 두 집합을 합칩니다.
4. 같은 연결 요소에 있으면 이 간선은 순환을 만들므로 버립니다.
5. 간선 $$V-1$$개를 선택할 때까지 반복합니다.

### 작은 계산 예

간선이 `AB=1`, `BC=2`, `AC=3`, `CD=4`, `BD=5`라고 하겠습니다.

| 검토 간선 | 결정 | 이유 | 선택 합계 |
|---|---|---|---:|
| AB=1 | 선택 | A와 B가 다른 집합 | 1 |
| BC=2 | 선택 | C가 `{A,B}` 밖에 있음 | 3 |
| AC=3 | 제외 | A와 C가 이미 같은 집합이라 순환 생성 | 3 |
| CD=4 | 선택 | D가 기존 집합 밖에 있음 | 7 |

정점이 4개이므로 간선 3개를 고른 시점에 끝납니다. 결과는 `{AB, BC, CD}`, 총비용은 7입니다.

<figure class="study-source-figure">
  <a href="/assets/pdfs/study/algorithms/lecture-14-minimum-spanning-tree.pdf#page=15" target="_blank" rel="noopener"><img src="/assets/images/study/algorithms/source-figures/lecture-14-p15-kruskal.png" alt="가중치가 표시된 두 그래프에서 Kruskal의 간선 선택을 비교하는 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 14, p. 15. 가중치 5인 간선의 양 끝점을 먼저 찾습니다. Kruskal은 출발점까지의 거리가 아니라 간선 자체의 비용을 비교합니다. 싼 간선이라도 양 끝이 이미 연결돼 있으면 건너뜁니다.</figcaption>
</figure>

### 왜 서로소 집합이 필요한가

강의자료 p. 22처럼 모든 정점을 `make-set`으로 분리해 시작합니다. 간선을 고르기 전에 `find-set(u)`와 `find-set(v)`를 비교합니다.

- 두 대표가 같으면 이미 경로가 있으므로 새 간선이 순환을 만듭니다.
- 두 대표가 다르면 간선을 선택한 뒤 `union(u, v)`로 연결 요소를 합칩니다.

Union by rank와 path compression을 함께 쓰면 일련의 서로소 집합 연산은 연산당 분할상환 $$O(\alpha(V))$$입니다. 여기서 $$\alpha$$는 inverse Ackermann 함수이며 실제 입력 범위에서 매우 작습니다.

### Kruskal 복잡도

- 간선 정렬: $$O(E\log E)$$
- 서로소 집합 처리: $$O(E\alpha(V))$$
- 전체: $$O(E\log E)$$
- 입력과 보조 구조 공간: $$O(V+E)$$

연결 단순 무방향 그래프에서는 $$V-1\le E\le V(V-1)/2$$이므로 $$\log E=\Theta(\log V)$$입니다. 따라서 강의자료 p. 23처럼 전체 시간을 $$O(E\log V)$$로 써도 같은 점근 차수입니다.

## 3. Prim: 현재 트리의 경계를 확장한다

강의자료 p. 25는 임의의 시작 정점 하나를 트리에 넣고 시작합니다. 이후 매 단계에서 **현재 트리 안의 정점과 밖의 정점을 잇는 간선 중 가중치가 가장 작은 간선**을 선택합니다. 강의자료 p. 26–34의 숫자는 정점마다 현재 트리에 붙을 수 있는 최소 후보 비용이며, 새 정점을 넣을 때마다 후보가 바뀝니다.

앞의 A, B, C 예에서 C로 시작하면 후보는 BC=3, AC=4이므로 BC를 먼저 고릅니다. 다음에는 AB=2가 AC=4보다 싸므로 AB를 고릅니다. Kruskal은 AB를 먼저 골랐지만 두 방법의 결과 총비용은 5로 같습니다.

다만 일반 그래프에서 최소 가중치가 동률이면 MST가 하나뿐이라는 보장은 없습니다. **Kruskal과 Prim이 서로 다른 간선 집합을 반환해도 두 결과가 모두 MST라면 총가중치는 같습니다.**

### 최소 힙 구현과 복잡도 교정

인접 리스트와 최소 힙을 쓰면 후보 간선을 모두 다시 훑지 않고 가장 싼 후보를 꺼낼 수 있습니다.

- `heappush`: $$O(\log N)$$
- 최소 원소 확인 `heap[0]`: $$O(1)$$
- 최소 원소 제거 `heappop`: $$O(\log N)$$

강의자료 p. 35는 `heapq.heappop`을 $$O(1)$$로 표기하지만, 루트를 제거한 뒤 힙을 복구해야 하므로 정확한 시간은 $$O(\log N)$$입니다. 강의 51:24–51:58의 설명은 이 복구 과정과 로그 시간을 올바르게 설명합니다.

인접 리스트와 최소 힙을 쓰는 전형적인 Prim 구현의 시간은 $$O(E\log V)$$, 공간은 그래프 저장을 포함해 $$O(V+E)$$입니다. 강의자료 p. 36의 코드는 방문과 후보 갱신의 핵심만 보인 스케치입니다. 실제 MST 간선 목록이 필요하면 힙 항목에 부모 정점도 함께 저장해야 합니다.

## 4. 두 알고리즘 비교

| 기준 | Kruskal | Prim |
|---|---|---|
| 선택 관점 | 그래프 전체의 가장 싼 간선 | 현재 트리 경계의 가장 싼 간선 |
| 순환 방지 | 서로소 집합의 대표 비교 | 방문하지 않은 바깥 정점만 추가 |
| 주 자료구조 | 정렬된 edge list, Union-Find | adjacency list, min-heap |
| 대표 시간 | $$O(E\log V)$$ | $$O(E\log V)$$ |
| 잘 맞는 상황 | 간선 목록이 주어지거나 희소 그래프 | 한 정점에서 연결 영역을 확장하기 쉬운 그래프 |

두 방법 모두 greedy algorithm입니다. 정확성은 매 단계에서 선택한 간선이 어떤 cut을 가로지르는 최소 가중치 간선이라는 cut property로 설명할 수 있습니다. 동률에서는 여러 안전한 선택이 존재할 수 있습니다.

## 마지막 핵심 정리

- MST는 연결된 무방향 가중 그래프의 모든 정점을 총가중치 최소로 잇습니다.
- Kruskal은 간선을 전체 가중치 순서로 검토하고 Union-Find로 순환을 막습니다.
- Prim은 현재 트리의 경계에서 가장 싼 간선을 최소 힙으로 고릅니다.
- MST의 총비용 최소와 정점 쌍 최단 경로는 다른 목표입니다.
- 동률이 있으면 MST의 간선 집합은 여러 개일 수 있지만 최소 총가중치는 같습니다.
- `heapq.heappop`은 $$O(1)$$이 아니라 $$O(\log N)$$입니다.

## 복습 질문

<details markdown="block">
<summary markdown="span">1. Kruskal은 왜 대표가 같은 두 정점의 간선을 버립니까?</summary>

답변: 같은 대표를 가진 두 정점 사이에는 이미 선택한 간선으로 된 경로가 있습니다. 두 정점을 다시 잇는 간선을 추가하면 그 기존 경로와 새 간선이 순환을 만듭니다.

</details>

<details markdown="block">
<summary markdown="span">2. MST는 왜 항상 최단 경로 트리가 아닙니까?</summary>

답변: MST는 선택한 모든 간선의 총합을 최소화합니다. 특정 출발점에서 각 정점까지의 개별 경로 길이는 목적 함수에 없습니다. AB=2, BC=3, AC=4 예의 MST에서 A–C 경로는 5이지만 원래 그래프의 최단 경로는 직통 AC=4입니다.

</details>

<details markdown="block">
<summary markdown="span">3. Kruskal과 Prim이 서로 다른 정답 트리를 만들 수 있습니까?</summary>

답변: 가능합니다. 같은 최소 가중치의 안전한 간선이 여러 개면 선택 순서에 따라 간선 집합이 달라질 수 있습니다. 두 결과가 모두 MST라면 총가중치는 같습니다.

</details>

<details markdown="block">
<summary markdown="span">4. 이진 힙에서 최소값 확인과 제거는 어떻게 다릅니까?</summary>

답변: 루트의 최소값을 읽기만 하는 `heap[0]`은 $$O(1)$$입니다. `heappop`은 루트를 제거하고 힙 순서를 복구하므로 $$O(\log N)$$입니다.

</details>

## Lecture Transcript

[Read the lecture transcript]({{ '/assets/transcripts/study/algorithms/lecture-14-minimum-spanning-tree.html' | relative_url }}){: target="_blank" rel="noopener"}

## Source Materials

- [Lecture 14 slides (PDF)](/assets/pdfs/study/algorithms/lecture-14-minimum-spanning-tree.pdf)

- [Lecture 14: Minimum Spanning Tree · eCampus recording](https://ecampus.kookmin.ac.kr/mod/xncommons/viewer.php?id=1994505){: target="_blank" rel="noopener"}
