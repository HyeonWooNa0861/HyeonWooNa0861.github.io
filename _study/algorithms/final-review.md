---
layout: default
date: 2026-12-01 22:59:01 +0900
last_modified_at: 2026-12-09 00:00:00 +0900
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

그래프 순회부터 NP-completeness까지의 공통 질문은 같습니다. **입력을 어떻게 표현하고, 무엇을 구하며, 어느 조건에서 답을 믿을 수 있습니까?** 방향·가중치·cycle 여부를 확인한 뒤 도구를 고릅니다.

[Final Quiz · Set 1]({{ "/study/algorithms/final-quiz/" | relative_url }}){: .button-link }
[Final Quiz · Set 2]({{ "/study/algorithms/final-quiz-2/" | relative_url }}){: .button-link }

## 전체 흐름

| 문제 | 도구 | 핵심 동작 | 확인할 점 |
|---|---|---|---|
| 그래프 방문 | DFS / BFS | Stack으로 깊게 가거나 queue로 층을 넓힙니다 | 방문 표시 |
| 연결 집합 관리 | Union-Find | Root를 비교하고 다른 집합만 합칩니다 | `find` 결과 비교 |
| 최소 총연결 비용 | Kruskal / Prim | Cycle 없는 최소 간선을 고릅니다 | 무방향 연결 그래프 |
| 최소 경로 비용 | Dijkstra / Bellman–Ford | Relaxation으로 거리 기록을 줄입니다 | 음수 간선 확인 |
| 선행 순서 | Topological sort | Indegree 0 제거 또는 DFS 종료 순서 역전 | DAG |
| 최소 순회 | TSP search | 최선값과 lower bound로 가지를 버립니다 | 출발점 복귀 포함 |
| 문자열 검색 | KMP / Boyer–Moore 계열 | 성공한 비교를 이동 폭에 재사용합니다 | 전처리 기준 확인 |
| 난이도 분류 | P / NP / reduction | 해결·검증과 환원 방향을 구분합니다 | NP 소속 별도 증명 |

$$V$$는 정점 집합, $$E$$는 간선 집합입니다. 문자열에서는 $$n$$이 문서 길이, $$m$$이 패턴 길이입니다.

## 1. Graph Basics

인접 행렬은 간선 존재를 $$O(1)$$에 확인하지만 공간이 $$O(\lvert V\rvert^2)$$입니다. 인접 리스트는 실제 간선만 저장하여 공간이 $$O(\lvert V\rvert+\lvert E\rvert)$$입니다. DFS와 BFS의 시간도 인접 리스트에서는 $$O(\lvert V\rvert+\lvert E\rvert)$$입니다.

DFS는 한 갈래를 끝까지 간 뒤 되돌아옵니다. BFS는 같은 level을 먼저 방문하므로 **모든 간선 비용이 같을 때** 최소 경로를 찾습니다. 가중치가 서로 다르고 비음수이면 Dijkstra, 음수 간선이 있으면 Bellman–Ford를 검토합니다.

<details markdown="block">
<summary>그래프 표현과 DFS·BFS 방문 순서</summary>

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-12-graph-basics.pdf#page=15" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/lecture-12/adjacency-matrix.jpg" | relative_url }}" alt="여섯 정점 그래프와 그 연결을 0과 1로 옮긴 인접 행렬 원본 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 12 PDF p. 15. 정점 <code>0</code>은 <code>1, 2, 3, 5</code>와 연결되므로 0행의 해당 열이 <code>1</code>입니다. 무방향 그래프라 행렬은 대칭입니다.</figcaption>
</figure>

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-12-graph-basics.pdf#page=20" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/lecture-12/weighted-adjacency-list.jpg" | relative_url }}" alt="가중치 무방향 그래프를 이웃 정점과 가중치 쌍의 인접 리스트로 옮긴 원본 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 12 PDF p. 20. 정점 <code>4</code>의 리스트 <code>(2, 5), (5, 1)</code>은 간선 <code>4—2</code>의 비용이 5, <code>4—5</code>의 비용이 1임을 뜻합니다. 무방향 간선은 양쪽 리스트에 나타납니다.</figcaption>
</figure>

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-12-graph-basics.pdf#page=25" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/lecture-12/dfs-traversal.jpg" | relative_url }}" alt="정점 0에서 시작해 한 갈래를 깊게 방문하고 되돌아오는 DFS 원본 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 12 PDF p. 25. 노란 진행 화살표를 따르면 <code>0, 1, 4, 2</code>까지 내려갑니다. <code>2</code>에서 막히면 빨간 화살표로 <code>4</code>에 돌아와 <code>3</code>을 방문하므로 최초 방문 순서는 <code>0, 1, 4, 2, 3</code>입니다.</figcaption>
</figure>

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-12-graph-basics.pdf#page=29" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/lecture-12/bfs-levels.jpg" | relative_url }}" alt="시작 정점 0에서 정점 1, 2, 3을 level 1로 방문하고 정점 4를 level 2에서 방문하는 BFS 원본 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 12 PDF p. 29. <code>0</code>을 처리하며 <code>1, 2, 3</code>을 queue에 넣고, <code>1</code>을 처리할 때 <code>4</code>를 처음 발견해 뒤에 넣습니다. FIFO이므로 남은 level 1의 <code>2, 3</code>을 먼저 처리한 뒤 <code>4</code>를 처리합니다.</figcaption>
</figure>

