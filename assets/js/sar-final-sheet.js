(() => {
  "use strict";
  const sheet = document.querySelector(".sar-sheet");
  if (!sheet) return;
  const status = sheet.querySelector("[data-sheet-status]");
  const prefix = "sar-final-sheet:2026:";
  const unavailable = "Storage unavailable. Copy your notes before closing this page.";
  for (const input of sheet.querySelectorAll("[data-sheet-side]")) {
    const key = prefix + input.dataset.sheetSide;
    const output = input.closest(".sar-sheet-side").querySelector(".sar-sheet-print-note");
    try {
      input.value = localStorage.getItem(key) ?? input.value;
    } catch { status.textContent = unavailable; }
    output.textContent = input.value;
    input.addEventListener("input", () => {
      output.textContent = input.value;
      try {
        if (input.value) localStorage.setItem(key, input.value);
        else localStorage.removeItem(key);
        status.textContent = "Saved in this browser.";
      } catch { status.textContent = unavailable; }
    });
  }
  const print = sheet.querySelector("[data-sheet-print]");
  print.hidden = false;
  print.addEventListener("click", () => window.print());
})();
