const PDFJS_MODULE_URL = new URL("../vendor/pdfjs/build/pdf.js", import.meta.url).href;
const PDFJS_WORKER_URL = new URL("../vendor/pdfjs/build/pdf.worker.js", import.meta.url).href;
const PDFJS_ASSET_ROOT = new URL("../vendor/pdfjs/", import.meta.url).href;
const MAX_RENDER_PIXELS = 12_000_000;

const stage = document.querySelector("[data-stage]");
const canvas = document.querySelector("[data-canvas]");
const status = document.querySelector("[data-status]");
const errorPanel = document.querySelector("[data-error]");
const errorMessage = document.querySelector("[data-error-message]");
const previousButton = document.querySelector("[data-previous]");
const nextButton = document.querySelector("[data-next]");
const pageInput = document.querySelector("[data-page]");
const totalOutput = document.querySelector("[data-total]");
const originalLink = document.querySelector("[data-original]");
const errorOriginalLink = document.querySelector("[data-error-original]");

let documentHandle = null;
let sourceUrl = null;
let currentPage = 1;
let renderTask = null;
let renderSequence = 0;
let resizeTimer = null;
let lastRenderedWidth = 0;

function parseStudyPdfPath() {
  const filePath = new URLSearchParams(window.location.search).get("file");
  if (!filePath || !filePath.startsWith("/assets/pdfs/study/") || !filePath.toLowerCase().endsWith(".pdf")) {
    throw new Error("This viewer only opens local Study PDFs.");
  }

  if (filePath.includes("\\") || filePath.includes("\0") || filePath.includes("?") || filePath.includes("#") || filePath.includes("%")) {
    throw new Error("The PDF path is invalid.");
  }

  const segments = filePath.split("/");
  if (segments.some((segment, index) => index > 0 && (!segment || segment === "." || segment === ".."))) {
    throw new Error("The PDF path is invalid.");
  }

  const fileUrl = new URL(filePath, window.location.origin);
  if (fileUrl.origin !== window.location.origin || !fileUrl.pathname.startsWith("/assets/pdfs/study/")) {
    throw new Error("The PDF path is outside the Study library.");
  }

  return fileUrl;
}

function pageFromHash() {
  const page = Number.parseInt(new URLSearchParams(window.location.hash.slice(1)).get("page"), 10);
  return Number.isSafeInteger(page) && page > 0 ? page : 1;
}

function setOriginalLinks(fileUrl) {
  const href = new URL(fileUrl.href);
  href.hash = `page=${currentPage}`;
  originalLink.href = href.href;
  errorOriginalLink.href = href.href;
  originalLink.hidden = false;
  errorOriginalLink.hidden = false;
}

function stageContentWidth() {
  const style = window.getComputedStyle(stage);
  const horizontalPadding = Number.parseFloat(style.paddingLeft) + Number.parseFloat(style.paddingRight);
  return Math.max(280, Math.floor(stage.clientWidth - horizontalPadding));
}

function updateControls() {
  const total = documentHandle ? documentHandle.numPages : 0;
  pageInput.value = String(currentPage);
  pageInput.max = total ? String(total) : "";
  totalOutput.value = total ? String(total) : "-";
  totalOutput.textContent = total ? String(total) : "-";
  previousButton.disabled = !total || currentPage <= 1;
  nextButton.disabled = !total || currentPage >= total;
}

function syncHash() {
  const nextUrl = new URL(window.location.href);
  nextUrl.hash = `page=${currentPage}`;
  window.history.replaceState(null, "", nextUrl);
}

function showError(message) {
  stage.dataset.ready = "false";
  stage.setAttribute("aria-busy", "false");
  errorMessage.textContent = message;
  errorPanel.hidden = false;
  status.hidden = true;
  canvas.hidden = true;
}

