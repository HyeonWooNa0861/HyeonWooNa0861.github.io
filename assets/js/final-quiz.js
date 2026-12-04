(() => {
  const quiz = document.querySelector(".final-quiz");
  if (!quiz) return;
  const items = [...quiz.querySelectorAll("[data-question]")];
  const results = new Map();
  const autoGradedCount = items.filter(item => item.dataset.kind !== "written").length;
  const score = quiz.querySelector("[data-score]");
  const parseNumber = value => {
    const normalized = value.trim().replace(",", ".");
    return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(normalized) ? Number(normalized) : Number.NaN;
  };
  function updateScore() {
    const values = [...results.values()];
    score.textContent = [
      `Checked: ${values.length}/${items.length}`,
      `Auto-graded correct: ${values.filter(x => x === "correct").length}/${autoGradedCount}`,
      `Written responses compared: ${values.filter(x => x === "compared").length}/${items.length - autoGradedCount}`
    ].join(" · ");
  }
  for (const item of items) {
    const feedback = item.querySelector(".quiz-feedback");
    const result = item.querySelector("[data-result]");
    const response = item.querySelector("[data-response]");
    const kind = item.dataset.kind || (response ? "written" : "choice");
    item.querySelector("button").hidden = false;
    item.addEventListener("submit", event => {
      event.preventDefault();
      if (response) {
        if (!response.value.trim()) {
          response.setCustomValidity(kind === "written" ? "Write your answer before comparing." : "Enter a number before checking.");
          response.reportValidity();
          return;
        }
      }
      if (kind === "written") {
        results.set(item, "compared");
        result.textContent = "Compare your reasoning";
      } else if (kind === "number") {
        const value = parseNumber(response.value);
        const answer = Number(item.dataset.answer);
        const tolerance = Number(item.dataset.tolerance);
        const correct = Number.isFinite(value) && Math.abs(value - answer) <= tolerance;
        results.set(item, correct ? "correct" : "incorrect");
        result.textContent = correct ? "Correct" : "Not quite";
      } else {
        const choice = item.querySelector("input:checked");
        if (!choice) return;
        const correct = choice.value === item.dataset.answer;
        results.set(item, correct ? "correct" : "incorrect");
        result.textContent = correct ? "Correct" : "Not quite";
      }
      feedback.hidden = false;
      updateScore();
      result.focus();
    });
    item.addEventListener("input", () => {
      if (response) response.setCustomValidity("");
      feedback.hidden = true;
      if (results.delete(item)) updateScore();
    });
  }
  updateScore();
})();
