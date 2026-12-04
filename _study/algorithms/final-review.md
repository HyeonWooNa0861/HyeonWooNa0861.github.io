---
layout: default
date: 2026-12-01 22:59:01 +0900
last_modified_at: 2026-12-04 18:40:27 +0900
title: "Algorithms: Final Review"
course: "Algorithms"
topic: "Comprehensive Review from Graph Basics through NP-Completeness"
order: 91
major_topic: "Data Structures & Algorithms"
keywords:
  - "Graph Algorithms"
  - "Minimum Spanning Tree"
  - "Shortest Path"
  - "Topological Sorting"
  - "Traveling Salesman Problem"
  - "String Matching"
  - "NP-Completeness"
---

# Algorithms: Final Review

강의자료의 안내에 따라 기말 범위는 **Lecture 12 Graph Basics부터 Lecture 20 NP-Completeness까지**입니다. 알고리즘 이름보다, 문제를 보고 알맞은 도구를 고르는 과정을 중심으로 정리합니다.

> **핵심:** 입력의 방향·가중치·cycle 여부를 확인합니다. 원하는 출력이 연결, 최단 거리, 순서, 순회, 문자열 위치, 난이도 분류 중 무엇인지 정합니다. 알고리즘을 고른 뒤에는 성립 조건과 실패 조건도 함께 설명합니다.

[객관식과 서술형으로 구성한 Algorithms Final Quiz 풀기]({{ "/study/algorithms/final-quiz/" | relative_url }}){: .button-link }

## 범위와 자료 확인

| 범위 | 핵심 질문 | 도구 |
|---|---|---|
| Lecture 12 | 관계를 어떻게 저장하고 방문합니까? | Adjacency matrix/list, DFS, BFS |
| Lecture 13 | 두 원소가 같은 집합인지 반복 확인합니까? | Union-Find |
| Lecture 14 | 모든 정점을 가장 싼 총비용으로 연결합니까? | Kruskal, Prim |
| Lecture 15 | 한 출발지에서 각 정점까지 가장 싼 경로가 필요합니까? | Dijkstra, Bellman–Ford |
| Lecture 16 | 선행 조건을 지키는 순서가 필요합니까? | Kahn, DFS postorder |
| Lecture 17 | 모든 정점을 한 번씩 도는 최소 비용 순회를 찾습니까? | Backtracking, branch-and-bound |
| Lecture 18–19 | 긴 문자열에서 패턴 위치를 찾습니까? | KMP, Horspool, Boyer–Moore |
| Lecture 20 | 해결·검증·환원 가능성을 분류합니까? | P, NP, NP-hard, NP-complete |

복습 질문과 퀴즈는 강의 개념을 적용해 보는 연습문제이며, 공식 기출문제가 아닙니다.

## 1. Graph Basics: 문제를 그래프로 바꾸기

그래프는 정점 $$V$$와 간선 $$E$$로 관계를 표현합니다. 문제에서 방향, 가중치, 연결성부터 확인합니다.

**인접 행렬**은 두 정점의 연결 여부를 $$O(1)$$에 확인하지만 공간이 $$O(\lvert V\rvert^2)$$입니다. **인접 리스트**는 실제 간선만 저장하여 공간이 $$O(\lvert V\rvert+\lvert E\rvert)$$입니다. 인접 리스트에서 DFS와 BFS는 모두 $$O(\lvert V\rvert+\lvert E\rvert)$$입니다.

DFS는 한 경로를 깊게 탐색합니다. BFS는 시작점에서 간선 수가 같은 정점을 한 층씩 방문합니다. 비가중 그래프에서 BFS level은 최소 간선 수입니다. 간선 비용이 다르면 최소 비용을 뜻하지 않습니다.

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-12-graph-basics.pdf#page=29" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/lecture-12/bfs-levels.jpg" | relative_url }}" alt="시작 정점 0에서 정점 1, 2, 3을 level 1로 방문하고 정점 4를 level 2에서 방문하는 BFS 원본 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 12 PDF p. 29. 정점 `0`에서 시작해 점선의 Level 0, 1, 2를 위에서 아래로 읽습니다. 노란 번호는 queue에서 처음 발견되는 순서이며, level은 가중치 합이 아니라 최소 간선 수입니다.</figcaption>
</figure>

