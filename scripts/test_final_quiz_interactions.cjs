// Exercise the quiz event contract without a browser dependency.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

function selfGradeButton(grade) {
  const handlers = {};
  return {
    dataset: { selfGrade: grade },
    attributes: { "aria-pressed": "false" },
    setAttribute(name, value) { this.attributes[name] = value; },
    addEventListener(event, fn) { handlers[event] = fn; },
    click() { handlers.click(); }
  };
}

function question(kind) {
  const response = kind === "choice" ? null : {
    value: "", setCustomValidity(s) { this.error = s; }, reportValidity() { this.reported = true; }
  };
  const gradeButtons = kind === "written" ? [selfGradeButton("correct"), selfGradeButton("incorrect")] : [];
  const controls = {
    ".quiz-feedback": { hidden: true },
    "[data-result]": { focus() { this.focused = true; } },
    "[data-answer-detail]": { hidden: true, textContent: "" },
    "[data-response]": response,
    button: { hidden: true }
  };
  const handlers = {};
  const dataset = { kind };
  if (kind === "choice") dataset.answer = "1";
  if (kind === "number") Object.assign(dataset, {
    answer: "0.583", tolerance: "0.003", answerDisplay: "0.583", answerUnit: "ms"
  });
  return {
    controls, gradeButtons, handlers, dataset,
    querySelector: key => controls[key],
    querySelectorAll: key => key === "[data-self-grade]" ? gradeButtons : [],
    addEventListener: (event, fn) => { handlers[event] = fn; },
    submit() { handlers.submit({ preventDefault() {} }); }
  };
}

const choice = question("choice");
const number = question("number");
const written = question("written");
const score = {};
const quiz = { querySelector: () => score, querySelectorAll: () => [choice, number, written] };
const script = fs.readFileSync("assets/js/final-quiz.js", "utf8");
assert.doesNotMatch(script, /localStorage|sessionStorage|\bfetch\s*\(|XMLHttpRequest|WebSocket/);
vm.runInNewContext(script, { document: { querySelector: () => quiz } });

assert.equal(choice.controls.button.hidden, false);
assert.match(score.textContent, /Graded: 0\/3.*Correct: 0\/3.*Incorrect: 0\/3.*Auto-checked: 0\/2.*Self-graded: 0\/1/);
choice.submit();
assert.equal(choice.controls[".quiz-feedback"].hidden, true);
choice.controls["input:checked"] = { value: "0", dataset: { wrongReason: "선택한 값은 목표 방향을 보존하지 않습니다." } };
choice.submit();
assert.equal(choice.controls["[data-result]"].textContent, "Not quite");
assert.match(choice.controls["[data-answer-detail]"].textContent, /목표 방향/);
assert.equal(choice.controls["[data-answer-detail]"].hidden, false);
assert.match(score.textContent, /Graded: 1\/3.*Correct: 0\/3.*Incorrect: 1\/3.*Auto-checked: 1\/2/);
choice.controls["input:checked"].value = "1";
choice.handlers.input();
assert.equal(choice.controls[".quiz-feedback"].hidden, true);
assert.equal(choice.controls["[data-answer-detail]"].textContent, "");
choice.submit();
choice.submit();
assert.equal(choice.controls["[data-answer-detail]"].hidden, true);
assert.match(score.textContent, /Graded: 1\/3.*Correct: 1\/3.*Incorrect: 0\/3.*Auto-checked: 1\/2/);

number.submit();
assert.equal(number.controls["[data-response]"].reported, true);
assert.match(number.controls["[data-response]"].error, /number/);
number.controls["[data-response]"].value = "0.579";
number.handlers.input();
number.submit();
assert.equal(number.controls["[data-result]"].textContent, "Not quite");
assert.match(number.controls["[data-answer-detail]"].textContent, /Your answer: 0\.579.*Expected: 0\.583 ms.*worked explanation/);
number.controls["[data-response]"].value = "0,583";
number.handlers.input();
number.submit();
assert.equal(number.controls["[data-result]"].textContent, "Correct");
assert.equal(number.controls["[data-answer-detail]"].hidden, true);
number.controls["[data-response]"].value = "0.583 ms";
number.handlers.input();
number.submit();
assert.equal(number.controls["[data-result]"].textContent, "Not quite");
number.controls["[data-response]"].value = "0.583";
number.handlers.input();
number.submit();
assert.match(score.textContent, /Graded: 2\/3.*Correct: 2\/3.*Incorrect: 0\/3.*Auto-checked: 2\/2/);

written.controls["[data-response]"].value = "  ";
written.submit();
assert(written.controls["[data-response]"].error);
assert.equal(written.controls[".quiz-feedback"].hidden, true);
written.controls["[data-response]"].value = "근거를 적었습니다.";
written.handlers.input();
assert.equal(written.controls["[data-response]"].error, "");
written.submit();
assert.equal(written.controls[".quiz-feedback"].hidden, false);
assert.equal(written.controls["[data-result]"].textContent, "Compare your reasoning, then self-grade");
assert.match(score.textContent, /Graded: 2\/3.*Correct: 2\/3.*Incorrect: 0\/3.*Self-graded: 0\/1/);

written.gradeButtons[0].click();
assert.equal(written.controls["[data-result]"].textContent, "Self-graded: Correct");
assert.equal(written.gradeButtons[0].attributes["aria-pressed"], "true");
assert.equal(written.gradeButtons[1].attributes["aria-pressed"], "false");
assert.match(score.textContent, /Graded: 3\/3.*Correct: 3\/3.*Incorrect: 0\/3.*Self-graded: 1\/1/);

written.gradeButtons[1].click();
assert.equal(written.controls["[data-result]"].textContent, "Self-graded: Incorrect");
assert.equal(written.gradeButtons[0].attributes["aria-pressed"], "false");
assert.equal(written.gradeButtons[1].attributes["aria-pressed"], "true");
assert.match(score.textContent, /Graded: 3\/3.*Correct: 2\/3.*Incorrect: 1\/3.*Self-graded: 1\/1/);
assert.match(written.controls["[data-answer-detail]"].textContent, /sample answer and criteria/);
assert.doesNotMatch(written.controls["[data-answer-detail]"].textContent, /wrong|틀렸|missing/i);

written.gradeButtons[0].click();
assert.equal(written.controls["[data-answer-detail]"].hidden, true);
assert.equal(written.controls["[data-answer-detail]"].textContent, "");
written.gradeButtons[1].click();

written.controls["[data-response]"].value = "수정한 답입니다.";
written.handlers.input();
assert.equal(written.controls[".quiz-feedback"].hidden, true);
assert.equal(written.gradeButtons[1].attributes["aria-pressed"], "false");
assert.equal(written.controls["[data-answer-detail]"].textContent, "");
assert.match(score.textContent, /Graded: 2\/3.*Correct: 2\/3.*Incorrect: 0\/3.*Self-graded: 0\/1/);

console.log("PASS: automatic grading, written comparison/self-grading, regrading, edits, blanks, score totals and no persistence");
