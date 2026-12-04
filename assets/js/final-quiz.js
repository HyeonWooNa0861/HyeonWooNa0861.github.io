(() => {
  const quiz = document.querySelector(".final-quiz");
  if (!quiz) return;
  const items = [...quiz.querySelectorAll("[data-question]")];
  const results = new Map();
  const autoGradedCount = items.filter(item => item.dataset.kind !== "written").length;
  const writtenCount = items.length - autoGradedCount;
  const score = quiz.querySelector("[data-score]");
  const parseNumber = value => {
    const normalized = value.trim().replace(",", ".");
    return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(normalized) ? Number(normalized) : Number.NaN;
  };
  function updateScore() {
    const values = [...results.values()];
    const correct = values.filter(value => value === "correct").length;
    const incorrect = values.filter(value => value === "incorrect").length;
    const autoChecked = items.filter(item => item.dataset.kind !== "written" && results.has(item)).length;
    const selfGraded = items.filter(item => item.dataset.kind === "written" && ["correct", "incorrect"].includes(results.get(item))).length;
    score.textContent = [
      `Graded: ${correct + incorrect}/${items.length}`,
      `Correct: ${correct}/${items.length}`,
      `Incorrect: ${incorrect}/${items.length}`,
      `Auto-checked: ${autoChecked}/${autoGradedCount}`,
      `Self-graded: ${selfGraded}/${writtenCount}`
    ].join(" · ");
  }
  for (const item of items) {
    const feedback = item.querySelector(".quiz-feedback");
    const result = item.querySelector("[data-result]");
    const answerDetail = item.querySelector("[data-answer-detail]");
    const response = item.querySelector("[data-response]");
    const kind = item.dataset.kind || (response ? "written" : "choice");
    const selfGradeButtons = [...item.querySelectorAll("[data-self-grade]")];
    const resetSelfGrade = () => selfGradeButtons.forEach(button => { button.setAttribute("aria-pressed", "false"); });
    const clearAnswerDetail = () => {
      answerDetail.textContent = "";
      answerDetail.hidden = true;
    };
    const showAnswerDetail = text => {
      answerDetail.textContent = text;
      answerDetail.hidden = false;
    };
    item.querySelector("button").hidden = false;
    item.addEventListener("submit", event => {
      event.preventDefault();
      clearAnswerDetail();
      if (response) {
        if (!response.value.trim()) {
          response.setCustomValidity(kind === "written" ? "Write your answer before comparing." : "Enter a number before checking.");
          response.reportValidity();
          return;
        }
      }
      if (kind === "written") {
        resetSelfGrade();
        results.set(item, "compared");
        result.textContent = "Compare your reasoning, then self-grade";
      } else if (kind === "number") {
        const value = parseNumber(response.value);
        const answer = Number(item.dataset.answer);
        const tolerance = Number(item.dataset.tolerance);
        const correct = Number.isFinite(value) && Math.abs(value - answer) <= tolerance;
        results.set(item, correct ? "correct" : "incorrect");
        result.textContent = correct ? "Correct" : "Not quite";
        if (!correct) {
          const unit = item.dataset.answerUnit ? ` ${item.dataset.answerUnit}` : "";
          showAnswerDetail(`Your answer: ${response.value.trim()}. Expected: ${item.dataset.answerDisplay}${unit}. Review the worked explanation below.`);
        }
      } else {
        const choice = item.querySelector("input:checked");
        if (!choice) return;
        const correct = choice.value === item.dataset.answer;
        results.set(item, correct ? "correct" : "incorrect");
        result.textContent = correct ? "Correct" : "Not quite";
        if (!correct) showAnswerDetail(`Why this choice is not correct: ${choice.dataset.wrongReason}`);
      }
      feedback.hidden = false;
      updateScore();
      result.focus();
    });
    for (const button of selfGradeButtons) {
      button.addEventListener("click", () => {
        if (results.get(item) !== "compared" && !["correct", "incorrect"].includes(results.get(item))) return;
        resetSelfGrade();
        button.setAttribute("aria-pressed", "true");
        const grade = button.dataset.selfGrade;
        results.set(item, grade);
        result.textContent = grade === "correct" ? "Self-graded: Correct" : "Self-graded: Incorrect";
        clearAnswerDetail();
        if (grade === "incorrect") {
          showAnswerDetail("Compare your response with the sample answer and criteria, then revise the parts that do not yet meet the criteria.");
        }
        updateScore();
        result.focus();
      });
    }
    item.addEventListener("input", () => {
      if (response) response.setCustomValidity("");
      feedback.hidden = true;
      resetSelfGrade();
      clearAnswerDetail();
      if (results.delete(item)) updateScore();
    });
  }
  updateScore();
})();
