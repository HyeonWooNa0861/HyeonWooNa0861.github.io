---
layout: default
title: "Speech and Audio Recognition: One-Page Summary"
sheet_heading: "한페이지 요약"
permalink: /study/speech-and-audio-recognition/final-sheet/
print_map: "Conv-TasNet은 화자별 파형을 따로 복원합니다. Souden MVDR·MWF는 공분산으로, LCMV는 방향 제약과 공분산으로 가중치를 정합니다. 선택한 가중치 × 원래 마이크 STFT → 채널 합산 → 역 STFT → 한 파형. SRP-PHAT은 마이크 쌍의 점수를 합쳐 방향을 찾고, 녹음 합성은 각 음원에 RIR을 적용한 뒤 파형을 더합니다."
---

<link rel="stylesheet" href="{{ '/assets/css/sar-final-sheet.css' | relative_url }}">
<link rel="stylesheet" href="{{ '/assets/css/sar-sheet-map.css' | relative_url }}">
<section class="sar-sheet" lang="ko">
  <header class="sar-sheet-intro">
    <h1>{{ page.sheet_heading | escape }}</h1>
    <a href="{{ '/study/speech-and-audio-recognition/final-review/' | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader>Back to the final review and lecture slides</a>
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
{% if card.mask_weights_slide %}<a href="{{ '/assets/pdfs/study/speech-and-audio-recognition/speech-audio-lecture-09-1.pdf#page=23' | relative_url }}" target="_blank" rel="noopener" data-no-resource-reader>Lecture PDF · mask weights, p. 23</a>{% endif %}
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
