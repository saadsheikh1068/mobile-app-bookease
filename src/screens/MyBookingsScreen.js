import React from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../theme';

export default function MyBookingsScreen({ bookings, onCancel, onBrowse }) {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>My Bookings</Text>
      <Text style={styles.subtitle}>
        {bookings.length === 0
          ? 'Nothing booked yet.'
          : `${bookings.length} upcoming booking${bookings.length === 1 ? '' : 's'}`}
      </Text>

      <FlatList
        data={bookings}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyIcon}>▤</Text>
            <Text style={styles.emptyTitle}>No bookings yet</Text>
            <Text style={styles.emptyText}>
              Book a demo service and it will appear here instantly.
            </Text>
            <Pressable style={styles.primaryBtn} onPress={onBrowse}>
              <Text style={styles.primaryBtnText}>Browse services</Text>
            </Pressable>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardTop}>
              <Text style={styles.serviceName}>{item.serviceName}</Text>
              <View style={styles.statusPill}>
                <Text style={styles.statusText}>{item.status}</Text>
              </View>
            </View>
            <Text style={styles.provider}>{item.provider}</Text>
            <Text style={styles.when}>
              {item.dateLabel} · {item.time}
            </Text>
            <View style={styles.cardBottom}>
              <Text style={styles.price}>${item.price}</Text>
              <Pressable
                onPress={() => onCancel(item.id)}
                accessibilityRole="button"
                accessibilityLabel={`Cancel ${item.serviceName}`}
              >
                <Text style={styles.cancel}>Cancel booking</Text>
              </Pressable>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg, paddingHorizontal: spacing.md, paddingTop: spacing.md },
  title: { fontSize: 26, fontWeight: '800', color: colors.ink },
  subtitle: { fontSize: 14, color: colors.muted, marginTop: 3, marginBottom: spacing.md },
  list: { paddingBottom: spacing.xl },
  card: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm + 2,
  },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  serviceName: { fontSize: 16, fontWeight: '700', color: colors.ink, flex: 1, marginRight: spacing.sm },
  statusPill: { backgroundColor: '#E3F5F0', borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 4 },
  statusText: { fontSize: 11.5, fontWeight: '700', color: colors.teal },
  provider: { fontSize: 13, color: colors.muted, marginTop: 3 },
  when: { fontSize: 14, fontWeight: '600', color: colors.navy, marginTop: 8 },
  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.md,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  price: { fontSize: 17, fontWeight: '800', color: colors.ink },
  cancel: { fontSize: 13.5, fontWeight: '700', color: '#C0392B' },
  emptyBox: { alignItems: 'center', paddingTop: spacing.xl },
  emptyIcon: { fontSize: 44, color: colors.muted },
  emptyTitle: { fontSize: 18, fontWeight: '800', color: colors.ink, marginTop: spacing.sm },
  emptyText: { fontSize: 14, color: colors.muted, textAlign: 'center', marginTop: 4, paddingHorizontal: spacing.lg },
  primaryBtn: {
    backgroundColor: colors.gold,
    borderRadius: radius.pill,
    paddingHorizontal: 22,
    paddingVertical: 12,
    marginTop: spacing.md,
  },
  primaryBtnText: { fontSize: 15, fontWeight: '800', color: colors.navy },
});
