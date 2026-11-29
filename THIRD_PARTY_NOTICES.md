# Third-Party Notices & Attributions

**Antigravity Liquid Glass** incorporates and integrates with the following open-source projects, all distributed under permissive MIT Licenses:

---

## 1. WebWallGL & DSH Wallpaper Engine Inspiration
* **Project**: [`webwallgl`](https://www.npmjs.com/package/webwallgl) & [`elysia395/dsh-wallpaper-engine`](https://github.com/elysia395/dsh-wallpaper-engine)
* **License**: MIT License
* **Usage**:
  * `webwallgl` npm dependency (`^3.1.1`) powers real-time client-side WebGL rendering of local Wallpaper Engine `Scene` wallpapers inside our sandboxed background stage.
  * Adaptive Liquid Glass layering & multi-layer UI depth parallax concepts are adapted cleanly for Electron's Chromium runtime with zero-reflow GPU `translate` compositing.

---

## 2. Antigravity Chinese (zh-CN) UI Dictionary
* **Project**: [`Anarcadia/chuanban-antigravity-theme-patch`](https://github.com/Anarcadia/chuanban-antigravity-theme-patch)
* **License**: MIT License
* **Copyright**: `Copyright (c) 2026 忒修斯的船板 (Anarcadia)`
* **Usage**:
  * The 1,860-entry `i18n/zh-CN.json` localization dictionary is derived from `chuanban-antigravity-theme-patch` under the terms of the MIT License.
  * Integrated into `js/i18n-engine.js` with WeakMap lossless toggle restoration, strict code/editor/terminal isolation, and automatic coexistence detection if the external patcher is already installed.

```text
MIT License

Copyright (c) 2026 忒修斯的船板 (Anarcadia)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