Lecture 12는 그래프를 **인접 행렬·인접 리스트로 표현하는 법**과 **DFS·BFS로 순회하는 법**을 함께 정리합니다. Lecture 13은 이 기초 위에서, 그래프의 연결 집합이 합쳐질 때 소속을 빠르게 관리하는 문제로 넘어갑니다.

## 2. Disjoint Sets: 연결 여부를 빠르게 갱신하기

Union-Find는 서로 겹치지 않는 집합을 forest로 관리합니다. `find(x)`는 집합의 root를 찾고, `union(x, y)`는 두 root가 다를 때 합칩니다.

Union by rank는 낮은 트리를 높은 트리 아래에 붙입니다. Path compression은 `find`가 지나간 정점을 root에 가깝게 연결합니다. 배열의 중간 parent 값은 집합 대표가 아닐 수 있으므로, 같은 집합 여부는 `find(x) == find(y)`로 확인합니다.

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-13-disjoint-sets.pdf#page=19" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/source-figures/lecture-13-p19-path-compression.jpg" | relative_url }}" alt="find-set 10이 10, 8, 5, 2, 1 경로를 찾은 뒤 방문한 정점을 root 1에 직접 연결하는 path compression 원본 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 13 PDF p. 19. 왼쪽에서 `10 → 8 → 5 → 2 → 1`로 root를 찾고, 오른쪽에서 그 경로의 정점이 root `1`을 직접 가리키는 변화를 읽습니다. 원문 재귀 코드의 반환값 보완은 Lecture 13 해설을 따릅니다.</figcaption>
</figure>

이 자료구조는 다음 강의의 Kruskal을 준비합니다. 간선의 두 끝점이 이미 같은 집합이면 그 간선을 더할 때 cycle이 생기고, 서로 다른 집합이면 선택한 뒤 두 집합을 합칠 수 있습니다.

## 3. MST: 전체 연결 비용을 줄이기

Minimum Spanning Tree는 연결된 무방향 가중 그래프에서 모든 정점을 잇고, cycle이 없으며, 선택한 간선 가중치 합이 최소인 트리입니다. **두 정점 사이의 최단 경로 문제와 다릅니다.**

- **Kruskal:** 간선을 가중치순으로 봅니다. 양 끝이 다른 집합일 때만 선택하고 `union`합니다.
- **Prim:** 현재 트리와 바깥 정점을 잇는 간선 중 가장 싼 간선을 고릅니다.

Kruskal은 간선 정렬과 Union-Find가 중심입니다. Prim은 priority queue와 방문 집합이 중심입니다. 두 방법 모두 cut을 가로지르는 안전한 최소 간선을 고릅니다.

<figure class="study-source-figure">
  <a href="/assets/pdfs/study/algorithms/lecture-14-minimum-spanning-tree.pdf#page=15" target="_blank" rel="noopener"><img src="/assets/images/study/algorithms/source-figures/lecture-14-p15-kruskal.png" alt="가중치가 표시된 두 그래프에서 Kruskal의 간선 선택을 비교하는 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 14, p. 15. 가중치 5인 간선의 양 끝점을 먼저 찾습니다. Kruskal은 출발점까지의 거리가 아니라 간선 자체의 비용을 비교합니다. 싼 간선이라도 양 끝이 이미 연결돼 있으면 건너뜁니다.</figcaption>
</figure>

다음 최단 경로도 가중 그래프를 다루지만 목표가 다릅니다. MST는 모든 정점을 잇는 **전체 간선 비용**, 최단 경로는 한 출발지에서 각 목적지까지 가는 **경로 비용**을 줄입니다.

## 4. Shortest Path: 경로 비용을 줄이기

Relaxation은 $$u$$까지의 거리와 간선 $$(u,v)$$ 비용으로 $$v$$의 기록을 개선합니다.

$$
d[v] \leftarrow \min(d[v], d[u]+w(u,v))
$$

- **Dijkstra:** 모든 간선 가중치가 0 이상일 때 사용합니다. 아직 확정하지 않은 정점 중 거리가 가장 작은 정점을 확정합니다.
- **Bellman–Ford:** 음수 간선을 허용합니다. 모든 간선을 $$\lvert V\rvert-1$$번 완화하고, 한 번 더 완화하여 도달 가능한 음수 cycle을 검사합니다.

