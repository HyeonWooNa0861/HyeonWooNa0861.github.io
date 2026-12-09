---
layout: default
date: 2026-12-01 22:59:01 +0900
last_modified_at: 2026-12-09 00:00:00 +0900
title: "Algorithms: Final Review"
course: "Algorithms"
review_graph: algorithms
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

**기말 범위는 12강 Graph Basics부터 학기 마지막 수업까지입니다.** [20강 시험 안내, 3쪽](/assets/pdfs/study/algorithms/lecture-20-np-completeness.pdf#page=3){: target="_blank" rel="noopener" data-no-resource-reader="true" }에 나온 범위입니다. 이 글은 확인된 강의자료에 따라 12강부터 20강 NP-Completeness까지 정리합니다.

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

<nav class="review-paths" aria-labelledby="review-paths-title" lang="ko">
  <h2 id="review-paths-title">개념 사이의 연결</h2>
  <ol class="review-path" aria-label="그래프 순회에서 시작하는 경로">
    <li><span class="review-path-edge">정점을 방문합니다</span><a href="#algo-lec-12"><small>12</small> 그래프 순회</a></li>
    <li><span class="review-path-edge">연결 여부만 기억하면</span><a href="#algo-lec-13"><small>13</small> 서로소 집합</a></li>
    <li><span class="review-path-edge">사이클을 피하며 연결하면</span><a href="#algo-lec-14"><small>14</small> 최소 신장 트리</a></li>
  </ol>
  <ol class="review-path" aria-label="그래프 순회에서 시작하는 경로">
    <li><span class="review-path-edge">BFS는 간선 수를 셉니다</span><a href="#algo-lec-12"><small>12</small> 그래프 순회</a></li>
    <li><span class="review-path-edge">간선마다 비용이 다르면</span><a href="#algo-lec-15"><small>15</small> 단일 출발점 최단 경로</a></li>
  </ol>
  <ol class="review-path" aria-label="그래프 순회에서 시작하는 경로">
    <li><span class="review-path-edge">DFS는 종료 순서도 남깁니다</span><a href="#algo-lec-12"><small>12</small> 그래프 순회</a></li>
    <li><span class="review-path-edge">선행 조건이 있는 DAG라면</span><a href="#algo-lec-16"><small>16</small> 위상 정렬</a></li>
  </ol>
  <ol class="review-path" aria-label="최소 신장 트리에서 시작하는 경로">
    <li><span class="review-path-edge">모든 정점을 잇는 문제에서</span><a href="#algo-lec-14"><small>14</small> 최소 신장 트리</a></li>
    <li><span class="review-path-edge">한 번씩 방문하고 복귀해야 한다면</span><a href="#algo-lec-17"><small>17</small> 외판원 순회</a></li>
    <li><span class="review-path-edge">주어진 비용 이내인지 묻는다면</span><a href="#algo-lec-20"><small>20</small> NP-완전성과 환원</a></li>
  </ol>
  <ol class="review-path" aria-label="KMP와 접두사에서 시작하는 경로">
    <li><span class="review-path-edge">이미 맞은 부분을 이용합니다</span><a href="#algo-lec-18"><small>18</small> KMP와 접두사</a></li>
    <li><span class="review-path-edge">오른쪽부터 비교해 건너뛴다면</span><a href="#algo-lec-19"><small>19</small> Horspool과 Boyer–Moore</a></li>
  </ol>
</nav>

## Lecture 12 · Graph Basics
{: #algo-lec-12 }

12강은 그래프를 **정의 → AI 활용 → 컴퓨터 표현 → 순회** 순서로 설명합니다(PDF pp. 3–33). 정점과 간선으로 관계를 나타낸 뒤, path·cycle·simple path, connected graph·complete graph, weight와 direction을 구분합니다. 강의에서는 “모든 완전 그래프는 연결 그래프인가?”를 바로 확인합니다. 완전 그래프는 모든 정점 쌍이 직접 연결되므로 답은 `yes`이지만, 연결 그래프가 항상 완전 그래프인 것은 아닙니다(PDF pp. 7–9). Knowledge graph, graph neural network, 자율주행용 road graph extraction은 같은 그래프 표현이 AI의 관계 지식·이웃 정보·도로 연결을 담는 예입니다(PDF pp. 11–13).

표현에서는 같은 그래프를 두 방식으로 옮깁니다. 인접 행렬은 정점이 $$N$$개면 $$N\times N$$이고, 간선 존재를 $$O(1)$$에 확인하지만 공간이 $$O(\lvert V\rvert^2)$$입니다. PDF p. 15의 여섯 정점 예에서 정점 `0`은 `1, 2, 3, 5`와 연결되므로 0행의 해당 열만 `1`입니다. 인접 리스트는 실제 이웃만 저장해 공간이 $$O(\lvert V\rvert+\lvert E\rvert)$$이고, 가중 그래프에서는 `(이웃, 가중치)` 쌍을 둡니다(PDF pp. 15–22).

순회의 핵심은 방문 표시와 다음 후보를 꺼내는 순서입니다. DFS는 PDF p. 25의 예에서 `0, 1, 4, 2`까지 깊게 내려간 뒤 막히면 되돌아와 `3`을 방문합니다. 재귀 또는 stack이 이 동작을 만듭니다. BFS는 PDF pp. 29–31에서 `0`의 이웃 `1, 2, 3`을 먼저 queue에 넣고, 그 다음 level의 `4`를 나중에 처리합니다. 따라서 모든 간선 비용이 같을 때 시작점에서의 최소 간선 수 경로를 찾습니다. 인접 리스트에서는 각 정점과 간선을 한 번씩 처리하므로 두 순회 모두 $$O(\lvert V\rvert+\lvert E\rvert)$$입니다. 강의는 DFS·BFS를 코딩 문제에서 기본으로 가정하는 핵심 도구라고 직접 강조했고, 다음 강의의 서로소 집합과 MST를 예고했습니다.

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

## Lecture 13 · Disjoint Sets
{: #algo-lec-13 }

13강은 겹치지 않는 집합을 `make-set`, `find-set`, `union` 세 연산으로 다룹니다(PDF p. 8). 강의 예제의 질의 번호가 `0`이면 두 원소의 집합을 합치고, `1`이면 같은 집합인지 확인합니다. 답을 낼 때는 원소 값 자체가 아니라 두 원소의 **대표 원소가 같은지** 비교해야 합니다(PDF pp. 9–10).

배열 구현은 `make-set`과 `find-set`이 $$O(1)$$이지만, `union` 때 한 집합의 번호를 가진 원소를 모두 찾아 바꾸므로 $$O(n)$$입니다(PDF pp. 12–13). 이를 tree로 바꾸면 root가 대표가 됩니다. 예를 들어 `parent[7]=4`, `parent[4]=1`, `parent[1]=1`이면 `find(7)=1`입니다. 다만 한쪽으로 긴 tree가 되면 `find`도 느려지므로 구조를 낮게 유지해야 합니다.

Union by rank는 낮은 tree를 높은 tree 아래에 붙입니다. 높이가 같은 두 tree를 합칠 때만 높이가 1 늘기 때문에, 높이 $$h$$인 tree에는 적어도 $$2^h$$개 원소가 있고 $$h\le\log_2 n$$입니다(PDF pp. 16–18). Path compression은 한 번의 `find`가 지난 원소를 root에 직접 연결합니다(PDF p. 19). 두 기법을 함께 쓰면 연속 연산의 amortized 비용은 거의 상수인 $$O(\alpha(\lvert V\rvert))$$입니다. 강의는 이 구조가 다음 회차 Kruskal의 cycle 검사에 쓰인다고 도입과 마무리에서 직접 연결했습니다.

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

## Lecture 14 · Minimum Spanning Tree
{: #algo-lec-14 }

14강은 weighted, undirected, connected graph에서 모든 정점을 잇는 간선 $$\lvert V\rvert-1$$개의 tree를 찾습니다. 그중 간선 가중치 합이 최소인 것이 MST입니다(PDF pp. 7–10). 강의는 `spanning`이라는 이름을 선형대수의 span에 빗대어 설명했지만, 이 비유는 이름 이해용이며 시험 문제는 아니라고 직접 선을 그었습니다. 모든 subgraph를 확인하면 간선마다 포함 여부가 있어 $$2^{\lvert E\rvert}$$개이므로, 실제 풀이에서는 greedy algorithm인 Kruskal과 Prim을 사용합니다(PDF p. 11).

Kruskal은 간선을 가중치 오름차순으로 정렬하고, cycle을 만들지 않는 간선을 고릅니다. PDF pp. 21–22의 예처럼 `(u,v)`의 두 root가 같으면 이미 같은 연결 요소 안을 다시 잇는 간선이므로 제외합니다. 다르면 간선을 넣고 두 집합을 `union`합니다. 이 지점에서 [13강의 Union-Find](#algo-lec-13)가 실제 cycle 검사 도구가 됩니다. 정렬이 지배하므로 시간은 $$O(\lvert E\rvert\log\lvert E\rvert)$$이며, 단순 그래프에서는 이를 $$O(\lvert E\rvert\log\lvert V\rvert)$$로도 씁니다(PDF p. 23).

Prim은 정점 하나에서 시작해 현재 tree와 바깥을 잇는 가장 싼 후보로 경계를 넓힙니다(PDF p. 25). PDF p. 34에서는 새 정점을 넣을 때 후보 비용이 `10`에서 `5`처럼 계속 바뀌므로 min-heap이 필요합니다. 강의는 heap root 제거와 복원까지 포함한 `heappop` 비용을 $$O(\log N)$$으로 설명해, PDF p. 35의 $$O(1)$$ 표기를 바로잡았습니다. 인접 리스트와 binary heap을 쓰면 시간은 $$O(\lvert E\rvert\log\lvert V\rvert)$$입니다. MST는 **전체 연결 비용**을 줄이는 문제이며 두 정점 사이의 최단 경로를 보장하지 않습니다. 이 차이가 다음 회차의 single-source shortest path로 이어집니다.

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

## Lecture 15 · Single-Source Shortest Path
{: #algo-lec-15 }

15강은 [MST](#algo-lec-14)와 목적부터 구분합니다. MST는 무방향 그래프 전체를 싸게 연결하지만, single-source shortest path는 시작점 $$s$$를 고정하고 directed weighted graph의 모든 정점까지 최소 비용을 구합니다. 결과는 $$s$$가 root인 shortest-path tree입니다(PDF pp. 9–12). 두 문제 모두 greedy하게 tree를 키워 보일 수 있지만, 비교하는 비용이 “현재 tree에 붙는 간선”과 “$$s$$부터의 누적 거리”로 다릅니다.

Relaxation은 새 경로가 더 싸면 거리 기록과 이전 정점을 바꿉니다.

$$
d[v] \leftarrow \min(d[v], d[u]+w(u,v))
$$

$$d[u]$$는 $$s$$에서 $$u$$까지의 현재 최소 비용, $$w(u,v)$$는 간선 비용입니다. $$d[u]=7$$, $$w(u,v)=3$$, $$d[v]=13$$이면 후보 10이 더 작으므로 $$d[v]=10$$이 됩니다. Dijkstra는 모든 간선이 비음수일 때 최소 미확정 거리를 하나씩 확정합니다(PDF pp. 12–13). 따라서 heap 우선순위도 단일 간선 `w`가 아니라 갱신된 누적 거리 `dist[v]`여야 합니다. 이는 PDF p. 22의 코드 표기와 강의의 선택 기준을 대조해 확인한 구현 주의점입니다.

음수 간선은 Dijkstra의 확정 논리를 깨뜨립니다. PDF p. 24의 반례처럼 먼저 확정한 정점에 나중의 음수 간선이 더 싼 경로를 만들 수 있습니다. 합이 음수인 cycle에 도달할 수 있으면 cycle을 돌 때마다 비용이 줄어 최단 경로 자체가 정의되지 않습니다. Bellman–Ford는 음수 간선을 허용하고 모든 간선을 $$\lvert V\rvert-1$$번 완화합니다(PDF pp. 26–37). 그 뒤 한 번 더 거리가 줄면 도달 가능한 음수 cycle입니다. 강의는 Dijkstra와 Bellman–Ford의 조건 차이를 정리한 뒤 위상 정렬을 다음 주제로 예고했습니다.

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

## Lecture 16 · Topological Sorting
{: #algo-lec-16 }

16강은 “라면을 끓일 때 어떤 작업을 먼저 해야 하는가?”라는 예로 directed edge를 선행 관계로 읽습니다(PDF pp. 9–11). 간선 $$u\to v$$가 있으면 $$u$$가 $$v$$보다 앞에 와야 합니다. 답은 하나가 아닐 수 있지만, cycle이 없는 directed graph인 DAG에서만 모든 제약을 만족하는 순서가 존재합니다.

Kahn 알고리즘은 indegree가 0인 정점을 결과에 넣고, 그 정점과 outgoing edge를 제거합니다(PDF pp. 13–22). 실제 구현은 `graph[u]`에 $$u$$의 **outgoing 이웃**을 두고, 별도 배열에 각 정점의 **indegree**를 저장합니다. $$u$$를 제거할 때 `graph[u]`의 각 $$v$$에 대해 indegree를 1만 줄이면 됩니다. 강의는 슬라이드 용어를 잠시 의심했다가, 인접 리스트와 indegree 배열의 역할이 다름을 다시 확인했습니다. 라면 예제에서는 물 붓기처럼 선행 작업이 없는 항목부터 차례로 선택합니다.

DFS 방식은 반대로 후속 정점을 모두 처리한 뒤 현재 정점을 stack에 넣습니다(PDF pp. 24–30). $$K\to L$$이면 재귀 종료는 `L`, `K` 순서지만 stack을 역순으로 꺼내면 `K`, `L`이 됩니다. 두 방식 모두 $$O(\lvert V\rvert+\lvert E\rvert)$$입니다. Kahn이 $$\lvert V\rvert$$개보다 적게 출력하거나 DFS에서 recursion stack으로 back edge를 찾으면 cycle이 있습니다. 강의는 “제약을 지키는 한 순서”를 구한 뒤, 다음 회차에는 가능한 방문 순서를 넓게 탐색하는 TSP로 넘어갑니다.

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

## Lecture 17 · Traveling Salesman Problem
{: #algo-lec-17 }

17강의 TSP는 모든 정점을 한 번씩 방문하고 출발점으로 돌아오는 최소 비용 cycle을 찾습니다(PDF pp. 7–9). 출발점을 `1`로 고정하면 나머지 정점의 방문 순서는 $$(n-1)!$$개입니다. PDF는 전체 경우를 $$O(n!)$$로 요약하지만, 강의의 상태 공간 tree는 `1` 아래에 다음 도시를 하나씩 붙여 빠뜨림 없이 순서를 셉니다(PDF pp. 11–16). 방향이 없는 대칭 TSP에서 역순 cycle을 같은 것으로 세면 서로 다른 cycle 수는 다시 절반입니다.

Backtracking은 완성할 수 없거나 더 좋은 답이 될 수 없는 가지에서 돌아옵니다. PDF p. 24의 예에서는 비용 `40`인 완성 cycle을 이미 찾았는데 부분 경로 `1–3–2–4`의 누적 비용이 `49`입니다. 남은 간선 비용이 비음수라면 이후 비용은 줄지 않으므로 바로 버릴 수 있습니다.

Branch-and-bound는 현재 비용 $$g$$뿐 아니라 남은 최소 예상 비용 $$h$$도 더해 $$LB=g+h$$를 계산합니다. PDF pp. 28–30의 root lower bound는 각 정점의 최소 outgoing edge를 더한 `33`입니다. 첫 이동을 `1–4`로 고정하면 `30+23=53`이므로 현재 최선값 `40`보다 커서 tree 상단에서 가지를 제거합니다. Lower bound는 실제 최소 완성 비용보다 작거나 같아야 안전합니다. 너무 큰 값을 쓰면 최적해를 잘못 버립니다. 강의는 이 계산을 통해 brute force, backtracking, branch-and-bound의 가지치기 깊이를 비교하고 문자열 검색으로 단원을 전환했습니다.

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

## Lecture 18 · String Matching (1)
{: #algo-lec-18 }

18강은 문서 문자열 $$A$$의 길이를 $$n$$, 찾을 패턴 $$P$$의 길이를 $$m$$으로 두고, 웹페이지의 단어 검색을 알고리즘 문제로 바꿉니다(PDF pp. 7–10). Naïve matching은 PDF p. 13의 `boboycatsoaropt` 위에서 `soar`를 한 칸씩 옮겨 모든 정렬을 확인합니다. 정렬 하나마다 최대 $$m$$번 비교하고 정렬 위치가 $$O(n)$$개이므로 최악 시간은 $$O(nm)$$입니다. PDF p. 15의 Python 슬라이스는 오른쪽 경계를 포함하지 않으므로 길이 $$m$$을 비교하려면 `A[i:i+m-1]`이 아니라 `A[i:i+m]`이어야 합니다. 이는 검수 과정에서 자료와 실제 Python 규칙을 대조한 정정입니다.

KMP는 실패 직전까지 이미 맞은 정보를 버리지 않습니다. PDF pp. 17–18은 prefix와 suffix를 정의하고 `ababcaba`의 각 부분 문자열에 대한 LPS 길이를 만듭니다. PDF p. 19의 예에서는 `abcdabc`까지 맞고 다음 문자에서 실패했을 때, suffix `abc`가 prefix이기도 하다는 사실을 이용해 세 문자를 다시 비교하지 않습니다. 실패 함수 $$\pi$$는 이 LPS 정보를 “현재 위치에서 틀렸을 때 어디서 다시 비교할지”에 맞게 한 칸 옮긴 배열입니다(PDF pp. 20–21).

전처리로 $$\pi$$를 만드는 데 $$O(m)$$, 문서를 훑는 데 $$O(n)$$이 들어 전체 시간은 $$O(n+m)$$입니다(PDF p. 41). 중요한 관찰은 문서 포인터를 뒤로 돌리지 않고 패턴의 비교 위치만 LPS에 따라 바꾼다는 점입니다. 강의는 Naïve의 $$O(nm)$$과 KMP의 $$O(n+m)$$을 직접 비교해 정리하고, 다음 회차에 오른쪽부터 비교해 더 크게 건너뛰는 방법을 예고했습니다.

<details markdown="block">
<summary>Naïve 비교와 KMP 실패 함수</summary>

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-18-string-matching-01.pdf#page=13" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/source-figures/lecture-18-p13-naive.png" | relative_url }}" alt="문서 boboycatsoaropt 위에서 패턴 soar를 한 칸씩 오른쪽으로 옮기는 naïve matching 원본 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 18, p. 13. 노란 <code>soar</code>를 맨 왼쪽에 놓고 왼쪽부터 비교합니다. 첫 글자가 다르면 바로 한 칸 오른쪽으로 옮깁니다. 이 과정을 문서의 <code>soar</code>와 정렬될 때까지 반복하므로, 앞에서 확인한 비교를 다음 정렬에 재사용하지 않습니다.</figcaption>
</figure>

<figure class="study-source-figure">
  <a href="/assets/pdfs/study/algorithms/lecture-18-string-matching-01.pdf#page=21" target="_blank" rel="noopener"><img src="/assets/images/study/algorithms/source-figures/lecture-18-p21-failure-function.png" alt="같은 패턴에 대한 LPS 값과 불일치 위치에서 읽는 실패 함수 값을 비교한 표" loading="lazy"></a>
  <figcaption>Lecture 18, p. 21. 먼저 위 LPS 행에서 현재 글자까지 맞았을 때 보존할 접두사 길이를 읽습니다. 아래 실패 함수는 현재 글자에서 틀렸을 때 쓰므로 그 값을 한 칸 오른쪽으로 옮깁니다. 불일치가 나면 이 길이만큼의 접두사는 이미 맞았다고 두고 비교를 이어갑니다.</figcaption>
</figure>

</details>

## Lecture 19 · String Matching (2)
{: #algo-lec-19 }

19강은 KMP가 왼쪽부터 비교한다는 점을 복습한 뒤, 패턴의 오른쪽부터 비교하면 한 번에 여러 칸을 안전하게 건너뛸 수 있는지 묻습니다(PDF pp. 9–10). Boyer–Moore–Horspool에서 패턴이 `tiger`이고 창의 마지막 문자가 패턴에 없는 `b`라면 패턴 길이인 5칸을 옮깁니다. 마지막 문자가 `i`라면 패턴 안의 `i`와 맞추도록 3칸 옮깁니다(PDF pp. 11–12). `rational`처럼 같은 문자가 여러 번 나오면 가능한 일치를 건너뛰지 않도록 더 작은 jump를 택합니다. 따라서 `a`의 jump는 오른쪽 `a`를 기준으로 한 `1`입니다(PDF p. 13).

Boyer–Moore는 두 단서를 함께 사용합니다. Bad character rule은 실패한 문자를 기준으로 옮기고, good suffix rule은 오른쪽에서 이미 맞은 suffix가 패턴의 다른 위치와 맞도록 옮깁니다. PDF p. 21의 예에서 두 규칙이 각각 4칸과 3칸을 제안하면, 가능한 일치를 보존하는 범위에서 더 큰 4칸을 고릅니다. Horspool과 Boyer–Moore 모두 오른쪽부터 비교하지만, Horspool은 창의 마지막 문자 하나를 기준으로 한 jump를 쓰고 Boyer–Moore는 실제 실패 문자와 맞은 suffix까지 봅니다.

자료는 최선 $$O(n/m)$$, 단순 구현의 최악 $$O(nm)$$을 제시합니다(PDF p. 23). 다만 같은 쪽의 `A=aaaaaaaaaa`, `P=aaaab`는 오른쪽 첫 비교에서 매번 바로 실패하므로 최악 예가 아닙니다. 오른쪽의 `a` 네 개를 모두 맞춘 뒤 `b`에서 실패하는 `P=baaaa`라면 jump가 1이고, 여섯 정렬에서 5번씩 총 30번 비교해 의도한 반복 비교가 나타납니다. 이 반례 정정은 강의 발화를 바꾼 것이 아니라 PDF 예시와 비교 순서를 검수한 결과입니다. 강의는 두 이동 규칙을 정리한 뒤, 구체적 알고리즘에서 문제 난이도 분류로 넘어가는 NP-completeness를 예고했습니다.

<details markdown="block">
<summary>Horspool과 Boyer–Moore의 이동 폭</summary>

<figure class="study-source-figure">
  <a href="/assets/pdfs/study/algorithms/lecture-19-string-matching-02.pdf#page=13" target="_blank" rel="noopener"><img src="/assets/images/study/algorithms/source-figures/lecture-19-p13-horspool-jump.png" alt="Horspool의 패턴별 문자 이동 표를 만드는 예시" loading="lazy"></a>
  <figcaption>Lecture 19, p. 13. <code>rational</code>의 마지막 글자 <code>l</code>은 jump 계산에서 제외합니다. <code>a</code>가 두 번 나오면 오른쪽 끝에 더 가까운 <code>a</code>를 택해 jump <code>1</code>을 기록합니다. 창의 마지막 글자가 <code>a</code>일 때 한 칸 옮기면 그 <code>a</code>와 패턴의 오른쪽 <code>a</code>가 정렬되고, 가능한 일치를 건너뛰지 않습니다.</figcaption>
</figure>

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-19-string-matching-02.pdf#page=21" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/source-figures/lecture-19-p21-boyer-moore.png" | relative_url }}" alt="Boyer–Moore에서 bad character와 good suffix 규칙이 제안하는 두 이동 위치를 비교하는 원본 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 19, p. 21. 오른쪽부터 비교해 초록색 <code>in</code>은 맞았지만 빨간 <code>a</code>에서 실패합니다. Bad character rule은 두 <code>a</code>를 맞추어 4칸 이동합니다. Good suffix rule은 이미 맞은 <code>in</code>을 패턴의 다른 <code>in</code>과 맞추어 3칸 이동합니다. 더 큰 안전한 이동인 bad character의 4칸을 선택합니다.</figcaption>
</figure>

</details>

## Lecture 20 · NP-Completeness
{: #algo-lec-20 }

20강은 지금까지 “알고리즘을 아는 문제”를 풀었다면, 이번에는 효율적인 풀이가 알려지지 않은 문제를 어떻게 설명할지 묻습니다. PDF pp. 10–13은 문제를 풀 수 있는지와 다항 시간에 풀 수 있는지를 나누고, 풀 수 없는 문제는 이번 강의에서 다루지 않는다고 명시합니다. 강의와 PDF p. 18은 상사가 어려운 문제를 시킨 상황을 예로 들어, 단순히 “못 풀겠습니다”가 아니라 문제의 난이도 분류를 근거로 보고하는 관점을 소개합니다. 분석 대상은 yes/no로 답하는 **결정 문제**입니다. 최단 거리처럼 값을 구하는 최적화 문제도 “길이 100 이하인 경로가 존재하는가?”로 바꿔 살펴볼 수 있습니다(PDF p. 20).

- **P:** 결정 문제를 다항 시간에 해결할 수 있습니다.
- **NP:** `yes` 답의 certificate가 주어졌을 때 다항 시간에 검증할 수 있습니다. `Non-Polynomial`의 약자가 아닙니다.
- **NP-hard:** 모든 NP 문제가 그 문제로 다항 시간에 환원됩니다. NP에 속할 필요는 없습니다.
- **NP-complete:** NP에 속하면서 NP-hard입니다.

PDF pp. 22–23의 일반화된 Sudoku는 “답을 찾는 일”과 “채운 답이 각 행·열·구역 규칙을 지키는지 검사하는 일”의 차이를 보여 줍니다. 풀 수 있으면 검증도 할 수 있으므로 $$P\subseteq NP$$이지만, $$P=NP$$인지는 아직 증명되지 않았습니다(PDF p. 24). 강의는 이 열린 문제 자체의 깊은 증명보다 해결과 검증의 차이를 이해시키는 데 초점을 둡니다.

환원 $$A\le_p B$$는 $$A$$의 입력을 다항 시간에 $$B$$의 입력으로 바꾸고, 두 입력의 yes/no 답을 같게 보존합니다(PDF p. 27). Hamiltonian Cycle을 TSP 결정 문제로 바꾸는 예에서는 기존 간선 비용을 `1`, 없는 간선 비용을 `∞`, 기준값을 $$K=n$$으로 둡니다(PDF pp. 28–29). 그러면 비용 $$n$$ 이하 cycle은 원래 간선만 써야 하므로 원래 그래프의 Hamiltonian cycle과 정확히 대응합니다. 이 예는 [17강의 TSP](#algo-lec-17)를 다시 사용하면서, **알려진 어려운 문제에서 새 문제로** 환원해야 새 문제의 어려움을 보일 수 있음을 설명합니다. 새 문제 $$B$$가 NP-hard임을 보이려면 알려진 NP-hard 문제 $$A$$를 $$A\le_p B$$ 방향으로 바꾸고, NP-complete라고 결론내리려면 $$B\in NP$$도 별도로 확인합니다(PDF pp. 31–33).

NP-completeness도 기말 범위에 포함됩니다. 강사는 시험을 위해서는 이 분야의 큰 그림을 이해하는 것이 중요하다고 설명했습니다. 먼저 P·NP·NP-hard·NP-complete의 차이, 답을 찾는 일과 검증하는 일의 차이, 환원의 방향을 정리하세요. Hamiltonian Cycle과 SAT는 이 관계를 구체적으로 확인하는 예입니다(PDF pp. 27–33).

<details markdown="block">
<summary>NP-complete 관계와 Hamiltonian Cycle 환원</summary>

<figure class="study-source-figure">
  <a href="/assets/pdfs/study/algorithms/lecture-20-np-completeness.pdf#page=25" target="_blank" rel="noopener"><img src="/assets/images/study/algorithms/source-figures/lecture-20-p25-np-complete.png" alt="NP와 NP-hard의 공통 영역으로 NP-complete를 표시한 도식" loading="lazy"></a>
  <figcaption>Lecture 20, p. 25. 두 조건이 겹치는 곳을 보세요. 답의 후보를 다항 시간에 검사할 수 있어야 하고(NP), 모든 NP 문제가 그 문제로 다항 시간에 환원되어야 합니다(NP-hard). 이 그림은 P와 NP가 다르다는 증명이 아닙니다.</figcaption>
</figure>

<figure class="study-source-figure">
  <a href="{{ "/assets/pdfs/study/algorithms/lecture-20-np-completeness.pdf#page=29" | relative_url }}" target="_blank" rel="noopener"><img src="{{ "/assets/images/study/algorithms/source-figures/lecture-20-p29-ham-cycle-tsp-reduction.png" | relative_url }}" alt="Hamiltonian Cycle 그래프를 완전 가중 그래프로 바꾸어 TSP에 환원하는 원본 슬라이드" loading="lazy"></a>
  <figcaption>Lecture 20, p. 29. 슬라이드는 <code>G</code>의 기존 간선에 비용 1, 새로 채운 빨간 간선에 <code>∞</code>를 둡니다. <code>K=n</code>일 때 새 간선을 하나라도 쓰면 기준값을 넘으므로 탈락합니다. 따라서 비용 n 이하의 순회와 <code>G</code>의 Hamiltonian cycle이 정확히 대응합니다.</figcaption>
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
