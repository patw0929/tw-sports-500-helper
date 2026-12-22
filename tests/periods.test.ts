import assert from 'node:assert';
import { describe, it } from 'node:test';

import {
  CAMPAIGN_116,
  getVoucherDaysLeft,
  isCampaignEnded,
  isVoucherExpired,
} from '../src/services/periods';

const DAY = 24 * 60 * 60 * 1000;

describe('116 年四季期程', () => {
  it('每季 12 週、週一起算且首尾相接', () => {
    let prevEnd: number | null = null;
    for (const s of CAMPAIGN_116.seasons) {
      const start = Date.parse(`${s.start}T00:00:00Z`);
      const end = Date.parse(`${s.end}T00:00:00Z`);
      assert.strictEqual(new Date(start).getUTCDay(), 1);
      assert.strictEqual((end - start) / DAY + 1, 84);
      if (prevEnd !== null) assert.strictEqual(start - prevEnd, DAY);
      prevEnd = end;
    }
    assert.strictEqual(CAMPAIGN_116.seasons.length, 4);
  });
});

describe('115 年到期判斷', () => {
  it('延續活動 12/06 後結束', () => {
    assert.strictEqual(isCampaignEnded(new Date('2026-12-06T23:59:59+08:00')), false);
    assert.strictEqual(isCampaignEnded(new Date('2026-12-07T00:00:00+08:00')), true);
  });
  it('加碼券剩餘天數以日曆天計', () => {
    assert.strictEqual(getVoucherDaysLeft(new Date('2026-12-22T00:00:00+08:00')), 9);
    assert.strictEqual(getVoucherDaysLeft(new Date('2026-12-22T23:59:00+08:00')), 9);
    assert.strictEqual(getVoucherDaysLeft(new Date('2026-12-31T08:00:00+08:00')), 0);
  });
  it('加碼券 12/31 當天仍有效，隔天到期', () => {
    assert.strictEqual(isVoucherExpired(new Date('2026-12-31T23:59:59+08:00')), false);
    assert.strictEqual(isVoucherExpired(new Date('2027-01-01T00:00:00+08:00')), true);
  });
});