<figure class="study-source-figure">
  <a href="/assets/pdfs/study/algorithms/lecture-15-single-source-shortest-path.pdf#page=24" target="_blank" rel="noopener"><img src="/assets/images/study/algorithms/source-figures/lecture-15-p24-negative-edges.png" alt="음수 간선이 있는 그래프와 음수 순환이 있는 그래프의 차이를 다룬 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 15, p. 24. 음수 간선과 음수 순환을 구분해 보세요. 음수 간선 하나만 있어도 Dijkstra가 먼저 확정한 거리가 나중에 줄 수 있습니다. 반면 출발점에서 도달 가능한 음수 순환을 거쳐 목적지까지 갈 수 있다면, 그 순환을 한 번 더 돌 때마다 비용이 줄어 최솟값 자체가 없습니다.</figcaption>
</figure>

MST는 선택한 **전체 간선 합**을 줄입니다. 최단 경로는 출발지에서 목적지까지의 **경로 합**을 줄입니다.

그다음 위상 정렬에서는 비용을 줄이는 대신, directed edge가 뜻하는 선후 관계를 지키는 순서를 찾습니다.

## 5. Topological Sorting: 의존 관계를 순서로 바꾸기

간선 $$u\to v$$가 “$$u$$를 먼저 해야 $$v$$를 할 수 있다”는 뜻이면, 모든 선후 관계를 지키는 순서를 찾습니다. 위상 정렬은 DAG에서만 가능합니다.

- **Kahn:** indegree가 0인 정점을 꺼내고 나가는 간선을 제거합니다.
- **DFS postorder:** 후속 정점을 모두 처리한 뒤 현재 정점을 stack에 넣고 순서를 뒤집습니다.

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-16-topological-sorting.pdf#page=20" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/lecture-16/p20-kahn-example.jpg" | relative_url }}" alt="라면 조리 작업 DAG에서 진입 차수가 0인 작업을 제거하며 초록색 정렬 리스트를 늘리는 Kahn 알고리즘 원본 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 16 PDF p. 20. 화살표를 따라 네 패널을 읽고, 각 단계에서 선행 작업이 모두 끝난 정점을 아래 초록색 정렬 리스트의 오른쪽에 붙입니다. 동시에 가능한 작업이 여럿이면 다른 유효한 순서도 생깁니다.</figcaption>
</figure>

Kahn이 $$\lvert V\rvert$$개보다 적게 출력하면 cycle이 있습니다. indegree 0인 정점이 여러 개라면 가능한 순서가 여러 개일 수 있습니다.

위상 정렬이 DAG의 선후 제약을 만족하는 순서를 만든다면, 다음 TSP는 가능한 방문 순서가 매우 많은 상황에서 최소 비용 순회를 찾아야 합니다.

## 6. TSP: 후보를 체계적으로 줄이기

TSP는 모든 정점을 정확히 한 번씩 방문하고 출발점으로 돌아오는 최소 비용 순회를 찾습니다. 출발점을 고정해도 후보가 $$(n-1)!$$개입니다.

- **Backtracking:** 도시를 하나씩 붙여 보다가 완성할 수 없는 경로는 되돌아갑니다. 남은 간선 비용이 모두 0 이상이면, 현재 비용만으로도 이미 최선의 순회보다 비싼 경로는 버릴 수 있습니다.
- **Branch-and-bound:** 현재 비용에 앞으로 반드시 들 최소 비용의 lower bound를 더해 더 일찍 중단합니다.

Lower bound는 실제 가능한 최소 완성 비용을 넘지 않아야 합니다. 너무 크면 최적해가 있는 가지를 잘못 제거합니다. 가지치기는 실제 탐색량을 줄이지만 최악의 factorial 성장을 없애지는 않습니다.

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-17-traveling-salesman-problem.pdf#page=30" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/lecture-17/p30-lower-bound.jpg" | relative_url }}" alt="다섯 정점의 최소 출발 간선 비용으로 root lower bound 33을 만들고 첫 방문 정점별 하한을 계산하는 TSP branch-and-bound 원본 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 17 PDF p. 30. 오른쪽 위에서 각 정점의 최소 출발 비용 `10, 10, 7, 3, 3`을 합쳐 root 하한 `33`을 만듭니다. 아래 가지는 첫 간선을 고정한 비용과 아직 고정되지 않은 최소 비용을 더해 비교합니다.</figcaption>
</figure>

TSP를 끝으로 그래프 문제에서 문자열 검색으로 주제가 전환됩니다. TSP의 state-space tree와 가지치기는 완전탐색 후보를 줄이는 마지막 그래프 사례입니다.

