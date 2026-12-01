// Exercise the quiz event contract without a browser dependency.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

function question(written) {
  const controls = {
    ".quiz-feedback": { hidden: true },
    "[data-result]": { focus() { this.focused = true; } },
    button: { hidden: true },
    textarea: written ? {
      value: "", setCustomValidity(s) { this.error = s; }, reportValidity() {}
    } : null
  };
  const handlers = {};
  return {
    controls, handlers, dataset: written ? {} : { answer: "1" },
    hasAttribute: key => !written && key === "data-answer",
    querySelector: key => controls[key],
    addEventListener: (event, fn) => { handlers[event] = fn; },
    submit() { handlers.submit({ preventDefault() {} }); }
  };
}
const choice = question(false), written = question(true), score = {};
const quiz = { querySelector: () => score, querySelectorAll: () => [choice, written] };
vm.runInNewContext(fs.readFileSync("assets/js/final-quiz.js", "utf8"), {
  document: { querySelector: () => quiz }
});
assert.equal(choice.controls.button.hidden, false);
choice.submit();
assert.equal(choice.controls[".quiz-feedback"].hidden, true);
choice.controls["input:checked"] = { value: "0" };
choice.submit();
assert.equal(choice.controls["[data-result]"].textContent, "Not quite");
assert.match(score.textContent, /correct: 0\/1/);
choice.controls["input:checked"].value = "1";
choice.handlers.input();
assert.equal(choice.controls[".quiz-feedback"].hidden, true);
choice.submit();
choice.submit();
assert.match(score.textContent, /Checked: 1\/2.*correct: 1\/1/);
written.controls.textarea.value = "  ";
written.submit();
assert(written.controls.textarea.error);
assert.equal(written.controls[".quiz-feedback"].hidden, true);
written.controls.textarea.value = "근거를 적었습니다.";
written.handlers.input();
assert.equal(written.controls.textarea.error, "");
written.submit();
assert.equal(written.controls[".quiz-feedback"].hidden, false);
assert.match(score.textContent, /Checked: 2\/2.*correct: 1\/1.*compared: 1\/1/);
written.handlers.input();
assert.match(score.textContent, /Checked: 1\/2.*compared: 0\/1/);
console.log("PASS: selection, retry, blank response, comparison and independent counts");
