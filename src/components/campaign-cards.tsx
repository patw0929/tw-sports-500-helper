import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import {
  CAMPAIGN_116,
  COIN_LOTTERY_RESULT,
  getVoucherDaysLeft,
  isVoucherExpired,
  OFFICIAL_REDEEM_LIST_URL,
} from '@/services/periods';

/** 加碼券到期提醒；到期後不顯示 */
export function VoucherReminderCard({ now, onUse }: { now: Date; onUse: () => void }) {
  const theme = useTheme();
  const router = useRouter();

  if (isVoucherExpired(now)) return null;
  const daysLeft = getVoucherDaysLeft(now);

  return (
    <View
      style={[styles.card, { backgroundColor: theme.warningLight, borderColor: theme.warning }]}
    >
      <View style={styles.titleRow}>
        <Ionicons name="alarm" size={18} color={theme.warning} />
        <Text style={[styles.title, { color: theme.text }]}>加碼券請在 12/31 前用完</Text>
        <Text style={[styles.linkText, { color: theme.warning }]}>
          {daysLeft === 0 ? '今天最後一天' : `還有 ${daysLeft} 天`}
        </Text>
      </View>
      <Text style={[styles.body, { color: theme.textSecondary }]}>
        還有沒用完的 50 元加碼券或 115 年運動幣，記得在 115/12/31 前使用，逾期失效。
      </Text>
      <View style={styles.linkRow}>
        <TouchableOpacity style={styles.link} accessibilityRole="button" onPress={onUse}>
          <Text style={[styles.linkText, { color: theme.primary }]}>登入查看加碼券 ›</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.link}
          accessibilityRole="button"
          onPress={() =>
            router.push({ pathname: '/browser', params: { initialUrl: OFFICIAL_REDEEM_LIST_URL } })
          }
        >
          <Text style={[styles.linkText, { color: theme.primary }]}>可兌換商品 ›</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

/** 115 年延續活動「500 元運動幣」抽籤結果；傳入 onHide 時顯示隱藏按鈕 */
export function LotteryResultCard({ onHide }: { onHide?: () => void }) {
  const theme = useTheme();
  const router = useRouter();

  return (
    <View
      style={[styles.card, { backgroundColor: theme.primaryLight, borderColor: theme.primary }]}
    >
      <View style={styles.titleRow}>
        <Ionicons name="trophy" size={18} color={theme.primary} />
        <Text style={[styles.title, { color: theme.text }]}>500 元運動幣抽籤結果出爐</Text>
        {onHide && (
          <TouchableOpacity
            style={styles.hideButton}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel="隱藏抽籤結果"
            onPress={onHide}
          >
            <Text style={[styles.hideText, { color: theme.textSecondary }]}>隱藏</Text>
            <Ionicons name="close" size={14} color={theme.textSecondary} />
          </TouchableOpacity>
        )}
      </View>
      <Text style={[styles.body, { color: theme.textSecondary }]}>
        {COIN_LOTTERY_RESULT.eligibility}
      </Text>
      <View style={styles.numberRow}>
        {COIN_LOTTERY_RESULT.winningSuffixes.map((n) => (
          <View key={n} style={[styles.numberPill, { backgroundColor: theme.primary }]}>
            <Text style={styles.numberText}>{n}</Text>
          </View>
        ))}
      </View>
      {COIN_LOTTERY_RESULT.steps.map((s) => (
        <View key={s.label} style={styles.factRow}>
          <Text style={[styles.factLabel, { color: theme.text }]}>{s.label}</Text>
          <Text style={[styles.factText, { color: theme.textSecondary }]}>{s.text}</Text>
        </View>
      ))}
      <View style={styles.linkRow}>
        <TouchableOpacity
          style={styles.link}
          onPress={() =>
            router.push({
              pathname: '/browser',
              params: { initialUrl: COIN_LOTTERY_RESULT.queryUrl },
            })
          }
        >
          <Text style={[styles.linkText, { color: theme.primary }]}>前往官網查詢 ›</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.link}
          onPress={() => Linking.openURL(COIN_LOTTERY_RESULT.newsUrl)}
        >
          <Text style={[styles.linkText, { color: theme.primary }]}>運動部新聞稿 ›</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

/** 116 年揮汗有禮推動方案預告；compact 用於首頁，只留起跑日與更新預告 */
export function Campaign116Card({ compact = false }: { compact?: boolean }) {
  const theme = useTheme();
  const router = useRouter();

  return (
    <View
      style={[styles.card, { backgroundColor: theme.cardBackground, borderColor: theme.primary }]}
    >
      <View style={styles.titleRow}>
        <Ionicons name="megaphone" size={18} color={theme.primary} />
        <Text style={[styles.title, { color: theme.text }]}>預告：{CAMPAIGN_116.name}</Text>
      </View>
      <Text style={[styles.body, { color: theme.textSecondary }]}>{CAMPAIGN_116.summary}</Text>
      <Text style={[styles.body, styles.strong, { color: theme.text }]}>
        {CAMPAIGN_116.appNotice}
      </Text>

      {!compact && (
        <>
          <View style={styles.seasonGrid}>
            {CAMPAIGN_116.seasons.map((s) => (
              <View
                key={s.label}
                style={[styles.seasonItem, { backgroundColor: theme.backgroundElement }]}
              >
                <Text style={[styles.seasonLabel, { color: theme.textSecondary }]}>{s.label}</Text>
                <Text style={[styles.seasonText, { color: theme.text }]}>{s.text}</Text>
              </View>
            ))}
          </View>

          <View style={[styles.table, { borderColor: theme.cardBorder }]}>
            <View style={[styles.tableRow, { backgroundColor: theme.backgroundElement }]}>
              <Text style={[styles.cellName, styles.strong, { color: theme.text }]}>
                每週擇一完成
              </Text>
              <Text style={[styles.cell, styles.strong, { color: theme.text }]}>一般</Text>
              <Text style={[styles.cell, styles.strong, { color: theme.text }]}>65 歲以上</Text>
            </View>
            {CAMPAIGN_116.tasks.map((t) => (
              <View key={t.name} style={styles.tableRow}>
                <Text style={[styles.cellName, { color: theme.textSecondary }]}>{t.name}</Text>
                <Text style={[styles.cell, { color: theme.text }]}>{t.general}</Text>
                <Text style={[styles.cell, { color: theme.text }]}>{t.senior}</Text>
              </View>
            ))}
          </View>

          {CAMPAIGN_116.highlights.map((h) => (
            <View key={h.label} style={styles.factRow}>
              <Text style={[styles.factLabel, { color: theme.text }]}>{h.label}</Text>
              <Text style={[styles.factText, { color: theme.textSecondary }]}>{h.text}</Text>
            </View>
          ))}
        </>
      )}

      <TouchableOpacity
        style={styles.link}
        onPress={() =>
          compact
            ? router.push({
                pathname: '/tasks',
                params: { tab: 'schedule', timestamp: Date.now().toString() },
              })
            : Linking.openURL(CAMPAIGN_116.guideUrl)
        }
      >
        <Text style={[styles.linkText, { color: theme.primary }]}>
          {compact ? '查看方案重點 ›' : '官方懶人包 (PDF) ›'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: Spacing.three, borderRadius: 16, borderWidth: 1, gap: 10 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  title: { flex: 1, fontSize: 16, fontWeight: '900' },
  hideButton: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  hideText: { fontSize: 12, fontWeight: '700' },
  body: { fontSize: 13, lineHeight: 19 },
  strong: { fontWeight: '800' },
  numberRow: { flexDirection: 'row', gap: 4 },
  numberPill: { flex: 1, maxWidth: 48, paddingVertical: 4, borderRadius: 8, alignItems: 'center' },
  numberText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  factRow: { flexDirection: 'row', gap: 10 },
  factLabel: { width: 32, fontSize: 13, lineHeight: 19, fontWeight: '800' },
  factText: { flex: 1, fontSize: 13, lineHeight: 19 },
  linkRow: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 20 },
  link: { paddingVertical: 6, alignSelf: 'flex-start' },
  linkText: { fontSize: 13, fontWeight: '800' },
  seasonGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  seasonItem: { flexGrow: 1, flexBasis: '45%', padding: 10, borderRadius: 10, gap: 2 },
  seasonLabel: { fontSize: 12, fontWeight: '700' },
  seasonText: { fontSize: 14, fontWeight: '800' },
  table: { borderWidth: 1, borderRadius: 10, overflow: 'hidden' },
  tableRow: { flexDirection: 'row', paddingVertical: 7, paddingHorizontal: 10, gap: 6 },
  cellName: { flex: 1.3, fontSize: 12 },
  cell: { flex: 1, fontSize: 12 },
});