## 7. String Matching: 확인한 비교를 재사용하기

문서 길이를 $$n$$, 패턴 길이를 $$m$$이라고 하겠습니다.

**KMP**는 왼쪽부터 비교합니다. 실패하면 LPS(Longest Proper Prefix which is also Suffix)를 이용해 패턴만 옮깁니다. 문서 포인터를 뒤로 돌리지 않아 전처리와 탐색을 합해 $$O(n+m)$$입니다.

<figure class="study-source-figure">
  <a href="/assets/pdfs/study/algorithms/lecture-18-string-matching-01.pdf#page=21" target="_blank" rel="noopener"><img src="/assets/images/study/algorithms/source-figures/lecture-18-p21-failure-function.png" alt="같은 패턴에 대한 LPS 값과 불일치 위치에서 읽는 실패 함수 값을 비교한 표" loading="lazy"></a>
  <figcaption>Lecture 18, p. 21. 패턴의 같은 글자를 기준으로 두 행을 비교합니다. LPS는 그 글자까지 맞았을 때 남길 수 있는 길이입니다. 이 강의의 실패 함수 표는 그 글자에서 틀렸을 때 쓰므로, 바로 앞 글자까지의 LPS를 읽습니다.</figcaption>
</figure>

**Horspool**은 현재 구간의 오른쪽 끝 글자를 보고 jump table만큼 이동합니다. **Boyer–Moore**는 bad character rule과 good suffix rule을 함께 사용하고 더 큰 안전한 이동 폭을 택합니다.

<figure class="study-source-figure">
  <a href="/assets/pdfs/study/algorithms/lecture-19-string-matching-02.pdf#page=13" target="_blank" rel="noopener"><img src="/assets/images/study/algorithms/source-figures/lecture-19-p13-horspool-jump.png" alt="Horspool의 패턴별 문자 이동 표를 만드는 예시" loading="lazy"></a>
  <figcaption>Lecture 19, p. 13. 패턴 ‘rational’에서 마지막 글자 바로 왼쪽의 ‘a’를 찾습니다. 창의 오른쪽 끝에서 ‘a’를 만났다면 한 칸만 옮겨도 두 글자가 다시 정렬됩니다. 앞쪽에도 ‘a’가 있지만, 그 위치까지 한꺼번에 건너뛰면 가능한 일치를 놓칠 수 있습니다.</figcaption>
</figure>

공통 원리는 실패에서 얻은 정보를 다음 위치에 재사용하는 것입니다. KMP는 prefix·suffix를 이용해 왼쪽 비교 흐름을 유지합니다. Boyer–Moore 계열은 패턴 오른쪽부터 비교해 큰 이동을 노립니다.

KMP와 Horspool·Boyer–Moore는 같은 문자열 검색 문제를 서로 다른 방식으로 푸는 별도 접근입니다. 어느 한 방법이 다른 방법을 직접 이어서 발전시킨 것이라기보다, 이미 확인한 비교를 다시 하지 않도록 각기 다른 정보를 활용합니다. 구체적인 알고리즘을 모두 살펴본 뒤에는 다음 강의에서 문제 자체의 해결·검증 난이도를 분류합니다.

## 8. NP-Completeness: 해결과 검증을 구분하기

이 단원은 상세 증명 암기보다 **문제 분류의 큰 그림**이 우선입니다. 강의 마무리에서도 시험은 이 세계관 소개를 이해하는 정도로 안내했습니다. 아래 환원 예시는 개념이 어떻게 연결되는지 보는 보충 사례이며, 복잡한 증명 절차를 재현하는 것을 핵심 목표로 두지 않습니다.

- **P:** 다항 시간에 해결할 수 있는 결정 문제입니다.
- **NP:** 주어진 인증서를 다항 시간에 검증할 수 있습니다.
- **NP-hard:** 모든 NP 문제가 다항 시간 환원될 만큼 어렵습니다. NP에 속할 필요는 없습니다.
- **NP-complete:** NP에 속하면서 NP-hard입니다.

