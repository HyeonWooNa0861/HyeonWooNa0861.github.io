---
layout: default
date: 2026-11-29 00:58:10 +0900
last_modified_at: 2026-12-04 18:40:27 +0900
title: "Lecture 19: String Matching II"
course: "Algorithms"
topic: "Right-to-Left Matching with Horspool and Boyer–Moore"
order: 19
major_topic: "Data Structures & Algorithms"
keywords:
  - "String Matching"
  - "Boyer-Moore-Horspool"
  - "Boyer-Moore"
  - "Bad Character Rule"
  - "Good Suffix Rule"
---

# Lecture 19: String Matching II

[Lecture transcript](#lecture-transcript)

`tiger`를 찾으려고 문서에서 다섯 글자를 골랐는데, 마지막 글자가 `b`라면 어떨까요? `b`는 패턴 어디에도 없습니다. 패턴을 한 칸, 두 칸, 세 칸, 네 칸 옮겨도 그 `b`는 여전히 패턴 아래에 놓입니다. 어느 위치에서도 일치할 수 없으니 **다음 다섯 칸을 일일이 비교하지 않고 시작점을 다섯 칸 옮겨도 됩니다.** 강의자료 11쪽의 그림에서 볼 지점은 비교가 실패했다는 표시보다, 이동한 패턴이 파란색 `b`를 완전히 지나쳤다는 점입니다.

[18강의 KMP]({{ '/study/algorithms/lecture-18-string-matching-01/' | relative_url }})는 왼쪽부터 맞춘 부분을 재사용합니다. 이번에는 패턴의 **오른쪽부터** 비교합니다. 문서 전체를 뒤에서부터 읽는다는 뜻은 아닙니다. 비교할 구간의 시작점은 여전히 오른쪽으로 이동합니다.

## Horspool: 오른쪽 끝 글자가 다음 시작점을 정합니다

현재 구간의 끝 글자가 `b`가 아니라 `i`라면 다섯 칸을 모두 건너뛸 수 없습니다. `tiger` 안에도 `i`가 있기 때문입니다. 12쪽 그림처럼 패턴의 `i`가 문서의 `i` 아래에 올 때까지 옮기면 **세 칸**입니다. 오른쪽 끝에서 각 글자까지의 거리를 미리 적어 둔 것이 **이동표(jump table)**입니다.

| 현재 구간의 끝 글자 | `t` | `i` | `g` | `e` | `r` 또는 그 밖의 글자 |
|---|---:|---:|---:|---:|---:|
| `tiger`를 옮길 칸 수 | 4 | 3 | 2 | 1 | 5 |

표를 만들 때 패턴의 마지막 글자는 제외합니다. 제자리에 그대로 맞추면 이동량이 0이 되기 때문입니다. 다만 같은 글자가 앞쪽에도 있다면 그중 **가장 오른쪽 위치**까지의 거리를 씁니다. 예를 들어 `rational`에서 끝의 `l`에 가장 가까운 `a`는 바로 왼쪽에 있으므로 `a`의 이동량은 6이 아니라 1입니다(13쪽).

**14–19쪽 그림을 따라가 보면:** `abac`의 이동표는 `a: 1, b: 2, 그 밖: 4`입니다. 15쪽에서는 끝 글자 `d`를 보고 시작점 0에서 4로 갑니다. 16쪽에서는 `abac`가 모두 맞아 **시작 위치 4**를 기록합니다. 모든 출현을 찾는다면 여기서 멈추지 않습니다. 이후 그림에서 구간 끝의 `c`, `b`, `a`가 차례로 다음 이동량 4, 2, 1을 정합니다. 19쪽처럼 끝 글자 `c`가 맞고 그 왼쪽에서 실패해도 Horspool은 **실패한 글자가 아니라 구간 끝의 `c`**로 이동표를 찾습니다.

<details markdown="block">
<summary markdown="span">Code walkthrough: Find all starting positions</summary>

아래 구현은 0부터 센 시작 위치를 모두 반환합니다. 빈 패턴은 문자의 경계마다 맞는다는 규약을 사용합니다.

~~~python
def horspool(text, pattern):
    n, m = len(text), len(pattern)
    if m == 0:
        return list(range(n + 1))
    shift = {pattern[k]: m - 1 - k for k in range(m - 1)}
    hits = []
    start = 0
    while start + m <= n:
        j = m - 1
        while j >= 0 and text[start + j] == pattern[j]:
            j -= 1
        if j < 0:
            hits.append(start)
        start += shift.get(text[start + m - 1], m)
    return hits
~~~

같은 키에 값을 다시 쓰면 패턴에서 더 오른쪽에 나온 위치의 짧은 거리가 남습니다. 완전히 맞은 뒤에도 같은 방식으로 이동하므로 겹치는 답을 놓치지 않습니다. 예를 들어 `horspool("ababa", "aba")`의 결과는 `[0, 2]`입니다.

</details>

<figure class="study-source-figure">
  <a href="/assets/pdfs/study/algorithms/lecture-19-string-matching-02.pdf#page=13" target="_blank" rel="noopener"><img src="/assets/images/study/algorithms/source-figures/lecture-19-p13-horspool-jump.png" alt="Horspool의 패턴별 문자 이동 표를 만드는 예시" loading="lazy"></a>
  <figcaption>Lecture 19, p. 13. 패턴 ‘rational’에서 마지막 글자 바로 왼쪽의 ‘a’를 찾습니다. 창의 오른쪽 끝에서 ‘a’를 만났다면 한 칸만 옮겨도 두 글자가 다시 정렬됩니다. 앞쪽에도 ‘a’가 있지만, 그 위치까지 한꺼번에 건너뛰면 가능한 일치를 놓칠 수 있습니다.</figcaption>
</figure>

## Boyer–Moore: 이미 맞은 꼬리도 단서입니다

21쪽에서 패턴 `calintin`의 끝 `in`은 맞았지만 바로 왼쪽의 `t`는 문서의 `a`와 다릅니다. 이제 독립적인 단서가 두 개 있습니다.

| 단서 | 21쪽에서 따져 볼 질문 | 이동량 |
|---|---|---:|
| 불일치 문자(bad character) | 패턴 앞쪽의 `a`를 방금 실패한 문서의 `a` 아래에 놓으려면? | 4칸 |
| 일치한 접미사(good suffix) | 패턴 앞쪽의 또 다른 `in`을 방금 맞은 `in` 아래에 놓으려면? | 3칸 |

**실제 이동은 4칸입니다.** 두 후보 중 가까운 곳을 꼭 검사해야 하는 것은 아닙니다. 3칸을 옮기면 `in`은 맞지만 이미 확인한 문서의 `a`가 패턴과 맞지 않습니다. 두 규칙은 각각 “이 거리보다 가까운 곳은 정답이 아니다”라는 하한을 주므로 더 큰 값을 선택합니다.

반대로 22쪽의 `rational`에서는 접미사 규칙이 더 멀리 보냅니다. 끝의 `al`이 맞았는데 패턴 안에는 다른 `al`이 없고, 그 꼬리 `l`도 패턴의 첫 글자 `r`와 다릅니다. 이미 맞춘 두 글자와 겹쳐 시작할 후보가 없어 **패턴 길이인 8칸**을 옮길 수 있습니다.

<details markdown="block">
<summary markdown="span">Derivation: What makes a suffix shift safe?</summary>

패턴의 끝부분이 문서와 일치했다면 이동 후에도 문서의 그 글자들은 바뀌지 않습니다. 새 패턴이 그 구간을 전부 덮으려면 내부에 같은 접미사가 있어야 합니다. 강한 접미사 규칙은 그 복사본 바로 앞의 글자까지 봅니다. 방금 실패한 패턴 글자와 같은 글자가 다시 같은 자리에 온다면 그 정렬도 실패합니다.

접미사 전체를 다시 맞출 수 없다면 부분 겹침을 검사합니다. 이미 맞은 구간의 꼬리와 패턴의 머리가 일치하는 가장 긴 길이를 찾습니다. 겹침이 없으면 한 패턴 길이만큼 이동할 수 있습니다. 따라서 “같은 접미사가 또 없으면 무조건 패턴 길이만큼 이동한다”는 규칙은 일반적으로 틀립니다.

</details>

## 한 칸만 옮겼다면 항상 오래 걸릴까요?

아닙니다. **정렬을 몇 번 시도했는지**와 **정렬 한 번에 문자를 몇 번 비교했는지**를 따로 세야 합니다. 문서 길이를 $$n$$, 비어 있지 않은 패턴 길이를 $$m$$이라 하고 $$n \ge m$$이라 합시다. 매번 한 번 비교한 뒤 $$m$$칸씩 이동하면 탐색 비교 횟수는 $$\lfloor n/m\rfloor$$입니다. 이것이 자료 23쪽의 최선 탐색 시간 $$O(n/m)$$입니다. 패턴 전처리까지 생략된다는 뜻은 아닙니다.

23쪽의 최악 예시에는 **비교 방향**을 주의해야 합니다. `aaaaaaaaaa`에서 `aaaab`를 오른쪽부터 비교하면, 여섯 시작점 모두 끝의 `b`에서 즉시 실패합니다. 한 칸씩 옮기지만 문자 비교는 총 **6번**이지 30번이 아닙니다.

<details markdown="block">
<summary markdown="span">Worked example: Six comparisons versus thirty</summary>

**Horspool 보충 예제:** 같은 문서에서 패턴만 `baaaa`로 바꾸면 각 정렬에서 네 개의 `a`가 맞고 마지막에 왼쪽 `b`에서 실패합니다. 끝 글자 `a`의 이동량은 1입니다. 여섯 시작점에서 다섯 번씩, 총 **30번**을 비교합니다. 일반화하면 최대 $$n-m+1$$개 정렬에서 각각 $$m$$번까지 비교하므로 단순 Horspool 탐색의 상한은 $$O((n-m+1)m)$$입니다.

이 반례를 Boyer–Moore 전체에 그대로 옮기면 안 됩니다. 접미사 규칙이 이동량을 늘릴 수 있기 때문입니다. 다만 모든 겹친 출현을 찾고, 앞에서 검사한 문자를 기억하지 않는 기본 구현에서는 `aaaaaaaaaa` 속 `aaaaa`처럼 매 위치가 완전히 맞아도 여섯 번에 걸쳐 다섯 글자를 다시 비교합니다. 첫 일치에서 멈추는 구현은 같은 입력에서 다섯 번 만에 끝납니다. 시간복잡도를 비교할 때는 **어떤 규칙을 쓰고 언제 탐색을 끝내는지**까지 같아야 합니다.

</details>

## Lecture Transcript

[Read the reviewed automatic transcript]({{ "/assets/transcripts/study/algorithms/lecture-19-string-matching-02.html" | relative_url }}){: target="_blank" rel="noopener"}

## Source Materials

- [Lecture 19 slides (PDF)](/assets/pdfs/study/algorithms/lecture-19-string-matching-02.pdf)

- Youngwook Kim, *Algorithms — String Matching (2)*, pp. 9–23. [Neo eCampus · Lecture 19 slides](https://ecampus.kookmin.ac.kr/mod/ubfile/view.php?id=2009381){: target="_blank" rel="noopener"}. eCampus에서 열려면 수강 계정이 필요합니다.
- [Neo eCampus · Lecture 19 recording](https://ecampus.kookmin.ac.kr/mod/xncommons/view.php?id=2010688){: target="_blank" rel="noopener"}
