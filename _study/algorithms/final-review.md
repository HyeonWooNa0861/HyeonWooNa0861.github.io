---
layout: default
date: 2026-12-01 22:59:01 +0900
last_modified_at: 2026-12-05 20:51:08 +0900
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

[Final Quiz · Set 1]({{ "/study/algorithms/final-quiz/" | relative_url }}){: .button-link }
[Final Quiz · Set 2]({{ "/study/algorithms/final-quiz-2/" | relative_url }}){: .button-link }

## 범위와 자료 확인

| 범위 | 핵심 질문 | 도구 |
|---|---|---|
| [Lecture 12](#1-graph-basics-문제를-그래프로-바꾸기) | 관계를 어떻게 저장하고 방문합니까? | Adjacency matrix/list, DFS, BFS |
| [Lecture 13](#2-disjoint-sets-연결-여부를-빠르게-갱신하기) | 두 원소가 같은 집합인지 반복 확인합니까? | Union-Find |
| [Lecture 14](#3-mst-전체-연결-비용을-줄이기) | 모든 정점을 가장 싼 총비용으로 연결합니까? | Kruskal, Prim |
| [Lecture 15](#4-shortest-path-경로-비용을-줄이기) | 한 출발지에서 각 정점까지 가장 싼 경로가 필요합니까? | Dijkstra, Bellman–Ford |
| [Lecture 16](#5-topological-sorting-의존-관계를-순서로-바꾸기) | 선행 조건을 지키는 순서가 필요합니까? | Kahn, DFS postorder |
| [Lecture 17](#6-tsp-후보를-체계적으로-줄이기) | 모든 정점을 한 번씩 도는 최소 비용 순회를 찾습니까? | Backtracking, branch-and-bound |
| [Lecture 18–19](#7-string-matching-확인한-비교를-재사용하기) | 긴 문자열에서 패턴 위치를 찾습니까? | Naive, KMP, Horspool, Boyer–Moore |
| [Lecture 20](#8-np-completeness-해결과-검증을-구분하기) | 해결·검증·환원 가능성을 분류합니까? | P, NP, NP-hard, NP-complete |

## 1. Graph Basics: 문제를 그래프로 바꾸기

그래프는 정점 $$V$$와 간선 $$E$$로 관계를 표현합니다. 문제에서 방향, 가중치, 연결성부터 확인합니다.

### 그래프 표현: 행렬과 리스트

**인접 행렬**은 두 정점의 연결 여부를 $$O(1)$$에 확인하지만 공간이 $$O(\lvert V\rvert^2)$$입니다. 행은 출발 정점, 열은 도착 정점으로 읽습니다.

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-12-graph-basics.pdf#page=15" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/lecture-12/adjacency-matrix.jpg" | relative_url }}" alt="여섯 정점 그래프와 그 연결을 0과 1로 옮긴 인접 행렬 원본 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 12 PDF p. 15. 정점 <code>0</code>은 <code>1, 2, 3, 5</code>와 연결되므로 0행의 해당 열이 <code>1</code>입니다. 무방향 그래프라 행렬은 대칭입니다.</figcaption>
</figure>

**인접 리스트**는 실제 간선만 저장하여 공간이 $$O(\lvert V\rvert+\lvert E\rvert)$$입니다. 가중 그래프에서는 각 항목에 이웃과 가중치를 함께 둡니다.

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-12-graph-basics.pdf#page=20" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/lecture-12/weighted-adjacency-list.jpg" | relative_url }}" alt="가중치 무방향 그래프를 이웃 정점과 가중치 쌍의 인접 리스트로 옮긴 원본 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 12 PDF p. 20. 정점 <code>4</code>의 리스트 <code>(2, 5), (5, 1)</code>은 간선 <code>4—2</code>의 비용이 5, <code>4—5</code>의 비용이 1임을 뜻합니다. 무방향 간선은 양쪽 리스트에 나타납니다.</figcaption>
</figure>

### DFS: 한 갈래를 끝까지 탐색하기

DFS는 아직 방문하지 않은 이웃을 따라 깊게 내려가고, 막히면 직전 정점으로 되돌아갑니다. 재귀 call stack이나 명시적 stack을 사용합니다.

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-12-graph-basics.pdf#page=25" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/lecture-12/dfs-traversal.jpg" | relative_url }}" alt="정점 0에서 시작해 한 갈래를 깊게 방문하고 되돌아오는 DFS 원본 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 12 PDF p. 25. 노란 진행 화살표를 따르면 <code>0, 1, 4, 2</code>까지 내려갑니다. <code>2</code>에서 막히면 빨간 화살표로 <code>4</code>에 돌아와 <code>3</code>을 방문하므로 최초 방문 순서는 <code>0, 1, 4, 2, 3</code>입니다.</figcaption>
</figure>

### BFS: 같은 거리를 층별로 탐색하기

BFS는 queue에 먼저 들어온 정점을 먼저 처리합니다. 시작점에서 간선 수가 같은 정점을 한 층씩 방문합니다. 비가중 그래프에서 BFS level은 최소 간선 수이지만, 간선 비용이 다르면 최소 비용을 뜻하지 않습니다.

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-12-graph-basics.pdf#page=29" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/lecture-12/bfs-levels.jpg" | relative_url }}" alt="시작 정점 0에서 정점 1, 2, 3을 level 1로 방문하고 정점 4를 level 2에서 방문하는 BFS 원본 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 12 PDF p. 29. <code>0</code>을 처리하며 <code>1, 2, 3</code>을 queue에 넣고, <code>1</code>을 처리할 때 <code>4</code>를 처음 발견해 뒤에 넣습니다. FIFO이므로 남은 level 1의 <code>2, 3</code>을 먼저 처리한 뒤 <code>4</code>를 처리합니다.</figcaption>
</figure>

인접 리스트에서 DFS와 BFS는 각 정점과 간선을 상수 번 확인하므로 모두 $$O(\lvert V\rvert+\lvert E\rvert)$$입니다. 방문 순서는 달라도 한 시작점에서 도달 가능한 정점 집합은 같습니다.

Lecture 12는 그래프를 **인접 행렬·인접 리스트로 표현하는 법**과 **DFS·BFS로 순회하는 법**을 함께 정리합니다. Lecture 13은 이 기초 위에서, 그래프의 연결 집합이 합쳐질 때 소속을 빠르게 관리하는 문제로 넘어갑니다.

## 2. Disjoint Sets: 연결 여부를 빠르게 갱신하기

Union-Find는 서로 겹치지 않는 집합을 forest로 관리합니다. `make-set(x)`는 원소 하나짜리 집합을 만들고, `find(x)`는 root인 대표를 찾으며, `union(x, y)`는 두 root가 다를 때 합칩니다.

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-13-disjoint-sets.pdf#page=8" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/source-figures/lecture-13-p08-operations.jpg" | relative_url }}" alt="서로소 집합 A, B, C와 make-set, find-set, union 연산을 설명하는 원본 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 13 PDF p. 8. <code>make-set(u)</code>로 원소를 독립 집합에 두고, <code>find-set(u)</code>로 대표를 얻습니다. <code>union(u, v)</code>는 두 대표가 다를 때 A와 B처럼 분리된 두 집합을 하나로 합칩니다.</figcaption>
</figure>

### Union by rank: 낮은 트리를 높은 트리 아래에 붙이기

Union by rank는 낮은 트리를 높은 트리 아래에 붙입니다. 높이가 같을 때만 새 root의 rank를 1 올립니다.

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-13-disjoint-sets.pdf#page=16" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/source-figures/lecture-13-p16-rank-attachment.jpg" | relative_url }}" alt="높이가 다른 두 트리를 어느 방향으로 합치는지 비교하는 union by rank 원본 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 13 PDF p. 16. Root <code>1</code>의 높이는 1, root <code>2</code>의 높이는 2입니다. <code>1</code>을 <code>2</code> 아래에 붙이면 높이 2를 유지하지만, 반대로 붙이면 <code>8—5—2—1</code> 경로가 생겨 높이가 3이 됩니다.</figcaption>
</figure>

### Path compression: 찾은 경로를 root로 단축하기

Path compression은 `find`가 지나간 정점을 root에 직접 연결합니다. 배열의 중간 parent 값은 대표가 아닐 수 있으므로 같은 집합 여부는 `find(x) == find(y)`로 확인합니다.

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-13-disjoint-sets.pdf#page=19" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/source-figures/lecture-13-p19-path-compression.jpg" | relative_url }}" alt="find-set 10이 10, 8, 5, 2, 1 경로를 찾은 뒤 방문한 정점을 root 1에 직접 연결하는 path compression 원본 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 13 PDF p. 19. 첫 <code>find(10)</code>은 <code>10, 8, 5, 2, 1</code>을 따라갑니다. 끝난 뒤 방문한 <code>10, 8, 5, 2</code>가 root <code>1</code>을 가리켜 다음 <code>find(10)</code>은 한 간선만 확인합니다. 방문하지 않은 <code>7</code>은 그대로 <code>2</code>를 가리킵니다.</figcaption>
</figure>

이 자료구조는 다음 강의의 Kruskal을 준비합니다. 간선의 두 끝점이 이미 같은 집합이면 그 간선을 더할 때 cycle이 생기고, 서로 다른 집합이면 선택한 뒤 두 집합을 합칠 수 있습니다.

## 3. MST: 전체 연결 비용을 줄이기

Minimum Spanning Tree는 연결된 무방향 가중 그래프에서 모든 정점을 잇고, cycle이 없으며, 선택한 간선 가중치 합이 최소인 트리입니다. **두 정점 사이의 최단 경로 문제와 다릅니다.**

### Kruskal: 전체 간선을 싼 순서로 검사

Kruskal은 간선을 가중치순으로 봅니다. 양 끝이 다른 집합일 때만 선택하고 `union`합니다. 간선 정렬과 Union-Find가 핵심이며, 같은 집합을 잇는 간선은 cycle을 만들므로 버립니다.

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-14-minimum-spanning-tree.pdf#page=21" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/source-figures/final-review-lecture-14-p21-kruskal.png" | relative_url }}" alt="가중치가 작은 간선을 차례로 고르고 cycle을 만드는 간선을 제외하는 Kruskal 실행 과정" loading="lazy"></a>
  <figcaption>Lecture 14 PDF p. 21. 가중치 5, 7인 간선부터 초록색으로 누적합니다. 가중치 10인 간선처럼 두 끝점이 이미 연결된 경우 빨간 cycle 단계에서 제외하고, 일곱 정점을 잇는 간선 여섯 개를 고르면 멈춥니다.</figcaption>
</figure>

### Prim: 현재 트리의 경계에서 확장

Prim은 현재 트리와 바깥 정점을 잇는 간선 중 가장 싼 간선을 고릅니다. Priority queue는 현재 경계의 후보 비용을 관리하며, 새 정점이 들어올 때 인접한 후보를 갱신합니다.

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-14-minimum-spanning-tree.pdf#page=34" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/source-figures/final-review-lecture-14-p34-prim.png" | relative_url }}" alt="시작 정점 0에서 현재 트리의 경계를 넓히며 후보 비용을 갱신하는 Prim 실행 과정" loading="lazy"></a>
  <figcaption>Lecture 14 PDF p. 34. 초록색 정점이 현재 MST입니다. 새 정점을 넣으면 바깥 정점의 후보 비용이 10에서 5처럼 줄고, 그중 가장 작은 후보를 다음 정점으로 고릅니다. 그래프 전체를 보는 Kruskal과 선택 범위가 다릅니다.</figcaption>
</figure>

두 방법 모두 cut을 가로지르는 안전한 최소 간선을 고릅니다. 선택 순서는 달라도 유효한 MST라면 총가중치는 같습니다.

다음 최단 경로도 가중 그래프를 다루지만 목표가 다릅니다. MST는 모든 정점을 잇는 **전체 간선 비용**, 최단 경로는 한 출발지에서 각 목적지까지 가는 **경로 비용**을 줄입니다.

## 4. Shortest Path: 경로 비용을 줄이기

Relaxation은 $$u$$까지의 거리와 간선 $$(u,v)$$ 비용으로 $$v$$의 기록을 개선합니다.

$$
d[v] \leftarrow \min(d[v], d[u]+w(u,v))
$$

### Dijkstra: 최소 누적 거리를 확정

Dijkstra는 모든 간선 가중치가 0 이상일 때 사용합니다. 아직 확정하지 않은 정점 중 출발점부터의 누적 거리가 가장 작은 정점을 확정하고, 그 정점에서 나가는 간선을 완화합니다.

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-15-single-source-shortest-path.pdf#page=21" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/source-figures/final-review-lecture-15-p21-dijkstra.png" | relative_url }}" alt="출발점 s에서 최소 누적 거리를 가진 정점을 확정하며 최단 경로 트리를 완성하는 Dijkstra 실행 과정" loading="lazy"></a>
  <figcaption>Lecture 15 PDF p. 21. 초록색 숫자는 출발점 <code>s</code>부터의 누적 거리입니다. 거리 12인 정점에서 가중치 4인 간선을 따르면 후보 거리는 16이 됩니다. 가장 작은 미확정 거리를 차례로 확정해 마지막 패널의 초록색 shortest-path tree를 만듭니다.</figcaption>
</figure>

음수 간선이 있으면 나중 경로가 이미 확정한 거리를 더 줄일 수 있어 이 논리가 깨집니다.

### Bellman–Ford: 모든 간선을 반복 완화

Bellman–Ford는 음수 간선을 허용합니다. 가까운 정점을 확정하지 않고 모든 간선을 $$\lvert V\rvert-1$$번 완화합니다. 이후 한 번 더 완화할 수 있으면 출발점에서 도달 가능한 음수 cycle이 있습니다.

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-15-single-source-shortest-path.pdf#page=36" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/source-figures/final-review-lecture-15-p36-bellman-ford.png" | relative_url }}" alt="간선을 반복 완화하여 음수 간선을 포함한 최단 거리를 갱신하는 Bellman-Ford 실행 과정" loading="lazy"></a>
  <figcaption>Lecture 15 PDF p. 36. 아래 패널은 간선을 차례로 완화하며 거리 값을 줄입니다. 거리 10에서 가중치 -7인 간선을 완화하면 다음 후보는 3입니다. 한 정점을 확정하는 Dijkstra와 달리 전체 간선 순회를 반복합니다.</figcaption>
</figure>

MST는 선택한 **전체 간선 합**을 줄입니다. 최단 경로는 출발지에서 목적지까지의 **경로 합**을 줄입니다.

그다음 위상 정렬에서는 비용을 줄이는 대신, directed edge가 뜻하는 선후 관계를 지키는 순서를 찾습니다.

## 5. Topological Sorting: 의존 관계를 순서로 바꾸기

간선 $$u\to v$$가 “$$u$$를 먼저 해야 $$v$$를 할 수 있다”는 뜻이면, 모든 선후 관계를 지키는 순서를 찾습니다. 위상 정렬은 DAG에서만 가능합니다.

### Kahn: 지금 시작할 수 있는 일을 고릅니다

아직 남아 있는 선행 작업이 없는 정점(진입 차수 0)을 꺼내 결과에 넣습니다. 그 정점에서 나가는 간선을 지우면 다음 작업을 시작할 수 있습니다.

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-16-topological-sorting.pdf#page=20" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/lecture-16/p20-kahn-example.jpg" | relative_url }}" alt="라면 조리 작업 DAG에서 진입 차수가 0인 작업을 제거하며 초록색 정렬 리스트를 늘리는 Kahn 알고리즘 원본 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 16 PDF p. 20. 화살표를 따라 네 패널을 읽고, 각 단계에서 선행 작업이 모두 끝난 정점을 아래 초록색 정렬 리스트의 오른쪽에 붙입니다. 동시에 가능한 작업이 여럿이면 다른 유효한 순서도 생깁니다.</figcaption>
</figure>

Kahn이 $$\lvert V\rvert$$개보다 적게 출력하면 cycle이 있습니다. indegree 0인 정점이 여러 개라면 가능한 순서가 여러 개일 수 있습니다.

### DFS 위상 정렬: 일을 끝낸 순서를 뒤집습니다

처음 방문했을 때가 아니라, 그 정점에서 갈 수 있는 후속 정점들을 모두 처리한 뒤 스택에 넣습니다.

<figure class="study-source-figure">
  <a href="/assets/pdfs/study/algorithms/lecture-16-topological-sorting.pdf#page=29" target="_blank" rel="noopener"><img src="/assets/images/study/algorithms/lecture-16/p29-dfs-stack.jpg" alt="K에서 L로 향하는 간선과, DFS 종료 후 L과 K가 차례로 추가된 스택" loading="lazy"></a>
  <figcaption>Lecture 16, p. 29. 위쪽 그래프에서 K가 L보다 먼저 와야 합니다. 그런데 아래쪽 스택에는 L이 먼저, K가 마지막에 들어갑니다. 오른쪽 끝부터 꺼내야 K, L 순서가 되어 화살표의 조건을 지킵니다.</figcaption>
</figure>

위상 정렬이 DAG의 선후 제약을 만족하는 순서를 만든다면, 다음 TSP는 가능한 방문 순서가 매우 많은 상황에서 최소 비용 순회를 찾아야 합니다.

## 6. TSP: 후보를 체계적으로 줄이기

TSP는 모든 정점을 정확히 한 번씩 방문하고 출발점으로 돌아오는 최소 비용 순회를 찾습니다. 출발점을 고정해도 후보가 $$(n-1)!$$개입니다.

### 완전탐색: 경로를 끝까지 만든 뒤 비교합니다

같은 도시를 다시 고르지 않도록 다음 방문지를 하나씩 붙이고, 마지막 도시에서 출발점으로 돌아오는 비용까지 셉니다.

<figure class="study-source-figure">
  <a href="/assets/pdfs/study/algorithms/lecture-17-traveling-salesman-problem.pdf#page=16" target="_blank" rel="noopener"><img src="/assets/images/study/algorithms/lecture-17/p16-state-space-tree.jpg" alt="1에서 출발하는 방문 순서가 나뭇가지처럼 갈라지고 각 완성 경로 아래에 총비용이 적힌 그림" loading="lazy"></a>
  <figcaption>Lecture 17, p. 16. 왼쪽에서 1–2–3까지는 같은 경로입니다. 4를 먼저 들러 돌아오면 48, 5를 먼저 들러 돌아오면 44입니다. 완전탐색은 이렇게 끝까지 가 본 순회들의 비용을 비교합니다.</figcaption>
</figure>

### Backtracking: 이미 더 비싸진 경로에서는 되돌아갑니다

남은 간선 비용이 모두 0 이상이라면, 지금까지 쓴 비용만으로 이미 가장 싼 완성 경로보다 비싼 가지는 버려도 됩니다.

<figure class="study-source-figure">
  <a href="/assets/pdfs/study/algorithms/lecture-17-traveling-salesman-problem.pdf#page=24" target="_blank" rel="noopener"><img src="/assets/images/study/algorithms/lecture-17/p24-backtracking.jpg" alt="비용 40인 완성 경로 옆에서 누적 비용이 49인 부분 경로 1–3–2–4에 빨간 가위표가 그어진 상태 트리" loading="lazy"></a>
  <figcaption>Lecture 17, p. 24. 초록색 40은 이미 찾은 순회 전체의 비용입니다. 빨간 가위표의 경로는 아직 돌아오지도 않았는데 49를 썼습니다. 더 가더라도 40보다 싸질 수 없으므로 여기서 되돌아갑니다.</figcaption>
</figure>

### Branch-and-bound: 앞으로 쓸 비용까지 따져 더 일찍 멈춥니다

지금까지 쓴 비용에, 남은 도시에서 아무리 싸게 움직여도 반드시 들 비용을 더합니다. 이 하한조차 이미 찾은 순회보다 비싸면 그 가지는 조사할 필요가 없습니다.

Lower bound는 실제 가능한 최소 완성 비용을 넘지 않아야 합니다. 너무 크면 최적해가 있는 가지를 잘못 제거합니다. 가지치기는 실제 탐색량을 줄이지만 최악의 factorial 성장을 없애지는 않습니다.

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-17-traveling-salesman-problem.pdf#page=30" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/lecture-17/p30-lower-bound.jpg" | relative_url }}" alt="다섯 정점의 최소 출발 간선 비용으로 root lower bound 33을 만들고 첫 방문 정점별 하한을 계산하는 TSP branch-and-bound 원본 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 17, p. 30. 오른쪽 위의 최소 출발 비용을 모두 더하면 33입니다. 첫 이동을 1–4로 고정하면 그 간선에 30, 나머지 출발에 적어도 23이 들어 하한은 53입니다. 앞 그림처럼 비용 40짜리 순회를 알고 있다면, 첫 이동만 보고도 이 가지를 버릴 수 있습니다.</figcaption>
</figure>

## 7. String Matching: 확인한 비교를 재사용하기

문서 길이를 $$n$$, 패턴 길이를 $$m$$이라고 하겠습니다.

### Naïve matching: 시작 위치를 한 칸씩 옮기기

Naïve matching은 문서의 각 시작 위치에 패턴을 맞춰 보고, 다르면 패턴을 한 칸 옮겨 처음부터 비교합니다. 가능한 정렬은 $$n-m+1$$개이고 한 정렬에서 최대 $$m$$글자를 확인하므로 최악의 시간 복잡도는 $$O(nm)$$입니다.

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-18-string-matching-01.pdf#page=13" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/source-figures/lecture-18-p13-naive.png" | relative_url }}" alt="문서 boboycatsoaropt 위에서 패턴 soar를 한 칸씩 오른쪽으로 옮기는 naïve matching 원본 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 18, p. 13. 노란 <code>soar</code>를 맨 왼쪽에 놓고 왼쪽부터 비교합니다. 첫 글자가 다르면 바로 한 칸 오른쪽으로 옮깁니다. 이 과정을 문서의 <code>soar</code>와 정렬될 때까지 반복하므로, 앞에서 확인한 비교를 다음 정렬에 재사용하지 않습니다.</figcaption>
</figure>

### KMP: 일치한 접두사·접미사 길이 재사용하기

KMP는 왼쪽부터 비교합니다. 실패하면 LPS(Longest Proper Prefix which is also Suffix)를 이용해 패턴만 옮깁니다. 문서 포인터를 뒤로 돌리지 않아 전처리와 탐색을 합해 $$O(n+m)$$입니다.

<figure class="study-source-figure">
  <a href="/assets/pdfs/study/algorithms/lecture-18-string-matching-01.pdf#page=21" target="_blank" rel="noopener"><img src="/assets/images/study/algorithms/source-figures/lecture-18-p21-failure-function.png" alt="같은 패턴에 대한 LPS 값과 불일치 위치에서 읽는 실패 함수 값을 비교한 표" loading="lazy"></a>
  <figcaption>Lecture 18, p. 21. 먼저 위 LPS 행에서 현재 글자까지 맞았을 때 보존할 접두사 길이를 읽습니다. 아래 실패 함수는 현재 글자에서 틀렸을 때 쓰므로 그 값을 한 칸 오른쪽으로 옮깁니다. 불일치가 나면 이 길이만큼의 접두사는 이미 맞았다고 두고 비교를 이어갑니다.</figcaption>
</figure>

### Horspool: 창의 마지막 글자로 이동 폭 정하기

Horspool은 패턴을 오른쪽부터 비교하고, 현재 창의 마지막 문자를 jump table에서 찾아 이동합니다. 문자가 패턴에 없으면 패턴 길이만큼 건너뜁니다. 전처리는 $$O(m+\lvert\Sigma\rvert)$$, 최악의 탐색은 $$O(nm)$$이지만 큰 jump가 자주 나오면 비교 수가 크게 줄어듭니다.

<figure class="study-source-figure">
  <a href="/assets/pdfs/study/algorithms/lecture-19-string-matching-02.pdf#page=13" target="_blank" rel="noopener"><img src="/assets/images/study/algorithms/source-figures/lecture-19-p13-horspool-jump.png" alt="Horspool의 패턴별 문자 이동 표를 만드는 예시" loading="lazy"></a>
  <figcaption>Lecture 19, p. 13. <code>rational</code>의 마지막 글자 <code>l</code>은 jump 계산에서 제외합니다. <code>a</code>가 두 번 나오면 오른쪽 끝에 더 가까운 <code>a</code>를 택해 jump <code>1</code>을 기록합니다. 창의 마지막 글자가 <code>a</code>일 때 한 칸 옮기면 그 <code>a</code>와 패턴의 오른쪽 <code>a</code>가 정렬되고, 가능한 일치를 건너뛰지 않습니다.</figcaption>
</figure>

### Boyer–Moore: 두 규칙 중 더 큰 안전한 이동 선택하기

Boyer–Moore는 오른쪽부터 비교합니다. 불일치 문자를 이용하는 bad character rule과, 이미 맞은 접미사를 이용하는 good suffix rule을 각각 계산해 더 큰 안전한 이동 폭을 택합니다. 기본 구현의 최악 시간은 $$O(nm)$$이지만, 큰 이동이 반복되는 최선의 경우 비교 횟수는 약 $$O(n/m)$$까지 줄어듭니다.

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-19-string-matching-02.pdf#page=21" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/source-figures/lecture-19-p21-boyer-moore.png" | relative_url }}" alt="Boyer–Moore에서 bad character와 good suffix 규칙이 제안하는 두 이동 위치를 비교하는 원본 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 19, p. 21. 오른쪽부터 비교해 초록색 <code>in</code>은 맞았지만 빨간 <code>a</code>에서 실패합니다. Bad character rule은 두 <code>a</code>를 맞추어 4칸 이동합니다. Good suffix rule은 이미 맞은 <code>in</code>을 패턴의 다른 <code>in</code>과 맞추어 3칸 이동합니다. 더 큰 안전한 이동인 bad character의 4칸을 선택합니다.</figcaption>
</figure>

공통 원리는 실패에서 얻은 정보를 다음 위치에 재사용하는 것입니다. Naïve matching만 항상 한 칸 이동합니다. KMP는 prefix·suffix를 이용해 왼쪽 비교 흐름을 유지하고, Boyer–Moore 계열은 패턴 오른쪽부터 비교해 큰 이동을 노립니다.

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

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-20-np-completeness.pdf#page=29" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/source-figures/lecture-20-p29-ham-cycle-tsp-reduction.png" | relative_url }}" alt="Hamiltonian Cycle 그래프를 완전 가중 그래프로 바꾸어 TSP에 환원하는 원본 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 20, p. 29. 슬라이드는 <code>G</code>의 기존 간선에 비용 1, 새로 채운 빨간 간선에 <code>∞</code>를 둡니다. 본문처럼 새 간선 비용을 2로 두어도 같습니다. <code>K=n</code>일 때 새 간선을 하나라도 쓰면 순회 비용이 적어도 n+1이므로 탈락합니다. 따라서 비용 n 이하의 순회와 <code>G</code>의 Hamiltonian cycle이 정확히 대응합니다.</figcaption>
</figure>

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

[Practice Set 1]({{ "/study/algorithms/final-quiz/" | relative_url }}) · [Practice Set 2]({{ "/study/algorithms/final-quiz-2/" | relative_url }})

## Source Materials

- Lecture 12: [Lecture PDF](/assets/pdfs/study/algorithms/lecture-12-graph-basics.pdf) · [Graph Basics study note]({{ "/study/algorithms/lecture-12-graph-basics/" | relative_url }})
- Lecture 13: [Lecture PDF](/assets/pdfs/study/algorithms/lecture-13-disjoint-sets.pdf) · [Disjoint Sets study note]({{ "/study/algorithms/lecture-13-disjoint-sets/" | relative_url }})
- Lecture 14: [Lecture PDF](/assets/pdfs/study/algorithms/lecture-14-minimum-spanning-tree.pdf) · [Minimum Spanning Tree study note]({{ "/study/algorithms/lecture-14-minimum-spanning-tree/" | relative_url }})
- Lecture 15: [Lecture PDF](/assets/pdfs/study/algorithms/lecture-15-single-source-shortest-path.pdf) · [Single-Source Shortest Path study note]({{ "/study/algorithms/lecture-15-single-source-shortest-path/" | relative_url }})
- Lecture 16: [Lecture PDF](/assets/pdfs/study/algorithms/lecture-16-topological-sorting.pdf) · [Topological Sorting study note]({{ "/study/algorithms/lecture-16-topological-sorting/" | relative_url }})
- Lecture 17: [Lecture PDF](/assets/pdfs/study/algorithms/lecture-17-traveling-salesman-problem.pdf) · [Traveling Salesman Problem study note]({{ "/study/algorithms/lecture-17-traveling-salesman-problem/" | relative_url }})
- Lecture 18: [Lecture PDF](/assets/pdfs/study/algorithms/lecture-18-string-matching-01.pdf) · [String Matching I study note]({{ "/study/algorithms/lecture-18-string-matching-01/" | relative_url }})
- Lecture 19: [Lecture PDF](/assets/pdfs/study/algorithms/lecture-19-string-matching-02.pdf) · [String Matching II study note]({{ "/study/algorithms/lecture-19-string-matching-02/" | relative_url }})
- Lecture 20: [Lecture PDF](/assets/pdfs/study/algorithms/lecture-20-np-completeness.pdf) · NP-Completeness