<figure class="study-source-figure">
  <a href="/assets/pdfs/study/algorithms/lecture-20-np-completeness.pdf#page=25" target="_blank" rel="noopener"><img src="/assets/images/study/algorithms/source-figures/lecture-20-p25-np-complete.png" alt="NP와 NP-hard의 공통 영역으로 NP-complete를 표시한 도식" loading="lazy"></a>
  <figcaption>Lecture 20, p. 25. 두 조건이 겹치는 곳을 보세요. 답의 후보를 다항 시간에 검사할 수 있어야 하고(NP), 모든 NP 문제가 그 문제로 다항 시간에 환원되어야 합니다(NP-hard). 이 그림은 P와 NP가 다르다는 증명이 아닙니다.</figcaption>
</figure>

Polynomial-time reduction은 한 문제를 다른 문제의 입력으로 효율적으로 바꾸어 **어려움의 관계**를 비교하는 도구입니다. 새 문제 $$B$$의 어려움을 보이는 상세 절차에서는 알려진 NP-hard 문제 $$A$$를 $$A\le_p B$$ 방향으로 변환하고, NP-complete까지 주장하려면 $$B\in NP$$도 확인합니다.

Hamiltonian Cycle을 TSP 결정 문제로 바꿀 때 원래 간선 비용을 1, 없는 간선 비용을 2로 두고 $$K=n$$으로 둡니다. 비용 $$n$$ 이하인 TSP 순회와 원래 그래프의 Hamiltonian cycle이 서로 동치입니다.

## 마지막 핵심 정리: 문제 표현으로 도구 고르기

| 문제 표현 | 도구 | 확인할 조건 |
|---|---|---|
| 연결된 정점을 모두 찾기 | DFS/BFS | 방향, 방문 표시 |
| 간선 추가 중 두 정점의 연결 확인 | Union-Find | root 비교 |
| 모든 지점을 최소 총비용으로 연결 | MST | 무방향·연결 그래프 |
| 한 지점에서 모든 곳의 최소 비용 | Dijkstra/Bellman–Ford | 음수 간선 여부 |
| 선행 조건을 지키는 순서 | Topological sort | DAG 여부 |
| 모든 도시를 한 번씩 도는 최소 순회 | TSP search | lower bound 안전성 |
| 긴 문서의 패턴 검색 | KMP/Boyer–Moore 계열 | 패턴과 alphabet 특성 |
| 새 결정 문제의 난이도 증명 | Verification + reduction | 환원 방향과 동치 |

## 마지막 점검

1. BFS와 Dijkstra는 모두 가까운 곳부터 보는데 가중치 조건이 왜 다릅니까?
2. Kruskal에서 Union-Find가 cycle을 어떻게 막습니까?
3. Dijkstra에서 음수 간선이 있으면 확정한 거리가 왜 깨질 수 있습니까?
4. 위상 정렬 결과가 없는 것과 여러 개인 것을 어떻게 구분합니까?
5. Branch-and-bound의 lower bound가 갖춰야 할 조건은 무엇입니까?
6. KMP의 LPS와 Boyer–Moore의 good suffix는 어떤 정보를 재사용합니까?
7. P, NP, NP-hard, NP-complete는 각각 해결·검증·난이도를 어떤 기준으로 구분합니까?

<details markdown="block">
<summary markdown="span">정답과 해설</summary>

1. BFS는 모든 간선을 같은 비용 1로 보고 level을 늘리므로 비가중 그래프의 최소 간선 수를 찾습니다. Dijkstra는 서로 다른 비음수 가중치의 누적합을 비교하므로 priority queue에서 현재 거리가 가장 작은 정점을 확정합니다.
2. Kruskal은 간선 $$(u,v)$$를 보기 전에 `find(u)`와 `find(v)`를 비교합니다. 두 root가 같으면 이미 경로가 있어 새 간선이 cycle을 만들므로 버리고, 다르면 간선을 고른 뒤 두 집합을 합칩니다.
3. 음수 간선은 나중에 방문한 정점에서 이미 확정한 정점으로 더 싼 경로를 만들 수 있습니다. Dijkstra는 확정한 거리를 다시 낮추지 않는다는 전제가 깨지므로 사용할 수 없습니다.
4. Kahn이 정점을 $$\lvert V\rvert$$개보다 적게 출력하거나 DFS가 현재 재귀 경로로 돌아가는 간선을 찾으면 cycle 때문에 순서가 없습니다. 처리 시점에 indegree 0인 정점이 둘 이상이면 그중 어느 것을 먼저 골라도 되므로 여러 유효 순서가 생길 수 있습니다.
5. Lower bound는 어떤 실제 완성 순회의 비용보다 크지 않은 낙관적 하한이어야 합니다. 하한이 현재 최선 비용 이상인 가지는 더 좋아질 수 없으므로 버릴 수 있지만, 실제 최소 완성 비용보다 크게 잡으면 최적해를 잘못 제거할 수 있습니다.
6. KMP의 LPS는 이미 맞은 패턴 접두부 안에서 접두사와 접미사가 겹치는 길이를 재사용합니다. Good suffix는 오른쪽에서 이미 맞은 접미사의 다른 출현 위치나 패턴 접두사와의 일치를 재사용합니다. 둘 다 성공한 비교를 보존하지만 이동 기준과 비교 방향이 다릅니다.
7. P는 결정 문제를 다항 시간에 해결할 수 있는 집합이고, NP는 주어진 인증서를 다항 시간에 검증할 수 있는 집합입니다. NP-hard는 모든 NP 문제에서 다항 시간 환원이 가능할 만큼 어렵다는 관계이며 NP 소속을 요구하지 않습니다. NP-complete는 NP이면서 NP-hard인 결정 문제입니다.