</details>

## 2. Disjoint Sets

Union-Find는 집합마다 root 하나를 둡니다. `find(x)`는 root를 찾고, `union(x,y)`는 두 root가 다를 때만 합칩니다. 예를 들어 `parent[7]=4`, `parent[4]=1`, `parent[1]=1`이면 `find(7)=1`입니다.

Union by rank는 낮은 트리를 높은 트리 아래에 붙이고, path compression은 `find`가 지나간 정점을 root에 바로 연결합니다. 두 기법을 함께 쓰면 연속 연산의 amortized 시간은 거의 상수인 $$O(\alpha(\lvert V\rvert))$$입니다. $$\alpha$$는 입력이 커져도 극도로 느리게 증가하는 inverse Ackermann function입니다. Kruskal은 두 끝점의 root가 같으면 cycle이 생긴다고 판단합니다.

<details markdown="block">
<summary>Union by rank와 path compression</summary>

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-13-disjoint-sets.pdf#page=8" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/source-figures/lecture-13-p08-operations.jpg" | relative_url }}" alt="서로소 집합 A, B, C와 make-set, find-set, union 연산을 설명하는 원본 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 13 PDF p. 8. <code>make-set(u)</code>로 원소를 독립 집합에 두고, <code>find-set(u)</code>로 대표를 얻습니다. <code>union(u, v)</code>는 두 대표가 다를 때 A와 B처럼 분리된 두 집합을 하나로 합칩니다.</figcaption>
</figure>

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-13-disjoint-sets.pdf#page=16" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/source-figures/lecture-13-p16-rank-attachment.jpg" | relative_url }}" alt="높이가 다른 두 트리를 어느 방향으로 합치는지 비교하는 union by rank 원본 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 13 PDF p. 16. Root <code>1</code>의 높이는 1, root <code>2</code>의 높이는 2입니다. <code>1</code>을 <code>2</code> 아래에 붙이면 높이 2를 유지하지만, 반대로 붙이면 <code>8—5—2—1</code> 경로가 생겨 높이가 3이 됩니다.</figcaption>
</figure>

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-13-disjoint-sets.pdf#page=19" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/source-figures/lecture-13-p19-path-compression.jpg" | relative_url }}" alt="find-set 10이 10, 8, 5, 2, 1 경로를 찾은 뒤 방문한 정점을 root 1에 직접 연결하는 path compression 원본 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 13 PDF p. 19. 첫 <code>find(10)</code>은 <code>10, 8, 5, 2, 1</code>을 따라갑니다. 끝난 뒤 방문한 <code>10, 8, 5, 2</code>가 root <code>1</code>을 가리켜 다음 <code>find(10)</code>은 한 간선만 확인합니다. 방문하지 않은 <code>7</code>은 그대로 <code>2</code>를 가리킵니다.</figcaption>
</figure>

</details>

## 3. Minimum Spanning Tree

MST는 모든 정점을 잇는 **전체 간선 비용**을 줄입니다. Kruskal은 전체 간선을 싼 순서로 검사하고 cycle이 없는 간선만 고릅니다. Prim은 현재 트리와 바깥을 잇는 가장 싼 간선으로 경계를 넓힙니다.