async function renderPage(pageNumber) {
  if (!documentHandle) return;

  const nextPage = Math.min(Math.max(pageNumber, 1), documentHandle.numPages);
  currentPage = nextPage;
  syncHash();
  updateControls();
  setOriginalLinks(sourceUrl);

  const sequence = ++renderSequence;
  if (renderTask) {
    renderTask.cancel();
    renderTask = null;
  }

  stage.setAttribute("aria-busy", "true");
  stage.dataset.ready = "false";
  errorPanel.hidden = true;
  canvas.hidden = true;
  status.hidden = false;
  status.textContent = `Loading slide ${currentPage} of ${documentHandle.numPages}...`;

  try {
    const page = await documentHandle.getPage(currentPage);
    if (sequence !== renderSequence) return;

    const baseViewport = page.getViewport({ scale: 1 });
    const availableWidth = stageContentWidth();
    lastRenderedWidth = availableWidth;
    const cssScale = availableWidth / baseViewport.width;
    const viewport = page.getViewport({ scale: cssScale });
    const desiredPixelRatio = Math.min(window.devicePixelRatio || 1, 2.5);
    const pixelLimitRatio = Math.sqrt(MAX_RENDER_PIXELS / (viewport.width * viewport.height));
    const pixelRatio = Math.min(desiredPixelRatio, pixelLimitRatio);

    canvas.width = Math.max(1, Math.floor(viewport.width * pixelRatio));
    canvas.height = Math.max(1, Math.floor(viewport.height * pixelRatio));
    canvas.style.width = `${Math.floor(viewport.width)}px`;
    canvas.style.height = `${Math.floor(viewport.height)}px`;

    const context = canvas.getContext("2d", { alpha: false });
    renderTask = page.render({
      canvasContext: context,
      viewport,
      transform: pixelRatio === 1 ? null : [pixelRatio, 0, 0, pixelRatio, 0, 0],
      background: "rgb(255, 255, 255)",
      intent: "display"
    });
    await renderTask.promise;
    if (sequence !== renderSequence) return;

    canvas.hidden = false;
    canvas.setAttribute("aria-label", `Lecture slide ${currentPage} of ${documentHandle.numPages}`);
    stage.dataset.ready = "true";
    stage.setAttribute("aria-busy", "false");
    status.textContent = `Slide ${currentPage} of ${documentHandle.numPages} loaded.`;
    document.title = `Slide ${currentPage} of ${documentHandle.numPages} - Lecture PDF`;
  } catch (error) {
    if (error && error.name === "RenderingCancelledException") return;
    showError("The selected slide could not be rendered. Open the original PDF instead.");
  } finally {
    if (sequence === renderSequence) renderTask = null;
  }
}

function goToPage(page) {
  if (!documentHandle) return;
  void renderPage(Math.min(Math.max(page, 1), documentHandle.numPages));
}

previousButton.addEventListener("click", () => goToPage(currentPage - 1));
nextButton.addEventListener("click", () => goToPage(currentPage + 1));
pageInput.addEventListener("change", () => {
  const nextPage = Number.parseInt(pageInput.value, 10);
  if (!Number.isSafeInteger(nextPage)) {
    updateControls();
    return;
  }
  goToPage(nextPage);
});

window.addEventListener("hashchange", () => goToPage(pageFromHash()));
window.addEventListener("keydown", (event) => {
  if (event.target === pageInput || event.metaKey || event.ctrlKey || event.altKey) return;
  if (event.key === "ArrowLeft" || event.key === "PageUp") {
    event.preventDefault();
    goToPage(currentPage - 1);
  } else if (event.key === "ArrowRight" || event.key === "PageDown") {
    event.preventDefault();
    goToPage(currentPage + 1);
  }
});

new ResizeObserver(() => {
  if (!documentHandle || stage.dataset.ready !== "true") return;
  if (Math.abs(stageContentWidth() - lastRenderedWidth) < 2) return;
  window.clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(() => void renderPage(currentPage), 140);
}).observe(stage);

async function initializeViewer() {
  try {
    const fileUrl = parseStudyPdfPath();
    sourceUrl = fileUrl;
    currentPage = pageFromHash();
    setOriginalLinks(fileUrl);
    updateControls();

    const pdfjs = await import(PDFJS_MODULE_URL);
    pdfjs.GlobalWorkerOptions.workerSrc = PDFJS_WORKER_URL;
    documentHandle = await pdfjs.getDocument({
      url: fileUrl.href,
      cMapUrl: `${PDFJS_ASSET_ROOT}cmaps/`,
      cMapPacked: true,
      standardFontDataUrl: `${PDFJS_ASSET_ROOT}standard_fonts/`,
      wasmUrl: `${PDFJS_ASSET_ROOT}wasm/`,
      iccUrl: `${PDFJS_ASSET_ROOT}iccs/`,
      enableXfa: false,
      isEvalSupported: false,
      withCredentials: false
    }).promise;

    currentPage = Math.min(currentPage, documentHandle.numPages);
    await renderPage(currentPage);
  } catch (error) {
    if (!sourceUrl) {
      originalLink.hidden = true;
      errorOriginalLink.hidden = true;
    }
    const message = error instanceof Error ? error.message : "The requested PDF could not be displayed.";
    showError(message);
  }
}

void initializeViewer();
