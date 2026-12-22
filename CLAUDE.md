@AGENTS.md

## 現況與待辦（2026-12-22）

- 115 年延續活動（9/29 ~ 12/06）已結束並於 12/22 抽籤。`isCampaignEnded()`（`src/services/periods.ts`）為真時，首頁改顯示抽籤結果與 116 年預告；任務頁把 115 年內容收合在「115 年活動回顧」。
- 抽籤結果在 `COIN_LOTTERY_RESULT`，116 年方案在 `CAMPAIGN_116`（同檔），畫面元件在 `src/components/campaign-cards.tsx`。資料來源是運動部 115/12/22 新聞稿與官網 116 年懶人包。
- `CAMPAIGN_116` 目前只供預告顯示，尚未接入週次倒數與截圖預檢。
- 首頁抽籤結果卡可由使用者隱藏（存在本機，`getLotteryResultHidden()`），任務頁「抽籤與兌換」仍看得到；加碼券到期提醒 `VoucherReminderCard` 過 12/31 自動消失。
- 截圖預檢已暫時隱藏（`PRECHECK_ENABLED = false`，`src/services/periods.ts`），程式與測試都保留；README 有註明，商店文案仍列為功能。
- App 不內建兌換商品、品項數或加碼金額，一律連官網 `OFFICIAL_REDEEM_LIST_URL`（`all-category.html`）；官網改動時不用同步 App。
- 官網公告對照基準：<https://500.gov.tw/registrant/>（用 curl 抓要帶 cookie jar，否則只回「擋住了 Cookie」）。
- 待辦：
  - 116/01/18 前：依官網正式任務辦法接上 116 年週次（4 季 × 12 週、次週一仍可上傳）、65 歲以上門檻、專業組每週 3 次，改掉截圖預檢的 115 年期程與預檢頁副標後，把 `PRECHECK_ENABLED` 改回 `true` 並移除 README 的隱藏註記；同時確認登入頁與自動填表是否改版。
  - 12/31 後：首頁的到期提醒、「兌換加碼券」捷徑、「兌換商品與合作店家」會自動隱藏，任務頁加碼券區塊會自動收合（`isVoucherExpired()`），不需改版。116 年 50 元運動幣開始兌換時，再決定是否恢復兌換商品入口。
  - 116/06/30 後：移除抽籤結果卡。
  - 商店後台（App Store／Play）文案需自行貼上更新（`appstore-store-listing.md`、`playstore-store-listing.md` 已改）。
- 驗證方式：`npx expo start --ios`（Expo Go 可跑）；提交前有 lint-staged（eslint、prettier）。
