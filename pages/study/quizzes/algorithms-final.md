---
layout: default
title: "Algorithms: Final Quiz"
permalink: /study/algorithms/final-quiz/
quiz_questions:
  - topic: "그래프 표현"
    prompt: "정점 10,000개와 간선 20,000개인 sparse graph를 저장하고 전체를 탐색할 때 가장 알맞은 표현은 무엇입니까?"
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
  - topic: "BFS"
    prompt: "비가중 그래프에서 시작점으로부터 지나가는 간선 수가 최소인 경로를 찾는 알고리즘은 무엇입니까?"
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
  - topic: "Union-Find"
    prompt: "Union-Find에서 두 원소가 같은 집합인지 안전하게 확인하는 식은 무엇입니까?"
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
  - topic: "Minimum Spanning Tree"
    prompt: "모든 지점을 연결하되 설치한 간선 가중치의 총합을 최소화하려면 어떤 문제로 모델링합니까?"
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
  - topic: "Bellman-Ford"
    prompt: "음수 간선이 있지만 출발지에서 도달 가능한 음수 cycle은 없는 그래프의 single-source shortest path에 알맞은 알고리즘은 무엇입니까?"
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
  - topic: "Kahn 위상 정렬"
    prompt: "Kahn 알고리즘이 |V|개보다 적은 정점만 출력한 뒤 멈췄습니다. 무엇을 의미합니까?"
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
  - topic: "TSP Branch-and-Bound"
    prompt: "TSP branch-and-bound의 안전한 lower bound가 만족해야 할 조건은 무엇입니까?"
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
  - topic: "KMP"
    prompt: "KMP가 탐색 실패 뒤 재사용하는 정보는 무엇입니까?"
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
  - topic: "복잡도 분류"
    prompt: "NP-complete 문제를 가장 알맞게 설명한 것은 무엇입니까?"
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
  - topic: "BFS와 Dijkstra 선택"
    prompt: "BFS와 Dijkstra가 서로 다른 조건에서 사용되는 이유를 설명하세요."
    sample: "BFS는 모든 간선을 같은 비용으로 보고 지나간 간선 수가 최소인 경로를 찾습니다. Dijkstra는 서로 다른 비음수 가중치의 합을 비교합니다. 음수 간선이 있으면 Dijkstra의 거리 확정 논리가 깨집니다."
    explanation: "BFS의 level과 Dijkstra의 누적 가중치, 그리고 Dijkstra의 비음수 조건을 모두 언급했는지 확인합니다."
  - topic: "Kruskal"
    prompt: "Kruskal에서 Union-Find가 cycle을 막는 과정을 설명하세요."
    sample: "가중치순으로 간선을 볼 때 두 끝점의 root가 같으면 이미 같은 연결 요소에 있으므로 그 간선을 추가하면 cycle이 생깁니다. root가 다를 때만 간선을 선택하고 두 집합을 union합니다."
    explanation: "간선 선택 전 root 비교, 같은 root일 때 제외, 다른 root일 때 union하는 세 단계를 포함합니다."
  - topic: "복잡도 분류"
    prompt: "P, NP, NP-hard, NP-complete를 해결과 검증의 관점에서 큰 그림으로 구분하세요."
    sample: "P는 다항 시간에 해결할 수 있는 결정 문제입니다. NP는 주어진 인증서를 다항 시간에 검증할 수 있습니다. NP-hard는 모든 NP 문제만큼 어렵지만 NP에 속할 필요는 없습니다. NP-complete는 NP에 속하면서 NP-hard입니다."
    explanation: "상세 환원 증명보다 P의 해결, NP의 검증, NP-hard의 난이도, NP-complete의 두 조건을 구분했는지 확인합니다."
  - topic: "그래프 표현"
    prompt: "방향 그래프의 인접 행렬에서 A[2][5]=1이고 A[5][2]=0입니다. 이 두 값이 뜻하는 것은 무엇입니까?"
    input_figure:
      src: "/assets/images/study/algorithms/supplementary/q1-adjacency-matrix.svg"
      alt: "행은 출발 정점, 열은 도착 정점인 인접 행렬의 일부입니다. 2행 5열은 1이고 5행 2열은 0입니다."
      caption: "행에서 열로 읽습니다. 두 칸은 서로 반대 방향을 나타냅니다."
    choices:
      - "2에서 5로 가는 간선만 있습니다."
      - "5에서 2로 가는 간선만 있습니다."
      - "2와 5 사이에 양방향 간선이 있습니다."
      - "2와 5는 같은 연결 요소에 속하지 않습니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "행은 출발 정점, 열은 도착 정점입니다. A[5][2]=0이므로 5에서 2로 가는 간선은 없습니다."
      - "방향 그래프에서는 A[2][5]와 A[5][2]가 독립적입니다. 두 값이 모두 1이어야 양방향 간선입니다."
      - "인접 행렬의 두 칸만으로 다른 경유 경로의 존재까지 판단할 수는 없습니다."
    explanation: "방향 그래프의 인접 행렬은 행을 출발점, 열을 도착점으로 읽습니다."
  - topic: "BFS"
    prompt: "그림의 무방향 비가중 그래프에서 A부터 BFS를 실행합니다. A에서 F까지의 최소 간선 수를 쓰세요."
    input_figure:
      src: "/assets/images/study/algorithms/supplementary/final-quiz-bfs-shortest.svg"
      alt: "A는 B와 C에, B는 D에, C는 E에, D는 F에 연결된 무방향 그래프입니다. 시작점은 A이고 목표는 F입니다."
      caption: "BFS의 한 level이 간선 한 개를 뜻합니다."
    answer: 3
    tolerance: 0.001
    unit: "개"
    response_label: "최소 간선 수"
    explanation: "최단 경로 A-B-D-F는 간선 3개를 지납니다. BFS level은 비가중 그래프에서 최소 간선 수와 같습니다."
  - topic: "Union-Find"
    prompt: "처음에 원소 1, 2, 3, 4, 5가 각각 다른 집합입니다. union(1,2), union(3,4), union(2,3)을 차례로 수행한 뒤 집합은 몇 개입니까?"
    answer: 2
    tolerance: 0.001
    unit: "개"
    response_label: "집합 수"
    explanation: "세 번의 union이 서로 다른 root를 합쳐 {1,2,3,4}와 {5} 두 집합이 남습니다."
  - topic: "Minimum Spanning Tree"
    prompt: "정점 A, B, C의 무방향 간선 가중치가 AB=2, BC=3, AC=4입니다. MST의 총가중치를 쓰세요."
    input_figure:
      src: "/assets/images/study/algorithms/supplementary/q1-mst-triangle.svg"
      alt: "정점 A, B, C가 삼각형으로 연결된 무방향 그래프입니다. AB의 가중치는 2, BC는 3, AC는 4입니다."
      caption: "모든 정점을 연결하되 cycle 없이 고를 간선을 비교하세요."
    answer: 5
    tolerance: 0.001
    response_label: "MST 총가중치"
    explanation: "가장 싼 두 간선 AB와 BC가 모든 정점을 cycle 없이 연결하므로 총가중치는 5입니다. A에서 C까지의 직통 최단 경로 문제와 구분해야 합니다."
  - topic: "Bellman-Ford"
    prompt: "출발점 S에서 간선 S→A=4, S→B=5, A→B=−3이 있습니다. Bellman-Ford가 구하는 S에서 B까지의 최단 거리를 쓰세요."
    input_figure:
      src: "/assets/images/study/algorithms/supplementary/q1-bellman-ford-three.svg"
      alt: "S에서 A로 가중치 4, S에서 B로 가중치 5, A에서 B로 가중치 마이너스 3인 방향 그래프입니다."
      caption: "직접 가는 비용과 A를 거치는 누적 비용을 비교하세요."
    answer: 1
    tolerance: 0.001
    response_label: "최단 거리"
    explanation: "직접 경로 비용은 5이고 S-A-B 경로 비용은 4+(−3)=1이므로 최단 거리는 1입니다."
  - topic: "Kahn 위상 정렬"
    prompt: "간선 A→C, B→C, C→D가 있는 DAG에서 Kahn 알고리즘의 시작 ready 집합과 유효한 출력 순서는 무엇입니까?"
    input_figure:
      src: "/assets/images/study/algorithms/supplementary/q1-kahn-dag.svg"
      alt: "A와 B에서 C로 화살표가 들어오고 C에서 D로 화살표가 나가는 방향 비순환 그래프입니다."
      caption: "처음에는 들어오는 화살표가 없는 정점을 찾으세요."
    choices:
      - "ready={A,B}, 출력 A,B,C,D"
      - "ready={C}, 출력 C,A,B,D"
      - "ready={D}, 출력 D,C,A,B"
      - "ready={A}, 출력 A,C,B,D"
    answer_index: 0
    wrong_reasons:
      - null
      - "C는 A와 B에서 들어오는 간선 두 개가 있어 초기 indegree가 2입니다."
      - "D는 C에서 들어오는 간선이 있어 초기 indegree가 1입니다."
      - "B도 indegree가 0이므로 시작 ready 집합에 포함됩니다. 또한 C를 B보다 먼저 출력하면 B→C 제약을 어깁니다."
    explanation: "초기 indegree가 0인 A와 B는 어느 순서로든 먼저 처리할 수 있고, 두 정점이 모두 제거된 뒤 C와 D가 이어집니다."
  - topic: "TSP Branch-and-Bound"
    prompt: "현재 최선의 완성 순회 비용이 40입니다. 두 미완성 상태 X와 Y의 안전한 lower bound가 각각 42와 37일 때 올바른 처리는 무엇입니까?"
    choices:
      - "X만 가지치기하고 Y는 계속 탐색합니다."
      - "Y만 가지치기하고 X는 계속 탐색합니다."
      - "X와 Y를 모두 가지치기합니다."
      - "X와 Y를 모두 반드시 끝까지 탐색합니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "X의 하한 42는 현재 최선 40 이상이므로 X가 더 좋은 해를 만들 수 없습니다. Y의 하한 37만으로는 가지치기할 수 없습니다."
      - "Y의 하한 37은 실제 완성 비용이 40보다 작을 가능성을 남기므로 안전하게 제거할 수 없습니다."
      - "안전한 하한이 현재 최선 이상인 X는 더 좋은 완성 순회를 만들 수 없어 탐색할 필요가 없습니다."
    explanation: "최솟값을 찾을 때 안전한 lower bound가 incumbent 이상인 상태만 가지치기할 수 있습니다."
  - topic: "KMP"
    prompt: "패턴 ABAB의 표준 LPS 배열에서 마지막 원소 LPS[3]의 값을 쓰세요."
    answer: 2
    tolerance: 0.001
    response_label: "LPS[3]"
    explanation: "ABAB의 가장 긴 proper prefix이면서 suffix는 AB이며 길이는 2입니다."
  - topic: "BFS와 Dijkstra 선택"
    prompt: "도로마다 이동 시간이 서로 다르지만 모두 0 이상입니다. 한 출발지에서 각 지점까지 최소 이동 시간을 구할 때 가장 알맞은 선택은 무엇입니까?"
    choices:
      - "BFS로 지나간 도로 수만 셉니다."
      - "Dijkstra로 누적 이동 시간을 비교합니다."
      - "DFS로 처음 발견한 경로를 확정합니다."
      - "Kruskal로 MST를 만든 뒤 그 경로만 사용합니다."
    answer_index: 1
    wrong_reasons:
      - "BFS level은 모든 간선 비용이 같을 때의 최소 간선 수입니다. 서로 다른 이동 시간의 합을 최소화하지 않습니다."
      - null
      - "DFS가 먼저 발견한 경로는 최소 누적 비용 경로라는 보장이 없습니다."
      - "MST는 전체 선택 간선의 총합을 줄이며 특정 출발지의 각 목적지 최단 경로를 보장하지 않습니다."
    explanation: "서로 다른 비음수 가중치의 누적합을 최소화하므로 Dijkstra가 적합합니다."
  - topic: "Kruskal"
    prompt: "정점 A, B, C, D와 간선 AB=1, BC=2, AC=3, CD=4, BD=5가 있습니다. Kruskal이 만드는 MST의 총가중치를 쓰세요."
    input_figure:
      src: "/assets/images/study/algorithms/supplementary/q1-kruskal-weighted.svg"
      alt: "정점 A, B, C, D의 무방향 가중 그래프입니다. AB는 1, BC는 2, AC는 3, CD는 4, BD는 5입니다."
      caption: "가중치가 작은 간선부터 검사하되 cycle을 만드는 간선은 건너뜁니다."
    answer: 7
    tolerance: 0.001
    response_label: "MST 총가중치"
    explanation: "AB=1과 BC=2를 선택하고, AC=3은 cycle을 만들어 건너뜁니다. 다음 CD=4를 선택하므로 총가중치는 7입니다."
  - topic: "DFS 그래프 순회"
    prompt: "DFS가 BFS와 구별되는 핵심 방문 방식은 무엇입니까?"
    choices:
      - "Queue로 같은 level을 먼저 모두 방문합니다."
      - "한 갈래를 깊게 따라간 뒤 되돌아옵니다."
      - "가중치가 가장 작은 간선을 항상 먼저 고릅니다."
      - "모든 정점의 indegree를 0으로 만듭니다."
    answer_index: 1
    wrong_reasons:
      - "Queue로 level별 방문을 수행하는 방식은 BFS입니다."
      - null
      - "DFS의 방문 순서는 간선 가중치의 최솟값을 선택하는 규칙이 아닙니다."
      - "Indegree 제거는 Kahn 위상 정렬의 절차이며 일반 DFS 순회와 다릅니다."
    explanation: "DFS는 재귀 call stack이나 명시적 stack으로 현재 갈래를 끝까지 탐색한 뒤 이전 분기로 돌아옵니다."
  - topic: "DFS 그래프 순회"
    prompt: "그림의 무방향 그래프에서 A부터 재귀 DFS를 실행합니다. 각 정점의 이웃은 알파벳순으로 방문합니다. 세 번째로 처음 방문하는 정점은 무엇입니까?"
    input_figure:
      src: "/assets/images/study/algorithms/supplementary/final-quiz-dfs-order.svg"
      alt: "A는 B와 C에 연결되고 B는 D에 연결된 무방향 그래프. 시작 정점은 A이며 이웃은 알파벳순으로 방문합니다."
      caption: "한 갈래를 끝까지 따라간 뒤 이전 분기로 돌아옵니다."
    choices:
      - "A"
      - "B"
      - "C"
      - "D"
    answer_index: 3
    wrong_reasons:
      - "A는 시작 정점이므로 첫 번째로 방문합니다."
      - "A의 첫 이웃 B는 두 번째로 방문합니다."
      - "DFS는 B의 미방문 이웃 D를 먼저 깊게 방문한 뒤 A로 돌아와 C를 방문합니다."
      - null
    explanation: "방문 순서는 A, B, D, C입니다. DFS는 현재 정점 B의 갈래를 마친 뒤 A의 다음 이웃 C로 돌아갑니다."
  - topic: "Prim"
    prompt: "Prim이 다음 MST 간선을 고르는 기준은 무엇입니까?"
    choices:
      - "그래프 전체에서 아직 보지 않은 가장 싼 간선"
      - "현재 트리와 바깥 정점을 잇는 간선 중 가장 싼 간선"
      - "출발점에서 누적 거리가 가장 짧은 정점의 모든 간선"
      - "두 끝점의 indegree가 모두 0인 간선"
    answer_index: 1
    wrong_reasons:
      - "그래프 전체의 간선을 정렬해 보는 방식은 Kruskal입니다. Prim은 현재 트리의 경계를 기준으로 선택합니다."
      - null
      - "출발점부터의 누적 거리를 확정하는 기준은 Dijkstra이며 Prim의 MST 선택 기준과 다릅니다."
      - "Indegree는 방향 그래프의 위상 정렬에서 사용하며 Prim의 조건이 아닙니다."
    explanation: "Prim은 현재까지 만든 트리를 한 정점씩 넓히며 cut을 가로지르는 최소 가중치 간선을 선택합니다."
  - topic: "Prim"
    prompt: "Prim을 A에서 시작합니다. 간선 AB=2, AC=5, BC=1, BD=4, CD=3일 때 완성된 MST의 총가중치를 쓰세요."
    input_figure:
      src: "/assets/images/study/algorithms/supplementary/q1-prim-weighted.svg"
      alt: "정점 A, B, C, D의 무방향 가중 그래프입니다. AB는 2, AC는 5, BC는 1, BD는 4, CD는 3입니다. 시작 정점은 A입니다."
      caption: "A가 포함된 현재 트리와 바깥 정점을 잇는 가장 싼 간선을 차례로 찾으세요."
    answer: 6
    tolerance: 0.001
    response_label: "MST 총가중치"
    explanation: "A에서 AB=2를 고르고, 경계의 BC=1을 고른 뒤, D를 잇는 CD=3을 고릅니다. 총가중치는 6입니다."
  - topic: "Dijkstra"
    prompt: "Dijkstra의 priority queue에서 우선순위로 사용해야 하는 값은 무엇입니까?"
    choices:
      - "방금 본 간선 하나의 가중치"
      - "출발점부터 정점까지의 현재 누적 거리"
      - "정점의 indegree"
      - "정점 번호"
    answer_index: 1
    wrong_reasons:
      - "간선 하나의 가중치만 비교하면 그 정점까지 이미 든 경로 비용을 무시합니다."
      - null
      - "Indegree는 위상 정렬에서 선행 조건을 세는 값이며 최단 거리 우선순위가 아닙니다."
      - "정점 번호는 최단 경로 비용과 관계없는 tie-breaking 기준일 뿐입니다."
    explanation: "Dijkstra는 아직 확정하지 않은 정점 중 출발점부터의 누적 거리가 가장 작은 정점을 선택합니다."
  - topic: "Dijkstra"
    prompt: "그림의 방향 그래프에서 Dijkstra를 S부터 실행합니다. S에서 C까지의 최단 거리를 쓰세요."
    input_figure:
      src: "/assets/images/study/algorithms/supplementary/final-quiz-dijkstra-shortest.svg"
      alt: "S에서 A로 2, S에서 B로 6, A에서 B로 1, A에서 C로 5, B에서 C로 2인 방향 가중 그래프입니다."
      caption: "직접 연결만 보지 말고, 중간 정점을 거치는 누적 비용을 비교하세요."
    answer: 5
    tolerance: 0.001
    response_label: "최단 거리"
    explanation: "S-A-B-C의 비용은 2+1+2=5입니다. S-A-C는 7이므로 더 큽니다."
  - topic: "DFS 위상 정렬"
    prompt: "DFS로 위상 정렬할 때 정점을 결과 stack에 넣는 시점은 언제입니까?"
    choices:
      - "정점을 처음 발견한 즉시"
      - "모든 후속 정점의 DFS를 마친 뒤"
      - "Indegree가 0이 되기 전"
      - "간선 가중치가 최소가 된 뒤"
    answer_index: 1
    wrong_reasons:
      - "발견 즉시 기록하는 preorder는 아직 모든 후속 제약을 확인하지 않았으므로 위상 순서를 보장하지 않습니다."
      - null
      - "Indegree를 갱신하는 방식은 Kahn 알고리즘이며 DFS postorder의 기록 시점이 아닙니다."
      - "위상 정렬은 간선 가중치를 최적화하는 문제가 아닙니다."
    explanation: "DFS는 모든 후속 정점을 처리한 postorder에 현재 정점을 넣고, stack을 뒤집어 위상 순서를 얻습니다."
  - topic: "DFS 위상 정렬"
    prompt: "간선 A→B, A→C, B→D, C→D가 있는 DAG의 DFS 종료 순서가 D, B, C, A라면 이를 뒤집어 얻는 위상 순서는 무엇입니까?"
    input_figure:
      src: "/assets/images/study/algorithms/supplementary/q1-dfs-topological.svg"
      alt: "A에서 B와 C로 화살표가 나가고 B와 C에서 D로 화살표가 들어가는 방향 비순환 그래프입니다."
      caption: "그림은 선후 관계만 보여줍니다. 문제에 주어진 DFS 종료 순서를 뒤집으세요."
    choices:
      - "A, C, B, D"
      - "D, B, C, A"
      - "A, D, B, C"
      - "B, C, D, A"
    answer_index: 0
    wrong_reasons:
      - null
      - "DFS 종료 순서 자체가 아니라 그 역순을 사용해야 선행 정점이 후행 정점보다 앞에 옵니다."
      - "D는 B와 C의 후행 정점이므로 B와 C보다 먼저 올 수 없습니다."
      - "A는 B와 C의 선행 정점이므로 결과의 마지막에 올 수 없습니다."
    explanation: "종료 순서 D, B, C, A를 뒤집으면 A, C, B, D이며 모든 간선의 방향을 지킵니다."
  - topic: "TSP Backtracking"
    prompt: "모든 간선 비용이 0 이상인 TSP backtracking에서 현재 부분 경로 비용만으로 안전하게 가지치기할 수 있는 조건은 무엇입니까?"
    choices:
      - "현재 비용이 incumbent 이상입니다."
      - "현재 비용이 incumbent보다 작습니다."
      - "남은 도시 수가 두 개 이상입니다."
      - "현재 정점 번호가 출발점보다 큽니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "현재 비용이 더 작아도 남은 이동을 포함한 완성 비용이 incumbent보다 작을 가능성이 있으므로 계속 탐색해야 합니다."
      - "남은 도시 수만으로 더 좋은 완성 순회의 가능성을 배제할 수 없습니다."
      - "정점 번호는 순회 비용의 하한과 관계없습니다."
    explanation: "비음수 비용에서는 경로를 더 연장해도 누적 비용이 줄지 않으므로 현재 비용이 incumbent 이상이면 더 좋은 해를 만들 수 없습니다."
  - topic: "TSP Backtracking"
    prompt: "현재 최선 순회 비용이 40이고 모든 남은 간선 비용이 0 이상입니다. 부분 경로 P의 현재 비용은 43, Q의 현재 비용은 36입니다. Backtracking의 올바른 처리는 무엇입니까?"
    choices:
      - "P만 가지치기하고 Q는 계속 탐색합니다."
      - "Q만 가지치기하고 P는 계속 탐색합니다."
      - "P와 Q를 모두 가지치기합니다."
      - "P와 Q를 모두 즉시 최적해로 확정합니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "P는 이미 43으로 incumbent 40을 넘었고 이후 비용도 줄지 않으므로 P를 가지치기해야 합니다."
      - "Q의 현재 비용 36만으로는 완성 비용이 40 이상이라고 단정할 수 없습니다."
      - "부분 경로는 아직 완성 순회가 아니므로 최적해로 확정할 수 없습니다."
    explanation: "현재 비용만 사용하는 backtracking에서는 P를 자를 수 있지만 Q는 더 탐색해야 합니다."
  - topic: "Naive 문자열 매칭"
    prompt: "Naive 문자열 매칭의 최악 시간 복잡도가 O(nm)인 이유는 무엇입니까?"
    choices:
      - "각 시작 위치에서 패턴의 최대 m자를 다시 비교할 수 있기 때문입니다."
      - "항상 문자열을 정렬한 뒤 검색하기 때문입니다."
      - "모든 문자를 두 번만 읽기 때문입니다."
      - "패턴의 LPS 배열을 만드는 데 O(nm)이 들기 때문입니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "Naive 매칭은 문자열을 정렬하지 않고 각 가능한 시작 위치에서 직접 비교합니다."
      - "각 시작 위치에서 많은 문자를 다시 비교할 수 있으므로 전체 비교 횟수는 선형보다 커질 수 있습니다."
      - "LPS 배열은 KMP의 전처리 정보이며 Naive 매칭은 사용하지 않습니다."
    explanation: "가능한 시작 위치가 O(n)개이고 각 위치에서 불일치가 늦으면 O(m)번 비교할 수 있습니다."
  - topic: "Naive 문자열 매칭"
    prompt: "Text AAAAA에서 pattern AAAB를 Naive 방식으로 찾습니다. 가능한 두 시작 위치에서 모두 끝 글자에서 실패할 때 총 문자 비교 횟수를 쓰세요."
    answer: 8
    tolerance: 0.001
    unit: "회"
    response_label: "문자 비교 횟수"
    explanation: "시작 위치 0과 1에서 각각 A, A, A, B를 네 번 비교하고 마지막에 실패하므로 총 8회입니다."
  - topic: "Horspool"
    prompt: "Horspool이 불일치 뒤 이동량을 정할 때 기본적으로 확인하는 문자는 무엇입니까?"
    choices:
      - "현재 text window의 오른쪽 끝 문자"
      - "text 전체의 첫 문자"
      - "패턴의 LPS 마지막 값"
      - "이미 맞은 suffix의 다른 출현 위치만"
    answer_index: 0
    wrong_reasons:
      - null
      - "Horspool은 현재 정렬된 window의 오른쪽 끝 문자를 jump table에서 조회합니다."
      - "LPS는 KMP가 prefix와 suffix의 겹침을 재사용할 때 쓰는 배열입니다."
      - "이미 맞은 suffix를 별도로 이용하는 규칙은 Boyer–Moore의 good suffix rule입니다."
    explanation: "Horspool은 패턴의 마지막 문자를 제외해 만든 jump table과 현재 window의 오른쪽 끝 문자를 사용합니다."
  - topic: "Horspool"
    prompt: "길이 6인 패턴 BANANA의 Horspool jump table을 만듭니다. 마지막 문자는 제외하고 오른쪽에서 가장 가까운 A는 인덱스 3입니다. 문자 A의 이동량을 쓰세요."
    answer: 2
    tolerance: 0.001
    response_label: "A의 이동량"
    explanation: "이동량은 m−1−i이므로 6−1−3=2입니다. 중복 문자는 마지막 문자 왼쪽에서 가장 오른쪽 출현을 사용합니다."
  - topic: "Boyer-Moore"
    prompt: "Boyer–Moore가 불일치에서 함께 고려하는 두 이동 규칙은 무엇입니까?"
    choices:
      - "Bad character rule과 good suffix rule"
      - "BFS level과 Dijkstra distance"
      - "Union by rank와 path compression"
      - "Preorder와 postorder"
    answer_index: 0
    wrong_reasons:
      - null
      - "BFS level과 Dijkstra distance는 그래프 최단 경로 조건을 구분하는 값입니다."
      - "Union by rank와 path compression은 Union-Find의 트리 높이를 제어하는 기법입니다."
      - "Preorder와 postorder는 DFS의 기록 시점을 나타내며 문자열 이동 규칙이 아닙니다."
    explanation: "Boyer–Moore는 불일치 문자와 이미 맞은 suffix에서 각각 안전한 이동량을 계산합니다."
  - topic: "Boyer-Moore"
    prompt: "어떤 Boyer–Moore 불일치에서 bad character rule의 안전한 이동량은 2, good suffix rule의 안전한 이동량은 4입니다. 적용할 이동량을 쓰세요."
    answer: 4
    tolerance: 0.001
    response_label: "적용할 이동량"
    explanation: "두 규칙이 모두 안전한 이동량을 주면 더 큰 값인 4를 사용해 불필요한 정렬을 건너뜁니다."
  - topic: "Union by Rank"
    prompt: "Union by rank가 트리 높이의 증가를 억제하는 방법은 무엇입니까?"
    choices:
      - "낮은 rank의 root를 높은 rank의 root 아래에 붙입니다."
      - "항상 원소 번호가 큰 root를 작은 root 아래에 붙입니다."
      - "모든 원소의 parent를 합칠 때마다 새 root로 바꿉니다."
      - "두 root의 rank를 합칠 때마다 모두 1씩 늘립니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "Union by rank는 원소 번호가 아니라 root의 rank를 비교합니다."
      - "모든 구성원의 parent를 바꾸는 방식은 forest의 두 root만 연결하는 union의 장점을 잃습니다."
      - "Rank는 높이가 같은 두 root를 합쳐 실제 높이가 늘어날 때만 새 root에서 1 증가합니다."
    explanation: "낮은 트리를 높은 트리 아래에 붙이면 기존의 큰 높이가 유지됩니다. 같은 rank끼리 합칠 때만 새 root의 rank가 1 증가합니다."
  - topic: "Union by Rank"
    prompt: "Root X의 rank가 2이고 root Y의 rank가 1입니다. Union by rank로 두 집합을 합칠 때 올바른 결과는 무엇입니까?"
    choices:
      - "Y를 X 아래에 붙이고 X의 rank는 2로 유지합니다."
      - "X를 Y 아래에 붙이고 Y의 rank를 2로 높입니다."
      - "Y를 X 아래에 붙이고 X의 rank를 3으로 높입니다."
      - "두 rank가 다르므로 합치지 않습니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "높은 rank의 X를 낮은 rank의 Y 아래에 붙이면 불필요하게 트리가 더 깊어질 수 있습니다."
      - "서로 다른 rank의 트리를 합치면 높은 쪽의 높이는 증가하지 않으므로 X의 rank는 2입니다."
      - "Root가 서로 다르면 rank 차이와 관계없이 두 집합을 합칠 수 있습니다."
    explanation: "낮은 rank의 Y를 높은 rank의 X 아래에 붙이면 전체 높이는 X의 기존 높이에서 늘지 않습니다."
  - topic: "Path Compression"
    prompt: "Path compression이 find 연산 중 바꾸는 parent는 무엇입니까?"
    choices:
      - "이번 find가 root까지 지나간 경로의 정점들"
      - "같은 집합의 모든 정점"
      - "다른 집합의 root들"
      - "Rank가 가장 큰 정점 하나만"
    answer_index: 0
    wrong_reasons:
      - null
      - "Path compression은 같은 집합 전체를 순회하지 않고 이번 find가 실제로 방문한 경로만 줄입니다."
      - "다른 집합의 parent를 바꾸면 서로소 집합의 구분을 손상합니다."
      - "방문 경로의 여러 정점을 root 가까이 연결하며 rank 최댓값 정점 하나만 바꾸는 기법이 아닙니다."
    explanation: "Find가 따라간 경로의 정점들을 root에 직접 또는 더 가깝게 연결하여 이후 조회를 빠르게 합니다."
  - topic: "Path Compression"
    prompt: "Parent 경로가 10→8→5→2→1이고 1이 root입니다. 전체 경로 압축을 수행하는 find(10) 뒤에 1을 직접 parent로 갖게 되는 기존 경로의 비-root 정점은 몇 개입니까?"
    input_figure:
      src: "/assets/images/study/algorithms/supplementary/q1-path-compression-chain.svg"
      alt: "10의 parent는 8, 8의 parent는 5, 5의 parent는 2, 2의 parent는 root 1인 parent 사슬입니다."
      caption: "화살표는 현재 parent를 가리킵니다. 압축 뒤 연결은 아직 표시하지 않았습니다."
    answer: 4
    tolerance: 0.001
    unit: "개"
    response_label: "직접 root를 가리키는 비-root 정점 수"
    explanation: "방문한 비-root 정점 10, 8, 5, 2의 parent가 모두 1이 됩니다. 이번 경로에 없던 정점은 바뀌지 않습니다."
  - topic: "TSP 완전탐색"
    prompt: "TSP에서 출발점을 하나로 고정한 완전탐색이 확인하는 방문 순서 수는 무엇입니까?"
    choices:
      - "(n−1)!"
      - "n−1"
      - "2n"
      - "log n"
    answer_index: 0
    wrong_reasons:
      - null
      - "남은 n−1개 정점은 하나를 고르는 것이 아니라 가능한 모든 순열로 배치해야 합니다."
      - "방문 순서의 수는 정점 수에 선형으로 비례하지 않고 순열 수만큼 증가합니다."
      - "완전탐색의 후보 수는 로그 규모가 아니라 factorial 규모입니다."
    explanation: "출발점의 위치를 고정하면 남은 n−1개 정점의 모든 순열을 확인하므로 후보는 (n−1)!개입니다."
  - topic: "TSP 완전탐색"
    prompt: "방향별 비용이 다를 수 있는 정점 5개의 TSP에서 출발점을 고정했습니다. 완전탐색할 방문 순서 수를 쓰세요."
    answer: 24
    tolerance: 0.001
    unit: "개"
    response_label: "후보 방문 순서 수"
    explanation: "남은 정점 4개의 순열 수는 4!=24입니다. 방향별 비용이 다르면 역순 순회를 같은 후보로 합치지 않습니다."
---

# Algorithms: Final Quiz

Practice Lectures 12–20 with multiple-choice, numeric-response, and written-response questions. Select or write an answer before revealing feedback.

[Return to Algorithms Final Review]({{ "/study/algorithms/final-review/" | relative_url }})

{% include final-quiz.html %}
