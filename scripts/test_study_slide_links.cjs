const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const layout = fs.readFileSync("_layouts/default.html", "utf8");

function between(startMarker, endMarker) {
  const start = layout.indexOf(startMarker);
  const end = layout.indexOf(endMarker, start);
  assert.notEqual(start, -1, `${startMarker} must exist`);
  assert.notEqual(end, -1, `${endMarker} must exist after ${startMarker}`);
  return layout.slice(start, end);
}

const helpers = between(
  "function getStudySlidePdfUrl(url)",
  "routeStudySlideLinks(readerContent);"
);

const window = {
  location: new URL("https://hyeonwoona0861.github.io/study/algorithms/final-review/"),
  MutationObserver: function MutationObserver() {}
};
const document = {
  createElement(tagName) {
    assert.equal(tagName, "a");
    return fakeLink("");
  }
};
function MutationObserver() {
  return { observe() {} };
}
const context = vm.createContext({ URL, window, document, MutationObserver });
vm.runInContext(helpers, context);

const routed = context.getStudySlidePdfUrl(new URL(
  "https://hyeonwoona0861.github.io/assets/pdfs/study/algorithms/lecture-16-topological-sorting.pdf#page=29"
));
assert.equal(
  routed,
  "https://hyeonwoona0861.github.io/assets/pdfs/study/algorithms/lecture-16-topological-sorting.pdf#page=29"
);

[
  "https://hyeonwoona0861.github.io/assets/pdfs/study/algorithms/lecture-16-topological-sorting.pdf",
  "https://hyeonwoona0861.github.io/assets/pdfs/research/paper.pdf#page=2",
  "https://example.com/assets/pdfs/study/algorithms/lecture.pdf#page=2",
  "https://hyeonwoona0861.github.io/assets/pdfs/study/algorithms/lecture.pdf#page=0",
  "https://hyeonwoona0861.github.io/assets/pdfs/study/algorithms/lecture.pdf#page=cover",
  "https://hyeonwoona0861.github.io/assets/pdfs/study/algorithms/lecture.pdf?download=1#page=2",
  "https://hyeonwoona0861.github.io/assets/pdfs/study/%2e%2e/research/paper.pdf#page=2"
].forEach(source => {
  assert.equal(context.getStudySlidePdfUrl(new URL(source)), null, source);
});

function fakeLink(href, attributes = {}) {
  const values = new Map(Object.entries({ href, ...attributes }));
  return {
    getAttribute(name) { return values.has(name) ? values.get(name) : null; },
    setAttribute(name, value) { values.set(name, value); },
    removeAttribute(name) { values.delete(name); },
    hasAttribute(name) { return values.has(name); },
    values
  };
}

const slide = fakeLink(
  "/assets/pdfs/study/algorithms/lecture-16-topological-sorting.pdf#page=29",
  {
    "target": "_blank",
    "data-no-resource-reader": "true",
    "aria-haspopup": "dialog",
    "aria-expanded": "false",
    "data-pdf-reader-link": ""
  }
);
assert.equal(context.routeStudySlideLink(slide), true);
assert.equal(slide.values.get("href"), routed);
assert.equal(slide.values.has("target"), false);
assert.equal(slide.values.has("data-no-resource-reader"), false);
assert.equal(slide.values.get("aria-haspopup"), "dialog");
assert.equal(slide.values.get("aria-expanded"), "false");
assert.equal(slide.values.has("data-pdf-reader-link"), true);

const plainPdf = fakeLink("/assets/pdfs/study/algorithms/lecture-16-topological-sorting.pdf");
assert.equal(context.routeStudySlideLink(plainPdf), true);
assert.equal(plainPdf.values.get("href"), new URL("/assets/pdfs/study/algorithms/lecture-16-topological-sorting.pdf", window.location).href);
assert.equal(plainPdf.values.has("target"), false);
assert.equal(plainPdf.values.has("data-no-resource-reader"), false);

const downloadedSlide = fakeLink(
  "/assets/pdfs/study/algorithms/lecture-16-topological-sorting.pdf#page=29",
  { download: "" }
);
assert.equal(context.routeStudySlideLink(downloadedSlide), false);

const encoded = context.getStudySlidePdfUrl(new URL(
  "https://hyeonwoona0861.github.io/assets/pdfs/study/C%2B%2B/Lecture%201.pdf#page=7"
));
assert.equal(
  encoded,
  "https://hyeonwoona0861.github.io/assets/pdfs/study/C%2B%2B/Lecture%201.pdf#page=7"
);

function figureFixture({ imageHref = null, imageAttributes = {}, pdfHrefs = [], pdfAttributes = [] } = {}) {
  const imageLink = imageHref ? fakeLink(imageHref, imageAttributes) : null;
  const container = {
    insertBefore(link, child) {
      link.appendChild = nested => { nested.parentNode = link; };
      link.appendChild(child);
    }
  };
  const image = {
    parentNode: container,
    closest() { return imageLink; }
  };
  const pdfLinks = pdfHrefs.map((href, index) => fakeLink(href, pdfAttributes[index]));
  const figure = {
    querySelectorAll(selector) {
      if (selector === "img") return [image];
      if (selector === "a[href]") return [...(imageLink ? [imageLink] : []), ...pdfLinks];
      throw new Error(selector);
    },
    contains(link) { return link === imageLink; }
  };
  return { figure, image, imageLink, pdfLinks };
}