Kruskal은 $$O(\lvert E\rvert\log\lvert E\rvert)$$, binary heap Prim은 $$O((\lvert V\rvert+\lvert E\rvert)\log\lvert V\rvert)$$입니다. MST는 두 정점 사이의 최단 경로를 보장하지 않습니다.

<details markdown="block">
<summary>Kruskal과 Prim의 간선 선택 과정</summary>

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-14-minimum-spanning-tree.pdf#page=21" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/source-figures/final-review-lecture-14-p21-kruskal.png" | relative_url }}" alt="가중치가 작은 간선을 차례로 고르고 cycle을 만드는 간선을 제외하는 Kruskal 실행 과정" loading="lazy"></a>
  <figcaption>Lecture 14 PDF p. 21. 가중치 5, 7인 간선부터 초록색으로 누적합니다. 가중치 10인 간선처럼 두 끝점이 이미 연결된 경우 빨간 cycle 단계에서 제외하고, 일곱 정점을 잇는 간선 여섯 개를 고르면 멈춥니다.</figcaption>
</figure>

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-14-minimum-spanning-tree.pdf#page=34" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/source-figures/final-review-lecture-14-p34-prim.png" | relative_url }}" alt="시작 정점 0에서 현재 트리의 경계를 넓히며 후보 비용을 갱신하는 Prim 실행 과정" loading="lazy"></a>
  <figcaption>Lecture 14 PDF p. 34. 초록색 정점이 현재 MST입니다. 새 정점을 넣으면 바깥 정점의 후보 비용이 10에서 5처럼 줄고, 그중 가장 작은 후보를 다음 정점으로 고릅니다. 그래프 전체를 보는 Kruskal과 선택 범위가 다릅니다.</figcaption>
</figure>

</details>

## 4. Shortest Path

Relaxation은 새 경로가 더 싸면 거리 기록을 바꿉니다.

$$
d[v] \leftarrow \min(d[v], d[u]+w(u,v))
$$

$$d[u]$$는 출발점에서 $$u$$까지의 현재 최소 비용, $$w(u,v)$$는 간선 비용입니다. $$d[u]=7$$, $$w(u,v)=3$$, $$d[v]=13$$이면 후보 10이 더 작으므로 $$d[v]=10$$이 됩니다.

Dijkstra는 비음수 간선에서 최소 미확정 거리를 하나씩 확정합니다. Bellman–Ford는 음수 간선을 허용하며 모든 간선을 $$\lvert V\rvert-1$$번 완화합니다. 한 번 더 완화되면 도달 가능한 음수 cycle이 있습니다.

<details markdown="block">
<summary>Dijkstra와 Bellman–Ford의 거리 갱신</summary>

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-15-single-source-shortest-path.pdf#page=21" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/source-figures/final-review-lecture-15-p21-dijkstra.png" | relative_url }}" alt="출발점 s에서 최소 누적 거리를 가진 정점을 확정하며 최단 경로 트리를 완성하는 Dijkstra 실행 과정" loading="lazy"></a>
  <figcaption>Lecture 15 PDF p. 21. 초록색 숫자는 출발점 <code>s</code>부터의 누적 거리입니다. 거리 12인 정점에서 가중치 4인 간선을 따르면 후보 거리는 16이 됩니다. 가장 작은 미확정 거리를 차례로 확정해 마지막 패널의 초록색 shortest-path tree를 만듭니다.</figcaption>
</figure>

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-15-single-source-shortest-path.pdf#page=36" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/source-figures/final-review-lecture-15-p36-bellman-ford.png" | relative_url }}" alt="간선을 반복 완화하여 음수 간선을 포함한 최단 거리를 갱신하는 Bellman-Ford 실행 과정" loading="lazy"></a>
  <figcaption>Lecture 15 PDF p. 36. 아래 패널은 간선을 차례로 완화하며 거리 값을 줄입니다. 거리 10에서 가중치 -7인 간선을 완화하면 다음 후보는 3입니다. 한 정점을 확정하는 Dijkstra와 달리 전체 간선 순회를 반복합니다.</figcaption>
</figure>

</details>

## 5. Topological Sorting

