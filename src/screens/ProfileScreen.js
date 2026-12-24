import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../theme';

const ROWS = [
  { icon: '▤', label: 'My bookings', hint: 'Upcoming & past' },
  { icon: '♥', label: 'Saved pros', hint: 'Demo list' },
  { icon: '⌖', label: 'Saved addresses', hint: 'Home · Office' },
  { icon: '▭', label: 'Payment methods', hint: 'Not connected in prototype' },
  { icon: '⚙', label: 'Settings', hint: 'Notifications, language' },
  { icon: '?', label: 'Help & support', hint: 'FAQs and contact' },
];

export default function ProfileScreen({ bookingCount }) {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Profile</Text>

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>A</Text>
        </View>
        <View>
          <Text style={styles.name}>Alex Demo</Text>
          <Text style={styles.email}>alex.demo@example.com</Text>
          <Text style={styles.member}>Sample account · {bookingCount} upcoming</Text>
        </View>
      </View>

      <View style={styles.menuCard}>
        {ROWS.map((row, index) => (
          <View
            key={row.label}
            style={[styles.row, index < ROWS.length - 1 && styles.rowBorder]}
          >
            <View style={styles.rowIcon}>
              <Text style={styles.rowIconText}>{row.icon}</Text>
            </View>
            <View style={styles.rowBody}>
              <Text style={styles.rowLabel}>{row.label}</Text>
              <Text style={styles.rowHint}>{row.hint}</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </View>
        ))}
      </View>

      <Text style={styles.footnote}>
        BookEase is a sample/concept prototype by Saad Solutions. It is not published
        to the App Store or Google Play, and this profile is fictional demo data.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.md, paddingBottom: spacing.xl },
  title: { fontSize: 26, fontWeight: '800', color: colors.ink, marginBottom: spacing.md },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.navy,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  avatarText: { fontSize: 26, fontWeight: '800', color: colors.navy },
  name: { fontSize: 19, fontWeight: '800', color: '#FFFFFF' },
  email: { fontSize: 13, color: '#C7D3E6', marginTop: 2 },
  member: { fontSize: 12.5, color: colors.gold, marginTop: 5, fontWeight: '600' },
  menuCard: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
  },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14 },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: colors.line },
  rowIcon: {
    width: 38,
    height: 38,
    borderRadius: radius.sm,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  rowIconText: { fontSize: 17, color: colors.navy },
  rowBody: { flex: 1 },
  rowLabel: { fontSize: 15, fontWeight: '600', color: colors.ink },
  rowHint: { fontSize: 12.5, color: colors.muted, marginTop: 1 },
  chevron: { fontSize: 20, color: colors.muted },
  footnote: { fontSize: 12, color: colors.muted, textAlign: 'center', marginTop: spacing.lg, lineHeight: 17 },
});
