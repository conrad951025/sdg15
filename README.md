# 「陸」見不平：SDGs 15 互動網站

## 在電腦上看
解壓縮後直接用瀏覽器開 `index.html`（需要網路，GSAP、Bootstrap、字型走 CDN）。

## 檔案
| 檔案 | 內容 |
|---|---|
| index.html | 版面、四幕文字、森林與石虎 SVG |
| css/style.css | 顏色、排版、手機版、CSS 動畫 |
| js/world.js | 第二、三幕的山路場景（SVG 插圖與位置） |
| js/scene.js | GSAP ScrollTrigger 捲動動畫 |
| js/quiz.js | 題目、計分、勳章 |

## 部署到 GitHub Pages
1. 在 GitHub 建一個公開的 repository。
2. 上傳這個資料夾「裡面」的所有檔案（index.html 要在最外層）。
3. Settings → Pages → Source 選 Deploy from a branch，Branch 選 main、/(root)，按 Save。
4. 等一兩分鐘，同一頁會出現網址。