간선 $$u\to v$$가 “$$u$$를 먼저 수행합니다”라는 뜻이면 선행 관계를 지키는 순서를 찾습니다. Kahn은 indegree 0인 정점을 차례로 제거합니다. DFS 방식은 후속 정점을 모두 처리한 뒤 stack에 넣고 역순으로 꺼냅니다.

두 방식 모두 $$O(\lvert V\rvert+\lvert E\rvert)$$이며 DAG에서만 성공합니다. Kahn이 정점을 $$\lvert V\rvert$$개보다 적게 출력하면 cycle이 있습니다.

<details markdown="block">
<summary>Kahn과 DFS의 위상 정렬 순서</summary>

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-16-topological-sorting.pdf#page=20" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/lecture-16/p20-kahn-example.jpg" | relative_url }}" alt="라면 조리 작업 DAG에서 진입 차수가 0인 작업을 제거하며 초록색 정렬 리스트를 늘리는 Kahn 알고리즘 원본 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 16 PDF p. 20. 화살표를 따라 네 패널을 읽고, 각 단계에서 선행 작업이 모두 끝난 정점을 아래 초록색 정렬 리스트의 오른쪽에 붙입니다. 동시에 가능한 작업이 여럿이면 다른 유효한 순서도 생깁니다.</figcaption>
</figure>

<figure class="study-source-figure">
  <a href="/assets/pdfs/study/algorithms/lecture-16-topological-sorting.pdf#page=29" target="_blank" rel="noopener"><img src="/assets/images/study/algorithms/lecture-16/p29-dfs-stack.jpg" alt="K에서 L로 향하는 간선과, DFS 종료 후 L과 K가 차례로 추가된 스택" loading="lazy"></a>
  <figcaption>Lecture 16, p. 29. 위쪽 그래프에서 K가 L보다 먼저 와야 합니다. 그런데 아래쪽 스택에는 L이 먼저, K가 마지막에 들어갑니다. 오른쪽 끝부터 꺼내야 K, L 순서가 되어 화살표의 조건을 지킵니다.</figcaption>
</figure>

</details>

## 6. Traveling Salesman Problem

TSP는 모든 정점을 한 번씩 방문하고 출발점으로 돌아오는 최소 비용 순회를 찾습니다. $$n$$은 도시 수이며, 출발점을 고정한 뒤 검사할 방문 순서는 $$(n-1)!$$개입니다. 방향이 없는 대칭 TSP에서 역순 순회를 같은 순회로 세면 실제 서로 다른 순회 수는 그 절반입니다.

Backtracking은 남은 간선 비용이 모두 비음수일 때 현재 비용이 최선값 이상이면 멈춥니다. Branch-and-bound는 현재 비용 $$g$$와 남은 최소 예상 비용 $$h$$로 $$LB=g+h$$를 계산합니다. $$LB$$가 최선값 이상이면 가지를 버립니다. $$LB$$가 실제 최소 완성 비용보다 크면 최적해를 잘못 버릴 수 있습니다.

<details markdown="block">
<summary>완전탐색과 가지치기의 선택 과정</summary>

<figure class="study-source-figure">
  <a href="/assets/pdfs/study/algorithms/lecture-17-traveling-salesman-problem.pdf#page=16" target="_blank" rel="noopener"><img src="/assets/images/study/algorithms/lecture-17/p16-state-space-tree.jpg" alt="1에서 출발하는 방문 순서가 나뭇가지처럼 갈라지고 각 완성 경로 아래에 총비용이 적힌 그림" loading="lazy"></a>
  <figcaption>Lecture 17, p. 16. 왼쪽에서 1–2–3까지는 같은 경로입니다. 4를 먼저 들러 돌아오면 48, 5를 먼저 들러 돌아오면 44입니다. 완전탐색은 이렇게 끝까지 가 본 순회들의 비용을 비교합니다.</figcaption>
</figure>

<figure class="study-source-figure">
  <a href="/assets/pdfs/study/algorithms/lecture-17-traveling-salesman-problem.pdf#page=24" target="_blank" rel="noopener"><img src="/assets/images/study/algorithms/lecture-17/p24-backtracking.jpg" alt="비용 40인 완성 경로 옆에서 누적 비용이 49인 부분 경로 1–3–2–4에 빨간 가위표가 그어진 상태 트리" loading="lazy"></a>
  <figcaption>Lecture 17, p. 24. 초록색 40은 이미 찾은 순회 전체의 비용입니다. 빨간 가위표의 경로는 아직 돌아오지도 않았는데 49를 썼습니다. 더 가더라도 40보다 싸질 수 없으므로 여기서 되돌아갑니다.</figcaption>
