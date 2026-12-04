---
layout: default
title: "Algorithms: Final Quiz"
permalink: /study/algorithms/final-quiz/
quiz_questions:
  - prompt: "정점 10,000개와 간선 20,000개인 sparse graph를 저장하고 전체를 탐색할 때 가장 알맞은 표현은 무엇입니까?"
    choices:
      - "Adjacency matrix, 공간 O(|V|+|E|)"
      - "Adjacency list, 공간 O(|V|+|E|)"
      - "Adjacency matrix, 공간 O(|E|)"
      - "Union-Find, 공간 O(|V|^2)"
    answer_index: 1
    wrong_reasons:
      - "인접 행렬은 실제 간선 수와 무관하게 모든 정점 쌍의 칸을 저장하므로 공간이 O(|V|^2)입니다."
      - null
      - "인접 행렬의 크기는 간선 수 |E|가 아니라 정점 수의 제곱 |V|^2에 따라 정해집니다."
      - "Union-Find는 연결 요소의 합치기와 대표 조회를 위한 구조이며 그래프의 모든 간선을 저장하거나 탐색하지 못합니다."
    explanation: "Sparse graph의 실제 간선만 저장하는 인접 리스트가 적합합니다. 인접 행렬은 간선 수와 무관하게 O(|V|^2) 공간을 사용합니다."
  - prompt: "비가중 그래프에서 시작점으로부터 지나가는 간선 수가 최소인 경로를 찾는 알고리즘은 무엇입니까?"
    choices:
      - "DFS"
      - "Kruskal"
      - "BFS"
      - "KMP"
    answer_index: 2
    wrong_reasons:
      - "DFS는 한 경로를 깊게 따라가므로 먼저 찾은 경로가 최소 간선 수 경로라는 보장이 없습니다."
      - "Kruskal은 그래프 전체를 최소 비용으로 연결하는 MST 알고리즘이며 시작점별 최단 경로를 구하지 않습니다."
      - null
      - "KMP는 문자열에서 패턴을 찾는 알고리즘이며 그래프 경로를 탐색하지 않습니다."
    explanation: "BFS는 같은 level을 한 층씩 방문하므로 비가중 그래프에서 최소 간선 수 경로를 구합니다. 가중치 합의 최솟값과는 다릅니다."
  - prompt: "Union-Find에서 두 원소가 같은 집합인지 안전하게 확인하는 식은 무엇입니까?"
    choices:
      - "find(x) == find(y)"
      - "parent[x] == parent[y]"
      - "rank[x] == rank[y]"
      - "x == y"
    answer_index: 0
    wrong_reasons:
      - null
      - "같은 집합의 원소도 트리 중간의 직접 parent는 서로 다를 수 있으므로 대표 root까지 찾지 않으면 안전한 판정이 아닙니다."
      - "rank는 union 시 트리 높이를 제어하는 휴리스틱 값이며 같은 집합 소속을 나타내지 않습니다."
      - "x == y는 두 원소가 동일한지만 확인하며 서로 다른 원소가 같은 집합에 속하는 경우를 놓칩니다."
    explanation: "중간 parent는 path compression과 union 방향에 따라 다를 수 있습니다. root를 반환하는 find의 결과를 비교해야 합니다."
  - prompt: "모든 지점을 연결하되 설치한 간선 가중치의 총합을 최소화하려면 어떤 문제로 모델링합니까?"
    choices:
      - "Single-Source Shortest Path"
      - "Topological Sorting"
      - "String Matching"
      - "Minimum Spanning Tree"
    answer_index: 3
    wrong_reasons:
      - "SSSP는 한 출발점에서 각 정점까지의 경로 비용을 최소화하며 선택한 전체 간선의 총합을 최소화하지 않습니다."
      - "Topological Sorting은 DAG의 선후 관계를 만족하는 정점 순서를 구하며 연결 비용을 최적화하지 않습니다."
      - "String Matching은 문서 안에서 패턴의 위치를 찾는 문제이며 가중 그래프 연결과 관계없습니다."
      - null
    explanation: "MST는 모든 정점을 잇는 전체 간선 비용을 줄입니다. 한 출발지에서 각 목적지까지의 경로 비용을 줄이는 최단 경로 문제와 목적이 다릅니다."
  - prompt: "음수 간선이 있지만 출발지에서 도달 가능한 음수 cycle은 없는 그래프의 single-source shortest path에 알맞은 알고리즘은 무엇입니까?"
    choices:
      - "Dijkstra"
      - "Bellman-Ford"
      - "Prim"
      - "Boyer-Moore"
    answer_index: 1
    wrong_reasons:
      - "Dijkstra는 모든 간선 가중치가 비음수일 때만 꺼낸 정점의 거리를 안전하게 확정할 수 있습니다."
      - null
      - "Prim은 모든 정점을 최소 총비용으로 연결하는 MST 알고리즘이며 출발점별 최단 거리를 구하지 않습니다."
      - "Boyer-Moore는 문자열 패턴 검색 알고리즘이며 가중 그래프의 최단 경로를 계산하지 않습니다."
    explanation: "Dijkstra의 거리 확정 논리는 음수 간선이 없을 때 성립합니다. Bellman-Ford는 음수 간선을 허용하고 음수 cycle도 검사합니다."
  - prompt: "Kahn 알고리즘이 |V|개보다 적은 정점만 출력한 뒤 멈췄습니다. 무엇을 의미합니까?"
    choices:
      - "위상 순서가 정확히 하나입니다."
      - "그래프가 무방향입니다."
      - "Directed cycle이 있습니다."
      - "모든 정점의 indegree가 0입니다."
    answer_index: 2
    wrong_reasons:
      - "위상 순서의 유일성은 매 단계 선택 가능한 indegree 0 정점이 하나인지로 판단하며 출력 정점 수 부족과는 다른 조건입니다."
      - "Kahn 알고리즘은 방향 그래프의 indegree를 사용하므로 출력 중단만으로 그래프가 무방향이라고 결론낼 수 없습니다."
      - null
      - "모든 정점의 indegree가 0이면 처음부터 모든 정점을 출력할 수 있으므로 |V|개보다 적게 끝나지 않습니다."
    explanation: "남은 정점 중 indegree 0인 정점이 없다는 것은 남은 부분에 directed cycle이 있음을 뜻합니다."
  - prompt: "TSP branch-and-bound의 안전한 lower bound가 만족해야 할 조건은 무엇입니까?"
    choices:
      - "실제 가능한 최소 완성 비용을 넘지 않아야 합니다."
      - "현재까지 찾은 최선 비용보다 항상 커야 합니다."
      - "정확한 최적 비용과 항상 같아야 합니다."
      - "현재 누적 비용보다 작아야 합니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "Lower bound가 현재 최선 비용보다 크거나 같으면 그 가지를 자를 수 있지만 모든 상태에서 항상 커야 하는 것은 아닙니다."
      - "Lower bound는 실제 최소 완성 비용 이하이면 안전하며 최적 비용과 정확히 같을 필요는 없습니다."
      - "Lower bound는 현재 비용에 남은 최소 추가 비용을 포함할 수 있으므로 현재 누적 비용보다 작아야 한다는 조건은 없습니다."
    explanation: "Lower bound가 실제 최소 완성 비용보다 크면 최적해가 있는 가지를 잘못 제거할 수 있습니다. 작으면 가지치기가 약해질 뿐 정확성은 유지됩니다."
  - prompt: "KMP가 탐색 실패 뒤 재사용하는 정보는 무엇입니까?"
    choices:
      - "그래프 정점의 indegree"
      - "현재 경로의 lower bound"
      - "간선의 최소 가중치"
      - "이미 맞은 구간의 prefix와 suffix가 겹치는 길이"
    answer_index: 3
    wrong_reasons:
      - "Indegree는 방향 그래프의 위상 정렬에 쓰는 값이며 문자열의 일치 구간을 나타내지 않습니다."
      - "Lower bound는 branch-and-bound에서 가지치기 가능성을 판단하는 비용 추정치이며 KMP 전처리 정보가 아닙니다."
      - "최소 간선 가중치는 그래프 최적화에 쓰는 값이며 문자열 패턴의 겹침을 설명하지 않습니다."
      - null
    explanation: "LPS는 이미 일치한 패턴 구간의 가장 긴 proper prefix이면서 suffix인 길이입니다. KMP는 이 정보를 이용해 문서 포인터를 되돌리지 않습니다."
  - prompt: "NP-complete 문제를 가장 알맞게 설명한 것은 무엇입니까?"
    choices:
      - "다항 시간에 풀 수 있다고 증명된 모든 문제"
      - "NP에 속하면서 NP-hard인 결정 문제"
      - "답을 다항 시간에 검증할 수 없는 문제"
      - "정답이 존재하지 않는 문제"
    answer_index: 1
    wrong_reasons:
      - "다항 시간에 풀 수 있다고 알려진 결정 문제는 P에 속하며 NP-complete의 정의와 다릅니다."
      - null
      - "NP 문제는 주어진 인증서의 정답 여부를 다항 시간에 검증할 수 있으므로 이 설명은 반대입니다."
      - "NP-complete 여부는 특정 입력에 정답이 존재하는지가 아니라 NP 소속과 NP-hard 성질로 구분합니다."
    explanation: "NP-complete는 주어진 인증서를 다항 시간에 검증할 수 있는 NP에 속하고, 동시에 모든 NP 문제만큼 어려운 NP-hard 성질을 가집니다."
  - prompt: "BFS와 Dijkstra가 서로 다른 조건에서 사용되는 이유를 설명하세요."
    sample: "BFS는 모든 간선을 같은 비용으로 보고 지나간 간선 수가 최소인 경로를 찾습니다. Dijkstra는 서로 다른 비음수 가중치의 합을 비교합니다. 음수 간선이 있으면 Dijkstra의 거리 확정 논리가 깨집니다."
    explanation: "BFS의 level과 Dijkstra의 누적 가중치, 그리고 Dijkstra의 비음수 조건을 모두 언급했는지 확인합니다."
  - prompt: "Kruskal에서 Union-Find가 cycle을 막는 과정을 설명하세요."
    sample: "가중치순으로 간선을 볼 때 두 끝점의 root가 같으면 이미 같은 연결 요소에 있으므로 그 간선을 추가하면 cycle이 생깁니다. root가 다를 때만 간선을 선택하고 두 집합을 union합니다."
    explanation: "간선 선택 전 root 비교, 같은 root일 때 제외, 다른 root일 때 union하는 세 단계를 포함합니다."
  - prompt: "P, NP, NP-hard, NP-complete를 해결과 검증의 관점에서 큰 그림으로 구분하세요."
    sample: "P는 다항 시간에 해결할 수 있는 결정 문제입니다. NP는 주어진 인증서를 다항 시간에 검증할 수 있습니다. NP-hard는 모든 NP 문제만큼 어렵지만 NP에 속할 필요는 없습니다. NP-complete는 NP에 속하면서 NP-hard입니다."
    explanation: "상세 환원 증명보다 P의 해결, NP의 검증, NP-hard의 난이도, NP-complete의 두 조건을 구분했는지 확인합니다."
---

# Algorithms: Final Quiz

Practice Lecture 12–20 with multiple-choice and written-response questions. Select or write an answer before revealing feedback. These are author-created study questions, not official exam questions.

[Return to Algorithms Final Review]({{ "/study/algorithms/final-review/" | relative_url }})

{% include final-quiz.html %}
