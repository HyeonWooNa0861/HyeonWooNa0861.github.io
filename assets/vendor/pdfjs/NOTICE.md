# PDF.js vendored runtime

This directory contains the browser runtime from Mozilla PDF.js `pdfjs-dist`
version `6.5.438`.

- Upstream: https://github.com/mozilla/pdf.js
- Package: https://www.npmjs.com/package/pdfjs-dist/v/6.5.438
- Source archive: https://registry.npmjs.org/pdfjs-dist/-/pdfjs-dist-6.5.438.tgz
- License: Apache-2.0, with the additional component licenses retained beside
  the CMaps, standard fonts, ICC profiles, and WebAssembly decoders.

## Integrity

The npm registry published these archive digests:

- npm integrity:
  `sha512-vg8Pw1x+AFKy4AMDvhuWl5cOYV8d698UoEANoFFhc79hqXDnZQqnOXoxw3HG907WHOg1JYOvLhP756boddFxpA==`
- SHA-1: `e7f8986ec4ea04057b5d9d2f0e5b63ea94d2303f`
- SHA-256, verified locally:
  `7461aefcd27c4ef0dd76f9ca5760f09466eb6b3f934432670c12132e7b3d6faa`

## Included files

- `build/pdf.js`: `legacy/build/pdf.min.mjs`, renamed to avoid inconsistent
  `.mjs` MIME handling on static hosts. The file remains an ES module.
- `build/pdf.worker.js`: `legacy/build/pdf.worker.min.mjs`, renamed the same
  way. The file remains an ES module worker.
- `cmaps/`: packed character maps.
- `standard_fonts/`: fallback standard fonts.
- `iccs/`: ICC color profile data.
- `wasm/`: image, color, and sandbox WebAssembly helpers and their fallbacks.

The generic PDF.js viewer is not included. The site uses its own restricted
slide viewer and only loads same-origin course PDFs.

## Reproduction

```sh
work_dir="$(mktemp -d)"
NPM_CONFIG_CACHE="$work_dir/npm-cache" npm pack pdfjs-dist@6.5.438 \
  --pack-destination "$work_dir" --ignore-scripts
tar -xzf "$work_dir/pdfjs-dist-6.5.438.tgz" -C "$work_dir"

mkdir -p assets/vendor/pdfjs/build
cp "$work_dir/package/legacy/build/pdf.min.mjs" \
  assets/vendor/pdfjs/build/pdf.js
cp "$work_dir/package/legacy/build/pdf.worker.min.mjs" \
  assets/vendor/pdfjs/build/pdf.worker.js
cp -R "$work_dir/package/cmaps" \
  "$work_dir/package/standard_fonts" \
  "$work_dir/package/iccs" \
  "$work_dir/package/wasm" \
  assets/vendor/pdfjs/
cp "$work_dir/package/LICENSE" assets/vendor/pdfjs/LICENSE
```

Do not copy source maps, type declarations, the stock viewer, Node-only files,
or the optional native canvas dependency into the public site.
