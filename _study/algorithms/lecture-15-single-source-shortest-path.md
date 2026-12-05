---
layout: default
date: 2026-11-30 10:53:15 +0900
last_modified_at: 2026-12-06 01:57:15 +0900
title: "Lecture 15: Single-Source Shortest Path"
course: "Algorithms"
topic: "Relaxation with Dijkstra and Bellman-Ford"
order: 15
major_topic: "Data Structures & Algorithms"
keywords:
  - "Shortest Path"
  - "Dijkstra"
  - "Bellman-Ford"
  - "Relaxation"
---

# Lecture 15: Single-Source Shortest Path

[14강]({{ "/study/algorithms/lecture-14-minimum-spanning-tree/" | relative_url }})은 그래프 전체를 가장 작은 총비용으로 연결했습니다. 이번 강의는 목표를 바꿉니다. **단일 출발점 최단 경로(SSSP)**는 시작 정점 s에서 다른 모든 정점까지의 최소 경로 비용과 그 경로를 구합니다.

> **핵심:** Dijkstra는 모든 간선 가중치가 0 이상일 때 가장 가까운 미확정 정점을 확정합니다. Bellman–Ford는 음수 간선을 허용하며 모든 간선을 반복 완화합니다. 출발점에서 도달 가능한 음수 순환이 있으면 유한한 최단 경로가 정의되지 않습니다.

<details markdown="block">
<summary markdown="span">강의자료 쪽수와 본문 대응 보기</summary>

| PDF 쪽 | 범위 | 핵심 질문 |
|---|---|---|
| 9–10 | 최단 경로와 SSSP | MST와 무엇이 다릅니까? |
| 12–24 | Dijkstra, 최소 힙, 음수 간선의 반례 | 언제 거리 값을 확정할 수 있습니까? |
| 26–37 | Bellman–Ford, 반복 완화, 음수 순환 | 음수 간선에서도 무엇을 보장합니까? |
| 39–40 | 요약과 다음 강의 | 최단 경로와 위상 정렬은 어떻게 이어집니까? |

</details>

## 1. 경로 비용과 완화

경로 비용은 그 경로가 지나는 간선 가중치의 합입니다. SSSP의 출력은 각 정점의 최단 거리뿐 아니라, 이전 정점 `prev`를 따라 복원할 수 있는 shortest-path tree도 포함할 수 있습니다.

A에서 B로 직접 가는 비용이 5이고, A에서 C가 2, C에서 B가 1이라고 하겠습니다. 처음에는 B의 후보 거리가 5이지만 C를 거치면 3입니다. 간선 $$(u,v)$$의 가중치가 w일 때 다음 조건을 검사합니다.

$$
\text{candidate}=\operatorname{dist}[u]+w
$$

$$
\text{if candidate}<\operatorname{dist}[v],\quad
\operatorname{dist}[v]\leftarrow\text{candidate}
$$

이 갱신이 **완화(relaxation)**입니다. 경로도 복원하려면 같은 순간에 $$\operatorname{prev}[v]\leftarrow u$$로 바꿉니다.

## 2. Dijkstra: 가장 가까운 미확정 정점을 고른다

강의자료 p. 12–13의 입력은 방향 가중 그래프 G와 출발점 s이며, 모든 간선 가중치는 0 이상이어야 합니다.

1. `dist[s]=0`, 나머지는 무한대로 초기화합니다.
2. 최소 힙에서 후보 거리가 가장 작은 정점 u를 꺼냅니다.
3. 아직 확정하지 않은 u라면 그 거리를 확정합니다.
4. u에서 나가는 모든 간선을 완화합니다.
5. 갱신된 누적 거리와 도착 정점을 힙에 넣습니다.

### 왜 비음수 조건이 필요한가

힙에서 꺼낸 미확정 정점 u가 가장 작은 후보 거리 $$d$$를 가졌다고 하겠습니다. 아직 확정하지 않은 다른 정점을 먼저 거치는 경로는 이미 $$d$$ 이상인 후보 거리에서 시작하고, 이후 더하는 간선도 0 이상입니다. 따라서 u에 더 작은 비용으로 돌아올 수 없습니다. 이 논리가 u의 거리를 확정하게 합니다.

음수 간선이 있으면 마지막 단계에서 비용이 줄 수 있으므로 이 증명이 깨집니다.

### 작은 계산 예

<figure>
  <a href="{{ "/assets/images/study/algorithms/supplementary/lecture-15-relaxation-example.svg" | relative_url }}"><img src="{{ "/assets/images/study/algorithms/supplementary/lecture-15-relaxation-example.svg" | relative_url }}" alt="A에서 B로 5, C로 2, C에서 B로 1, B에서 D로 3, C에서 D로 7인 방향 그래프" loading="lazy"></a>
  <figcaption>Supplementary diagram. A가 출발점입니다. 화살표 옆 숫자는 간선 하나의 비용이고, 아래 표의 숫자는 A에서부터의 누적 비용입니다.</figcaption>
</figure>

