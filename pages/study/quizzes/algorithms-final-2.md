---
layout: default
title: "Algorithms: Final Quiz – Set 2"
permalink: /study/algorithms/final-quiz-2/
quiz_questions:
  - topic: "그래프 표현"
    prompt: "정점이 8개인 방향 그래프에서 임의의 두 정점 사이 직접 간선 존재 여부를 매우 자주 묻습니다. 메모리가 충분할 때 가장 알맞은 표현과 조회 시간은 무엇입니까?"
    choices:
      - "인접 리스트, 항상 O(1)"
      - "간선 목록, 항상 O(1)"
      - "인접 행렬, O(1)"
      - "Union-Find, O(1)"
    answer_index: 2
    wrong_reasons:
      - "일반적인 인접 리스트에서는 한 정점의 이웃 목록을 확인해야 하므로 직접 간선 조회가 항상 O(1)은 아닙니다."
      - "간선 목록은 원하는 정점 쌍을 찾기 위해 여러 간선을 검사할 수 있습니다."
      - null
      - "Union-Find는 같은 연결 요소인지 관리하지만 특정 방향의 직접 간선 존재 여부는 저장하지 않습니다."
    explanation: "인접 행렬은 A[u][v] 한 칸으로 직접 간선을 O(1)에 확인합니다. 정점 수가 작고 조회가 매우 잦다는 조건이 O(|V|^2) 공간 비용을 감수할 이유입니다."
  - topic: "그래프 표현"
    prompt: "방향 간선이 A→B, A→C, C→A, C→D, D→B, D→E인 그래프를 인접 리스트로 저장합니다. 간선 하나를 출발 정점의 리스트에 한 번만 기록할 때, 전체 이웃 항목 수를 쓰세요."
    input_figure:
      src: "/assets/images/study/algorithms/supplementary/q2-adjacency-list-directed.svg"
      alt: "방향 간선 A→B, A→C, C→A, C→D, D→B, D→E를 가진 다섯 정점 그래프입니다."
      caption: "화살표 하나가 출발 정점의 인접 리스트 항목 하나에 대응합니다."
    answer: 6
    tolerance: 0.001
    unit: "개"
    response_label: "전체 이웃 항목 수"
    explanation: "방향 간선은 출발 정점의 리스트에만 기록합니다. 주어진 간선이 6개이므로 이웃 항목도 6개입니다. 무방향 간선처럼 양쪽 리스트에 두 번 기록하지 않습니다."
  - topic: "DFS 그래프 순회"
    prompt: "무방향 그래프의 간선은 A–B, B–C, C–A입니다. 재귀 DFS 코드가 방문 표시를 함수의 마지막 줄에 남겨 둔 채 A에서 시작합니다. 이미 방문 표시가 있는 이웃만 건너뛴다면, 무엇을 고쳐야 재귀 호출이 끝날까요?"
    input_figure:
      src: "/assets/images/study/algorithms/supplementary/q2-dfs-cycle.svg"
      alt: "A, B, C가 무방향 간선 A–B, B–C, C–A로 연결된 삼각형 그래프입니다."
      caption: "A에서 B로 이동한 직후, B가 A를 다시 확인하는 순간을 생각하세요."
    choices:
      - "같은 간선을 양쪽 인접 리스트에 두 번씩 넣습니다."
      - "정점 이름을 역순으로 정렬해 이웃을 방문합니다."
      - "방문 표시는 그대로 두고 시작 정점만 B로 바꿉니다."
      - "정점에 처음 들어왔을 때, 이웃을 따라가기 전에 방문 표시를 합니다."
    answer_index: 3
    wrong_reasons:
      - "같은 이웃을 더 많이 확인할 뿐, 이미 호출 중인 정점으로 되돌아가는 문제는 남습니다."
      - "탐색 순서를 바꿔도 되돌아온 정점이 아직 표시되지 않았다는 점은 같습니다."
      - "어느 정점에서 출발해도 첫 호출이 끝나기 전에는 방문 표시가 하나도 생기지 않습니다."
      - null
    explanation: "예를 들어 A에서 B로 간 직후 B가 A를 다시 보면, 기존 코드에서는 A가 아직 미방문입니다. A에 들어오는 순간 표시하면 B는 A를 건너뛰고 다음 이웃을 살필 수 있습니다."
  - topic: "DFS 그래프 순회"
    prompt: "무방향 그래프의 간선이 S-A, A-B, B-T, S-C, C-T이고 이웃을 알파벳순으로 방문합니다. S에서 재귀 DFS가 T를 처음 찾는 경로를 추적하고, 이 결과만으로 최단 경로라고 결론내릴 수 없는 이유를 설명하세요."
    input_figure:
      src: "/assets/images/study/algorithms/supplementary/q2-dfs-shortest-counterexample.svg"
      alt: "무방향 간선 S–A, A–B, B–T가 위쪽 갈래를 이루고, S–C, C–T가 아래쪽 갈래를 이루는 그래프입니다."
      caption: "두 갈래를 따라 S에서 T까지 사용하는 간선 수를 각각 기록하세요."
    sample: "DFS는 S-A-B-T 순서로 T를 처음 찾아 간선 3개의 경로를 얻습니다. 하지만 아직 방문하지 않은 C를 거치면 S-C-T로 간선 2개에 도달합니다. DFS는 한 갈래를 깊게 탐색하므로 처음 발견한 경로가 최소 간선 수 경로라는 보장이 없습니다."
    explanation: "채점 기준: 알파벳순 DFS 경로 S-A-B-T, 더 짧은 반례 S-C-T, DFS의 첫 발견이 최단 경로를 보장하지 않는다는 결론을 모두 포함해야 합니다."
  - topic: "BFS"
    prompt: "방향 간선이 S→A, S→B, A→C, A→D, B→C, B→E입니다. 이웃을 알파벳순으로 queue에 넣고 S에서 BFS를 할 때, 네 번째로 dequeue되는 정점은 무엇입니까?"
    input_figure:
      src: "/assets/images/study/algorithms/supplementary/q2-bfs-order.svg"
      alt: "S에서 A와 B로, A에서 C와 D로, B에서 C와 E로 향하는 방향 그래프입니다."
      caption: "각 정점의 이웃은 알파벳순으로 queue에 넣으며, 이미 발견한 정점은 다시 넣지 않습니다."
    choices:
      - "B"
      - "C"
      - "D"
      - "E"
    answer_index: 1
    wrong_reasons:
      - "B는 S에서 A 다음으로 발견되어 세 번째로 dequeue됩니다."
      - null
      - "D는 A를 처리할 때 C 다음으로 enqueue되므로 다섯 번째로 dequeue됩니다."
      - "E는 B를 처리할 때 새로 발견되어 D 뒤에 dequeue됩니다."
    explanation: "Dequeue 순서는 S, A, B, C, D, E입니다. B에서 C를 다시 만나도 이미 발견한 정점이므로 queue에 중복으로 넣지 않습니다."
  - topic: "BFS"
    prompt: "방향 간선이 S→A, S→B, S→C, A→D, A→E, B→F, C→G입니다. 이웃을 알파벳순으로 넣고, 정점을 dequeue한 직후 미방문 이웃을 enqueue합니다. S에서 BFS하는 동안 queue에 들어 있는 정점 수의 최댓값을 쓰세요."
    input_figure:
      src: "/assets/images/study/algorithms/supplementary/q2-bfs-queue.svg"
      alt: "S에서 A, B, C로 향하고, A에서 D와 E, B에서 F, C에서 G로 향하는 두 단계 방향 트리입니다."
      caption: "정점 하나를 꺼낸 뒤 그 정점의 자식을 넣을 때마다 queue 크기를 기록하세요."
    answer: 4
    tolerance: 0.001
    unit: "개"
    response_label: "Queue 최대 크기"
    explanation: "S 처리 뒤 queue는 [A,B,C]입니다. A 처리 뒤 [B,C,D,E]가 되어 크기 4이고, B와 C를 처리한 뒤에도 최대 크기는 4입니다. 이후에는 줄어듭니다."
  - topic: "BFS와 Dijkstra 선택"
    prompt: "비음수 가중치 간선이 S→T=9, S→A=2, A→T=2입니다. S에서 T까지 최소 비용을 구할 때 가장 알맞은 방법은 무엇입니까?"
    input_figure:
      src: "/assets/images/study/algorithms/supplementary/q2-bfs-dijkstra-choice.svg"
      alt: "S에서 T로 직접 가는 비용 9의 간선과, S에서 A로 비용 2, A에서 T로 비용 2인 우회 경로가 있는 방향 그래프입니다."
      caption: "간선 수와 누적 비용을 따로 비교하세요."
    choices:
      - "Dijkstra로 누적 가중치를 비교합니다."
      - "BFS로 간선 하나인 S→T를 확정합니다."
      - "DFS로 처음 만난 T의 경로를 확정합니다."
      - "Union-Find로 S와 T의 root만 비교합니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "BFS는 간선 수가 1인 직접 경로를 먼저 찾지만 비용 9는 두 간선 경로의 비용 4보다 큽니다."
      - "DFS의 첫 발견 경로는 누적 가중치가 최소라는 보장이 없습니다."
      - "Union-Find는 연결 여부를 관리하며 경로의 가중치 합을 계산하지 않습니다."
    explanation: "가중치가 서로 다르고 모두 비음수이므로 Dijkstra가 적합합니다. S-A-T의 누적 비용 4가 직접 경로 비용 9보다 작습니다."
  - topic: "BFS와 Dijkstra 선택"
    prompt: "모든 간선 가중치가 같은 양수일 때 BFS가 Dijkstra를 대신할 수 있는 이유를 설명하고, 가중치가 달라지면 BFS가 실패하는 작은 반례를 하나 제시하세요."
    sample: "모든 간선 비용이 같은 양수 c이면 경로 비용은 c×간선 수이므로 최소 간선 수를 찾는 BFS가 최소 비용도 찾습니다. 반례로 S→T의 비용이 7이고 S→A와 A→T의 비용이 각각 2이면, BFS는 간선 하나인 S→T를 먼저 찾지만 최소 비용 경로는 비용 4인 S→A→T입니다."
    explanation: "채점 기준: 동일한 양수 가중치에서 비용과 간선 수의 비례 관계, 서로 다른 비음수 가중치의 반례, BFS는 간선 수만 최소화한다는 설명을 모두 포함해야 합니다."
  - topic: "Union-Find"
    prompt: "원소 1부터 7까지가 각각 다른 집합입니다. union(1,2), union(2,3), union(1,3), union(4,5), union(5,4), union(3,4), union(6,7), union(2,7)을 차례로 수행합니다. 서로 다른 두 집합을 실제로 합치는 union의 횟수를 쓰세요."
    answer: 6
    tolerance: 0.001
    unit: "회"
    response_label: "실제 합치기 횟수"
    explanation: "union(1,3)과 union(5,4)는 두 원소의 root가 이미 같아 집합 수를 줄이지 않습니다. 나머지 6회는 서로 다른 root를 합칩니다."
  - topic: "Union-Find"
    prompt: "Parent 배열 일부가 parent[1]=1, parent[2]=1, parent[3]=2, parent[4]=4입니다. parent[2]와 parent[3]의 직접 비교가 같은 집합 판정에 실패하는 과정을 find 결과와 함께 설명하세요."
    input_figure:
      src: "/assets/images/study/algorithms/supplementary/q2-parent-find.svg"
      alt: "Parent forest에서 3은 2를, 2는 root 1을 가리키며, 4는 자신을 가리키는 별도 root입니다."
      caption: "직접 parent 값과 화살표를 끝까지 따라간 root를 구분하세요."
    sample: "parent[2]=1이고 parent[3]=2라서 직접 parent 값은 다릅니다. 하지만 find(2)는 root 1을 반환하고, find(3)도 3→2→1을 따라 root 1을 반환합니다. 따라서 두 원소는 같은 집합이며 소속 판정에는 parent 값이 아니라 find 결과를 비교해야 합니다."
    explanation: "채점 기준: 서로 다른 직접 parent 값, 두 find가 모두 root 1을 반환하는 추적, find(2)==find(3)으로 판정해야 한다는 결론을 포함해야 합니다."
  - topic: "Union by Rank"
    prompt: "Root X와 Y의 rank가 모두 2입니다. rank가 같으면 이름이 앞선 X를 새 root로 삼는다고 정했습니다. union(X,Y) 직후의 parent 관계와 rank는 무엇입니까?"
    choices:
      - "X를 Y 아래에 붙이고 Y의 rank를 3으로 올립니다."
      - "Y를 X 아래에 붙이고 X의 rank를 2로 유지합니다."
      - "Y를 X 아래에 붙이고 X의 rank를 3으로 올립니다."
      - "Rank가 같으므로 두 트리를 합치지 않습니다."
    answer_index: 2
    wrong_reasons:
      - "동률일 때 X를 새 root로 삼는다는 tie-break를 어깁니다."
      - "같은 rank의 두 트리를 합치면 새 root의 rank가 1 증가합니다."
      - null
      - "Root가 다르면 rank가 같아도 union하며, 한 root를 다른 root 아래에 붙입니다."
    explanation: "rank가 같으면 새 root의 rank를 1 올리는 규칙이므로 X의 rank는 3입니다. 경로 압축을 함께 쓰면 rank가 실제 높이와 꼭 같지는 않습니다. 지정된 tie-break에 따라 Y가 X의 자식이 됩니다."
  - topic: "Union by Rank"
    prompt: "원소 1부터 8까지를 rank 0인 singleton으로 시작합니다. rank가 같으면 번호가 작은 root를 유지하며 union(1,2), union(3,4), union(1,3), union(5,6), union(7,8), union(5,7), union(1,5)을 수행합니다. 마지막 root의 rank를 쓰세요."
    answer: 3
    tolerance: 0.001
    response_label: "마지막 root의 rank"
    explanation: "Singleton 쌍을 합치면 root 1, 3, 5, 7의 rank가 1이 됩니다. 같은 rank끼리 다시 합쳐 root 1과 5의 rank가 2가 되고, 마지막 두 rank 2 트리를 합치면 root 1의 rank가 3이 됩니다."
  - topic: "Path Compression"
    prompt: "Parent가 1→1, 4→1, 7→4, 9→7, 6→4인 forest에서 전체 path compression을 적용한 find(9)를 한 번 수행합니다. Parent 값이 실제로 바뀌는 정점 수를 쓰세요."
    input_figure:
      src: "/assets/images/study/algorithms/supplementary/q2-path-compression-one.svg"
      alt: "Parent forest에서 9가 7, 7이 4, 4가 root 1을 가리키며, 별도 가지의 6도 4를 가리킵니다."
      caption: "find(9)가 실제로 지나가는 경로와 지나가지 않는 가지를 구분하세요."
    answer: 2
    tolerance: 0.001
    unit: "개"
    response_label: "Parent 값이 바뀌는 정점 수"
    explanation: "Find 경로는 9→7→4→1입니다. 9와 7의 parent가 1로 바뀌고, 4는 이미 1을 가리킵니다. 경로에 없던 6의 parent는 4로 유지되므로 변경 정점은 2개입니다."
  - topic: "Path Compression"
    prompt: "Parent 경로가 8→5→2→1이고 1이 root이며, 별도 정점 7은 5를 가리킵니다. find(8)에 전체 path compression을 적용한 뒤 어떤 parent가 바뀌는지, find(7)에 아직 남는 경로, 집합 소속이 변하지 않는 이유를 설명하세요."
    input_figure:
      src: "/assets/images/study/algorithms/supplementary/q2-path-compression-branch.svg"
      alt: "Parent forest에서 8은 5, 5는 2, 2는 root 1을 가리키고, 별도 가지 7은 5를 가리킵니다."
      caption: "find(8)이 방문하는 경로만 표시해 보고, 정점 7의 parent는 따로 추적하세요."
    sample: "find(8)은 8→5→2→1을 지나므로 parent[8]과 parent[5]가 1로 바뀝니다. parent[2]는 이미 1이라 그대로이고, 방문하지 않은 parent[7]은 5로 남습니다. 따라서 다음 find(7)은 7→5→1을 따릅니다. Path compression은 기존 root로 가는 경로만 줄이며 다른 root와 union하지 않으므로 집합 소속은 바뀌지 않습니다."
    explanation: "채점 기준: 바뀌는 parent[8]·parent[5], 유지되는 parent[2]·parent[7], find(7)의 7→5→1 추적, path compression이 union을 하지 않는다는 설명을 모두 포함해야 합니다."
  - topic: "Minimum Spanning Tree"
    prompt: "정점 A, B, C, D가 있는 무방향 그래프의 간선이 AB=1, AC=2, BC=3뿐이고 D는 고립되어 있습니다. 이 그래프에 대한 설명으로 옳은 것은 무엇입니까?"
    input_figure:
      src: "/assets/images/study/algorithms/supplementary/q2-mst-disconnected.svg"
      alt: "A, B, C는 가중치 AB=1, AC=2, BC=3인 삼각형을 이루고, D는 연결된 간선이 없는 고립 정점입니다."
      caption: "모든 정점을 하나의 tree로 연결할 수 있는지 먼저 확인하세요."
    choices:
      - "AB와 AC를 고르면 네 정점의 MST가 됩니다."
      - "BC 하나만 고르면 MST가 됩니다."
      - "모든 정점을 잇는 spanning tree가 없으며, AB와 AC는 A·B·C 연결 요소의 최소 spanning tree를 이룹니다."
      - "D를 잇는 가중치 0 간선을 자동으로 추가해야 MST를 구할 수 있습니다."
    answer_index: 2
    wrong_reasons:
      - "AB와 AC는 A, B, C만 연결합니다. 고립 정점 D까지 포함한 spanning tree가 되지 않습니다."
      - "BC 하나는 A와 D를 연결하지 못하며, 세 정점 A·B·C조차 모두 잇지 못합니다."
      - null
      - "입력에 없는 간선을 임의로 추가하면 다른 그래프를 푸는 셈입니다. 주어진 그래프에는 네 정점의 MST가 없습니다."
    explanation: "MST는 연결된 무방향 그래프에서 모든 정점을 잇는 spanning tree입니다. 그래프가 끊어져 있으면 전체 MST는 없고, 각 연결 요소의 최소 신장 트리를 모으면 최소 신장 숲(minimum spanning forest)이 됩니다. 여기서는 AB, AC와 고립된 D가 그 숲을 이룹니다."
  - topic: "Minimum Spanning Tree"
    prompt: "연결된 무방향 그래프의 모든 간선 가중치가 서로 다를 때 MST가 하나뿐인 이유를 교환 논증으로 설명하세요."
    sample: "서로 다른 두 MST T와 T'가 있다고 가정합니다. 두 트리 중 한쪽에만 있는 간선 가운데 가장 가벼운 간선을 e라고 하고, e를 가진 쪽을 T라고 부릅니다. e를 T'에 더하면 cycle이 생기며, 그 cycle에는 T'에만 있는 간선 f가 적어도 하나 있습니다. 모든 가중치가 다르고 e가 대칭차에서 가장 가벼우므로 w(e)<w(f)입니다. T'에서 f를 빼고 e를 넣으면 더 가벼운 spanning tree가 되어 T'가 MST라는 가정과 모순입니다. 따라서 MST는 유일합니다."
    explanation: "평가 기준: 두 MST를 가정하고, 한 트리에 간선을 추가해 생기는 cycle에서 다른 트리만의 간선을 찾고, 더 가벼운 간선으로 교환하면 총가중치가 감소한다는 모순을 설명해야 합니다. 모든 간선 가중치가 서로 다르다는 조건을 비교에 사용해야 합니다."
  - topic: "Kruskal"
    prompt: "그림의 간선을 가중치가 작은 순서로 검사합니다. 같은 가중치에서는 그림에 적힌 tie order를 따릅니다. Kruskal이 선택하는 간선의 순서는 무엇입니까?"
    input_figure:
      src: "/assets/images/study/algorithms/supplementary/final-quiz-kruskal-tie.svg"
      alt: "A, B, C가 가중치 1인 삼각형을 이루고, B-D와 C-D의 가중치가 2인 무방향 그래프. 동률 검사 순서는 AB, AC, BC, BD, CD입니다."
      caption: "가중치가 같을 때는 AB, AC, BC, BD, CD 순으로 검사합니다."
    choices:
      - "AB, AC, BC"
      - "AB, BC, CD"
      - "AC, BC, BD"
      - "AB, AC, BD"
    answer_index: 3
    wrong_reasons:
      - "AB와 AC를 고른 뒤 BC를 더하면 A-B-C cycle이 생깁니다. Kruskal은 BC를 건너뜁니다."
      - "동률 규칙상 AC를 BC보다 먼저 검사하며, AC는 그때 서로 다른 연결 요소를 이어 선택됩니다."
      - "동률 규칙상 첫 간선은 AB입니다. AC도 cycle 없이 C를 연결하므로 두 번째로 선택됩니다."
      - null
    explanation: "AB와 AC를 선택하면 A, B, C가 한 집합이 됩니다. BC는 cycle을 만들어 제외하고, 다음 BD가 D를 연결해 MST를 완성합니다."
  - topic: "Kruskal"
    prompt: "정점 A, B, C, D, E의 무방향 간선은 AB=1, AC=2, BC=3, BD=3, CD=4, CE=5, DE=6입니다. 같은 가중치에서는 끝점 쌍의 알파벳순으로 검사합니다. Kruskal이 MST를 완성할 때까지 검사한 간선 수를 쓰세요."
    input_figure:
      src: "/assets/images/study/algorithms/supplementary/q2-kruskal-inspection.svg"
      alt: "A, B, C, D, E의 무방향 가중 그래프로 AB=1, AC=2, BC=3, BD=3, CD=4, CE=5, DE=6입니다."
      caption: "가중치 순서로 모든 간선을 검사하고, cycle을 만드는 간선도 검사 횟수에는 포함하세요."
    answer: 6
    tolerance: 0.001
    unit: "개"
    response_label: "검사한 간선 수"
    explanation: "AB와 AC를 선택하고, BC는 cycle이라 제외합니다. BD를 선택하고 CD는 cycle이라 제외한 뒤 CE를 선택하면 간선 4개로 MST가 완성됩니다. 따라서 AB, AC, BC, BD, CD, CE까지 6개를 검사합니다."
  - topic: "Prim"
    prompt: "그림의 무방향 그래프에서 Prim을 A부터 실행합니다. 동률이면 새 정점의 알파벳순으로 고릅니다. 올바른 선택 순서는 무엇입니까?"
    input_figure:
      src: "/assets/images/study/algorithms/supplementary/final-quiz-prim-trace.svg"
      alt: "A-B는 4, A-C는 2, B-C는 1, B-D는 5, C-D는 3인 무방향 가중 그래프. 시작 정점은 A입니다."
      caption: "파란색 시작 정점 A가 포함된 현재 트리의 경계를 따라가세요."
    choices:
      - "AC, CB, CD"
      - "AB, BC, CD"
      - "AC, CD, AB"
      - "BC, AC, CD"
    answer_index: 0
    wrong_reasons:
      - null
      - "A의 초기 경계에서는 AC=2가 AB=4보다 작으므로 AB를 먼저 고르지 않습니다."
      - "AC를 고른 뒤 현재 트리와 B를 잇는 CB=1이 CD=3보다 작으므로 B가 먼저 들어옵니다."
      - "시작 정점 A가 아직 포함되지 않은 BC를 첫 간선으로 고를 수 없습니다. Prim은 현재 트리의 경계를 가로지르는 간선만 고릅니다."
    explanation: "A에서 AC=2를 선택합니다. 트리 {A,C}의 경계에서는 CB=1이 가장 작고, 마지막으로 CD=3이 D를 연결합니다. 총가중치는 6입니다."
  - topic: "Prim"
    prompt: "Priority queue를 쓰는 Prim에서 정점 B의 key가 7에서 2로 줄었지만 기존 항목 (7,B)도 queue에 남아 있습니다. 나중에 (7,B)가 꺼내졌을 때 어떻게 처리해야 하며, 그 이유는 무엇인지 설명하세요."
    sample: "B가 이미 MST에 들어갔다면 (7,B)를 버립니다. 아직 들어가지 않았더라도 꺼낸 값 7이 현재 key[B]=2와 다르면 오래된 항목이므로 버립니다. 감소된 key를 새 항목으로 넣는 구현에서는 같은 정점의 이전 후보가 queue에 남을 수 있으며, 이를 다시 선택하면 더 비싼 간선이나 중복 정점을 MST에 넣을 수 있습니다."
    explanation: "평가 기준: duplicate 항목이 생기는 이유, 방문 완료 여부 또는 현재 key와의 비교로 stale 항목을 거르는 조건, stale 항목을 사용하면 MST 선택이 잘못될 수 있다는 결과를 포함해야 합니다."
  - topic: "Dijkstra"
    prompt: "방향 간선 S→A=2, S→B=5, B→A=−10이 있습니다. 표준 Dijkstra가 A를 거리 2로 먼저 확정한 상황에 대한 올바른 판단은 무엇입니까?"
    input_figure:
      src: "/assets/images/study/algorithms/supplementary/q2-dijkstra-negative-edge.svg"
      alt: "방향 그래프에서 S→A 비용은 2, S→B 비용은 5, B→A 비용은 −10입니다."
      caption: "A로 직접 가는 비용과 B를 거쳐 나중에 도착하는 비용을 비교하세요."
    choices:
      - "A의 최단 거리는 2이며 음수 간선은 결과에 영향을 주지 않습니다."
      - "실제 최단 거리는 S→B→A의 −5이며, 음수 간선 때문에 Dijkstra의 확정 논리를 사용할 수 없습니다."
      - "B→A가 음수이므로 반드시 음수 cycle이 있습니다."
      - "간선 방향을 무시하면 A의 최단 거리는 −10입니다."
    answer_index: 1
    wrong_reasons:
      - "S→B→A의 비용은 5+(−10)=−5로 2보다 작습니다. 나중 경로가 확정값을 낮출 수 있습니다."
      - null
      - "음수 간선 하나만으로 음수 cycle이 생기지는 않습니다. A에서 B로 돌아가는 경로도 주어지지 않았습니다."
      - "이 그래프는 방향 그래프입니다. B→A를 A→B처럼 사용할 수 없으며, 출발점 S에서 B까지의 비용 5도 포함해야 합니다."
    explanation: "Dijkstra는 모든 간선 가중치가 비음수일 때만 최소 현재 거리를 안전하게 확정합니다. 이 예에서는 B를 거치는 경로의 비용이 −5이므로, 앞서 확정한 2가 틀렸음을 알 수 있습니다."
  - topic: "Dijkstra"
    prompt: "S에서 다익스트라를 실행합니다. 거리표의 값이 더 작아지는 갱신(relaxation)은 총 몇 번인가요? ∞에서 숫자로 바뀌는 경우도 셉니다."
    input_figure:
      src: "/assets/images/study/algorithms/supplementary/final-quiz-dijkstra-relaxation.svg"
      alt: "S에서 A로 4, S에서 B로 1, B에서 A로 2, B에서 C로 6, A에서 C로 1, A에서 D로 7, C에서 D로 3인 방향 가중 그래프입니다."
      caption: "화살표는 이동 방향, 숫자는 간선 하나를 지나는 비용입니다."
    answer: 7
    tolerance: 0.001
    unit: "회"
    response_label: "성공한 relaxation 횟수"
    explanation: "정점을 꺼낸 횟수가 아니라 거리표를 고쳐 쓴 횟수를 셉니다. 예를 들어 A는 처음에 4로 기록되고 B를 거쳐 3으로 줄어듭니다. 두 번 모두 갱신입니다. 표의 마지막 열을 더하면 7회입니다."
    solution_table:
      caption: "정점을 꺼낸 뒤 성공한 갱신만 모은 표입니다."
      headers: ["꺼낸 정점", "작아진 거리", "이번 횟수"]
      rows:
        - ["S", "A: ∞→4, B: ∞→1", "2"]
        - ["B", "A: 4→3, C: ∞→7", "2"]
        - ["A", "C: 7→4, D: ∞→10", "2"]
        - ["C", "D: 10→7", "1"]
        - ["D", "변화 없음", "0"]
  - topic: "Bellman-Ford"
    prompt: "그림의 방향 그래프에서 Bellman–Ford를 S부터 실행합니다. 옳은 설명은 무엇입니까?"
    input_figure:
      src: "/assets/images/study/algorithms/supplementary/final-quiz-bellman-negative-cycle.svg"
      alt: "방향 간선과 비용은 S→A 4, S→B 10, A→B 3, B→C −5, C→A 1, D→D −1입니다. 다른 간선은 없습니다."
      caption: "S에서 출발합니다. D에 그려진 화살표는 D 자신으로 돌아오는 간선입니다."
    choices:
      - "D→D의 음수 self-loop 때문에 S에서 시작한 최단 경로는 항상 실패합니다."
      - "A→B→C→A의 cycle 가중치는 0이므로 음수 cycle이 아닙니다."
      - "A→B→C→A의 가중치는 −1이고 S에서 도달 가능하므로, |V|−1회 뒤 추가 relaxation에서도 갱신이 생깁니다."
      - "음수 간선 B→C가 하나 있으므로 cycle 검사 없이 C의 거리를 확정할 수 있습니다."
    answer_index: 2
    wrong_reasons:
      - "D는 S에서 도달할 수 없습니다. Bellman–Ford의 S 기준 음수 cycle 판정에는 출발점에서 도달 가능한 cycle만 영향을 줍니다."
      - "cycle 가중치는 3+(−5)+1=−1입니다."
      - null
      - "음수 간선의 존재만으로 거리를 일찍 확정할 수 없습니다. reachable 음수 cycle이 있으면 최단 거리가 유한하게 정의되지 않습니다."
    explanation: "S→A로 cycle에 도달할 수 있고 A→B→C→A의 합은 −1입니다. cycle을 돌 때마다 거리가 줄어 추가 pass에서도 relaxation이 성공합니다. D의 음수 self-loop는 S에서 도달 불가능하므로 별개입니다."
  - topic: "Bellman-Ford"
    prompt: "Bellman–Ford에서 모든 간선을 한 번 도는 전체 pass 동안 거리 갱신이 하나도 없으면 남은 pass를 생략해도 되는 이유를 설명하세요. 음수 간선과 출발점에서 도달 불가능한 정점도 함께 다루세요."
    sample: "한 전체 pass에서 어떤 간선 (u,v)도 dist[u]+w(u,v)<dist[v]를 만족하지 않으면 현재 거리 배열은 모든 도달 가능한 간선의 relaxation 조건을 이미 만족합니다. 다음 pass도 같은 거리에서 시작하므로 새 갱신을 만들 수 없습니다. 음수 간선이 있어도 이 고정점 조건은 같고, 출발점에서 도달 불가능한 정점은 dist가 무한대라 경로를 새로 전파하지 못합니다. 따라서 결과를 바꾸지 않고 조기 종료할 수 있습니다."
    explanation: "평가 기준: 전체 pass에서 갱신이 없다는 조건, 모든 relaxation 부등식이 이미 만족된 고정점, 같은 상태의 다음 pass에서도 변화가 없다는 논리를 포함해야 합니다. 음수 간선 자체는 조기 종료를 막지 않으며, 도달 불가능한 정점은 무한대로 남는다는 점도 구분해야 합니다."
  - topic: "Kahn 위상 정렬"
    prompt: "그림의 DAG에서 Kahn 알고리즘을 실행합니다. ready 정점이 여러 개면 알파벳순으로 가장 작은 정점을 꺼냅니다. 출력 순서는 무엇입니까?"
    input_figure:
      src: "/assets/images/study/algorithms/supplementary/final-quiz-kahn-trace.svg"
      alt: "A에서 D, B에서 D와 E, C에서 E, D와 E에서 각각 F로 향하는 방향 비순환 그래프입니다."
      caption: "먼저 들어오는 간선이 없는 정점을 모두 찾으세요."
    choices:
      - "A, B, D, C, E, F"
      - "C, B, A, E, D, F"
      - "A, C, E, B, D, F"
      - "A, B, C, D, E, F"
    answer_index: 3
    wrong_reasons:
      - "A와 B를 처리하면 C와 D가 ready입니다. 알파벳순 규칙에 따라 C를 D보다 먼저 꺼냅니다."
      - "초기 ready 집합은 {A,B,C}이며, 알파벳순 규칙에 따라 A가 먼저입니다."
      - "E는 B와 C를 모두 처리한 뒤 ready가 됩니다. B보다 먼저 E를 출력하면 B→E 제약을 어깁니다."
      - null
    explanation: "초기 ready는 A, B, C입니다. A, B를 처리한 뒤 ready는 C, D이므로 C를 고릅니다. 이후 D, E, F 순으로 모든 선행 조건을 지킵니다."
  - topic: "Kahn 위상 정렬"
    prompt: "정점 A, B, C, D, E의 방향 간선이 A→C, B→C, C→D, C→E뿐일 때 가능한 위상 정렬의 총개수를 쓰세요. 명시되지 않은 간선은 없습니다."
    input_figure:
      src: "/assets/images/study/algorithms/supplementary/q2-kahn-count.svg"
      alt: "A와 B에서 C로, C에서 D와 E로 향하는 방향 비순환 그래프입니다."
      caption: "서로 순서 제약이 없는 정점 쌍을 단계별로 찾으세요."
    answer: 4
    tolerance: 0.001
    unit: "개"
    response_label: "유효한 위상 정렬 수"
    explanation: "A와 B는 어느 순서로든 C보다 먼저 와야 하므로 2가지입니다. C 뒤에서는 D와 E가 어느 순서로든 올 수 있어 2가지입니다. 따라서 2×2=4가지입니다."
  - topic: "DFS 위상 정렬"
    prompt: "방향 간선은 A→B, A→C, B→D, D→B입니다. DFS는 시작 정점과 각 정점의 이웃을 모두 알파벳순으로 방문하며 white-gray-black 색을 사용합니다. 위상 정렬이 불가능함을 처음 증명하는 간선은 무엇입니까?"
    input_figure:
      src: "/assets/images/study/algorithms/supplementary/q2-dfs-back-edge.svg"
      alt: "A에서 B와 C로, B에서 D로, D에서 B로 향하는 방향 그래프입니다."
      caption: "A에서 알파벳순 DFS를 시작하고 현재 재귀 경로의 gray 정점을 추적하세요."
    choices:
      - "D→B"
      - "A→B"
      - "A→C"
      - "B→D"
    answer_index: 0
    wrong_reasons:
      - null
      - "A→B를 볼 때 B는 white이므로 정상적인 tree edge입니다. cycle을 아직 증명하지 않습니다."
      - "알파벳순 DFS는 A에서 B 갈래를 먼저 따라가며, cycle을 발견하면 A→C를 검사하기 전에 중단할 수 있습니다."
      - "B→D를 볼 때 D는 white이므로 정상적인 tree edge입니다."
    explanation: "A, B, D 순으로 내려가면 D의 이웃 B는 아직 현재 재귀 경로의 gray 정점입니다. D→B는 back edge이며 directed cycle B→D→B를 증명합니다."
  - topic: "DFS 위상 정렬"
    prompt: "그림의 DAG에서 DFS는 시작 정점과 이웃을 알파벳순으로 방문하고, 정점을 종료할 때 stack에 push합니다. 모든 DFS가 끝난 뒤 stack을 pop해서 얻는 위상 순서는 무엇입니까?"
    input_figure:
      src: "/assets/images/study/algorithms/supplementary/q2-dfs-topological.svg"
      alt: "A에서 C와 D로, B에서 D로, C와 D에서 E로 향하는 방향 비순환 그래프입니다."
      caption: "시작 정점과 이웃은 알파벳순으로 방문합니다. 종료 순서를 기록한 뒤 역순으로 읽으세요."
    choices:
      - "A, B, C, D, E"
      - "B, A, D, C, E"
      - "E, C, D, A, B"
      - "B, A, C, E, D"
    answer_index: 1
    wrong_reasons:
      - "실행 규칙에 따른 종료 순서는 E, C, D, A, B입니다. 이를 뒤집으면 B가 A보다 먼저 나옵니다."
      - null
      - "E, C, D, A, B는 종료 순서 자체입니다. 위상 순서는 stack을 pop해 그 역순으로 얻습니다."
      - "D→E가 있으므로 E를 D보다 먼저 출력할 수 없습니다."
    explanation: "A에서 C, E를 마친 뒤 D와 A를 마치므로 종료 순서는 E, C, D, A입니다. 다음 시작 정점 B는 D가 이미 방문되어 곧 종료됩니다. 전체 종료 순서 E, C, D, A, B의 역순은 B, A, D, C, E입니다."
  - topic: "TSP 완전탐색"
    prompt: "정점 수가 n>2이고 간선 비용이 대칭인 TSP에서 출발점을 A로 고정했습니다. 한 학생이 남은 (n−1)!개 순서를 모두 서로 다른 후보로 계산해야 한다고 말했습니다. 가장 알맞은 평가는 무엇입니까?"
    choices:
      - "출발점을 고정했으므로 역순 순회도 항상 다른 후보라서 학생의 말이 맞습니다."
      - "회전 중복이 아직 남으므로 (n−1)!을 n으로 한 번 더 나눠야 합니다."
      - "한 순회와 그 역순은 같은 비용이므로 역순 쌍 중 하나만 택해 (n−1)!/2개를 계산할 수 있습니다."
      - "A 다음 정점만 고르면 나머지 순서는 정해지므로 (n−2)!개면 충분합니다."
    answer_index: 2
    wrong_reasons:
      - "대칭 비용에서는 A에서 출발한 순회를 거꾸로 돌아도 같은 간선과 같은 총비용을 사용합니다. 출발점 고정만으로 이 역순 중복은 없어지지 않습니다."
      - "출발점 A를 고정할 때 회전 중복은 이미 제거됩니다. 여기서 다시 n으로 나누면 서로 다른 순회까지 빠집니다."
      - null
      - "A 다음 정점을 정해도 나머지 정점의 방문 순서는 여러 가지입니다. 대칭 조건은 각 순회와 정확한 역순만 한 쌍으로 묶습니다."
    explanation: "출발점을 고정하면 회전한 표현은 하나가 되고, 대칭 비용에서는 각 순회와 그 역순이 같은 후보가 됩니다. n>2에서는 역순 쌍마다 하나를 택해 (n−1)!/2개를 검사할 수 있습니다."
  - topic: "TSP 완전탐색"
    prompt: "그림에서 A를 출발해 B와 C를 한 번씩 방문한 뒤 A로 돌아옵니다. B를 먼저 가는 경우와 C를 먼저 가는 경우를 비교하면, 최소 순회 비용은 얼마입니까?"
    input_figure:
      src: "/assets/images/study/algorithms/supplementary/final-quiz-tsp-three-cities.svg"
      alt: "A에서 B로는 1, B에서 A로는 2입니다. A에서 C로는 3, C에서 A로는 9입니다. B에서 C로는 2, C에서 B로는 1입니다."
      caption: "화살표 위의 숫자는 그 방향의 이동 비용입니다. 반대편으로 돌아올 때는 반대 방향 화살표를 읽습니다."
    answer: 6
    tolerance: 0.001
    response_label: "최소 순회 비용"
    explanation: "A→B→C만 보면 비용이 3이라서 저렴해 보이지만, C에서 A로 돌아오는 데 9가 더 들어 총 12입니다. 반대 순서 A→C→B→A는 3+1+2=6입니다. 마지막 도시까지의 비용과 출발점으로 돌아온 순회 비용은 다릅니다."
  - topic: "TSP Backtracking"
    prompt: "현재 최선 순회 비용은 30이고, 부분 경로의 현재 비용은 32입니다. 아직 선택하지 않은 간선에는 음수 비용이 있을 수 있습니다. 현재 비용만 보고 이 부분 경로를 가지치기한 판단은 어떻습니까?"
    choices:
      - "32가 30보다 크므로 남은 간선과 무관하게 안전한 가지치기입니다."
      - "남은 음수 간선으로 완성 비용이 30보다 작아질 수 있으므로 안전하지 않습니다."
      - "Backtracking은 완전탐색이므로 어떤 조건에서도 가지치기할 수 없습니다."
      - "현재 비용이 최선 비용의 두 배를 넘을 때만 안전하게 가지치기할 수 있습니다."
    answer_index: 1
    wrong_reasons:
      - "현재 비용이 더는 감소하지 않는다는 비음수 조건이 없습니다. 음수 간선을 추가하면 완성 비용이 32보다 작아질 수 있습니다."
      - null
      - "최적해보다 나아질 수 없음을 보이는 안전한 조건이 있으면 Backtracking에서도 가지치기할 수 있습니다."
      - "두 배라는 기준에는 근거가 없습니다. 가지치기에는 남은 비용까지 고려한 안전한 하한이 필요합니다."
    explanation: "현재 비용만으로 자르는 규칙은 남은 모든 간선 비용이 0 이상일 때 성립합니다. 음수 비용이 가능하면 누적 비용이 나중에 줄 수 있으므로 이 규칙은 최적해를 제거할 수 있습니다."
  - topic: "TSP Backtracking"
    prompt: "모든 남은 간선 비용이 0 이상이고 현재 최선 순회 비용은 52입니다. 부분 경로 P는 현재 비용 41에 남은 최소 추가 비용의 안전한 하한 8을, Q는 현재 비용 35에 안전한 하한 20을 가집니다. P와 Q를 어떻게 처리해야 하는지 설명하세요."
    sample: "P의 완성 비용 하한은 41+8=49이므로 52보다 좋은 순회가 나올 가능성이 있어 계속 탐색합니다. Q의 하한은 35+20=55이므로 현재 최선 52를 개선할 수 없어 가지치기합니다."
    explanation: "각 상태에서 현재 비용과 안전한 남은 비용 하한을 더하고 incumbent 52와 비교했는지 확인합니다. P는 유지하고 Q만 제거해야 합니다."
  - topic: "TSP Branch-and-Bound"
    prompt: "최적 비용 하나만 찾고 동률인 모든 순회를 나열하지 않습니다. 현재 incumbent가 42이고, 살아 있는 네 미완성 노드의 안전한 lower bound가 각각 38, 42, 49, 52입니다. 즉시 남겨 둘 노드 수를 쓰세요."
    answer: 1
    tolerance: 0.001
    unit: "개"
    response_label: "남는 미완성 노드 수"
    explanation: "최적 비용 하나만 필요하다는 규약에서는 lower bound가 incumbent 이상인 노드는 더 좋은 해를 만들 수 없어 제거합니다. 하한 42, 49, 52를 자르고 38인 노드 하나만 남깁니다."
  - topic: "TSP Branch-and-Bound"
    prompt: "Priority queue의 최소 lower bound가 24인 미완성 노드 X가 있고, 지금까지 찾은 완성 순회의 최소 비용은 27입니다. 한 학생이 24를 최적 답으로 즉시 반환하려 합니다. 오류와 올바른 종료 조건을 설명하세요."
    sample: "24는 X를 완성했을 때 가능한 비용의 하한일 뿐 실제 순회 비용이 아닙니다. X를 더 탐색해야 하며, 살아 있는 모든 미완성 노드의 lower bound가 최선 완성 비용 27 이상이 되었을 때 27을 최적값으로 확정할 수 있습니다."
    explanation: "Lower bound와 실행 가능한 완성 순회 비용을 구분하고, queue의 최소 하한이 incumbent 이상일 때 종료한다는 조건을 포함했는지 확인합니다."
  - topic: "Naive 문자열 매칭"
    prompt: "Text ABABA에서 pattern ABA의 모든 출현을 0-based 시작 위치 0, 1, 2에서 Naive 방식으로 왼쪽부터 비교합니다. 일치해도 다음 시작 위치를 계속 검사할 때 총 문자 비교 횟수를 쓰세요."
    answer: 7
    tolerance: 0.001
    unit: "회"
    response_label: "문자 비교 횟수"
    explanation: "시작 0에서는 세 글자가 모두 맞아 3회, 시작 1에서는 첫 글자 B와 A가 달라 1회, 시작 2에서는 세 글자가 모두 맞아 3회입니다. 총 3+1+3=7회입니다."
  - topic: "Naive 문자열 매칭"
    prompt: "0-based Python 코드가 `for start in range(n-m):`로 Text XAB에서 pattern AB를 찾습니다. 이 코드가 정답을 놓치는 원인과 수정으로 맞는 것은 무엇입니까?"
    choices:
      - "마지막 가능한 시작 위치 n−m을 검사하지 않으므로 `range(n-m+1)`로 고칩니다."
      - "첫 시작 위치 0을 검사하면 안 되므로 `range(1, n-m)`로 고칩니다."
      - "패턴 길이 m만큼씩 이동해야 하므로 `range(0, n, m)`로 고칩니다."
      - "Text가 pattern보다 길면 마지막 위치는 항상 불일치하므로 수정할 필요가 없습니다."
    answer_index: 0
    wrong_reasons:
      - null
      - "시작 위치 0도 유효한 후보입니다. 이 예시에서 놓친 정답은 마지막 가능한 시작 위치 1입니다."
      - "Naive 검색은 겹치는 출현도 찾기 위해 가능한 시작 위치를 한 칸씩 검사해야 합니다. m칸 이동하면 정답을 건너뛸 수 있습니다."
      - "Text XAB의 마지막 가능한 시작 위치 1에서 AB가 정확히 일치합니다."
    explanation: "길이 n인 Text에 길이 m인 pattern을 놓을 수 있는 0-based 시작 위치는 0부터 n−m까지입니다. Python의 range 끝은 제외되므로 n−m+1을 써야 합니다."
  - topic: "KMP"
    prompt: "0-based KMP 검색에서 pattern ABABAC의 앞 다섯 글자 ABABA까지 맞아 j=5인 상태에서 다음 글자가 불일치했습니다. Text index를 증가시키지 않고 표준 LPS를 적용한 직후의 j 값을 쓰세요."
    answer: 3
    tolerance: 0.001
    response_label: "새 j 값"
    explanation: "이미 맞은 ABABA의 가장 긴 proper prefix이면서 suffix는 ABA이고 길이는 3입니다. 따라서 j는 LPS[4]=3으로 돌아가며 Text index는 그대로 둡니다."
  - topic: "KMP"
    prompt: "‘KMP는 각 Text 문자를 정확히 한 번만 비교하므로 O(n+m)이다’라는 설명의 잘못을 찾고, 실제로 선형 시간이 되는 이유를 설명하세요."
    sample: "불일치 뒤 Text index i를 유지하고 j를 LPS 값으로 줄이면 같은 Text 문자를 다른 pattern 위치와 다시 비교할 수 있습니다. 다만 i는 뒤로 가지 않고, i가 그대로일 때마다 j가 더 작은 border로 감소합니다. LPS 전처리는 O(m), 검색의 총 전진과 fallback은 O(n)이므로 전체는 O(n+m)입니다."
    explanation: "같은 Text 문자의 재비교 가능성, Text index의 비감소, fallback 때 j의 감소, 전처리 O(m)와 검색 O(n)을 모두 구분했는지 확인합니다."
  - topic: "Horspool"
    prompt: "길이 4인 pattern ABBA의 jump table을 만들면서 마지막 A까지 포함한 학생이 A의 이동량을 0으로 계산했습니다. 올바른 수정은 무엇입니까?"
    choices:
      - "마지막 A를 포함하되 이동량 0을 1로 바꾸어 A=1, B=1로 둡니다."
      - "마지막 위치를 제외하고 가장 오른쪽의 이전 출현을 사용하여 A=3, B=1, 그 밖의 문자는 4로 둡니다."
      - "중복 문자는 가장 왼쪽 출현만 사용하여 A=4, B=3으로 둡니다."
      - "마지막 문자가 중복되면 jump table을 만들 수 없으므로 Naive 검색으로 바꿉니다."
    answer_index: 1
    wrong_reasons:
      - "마지막 위치를 표에 넣으면 이동량 0 문제가 생깁니다. Horspool 표는 마지막 위치를 제외한 출현으로 계산해야 합니다."
      - null
      - "이동량은 마지막 위치 왼쪽에서 가장 오른쪽에 있는 같은 문자까지의 거리입니다. ABBA에서 B의 오른쪽 출현은 인덱스 2이므로 이동량은 1입니다."
      - "마지막 문자가 앞에도 나와도 이전 출현을 사용해 양의 이동량을 만들 수 있습니다."
    explanation: "0-based 인덱스에서 이동량은 m−1−i입니다. 마지막 인덱스 3은 제외하고 A의 이전 인덱스 0에서 3, B의 가장 오른쪽 인덱스 2에서 1을 얻습니다."
  - topic: "Horspool"
    prompt: "Horspool로 Text CABAB에서 pattern AB의 모든 출현을 찾습니다. 0-based 시작 위치에서 window의 오른쪽부터 비교하고, 완전 일치 뒤에도 window 오른쪽 끝 문자로 이동합니다. 검색이 끝날 때까지 총 문자 비교 횟수를 쓰세요."
    answer: 5
    tolerance: 0.001
    unit: "회"
    response_label: "문자 비교 횟수"
    explanation: "Pattern AB의 표는 A:1, 그 밖:2입니다. 시작 0의 CA는 오른쪽 끝에서 1회 실패하고 A를 보고 1칸 이동합니다. 시작 1과 3의 AB는 각각 2회 비교해 일치하며 B를 보고 2칸 이동합니다. 총 1+2+2=5회입니다."
  - topic: "Boyer-Moore"
    prompt: "어떤 Boyer–Moore 불일치에서 bad character rule은 5칸, good suffix rule은 3칸의 안전한 이동을 줍니다. 학생은 가능한 후보를 놓치지 않으려면 더 작은 3칸을 택해야 한다고 주장합니다. 이 판단을 검토하세요."
    sample: "두 규칙은 각각 그 거리보다 가까운 정렬이 일치할 수 없음을 보장합니다. 5칸 이동도 bad character rule이 안전하다고 보장하므로 3칸 정렬을 검사할 필요가 없습니다. 두 안전한 이동량 중 큰 값인 5를 사용합니다."
    explanation: "각 규칙의 이동량이 안전한 하한이라는 점과, 둘 중 최댓값 5를 적용한다는 결론을 설명했는지 확인합니다."
  - topic: "Boyer-Moore"
    prompt: "오른쪽부터 비교해 suffix 일부가 맞은 뒤 window 중간에서 불일치했습니다. Boyer–Moore의 bad character rule이 기본적으로 조회해야 하는 문자는 무엇입니까?"
    choices:
      - "현재 window의 오른쪽 끝 문자"
      - "Pattern의 첫 문자"
      - "이미 맞은 suffix의 첫 문자"
      - "불일치한 pattern 위치와 정렬된 Text 문자"
    answer_index: 3
    wrong_reasons:
      - "Window 오른쪽 끝 문자를 항상 조회하는 것은 Horspool의 이동 규칙입니다. Boyer–Moore의 bad character rule은 실제 불일치 위치의 문자를 사용합니다."
      - "Pattern의 첫 문자는 현재 불일치를 만든 Text 문자가 아니므로 bad character 이동을 정하지 못합니다."
      - "이미 맞은 suffix는 good suffix rule의 단서입니다. Bad character rule은 불일치한 Text 문자를 봅니다."
      - null
    explanation: "Boyer–Moore는 불일치가 window 중간에서 생기면 그 위치의 Text 문자를 pattern 안의 적절한 이전 출현과 맞추도록 이동량을 계산합니다. Horspool의 window 끝 문자 규칙과 구분해야 합니다."
  - topic: "복잡도 분류"
    prompt: "이미 NP-complete임이 알려진 결정 문제 A를 이용해 새 결정 문제 B가 NP-hard임을 보이려 합니다. 어려움의 전달 방향으로 알맞은 것은 무엇입니까?"
    choices:
      - "B를 A로 다항 시간에 변환하는 B≤pA만 보입니다."
      - "B의 Yes 인증서를 다항 시간에 검증할 수 있음만 보입니다."
      - "A를 B로 다항 시간에 변환하는 A≤pB를 보입니다."
      - "A를 지수 시간에 푸는 알고리즘을 제시합니다."
    answer_index: 2
    wrong_reasons:
      - "B≤pA는 B를 A만큼 어렵지 않은 쪽으로 비교할 수 있을 뿐, A의 NP-hard함을 B로 전달하지 못합니다."
      - "인증서의 다항 시간 검증은 B∈NP를 보이는 조건이며 B가 NP-hard라는 결론에는 충분하지 않습니다."
      - null
      - "NP-hard 증명에는 알려진 어려운 문제의 입력을 B 입력으로 바꾸는 다항 시간 reduction이 필요합니다. A의 지수 시간 풀이만으로는 그 관계를 보이지 못합니다."
    explanation: "A≤pB이면 B를 푸는 절차로 A도 풀 수 있으므로 B는 알려진 NP-hard 문제 A보다 쉽지 않습니다. B가 NP-complete라는 결론에는 별도로 B∈NP도 확인해야 합니다."
  - topic: "복잡도 분류"
    prompt: "한 학생이 ‘TSP 최적화 문제는 주어진 순회의 비용을 빠르게 계산할 수 있으므로 곧바로 NP-complete이다’라고 썼습니다. 결정 문제와 최적화 문제를 구분해 이 주장을 바로잡으세요. 상세한 환원 증명은 요구하지 않습니다."
    sample: "‘비용 K 이하의 TSP 순회가 존재하는가’라는 결정 문제는 제시된 순회가 모든 정점을 방문하고 비용이 K 이하인지 다항 시간에 검증할 수 있으므로 NP에 속합니다. 검증 가능성만으로 NP-hard는 증명되지 않으며, NP-complete 결론에는 알려진 NP-hard 문제에서 오는 reduction도 필요합니다. 최소 비용을 직접 구하는 최적화 문제는 결정 문제에 쓰는 NP-complete라는 분류보다 NP-hard 여부를 구분해 말해야 합니다."
    explanation: "K를 둔 Yes/No 결정 문제, 인증서의 다항 시간 검증이 보여 주는 NP 소속, 별도 NP-hard 근거의 필요성, 최적화 문제와 결정 문제의 분류 차이를 포함했는지 확인합니다."
---

# Algorithms: Final Quiz – Set 2

Trace the queue, spot the first incorrect step, and decide when a search can stop. Multiple-choice and numeric answers are graded immediately. For written answers, compare your reasoning with the sample and mark your result. Answers are not saved.

[Return to Algorithms Final Review]({{ "/study/algorithms/final-review/" | relative_url }})

{% include final-quiz.html %}