</details>

[Algorithms Final Quiz에서 직접 답하기]({{ "/study/algorithms/final-quiz/" | relative_url }})

## Source Materials

- Lecture 12: [Graph Basics study note]({{ "/study/algorithms/lecture-12-graph-basics/" | relative_url }}) · [published lecture PDF]({{ "/assets/pdfs/study/algorithms/lecture-12-graph-basics.pdf" | relative_url }})
- Lecture 13: [Disjoint Sets study note]({{ "/study/algorithms/lecture-13-disjoint-sets/" | relative_url }}) · [published lecture PDF]({{ "/assets/pdfs/study/algorithms/lecture-13-disjoint-sets.pdf" | relative_url }})
- Lecture 14: [Lecture PDF](/assets/pdfs/study/algorithms/lecture-14-minimum-spanning-tree.pdf) · [Minimum Spanning Tree study note]({{ "/study/algorithms/lecture-14-minimum-spanning-tree/" | relative_url }}) · [official eCampus lecture page](https://ecampus.kookmin.ac.kr/mod/xncommons/viewer.php?id=1994505){: target="_blank" rel="noopener"} (로그인 필요)
- Lecture 15: [Lecture PDF](/assets/pdfs/study/algorithms/lecture-15-single-source-shortest-path.pdf) · [Single-Source Shortest Path study note]({{ "/study/algorithms/lecture-15-single-source-shortest-path/" | relative_url }}) · [official eCampus lecture page](https://ecampus.kookmin.ac.kr/mod/xncommons/viewer.php?id=1996148){: target="_blank" rel="noopener"} (로그인 필요)
- Lecture 16: [Topological Sorting study note]({{ "/study/algorithms/lecture-16-topological-sorting/" | relative_url }}) · [published lecture PDF]({{ "/assets/pdfs/study/algorithms/lecture-16-topological-sorting.pdf" | relative_url }})
- Lecture 17: [Traveling Salesman Problem study note]({{ "/study/algorithms/lecture-17-traveling-salesman-problem/" | relative_url }}) · [published lecture PDF]({{ "/assets/pdfs/study/algorithms/lecture-17-traveling-salesman-problem.pdf" | relative_url }})
- Lecture 18: [Lecture PDF](/assets/pdfs/study/algorithms/lecture-18-string-matching-01.pdf) · [String Matching I study note]({{ "/study/algorithms/lecture-18-string-matching-01/" | relative_url }}) · [official eCampus slides](https://ecampus.kookmin.ac.kr/mod/ubfile/view.php?id=2007542){: target="_blank" rel="noopener"} (로그인 필요)
- Lecture 19: [Lecture PDF](/assets/pdfs/study/algorithms/lecture-19-string-matching-02.pdf) · [String Matching II study note]({{ "/study/algorithms/lecture-19-string-matching-02/" | relative_url }}) · [official eCampus slides](https://ecampus.kookmin.ac.kr/mod/ubfile/view.php?id=2009381){: target="_blank" rel="noopener"} (로그인 필요)
- Lecture 20: [Lecture PDF](/assets/pdfs/study/algorithms/lecture-20-np-completeness.pdf) · [NP-Completeness · official eCampus slides](https://ecampus.kookmin.ac.kr/mod/ubfile/view.php?id=2011551){: target="_blank" rel="noopener"} (로그인 필요)