</figure>

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-17-traveling-salesman-problem.pdf#page=30" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/lecture-17/p30-lower-bound.jpg" | relative_url }}" alt="다섯 정점의 최소 출발 간선 비용으로 root lower bound 33을 만들고 첫 방문 정점별 하한을 계산하는 TSP branch-and-bound 원본 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 17, p. 30. 오른쪽 위의 최소 출발 비용을 모두 더하면 33입니다. 첫 이동을 1–4로 고정하면 그 간선에 30, 나머지 출발에 적어도 23이 들어 하한은 53입니다. 앞 그림처럼 비용 40짜리 순회를 알고 있다면, 첫 이동만 보고도 이 가지를 버릴 수 있습니다.</figcaption>
</figure>

</details>

## 7. String Matching

| 방법 | 비교·이동 방식 | 시간 복잡도 |
|---|---|---|
| Naïve | 시작 위치를 한 칸씩 옮깁니다 | 최악 $$O(nm)$$ |
| KMP | LPS로 맞은 prefix·suffix를 재사용합니다 | $$O(n+m)$$ |
| Horspool | 창의 마지막 문자로 jump를 정합니다 | 최악 $$O(nm)$$ |
| Boyer–Moore | Bad character와 good suffix 중 큰 안전한 이동을 고릅니다 | 기본 최악 $$O(nm)$$ |

KMP는 문서 포인터를 뒤로 돌리지 않습니다. Horspool과 Boyer–Moore는 오른쪽부터 비교하여 가능한 일치를 건너뛰지 않는 범위에서 크게 이동합니다.

<details markdown="block">
<summary>문자열 알고리즘의 전처리와 이동 폭</summary>

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-18-string-matching-01.pdf#page=13" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/source-figures/lecture-18-p13-naive.png" | relative_url }}" alt="문서 boboycatsoaropt 위에서 패턴 soar를 한 칸씩 오른쪽으로 옮기는 naïve matching 원본 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 18, p. 13. 노란 <code>soar</code>를 맨 왼쪽에 놓고 왼쪽부터 비교합니다. 첫 글자가 다르면 바로 한 칸 오른쪽으로 옮깁니다. 이 과정을 문서의 <code>soar</code>와 정렬될 때까지 반복하므로, 앞에서 확인한 비교를 다음 정렬에 재사용하지 않습니다.</figcaption>
</figure>

<figure class="study-source-figure">
  <a href="/assets/pdfs/study/algorithms/lecture-18-string-matching-01.pdf#page=21" target="_blank" rel="noopener"><img src="/assets/images/study/algorithms/source-figures/lecture-18-p21-failure-function.png" alt="같은 패턴에 대한 LPS 값과 불일치 위치에서 읽는 실패 함수 값을 비교한 표" loading="lazy"></a>
  <figcaption>Lecture 18, p. 21. 먼저 위 LPS 행에서 현재 글자까지 맞았을 때 보존할 접두사 길이를 읽습니다. 아래 실패 함수는 현재 글자에서 틀렸을 때 쓰므로 그 값을 한 칸 오른쪽으로 옮깁니다. 불일치가 나면 이 길이만큼의 접두사는 이미 맞았다고 두고 비교를 이어갑니다.</figcaption>
</figure>

<figure class="study-source-figure">
  <a href="/assets/pdfs/study/algorithms/lecture-19-string-matching-02.pdf#page=13" target="_blank" rel="noopener"><img src="/assets/images/study/algorithms/source-figures/lecture-19-p13-horspool-jump.png" alt="Horspool의 패턴별 문자 이동 표를 만드는 예시" loading="lazy"></a>
  <figcaption>Lecture 19, p. 13. <code>rational</code>의 마지막 글자 <code>l</code>은 jump 계산에서 제외합니다. <code>a</code>가 두 번 나오면 오른쪽 끝에 더 가까운 <code>a</code>를 택해 jump <code>1</code>을 기록합니다. 창의 마지막 글자가 <code>a</code>일 때 한 칸 옮기면 그 <code>a</code>와 패턴의 오른쪽 <code>a</code>가 정렬되고, 가능한 일치를 건너뛰지 않습니다.</figcaption>
