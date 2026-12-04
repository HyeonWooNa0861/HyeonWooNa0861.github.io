// Exercise the quiz event contract without a browser dependency.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

function question(kind) {
  const response = kind === "choice" ? null : {
    value: "", setCustomValidity(s) { this.error = s; }, reportValidity() { this.reported = true; }
  };
  const controls = {
    ".quiz-feedback": { hidden: true },
    "[data-result]": { focus() { this.focused = true; } },
    "[data-response]": response,
    button: { hidden: true }
  };
  const handlers = {};
  const dataset = { kind };
  if (kind === "choice") dataset.answer = "1";
  if (kind === "number") Object.assign(dataset, { answer: "0.583", tolerance: "0.003" });
  return {
    controls, handlers, dataset,
    querySelector: key => controls[key],
    addEventListener: (event, fn) => { handlers[event] = fn; },
    submit() { handlers.submit({ preventDefault() {} }); }
  };
}

const choice = question("choice");
const number = question("number");
const written = question("written");
const score = {};
const quiz = { querySelector: () => score, querySelectorAll: () => [choice, number, written] };
vm.runInNewContext(fs.readFileSync("assets/js/final-quiz.js", "utf8"), {
  document: { querySelector: () => quiz }
});

assert.equal(choice.controls.button.hidden, false);
choice.submit();
assert.equal(choice.controls[".quiz-feedback"].hidden, true);
choice.controls["input:checked"] = { value: "0" };
choice.submit();
assert.equal(choice.controls["[data-result]"].textContent, "Not quite");
assert.match(score.textContent, /correct: 0\/2/);
choice.controls["input:checked"].value = "1";
choice.handlers.input();
assert.equal(choice.controls[".quiz-feedback"].hidden, true);
choice.submit();
choice.submit();
assert.match(score.textContent, /Checked: 1\/3.*correct: 1\/2/);

number.submit();
assert.equal(number.controls["[data-response]"].reported, true);
assert.match(number.controls["[data-response]"].error, /number/);
number.controls["[data-response]"].value = "0.579";
number.handlers.input();
number.submit();
assert.equal(number.controls["[data-result]"].textContent, "Not quite");
number.controls["[data-response]"].value = "0,583";
number.handlers.input();
number.submit();
assert.equal(number.controls["[data-result]"].textContent, "Correct");
number.controls["[data-response]"].value = "0.583 ms";
number.handlers.input();
number.submit();
assert.equal(number.controls["[data-result]"].textContent, "Not quite");
assert.match(score.textContent, /Checked: 2\/3.*correct: 1\/2/);

written.controls["[data-response]"].value = "  ";
written.submit();
assert(written.controls["[data-response]"].error);
assert.equal(written.controls[".quiz-feedback"].hidden, true);
written.controls["[data-response]"].value = "근거를 적었습니다.";
written.handlers.input();
assert.equal(written.controls["[data-response]"].error, "");
written.submit();
assert.equal(written.controls[".quiz-feedback"].hidden, false);
assert.match(score.textContent, /Checked: 3\/3.*correct: 1\/2.*compared: 1\/1/);
written.handlers.input();
assert.match(score.textContent, /Checked: 2\/3.*compared: 0\/1/);
console.log("PASS: choice and numeric grading, tolerance, unit rejection, edits, blank responses and free-text comparison");
