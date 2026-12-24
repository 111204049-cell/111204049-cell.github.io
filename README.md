# 黃茹婕 111204049｜WebAR 名片

三個網址預定為：
- https://111204049-cell.github.io/webar1/
- https://111204049-cell.github.io/webar2/
- https://111204049-cell.github.io/webar3/

## 部署
將本資料夾內容上傳至公開 repository `111204049-cell.github.io` 根目錄，GitHub Settings → Pages → Deploy from a branch → main / (root) → Save。

## 檔案與相容性
- 每組 `card.png` 是 QR 直接融入原版面的 v2 名片辨識圖，`profile.png` 是配對個人介紹圖卡。
- 每組 `targets.mind` 已用 MindAR 1.2.5 官方 OfflineCompiler 在本機 CPU 編譯，同時包含 v2 QR 名片與原本無 QR 的名片（兩個目標），不需瀏覽器首次編譯。
- 使用 MindAR 1.2.5 與 Three.js 0.151.3，避免較新 Three.js 移除舊介面造成載入失敗。
- 三個本機頁面已在 Chrome 確認載入並顯示可用的「開啟相機 / 開始感應」按鈕。
- 請使用 HTTPS、允許相機權限，並以實體名片測試辨識。尚未完成手機實機 AR 測試。
- GitHub Pages 使用 main 分支根目錄發布。公開網址見上方。
- 本包不包含手作圓頂感應。