</figure>

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-19-string-matching-02.pdf#page=21" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/source-figures/lecture-19-p21-boyer-moore.png" | relative_url }}" alt="Boyer–Moore에서 bad character와 good suffix 규칙이 제안하는 두 이동 위치를 비교하는 원본 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 19, p. 21. 오른쪽부터 비교해 초록색 <code>in</code>은 맞았지만 빨간 <code>a</code>에서 실패합니다. Bad character rule은 두 <code>a</code>를 맞추어 4칸 이동합니다. Good suffix rule은 이미 맞은 <code>in</code>을 패턴의 다른 <code>in</code>과 맞추어 3칸 이동합니다. 더 큰 안전한 이동인 bad character의 4칸을 선택합니다.</figcaption>
</figure>

</details>

## 8. NP-Completeness

- **P:** 답이 예 또는 아니오인 문제를 다항 시간에 해결할 수 있습니다.
- **NP:** 답이 예일 때 그 근거가 함께 주어지면, 근거가 맞는지 다항 시간에 검사할 수 있습니다.
- **NP-hard:** 모든 NP 문제가 다항 시간에 환원될 만큼 어렵지만 NP에 속할 필요는 없습니다.
- **NP-complete:** NP에 속하면서 NP-hard입니다.

새 문제 $$B$$가 NP-hard임을 보이려면 알려진 NP-hard 문제 $$A$$를 $$A\le_p B$$ 방향으로 바꿉니다. NP-complete라고 결론내리려면 $$B\in NP$$도 별도로 확인합니다. Hamiltonian Cycle을 TSP로 바꾸는 예에서는 기존 간선 비용을 1, 없는 간선 비용을 2, 기준값을 $$K=n$$으로 두면 두 문제의 yes-instance가 대응합니다.

강의의 중심은 P, NP, NP-hard, NP-complete의 **난이도 분류**입니다. 구체적인 환원 증명은 이 분류가 성립하는 이유를 보여 주는 보충 설명입니다.

<details markdown="block">
<summary>NP-complete 관계와 Hamiltonian Cycle 환원</summary>

<figure class="study-source-figure">
  <a href="/assets/pdfs/study/algorithms/lecture-20-np-completeness.pdf#page=25" target="_blank" rel="noopener"><img src="/assets/images/study/algorithms/source-figures/lecture-20-p25-np-complete.png" alt="NP와 NP-hard의 공통 영역으로 NP-complete를 표시한 도식" loading="lazy"></a>
  <figcaption>Lecture 20, p. 25. 두 조건이 겹치는 곳을 보세요. 답의 후보를 다항 시간에 검사할 수 있어야 하고(NP), 모든 NP 문제가 그 문제로 다항 시간에 환원되어야 합니다(NP-hard). 이 그림은 P와 NP가 다르다는 증명이 아닙니다.</figcaption>
</figure>

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-20-np-completeness.pdf#page=29" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/source-figures/lecture-20-p29-ham-cycle-tsp-reduction.png" | relative_url }}" alt="Hamiltonian Cycle 그래프를 완전 가중 그래프로 바꾸어 TSP에 환원하는 원본 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 20, p. 29. 슬라이드는 <code>G</code>의 기존 간선에 비용 1, 새로 채운 빨간 간선에 <code>∞</code>를 둡니다. 본문처럼 새 간선 비용을 2로 두어도 같습니다. <code>K=n</code>일 때 새 간선을 하나라도 쓰면 순회 비용이 적어도 n+1이므로 탈락합니다. 따라서 비용 n 이하의 순회와 <code>G</code>의 Hamiltonian cycle이 정확히 대응합니다.</figcaption>
</figure>

</details>

## 마지막 핵심 정리

- MST는 전체 연결 비용, shortest path는 한 출발점의 경로 비용, TSP는 전체 순회 비용을 줄입니다.
- 빠른 알고리즘은 root, 거리, indegree, prefix·suffix처럼 이미 얻은 정보를 재사용합니다.
- Dijkstra의 비음수 간선, 위상 정렬의 DAG, TSP의 안전한 lower bound, NP-hard 증명의 환원 방향을 함께 확인합니다.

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
