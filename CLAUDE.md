@AGENTS.md

## 現況與待辦（2026-12-15）

- 延續活動（9/29 ~ 12/06）已結束；`isCampaignEnded()`（`src/services/periods.ts`）依時間自動讓所有週次顯示「停止受理上傳」，不需手動切旗標。
- App 不內建兌換商品、品項數或加碼金額，一律連官網 `OFFICIAL_REDEEM_LIST_URL`（`all-category.html`）；官網改動時不用同步 App。
- 官網公告對照基準：<https://500.gov.tw/registrant/activity-rules>。500 元運動幣的發放時間與抵用範圍官網預計年底前另行公告，公告後更新 `COIN_PAYOUT_NOTICE`。
- 待辦：
  - 12/31 後：加碼券兌換期限與抽籤結果過期，檢視任務頁「兌換與公告」分頁文案，必要時整理或下架。
  - 商店後台（App Store／Play）文案需自行貼上更新（`appstore-store-listing.md`、`playstore-store-listing.md` 已改）。
  - 「集點不需連續」「舊帳號免重註冊」官網任務辦法頁查不到，需對照懶人包 PDF 確認。
- 驗證方式：`npx expo start --ios`（Expo Go 可跑）；提交前有 lint-staged（eslint、prettier）。