A에서 B로 바로 가면 비용이 5입니다. 그런데 먼저 꺼낸 C를 거치면 B까지 얼마가 들까요? 아래 표에서 **B가 아직 확정되지 않았는데도 거리값이 바뀌는 순간**을 찾아보세요.

| 확정 정점 | 완화 뒤 `dist[B]` | `dist[C]` | `dist[D]` |
|---|---:|---:|---:|
| A, 거리 0 | 5 | 2 | ∞ |
| C, 거리 2 | 3 | 2 | 9 |
| B, 거리 3 | 3 | 2 | 6 |
| D, 거리 6 | 3 | 2 | 6 |

최단 경로는 A에서 B까지 `A→C→B`로 비용 3, D까지 `A→C→B→D`로 비용 6입니다.

### 강의자료 p. 22 코드 교정

슬라이드 코드는 완화 뒤 힙에 `(w, v)`를 넣습니다. 그러나 p. 13의 선택 기준은 **출발점 s부터의 누적 거리**입니다. 따라서 우선순위는 간선 하나의 가중치 w가 아니라 갱신된 `dist[v]`여야 합니다.

<details markdown="block">
<summary markdown="span">Code Walkthrough: Dijkstra with cumulative-distance priorities</summary>

~~~python
import heapq


def dijkstra(graph, source):
    n = len(graph)
    dist = [float("inf")] * n
    prev = [-1] * n
    dist[source] = 0
    heap = [(0, source)]

    while heap:
        popped_dist, u = heapq.heappop(heap)
        if popped_dist != dist[u]:
            continue

        for v, weight in graph[u]:
            candidate = dist[u] + weight
            if candidate < dist[v]:
                dist[v] = candidate
                prev[v] = u
                heapq.heappush(heap, (candidate, v))

    return dist, prev
~~~

힙에 같은 정점의 오래된 후보가 남을 수 있습니다. `popped_dist != dist[u]`이면 그 항목은 최신 최단 거리 후보가 아니므로 건너뜁니다. 모든 `weight`가 0 이상이라는 전제가 필요합니다.

</details>

인접 리스트와 이진 최소 힙을 쓰면 시간은 $$O((V+E)\log V)$$입니다. 연결된 도달 가능 부분을 기준으로 흔히 $$O(E\log V)$$로 씁니다. 그래프 저장을 제외한 `dist`, `prev`, 힙의 보조 공간은 $$O(V+E)$$ 범위입니다.

## 3. 음수 간선이 Dijkstra를 깨뜨리는 예

간선을 `S→A=2`, `S→B=5`, `B→A=-4`로 두겠습니다. 음수 순환은 없습니다.

- Dijkstra는 먼저 A의 거리 2를 확정합니다.
- 다음에 B를 거리 5로 처리하면 `S→B→A`의 비용은 1입니다.
- 그러나 A를 이미 확정했다고 가정한 구현은 더 좋은 거리 1을 올바르게 반영하지 못합니다.

따라서 **음수 순환이 없다는 조건만으로 Dijkstra를 사용할 수 있는 것은 아닙니다.** 음수 간선 하나만 있어도 확정 논리가 실패할 수 있습니다.

<figure class="study-source-figure">
  <a href="/assets/pdfs/study/algorithms/lecture-15-single-source-shortest-path.pdf#page=24" target="_blank" rel="noopener"><img src="/assets/images/study/algorithms/source-figures/lecture-15-p24-negative-edges.png" alt="음수 간선이 있는 그래프와 음수 순환이 있는 그래프의 차이를 다룬 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 15, p. 24. 음수 간선과 음수 순환을 구분해 보세요. 음수 간선 하나만 있어도 Dijkstra가 먼저 확정한 거리가 나중에 줄 수 있습니다. 반면 출발점에서 도달 가능한 음수 순환을 거쳐 목적지까지 갈 수 있다면, 그 순환을 한 번 더 돌 때마다 비용이 줄어 최솟값 자체가 없습니다.</figcaption>
</figure>

## 4. Bellman–Ford: 모든 간선을 반복 완화한다

Bellman–Ford는 가까운 정점을 먼저 확정하지 않습니다. 강의자료 p. 26–27처럼 `dist[s]=0`, 나머지는 무한대로 두고 모든 간선에 완화를 적용합니다. 이 전체 순회를 $$V-1$$번 반복합니다.

정점이 V개이고 출발점에서 도달 가능한 음수 순환이 없다면 최단 경로 중 하나를 단순 경로로 고를 수 있습니다. 단순 경로는 정점을 반복하지 않으므로 간선이 최대 $$V-1$$개입니다. k번째 전체 순회가 끝나면 간선이 최대 k개인 최단 경로는 모두 반영되므로 $$V-1$$회면 충분합니다. 간선 순서에 따라 더 긴 경로가 한 순회에서 일찍 반영될 수 있지만, 이 상한은 변하지 않습니다.

앞의 음수 간선 예를 Bellman–Ford로 처리하면 `S→A=2`, `S→B=5`를 얻은 뒤 `B→A=-4`를 완화하여 A의 거리를 1로 고칩니다.

### 음수 순환 판정과 p. 27 부등호 교정

