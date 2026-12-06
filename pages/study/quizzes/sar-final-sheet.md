---
layout: default
title: "Speech and Audio Recognition: One-Page Summary"
sheet_heading: "한페이지 요약"
permalink: /study/speech-and-audio-recognition/final-sheet/
exam_rule: "시험에는 백지 한 장의 앞뒤에 직접 손으로 쓴 자료를 사용합니다."
practice_note: "이 페이지는 무엇을 옮겨 적을지 고르는 연습장입니다. 출력물과 포스트잇은 허용되지 않습니다."
reading_tip: "앞면에는 ‘어느 목소리를 남길까?’, 뒷면에는 ‘어디서 왔고 방에서 어떻게 변했을까?’를 정리합니다. 시간이 짧다면 공간 공분산과 MVDR, 그리고 뒷면의 잔향 지표부터 보세요. 각 식에서 헷갈리는 기호 하나를 골라 내 말로 적으면 됩니다."
print_map: "한 마이크: 혼합음 × 마스크 → 목표음 하나 또는 화자별 파형. 여러 마이크: 프레임 가중치 → 공분산 → 채널 가중합 → 목표음. 방향이 답이면 SRP·MUSIC, 방에서 들릴 소리가 답이면 음원과 RIR의 컨볼루션."
---

<link rel="stylesheet" href="{{ '/assets/css/sar-final-sheet.css' | relative_url }}">
<link rel="stylesheet" href="{{ '/assets/css/sar-sheet-map.css' | relative_url }}">
<section class="sar-sheet" lang="ko">
  <header class="sar-sheet-intro">
    <h1>{{ page.sheet_heading | escape }}</h1>
    <p><strong>{{ page.exam_rule | escape }}</strong> {{ page.practice_note | escape }}</p>
    <p>{{ page.reading_tip | escape }}</p>
    <a href="{{ '/study/speech-and-audio-recognition/final-review/' | relative_url }}">Back to the final review and lecture slides</a>
  </header>
  {% include sar-sheet-map.html %}
  <div class="sar-sheet-tools">
    <p>Notes stay in this browser. The practice sheet prints on two sides; longer notes may need more space.</p>
    <button type="button" data-sheet-print hidden>Print practice copy</button>
    <span role="status" data-sheet-status></span>
    <noscript>Enable JavaScript to save your notes in this browser.</noscript>
  </div>
  {% for side in site.data.sar_final_sheet %}
  <section class="sar-sheet-side" aria-labelledby="sar-side-{{ forloop.index | escape }}">
    <h2 class="sar-sheet-heading" id="sar-side-{{ forloop.index | escape }}">{% if forloop.first %}Front{% else %}Back{% endif %} · {{ side.title | escape }}</h2>
    {% if forloop.first %}<p class="sar-sheet-print-map">{{ page.print_map | escape }}</p>{% endif %}
    <div class="sar-sheet-cards">
      {% for card in side.cards %}
      <article class="sar-sheet-card">
        <h3>{{ card.name | escape }}</h3>
        <p>{{ card.why | escape }}</p>
        <div class="sar-sheet-formula">
          {% for expression in card.formula %}<span>{{ expression | escape }}</span>{% endfor %}
        </div>
        <p class="sar-sheet-symbols"><strong>Symbols</strong> · {{ card.symbols | escape }}</p>
        {% if card.tip %}<p class="sar-sheet-tip">{{ card.tip | escape }}</p>{% endif %}
        {% if card.details %}
<details class="sar-sheet-details" markdown="block">
<summary>{{ card.details.first.title | escape }}</summary>
{% for item in card.details %}
{% unless forloop.first %}<h4>{{ item.title | escape }}</h4>{% endunless %}
<p>{{ item.text | escape }}</p>
{% endfor %}
{% if card.mask_weights_slide %}<a href="{{ '/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-1.pdf#page=23' | relative_url }}">Lecture PDF · mask weights, p. 23</a>{% endif %}
</details>
        {% endif %}
      </article>
      {% endfor %}
    </div>
    <label for="sar-note-{{ forloop.index | escape }}">{% if forloop.first %}Front{% else %}Back{% endif %} · My notes (360 characters)</label>
    <textarea class="sar-sheet-input" id="sar-note-{{ forloop.index | escape }}" data-sheet-side="{% if forloop.first %}front{% else %}back{% endif %}" rows="4" maxlength="360" placeholder="When would I use this formula? Which units should I convert?"></textarea>
    <div class="sar-sheet-print-note"></div>
  </section>
  {% endfor %}
</section>
<script defer src="{{ '/assets/js/sar-final-sheet.js' | relative_url }}"></script>
