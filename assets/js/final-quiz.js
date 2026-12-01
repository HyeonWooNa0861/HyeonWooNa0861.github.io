(() => {
  const quiz = document.querySelector(".final-quiz");
  if (!quiz) return;
  const items = [...quiz.querySelectorAll("[data-question]")];
  const results = new Map();
  const choiceCount = items.filter(item => !item.querySelector("textarea")).length;
  const score = quiz.querySelector("[data-score]");
  function updateScore() {
    const values = [...results.values()];
    score.textContent = [
      `Checked: ${values.length}/${items.length}`,
      `Multiple choice correct: ${values.filter(x => x === "correct").length}/${choiceCount}`,
      `Written responses compared: ${values.filter(x => x === "compared").length}/${items.length - choiceCount}`
    ].join(" · ");
  }
  for (const item of items) {
    const feedback = item.querySelector(".quiz-feedback");
    const result = item.querySelector("[data-result]");
    const written = item.querySelector("textarea");
    item.querySelector("button").hidden = false;
    item.addEventListener("submit", event => {
      event.preventDefault();
      if (written) {
        if (!written.value.trim()) {
          written.setCustomValidity("Write your answer before comparing.");
          written.reportValidity();
          return;
        }
        results.set(item, "compared");
        result.textContent = "Compare your reasoning";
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
      if (written) written.setCustomValidity("");
      feedback.hidden = true;
      if (results.delete(item)) updateScore();
    });
  }
  updateScore();
})();
