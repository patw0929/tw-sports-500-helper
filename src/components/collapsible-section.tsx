import { Ionicons } from '@expo/vector-icons';
import { ReactNode, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

interface CollapsibleSectionProps {
  title: string;
  /** 收合時顯示在標題右側的簡短狀態 */
  status?: string;
  defaultOpen?: boolean;
  children: ReactNode;
}

/** 收合時只佔一行，用來收納已過時或次要的內容 */
export function CollapsibleSection({
  title,
  status,
  defaultOpen = false,
  children,
}: CollapsibleSectionProps) {
  const theme = useTheme();
  const [open, setOpen] = useState(defaultOpen);

  return (
    <View style={styles.wrapper}>
      <TouchableOpacity
        style={[
          styles.header,
          { backgroundColor: theme.backgroundElement, borderColor: theme.cardBorder },
        ]}
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        accessibilityLabel={status ? `${title}，${status}` : title}
        onPress={() => setOpen((prev) => !prev)}
      >
        <Text style={[styles.title, { color: theme.textSecondary }]} numberOfLines={1}>
          {title}
        </Text>
        {status && <Text style={[styles.status, { color: theme.textMuted }]}>{status}</Text>}
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={15} color={theme.textMuted} />
      </TouchableOpacity>
      {open && children}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: Spacing.three },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  title: { flex: 1, fontSize: 13, fontWeight: '700' },
  status: { fontSize: 11, fontWeight: '700' },
});
