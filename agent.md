# Agent Notes

## Project

ExHentaiReader is a browser bookmarklet/userscript-style reader. The main edited file in this work is `Reader_V2.js`.

## Current Reader_V2.js Behavior

- The reader can start from an arbitrary image index.
- Query parameter `p` is the zero-based gallery thumbnail page required by the host page.
- Query parameter `i` is the one-based absolute image number used by the reader to start at an exact image.
- If `i` is missing, the reader falls back to the current `p` page and starts at the first image on that page.
- The bottom menu includes an image-index slider above the icon row. Moving the slider updates the label; releasing it navigates to `?p=<page>&i=<image>`.
- Reader images are sized to the current device viewport width and recalculate on resize/orientation changes.

## Implementation Notes

- `GalleryInformation.init()` fetches the first gallery page to determine `imgPerPage` before building reader state.
- `GalleryInformation` clamps both page and image inputs before calculating `curPage` and `startIndex`.
- `ImageParser` starts fetching gallery pages from `curPage`.
- `WebStructure.initImageStructure()` maps absolute image indexes back to fetched gallery pages, which is important when `startIndex` is in the middle of a page.
- `ImageWidget.updateArea()` uses `getDeviceWidth()` rather than a cached body width so images stay responsive.
- The bottom-menu layout uses inline flex styles because `Reader_V2.min.css` defines `#bottom-menu` as a row layout and may load after dynamic styles.

## Verification

Run:

```powershell
node --check Reader_V2.js
```

## Follow-Up

- `Reader_V2.min.js` has not been regenerated from `Reader_V2.js`.
- If this project publishes the minified file, regenerate it after confirming the unminified behavior in browser.