$$V-1$$회 뒤 모든 간선을 한 번 더 검사합니다. 출발점에서 도달 가능한 간선 $$(u,v,w)$$에 대해 다음 조건이 참이면 음수 순환이 있습니다.

$$
\operatorname{dist}[u]\ne\infty
\quad\text{and}\quad
\operatorname{dist}[u]+w<\operatorname{dist}[v]
$$

강의자료 p. 27의 마지막 줄은 `dist[v] < dist[u] + w`로 부등호 방향이 반대입니다. p. 37 코드는 `dist[u] + w < dist[v]`로 올바르게 적습니다. 추가 완화로 거리가 **더 작아지는지** 확인해야 합니다.

도달 불가능한 음수 순환은 출발점 s의 SSSP 결과를 무효화하지 않습니다. 그래서 `dist[u]`가 무한대가 아닌지도 함께 검사합니다.

### Bellman–Ford 복잡도

- 모든 간선 완화 한 회: $$O(E)$$
- 최대 $$V-1$$회와 추가 검사: $$O(VE)$$
- 거리와 이전 정점 배열: $$O(V)$$ 보조 공간
- 그래프의 edge list까지 포함한 저장 공간: $$O(V+E)$$

Dijkstra보다 느리지만 음수 간선을 처리하고, 도달 가능한 음수 순환을 검출할 수 있습니다.

## 5. 두 알고리즘 비교

| 기준 | Dijkstra | Bellman–Ford |
|---|---|---|
| 허용 가중치 | 0 이상 | 음수 간선 허용 |
| 음수 순환 | 입력 조건 밖 | 도달 가능하면 검출 |
| 핵심 선택 | 최소 누적 거리 후보 확정 | 모든 간선 반복 완화 |
| 대표 자료구조 | adjacency list, min-heap | edge list, distance array |
| 시간 | $$O((V+E)\log V)$$ | $$O(VE)$$ |

다음 [16강]({{ "/study/algorithms/lecture-16-topological-sorting/" | relative_url }})은 방향 비순환 그래프의 선후 관계를 다룹니다. DAG의 최단 경로는 위상 순서대로 간선을 한 번씩 완화하면 $$O(V+E)$$에도 풀 수 있지만, 이는 DAG라는 더 강한 입력 조건을 사용한 별도 방법입니다.

## 마지막 핵심 정리

- 완화는 `dist[u] + w`가 `dist[v]`보다 작을 때 거리와 이전 정점을 갱신합니다.
- Dijkstra의 힙 우선순위는 간선 가중치 w가 아니라 출발점부터의 누적 거리 `dist[v]`입니다.
- Dijkstra는 모든 간선 가중치가 0 이상일 때만 정점의 거리를 안전하게 확정합니다.
- Bellman–Ford는 모든 간선을 $$V-1$$번 완화하여 음수 간선을 처리합니다.
- 추가 완화가 가능하면 출발점에서 도달 가능한 음수 순환이 있습니다.
- 강의자료 p. 27의 음수 순환 검사 부등호는 p. 37 코드의 방향이 맞습니다.

## 복습 질문

<details markdown="block">
<summary markdown="span">1. 간선 완화는 어떤 값을 바꿉니까?</summary>

답변: `dist[u] + w < dist[v]`이면 v까지의 후보 거리를 `dist[u] + w`로 줄입니다. 경로 복원이 필요하면 `prev[v]`도 u로 바꿉니다. 조건이 거짓이면 아무 값도 바꾸지 않습니다.

</details>

<details markdown="block">
<summary markdown="span">2. Dijkstra는 왜 누적 거리를 힙에 넣어야 합니까?</summary>

답변: Dijkstra가 고르는 대상은 출발점에서 가장 가까운 미확정 정점입니다. 간선 하나의 가중치 w만 넣으면 출발점부터 이미 누적된 비용을 무시하므로 다른 정점을 잘못 먼저 확정할 수 있습니다.

</details>

<details markdown="block">
<summary markdown="span">3. Bellman–Ford는 왜 전체 간선을 V-1번 순회하면 충분합니까?</summary>

답변: 도달 가능한 음수 순환이 없으면 최단 경로 중 정점을 반복하지 않는 단순 경로가 있습니다. V개 정점을 지나는 단순 경로의 간선 수는 최대 $$V-1$$개이며, 각 전체 순회는 최단 경로에서 사용할 수 있는 간선 수를 적어도 하나씩 늘려 반영합니다.

</details>

<details markdown="block">
<summary markdown="span">4. 그래프 안의 모든 음수 순환이 SSSP 결과를 무효화합니까?</summary>

답변: 출발점에서 도달 가능한 음수 순환만 SSSP 결과를 무효화합니다. 도달할 수 없는 구성 요소의 음수 순환은 출발점에서 시작하는 경로에 포함될 수 없습니다.

</details>

## Lecture Transcript

[Read the lecture transcript]({{ '/assets/transcripts/study/algorithms/lecture-15-single-source-shortest-path.html' | relative_url }}){: target="_blank" rel="noopener"}

## Source Materials

- [Lecture 15 slides (PDF)](/assets/pdfs/study/algorithms/lecture-15-single-source-shortest-path.pdf)
