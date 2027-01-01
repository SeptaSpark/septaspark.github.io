# septaspark.in

The website of SeptaSpark Technologies, served by GitHub Pages from the `main` branch.

**Do not edit the HTML files in the root.** They are written by the build. Edit `_src` instead:

| Change | File |
|---|---|
| Home page | `_src/pages/home.mjs` |
| Product and service pages | `_src/pages/products.mjs` |
| Guides | `_src/pages/guides.mjs` |
| QR tool, privacy, 404 | `_src/pages/other.mjs` |
| Colours and layout | `_src/site.css` |
| 3D loop on the home page | `_src/js/loop.js`, and the `data-pose` values in `home.mjs` |
| 3D spark used in share images | `_src/js/hero.js` |

```
cd _src
npm install
npm run build
```

To test, serve the root folder on a port and run `node check.mjs http://localhost:4802 ../../pictures`. It opens every page in Chrome at three sizes, checks links, contrast and sideways scrolling, and uses the demos. The `.txt` file with a long name in the root is the IndexNow key for Bing. Keep it.
