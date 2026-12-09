const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const source = fs.readFileSync("assets/js/sar-final-sheet.js", "utf8");
const mapInclude = fs.readFileSync("_includes/sar-sheet-map.html", "utf8");

const pdfLinks = [...mapInclude.matchAll(/<a\s+href="[^"]+\.pdf#page=\d+' \| relative_url }}"([^>]*)>([^<]+)<\/a>/g)];
assert.equal(pdfLinks.length, 4, "SAR map should expose all four source PDF links to the resource reader");
for (const [, attributes, label] of pdfLinks) {
  assert.doesNotMatch(attributes, /\btarget=/, "source PDF links should follow the in-page resource reader");
  assert.doesNotMatch(attributes, /\bdata-no-resource-reader\b/, "source PDF links must not opt out of the resource reader");
  assert.doesNotMatch(label, /new tab/i, "source PDF labels must not promise a new tab");
}

const nonPdfResourceLinks = [...mapInclude.matchAll(/<a\s+href="[^"]+"([^>]*)>/g)]
  .filter((match) => !match[0].includes(".pdf#page=") && match[1].includes("data-no-resource-reader"));
assert.equal(nonPdfResourceLinks.length, 6, "SAR map should retain all six non-PDF resource links");
for (const [, attributes] of nonPdfResourceLinks) {
  assert.match(attributes, /\btarget="_blank"/, "non-PDF resources should retain new-tab behavior");
  assert.match(attributes, /\brel="noopener"/, "non-PDF resources should retain opener isolation");
}
assert.match(mapInclude, /<a href="#sar-map-channel-sum">/, "SAR map should retain its in-page link");

function input(side) {
  const handlers = {};
  const printNote = { textContent: "" };
  return {
    value: "",
    dataset: { sheetSide: side },
    handlers,
    printNote,
    closest(selector) {
      assert.equal(selector, ".sar-sheet-side");
      return {
        querySelector(childSelector) {
          assert.equal(childSelector, ".sar-sheet-print-note");
          return printNote;
        }
      };
    },
    addEventListener(event, handler) { handlers[event] = handler; },
    type(value) {
      this.value = value;
      handlers.input();
    }
  };
}

function storage(initial = {}, throws = false) {
  const data = new Map(Object.entries(initial));
  return {
    data,
    getItem(key) {
      if (throws) throw new Error("blocked");
      return data.has(key) ? data.get(key) : null;
    },
    setItem(key, value) {
      if (throws) throw new Error("blocked");
      data.set(key, value);
    },
    removeItem(key) {
      if (throws) throw new Error("blocked");
      data.delete(key);
    }
  };
}

function load(localStorage) {
  const front = input("front");
  const back = input("back");
  const status = { textContent: "" };
  const print = {
    hidden: true,
    addEventListener(event, handler) { this.handlers ??= {}; this.handlers[event] = handler; },
    click() { this.handlers.click(); }
  };
  const sheet = {
    querySelector(selector) {
      return {
        "[data-sheet-status]": status,
        "[data-sheet-print]": print
      }[selector];
    },
    querySelectorAll(selector) {
      assert.equal(selector, "[data-sheet-side]");
      return [front, back];
    }
  };
  const window = { printCalls: 0, print() { this.printCalls += 1; } };
  vm.runInNewContext(source, {
    document: { querySelector: selector => selector === ".sar-sheet" ? sheet : null },
    localStorage,
    window
  });
  return { front, back, status, print, window };
}

const saved = storage();
let page = load(saved);
assert.equal(page.print.hidden, false, "print button should become available after setup");
page.print.click();
assert.equal(page.window.printCalls, 1, "print button should request one browser print");

const unsafeText = "<img src=x onerror=alert(1)> 수식 x(t)";
page.front.type(unsafeText);
page.back.type("뒷면 독립 메모");
assert.equal(saved.data.get("sar-final-sheet:2026:front"), unsafeText);
assert.equal(saved.data.get("sar-final-sheet:2026:back"), "뒷면 독립 메모");
assert.equal(page.front.printNote.textContent, unsafeText, "print mirror must preserve text without creating markup");
assert.equal(page.back.printNote.textContent, "뒷면 독립 메모");
assert.equal(page.status.textContent, "Saved in this browser.");

page = load(saved);
assert.equal(page.front.value, unsafeText, "front note should restore after reload");
assert.equal(page.back.value, "뒷면 독립 메모", "back note should restore independently");
assert.equal(page.front.printNote.textContent, unsafeText);
assert.equal(page.back.printNote.textContent, "뒷면 독립 메모");

page.front.type("");
assert.equal(saved.data.has("sar-final-sheet:2026:front"), false, "blank front note should remove only front storage");
assert.equal(saved.data.get("sar-final-sheet:2026:back"), "뒷면 독립 메모");
assert.equal(page.front.printNote.textContent, "");

const blocked = load(storage({}, true));
assert.match(blocked.status.textContent, /Storage unavailable/);
blocked.front.type("화면에는 남아야 하는 메모");
assert.equal(blocked.front.value, "화면에는 남아야 하는 메모");
assert.equal(blocked.front.printNote.textContent, "화면에는 남아야 하는 메모");
assert.match(blocked.status.textContent, /Copy your notes/);

console.log("PASS: SAR map routes source PDFs through the resource reader, preserves other links, and sheet notes work");