const adcFigure = figureFixture({
  imageHref: "/assets/images/study/autonomous-driving/lecture-12/slide-14.png",
  pdfHrefs: ["/assets/pdfs/study/autonomous-driving/lecture-12-object-tracking-01.pdf#page=14"]
});
assert.equal(context.routeStudySlideFigure(adcFigure.figure), true);
assert.equal(adcFigure.imageLink.values.get("href"), new URL(adcFigure.pdfLinks[0].values.get("href"), window.location).href);

const bareFigure = figureFixture({
  pdfHrefs: ["/assets/pdfs/study/algorithms/lecture-16-topological-sorting.pdf#page=29"]
});
assert.equal(context.routeStudySlideFigure(bareFigure.figure), true);
assert.equal(bareFigure.image.parentNode.values.has("target"), false);
assert.match(bareFigure.image.parentNode.values.get("href"), /#page=29$/);

const directPdfFigure = figureFixture({
  imageHref: "/assets/pdfs/study/algorithms/lecture-16-topological-sorting.pdf#page=29"
});
assert.equal(context.routeStudySlideFigure(directPdfFigure.figure), true);
assert.equal(directPdfFigure.imageLink.values.get("href"), routed);

const ambiguousFigure = figureFixture({
  imageHref: "/assets/images/example.png",
  pdfHrefs: [
    "/assets/pdfs/study/algorithms/lecture-16-topological-sorting.pdf#page=28",
    "/assets/pdfs/study/algorithms/lecture-16-topological-sorting.pdf#page=29"
  ]
});
assert.equal(context.routeStudySlideFigure(ambiguousFigure.figure), false);
assert.equal(ambiguousFigure.imageLink.values.get("href"), "/assets/images/example.png");

const externalImageLinkFigure = figureFixture({
  imageHref: "https://example.com/context",
  pdfHrefs: ["/assets/pdfs/study/algorithms/lecture-16-topological-sorting.pdf#page=29"]
});
assert.equal(context.routeStudySlideFigure(externalImageLinkFigure.figure), false);
assert.equal(externalImageLinkFigure.imageLink.values.get("href"), "https://example.com/context");

const unrelatedLocalLinkFigure = figureFixture({
  imageHref: "/study/algorithms/final-review/",
  pdfHrefs: ["/assets/pdfs/study/algorithms/lecture-16-topological-sorting.pdf#page=29"]
});
assert.equal(context.routeStudySlideFigure(unrelatedLocalLinkFigure.figure), false);
assert.equal(unrelatedLocalLinkFigure.imageLink.values.get("href"), "/study/algorithms/final-review/");

const downloadCaptionFigure = figureFixture({
  imageHref: "/assets/images/example.png",
  pdfHrefs: ["/assets/pdfs/study/algorithms/lecture-16-topological-sorting.pdf#page=29"],
  pdfAttributes: [{ download: "" }]
});
assert.equal(context.routeStudySlideFigure(downloadCaptionFigure.figure), false);
assert.equal(downloadCaptionFigure.imageLink.values.get("href"), "/assets/images/example.png");

const downloadImageFigure = figureFixture({
  imageHref: "/assets/images/example.png",
  imageAttributes: { download: "" },
  pdfHrefs: ["/assets/pdfs/study/algorithms/lecture-16-topological-sorting.pdf#page=29"]
});
assert.equal(context.routeStudySlideFigure(downloadImageFigure.figure), false);
assert.equal(downloadImageFigure.imageLink.values.get("href"), "/assets/images/example.png");

const setup = between(
  "routeStudySlideLinks(readerContent);",
  "function getLinkUrl(link)"
);
assert.match(setup, /MutationObserver/);
assert.match(setup, /addedNodes/);
assert.match(helpers, /root\.closest && root\.closest\("figure"\)/);

const routingCall = layout.indexOf("routeStudySlideLinks(readerContent);");
const readerDiscovery = layout.indexOf(
  'Array.prototype.forEach.call(readerContent.querySelectorAll("a[href]"), registerReaderLink);'
);
assert.notEqual(readerDiscovery, -1);
assert.ok(routingCall < readerDiscovery, "slide links must be routed before the resource reader claims them");
const embedReturn = layout.indexOf('if (document.documentElement.dataset.readerEmbed === "true") return;');
assert.ok(routingCall < embedReturn, "embedded Study pages must route slide links before disabling the resource reader");

const legacyPage = fs.readFileSync("assets/slide-viewer/index.html", "utf8");
const legacyScript = legacyPage.match(/<script>([\s\S]+?)<\/script>/)[1];
function legacyDestination(file, hash) {
  let destination = null;
  const location = { origin: window.location.origin, search: "?" + new URLSearchParams({ file }),
    hash, replace(url) { destination = url; } };
  vm.runInNewContext(legacyScript, { location, URL, URLSearchParams });
  return destination;
}
assert.equal(legacyDestination(new URL(routed).pathname, "#page=29"), routed);
assert.equal(legacyDestination("/assets/pdfs/study/C++/Lecture 1.pdf", ""), window.location.origin + "/assets/pdfs/study/C++/Lecture%201.pdf");
for (const file of ["https://example.org/file.pdf", "//example.org/a.pdf", "/assets/pdfs/study/../private.pdf", "/assets/pdfs/study/%2Felse.pdf"]) {
  assert.equal(legacyDestination(file, "#page=1"), null);
}
console.log("PASS: Study slides and old bookmarks open the original PDFs; other links are unchanged");
