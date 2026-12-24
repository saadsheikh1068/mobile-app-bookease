import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../theme';

// One bookable service. Tapping anywhere on the card opens the booking flow.
export default function ServiceCard({ service, onPress }) {
  return (
    <Pressable
      onPress={() => onPress(service)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel={`Book ${service.name}`}
    >
      <View style={[styles.iconBox, { backgroundColor: service.tint }]}>
        <Text style={styles.icon}>{service.icon}</Text>
      </View>
      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={1}>{service.name}</Text>
        <Text style={styles.provider} numberOfLines={1}>{service.provider}</Text>
        <Text style={styles.meta}>
          ★ {service.rating.toFixed(1)} ({service.reviews}) · {service.duration}
        </Text>
      </View>
      <View style={styles.priceBox}>
        <Text style={styles.price}>${service.price}</Text>
        <Text style={styles.unit}>/ {service.unit}</Text>
        <Text style={styles.book}>Book ›</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    padding: spacing.md,
    marginBottom: spacing.sm + 2,
  },
  pressed: { opacity: 0.85 },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  icon: { fontSize: 24, color: '#FFFFFF' },
  body: { flex: 1 },
  name: { fontSize: 16, fontWeight: '700', color: colors.ink },
  provider: { fontSize: 13, color: colors.muted, marginTop: 2 },
  meta: { fontSize: 12.5, color: colors.muted, marginTop: 5 },
  priceBox: { alignItems: 'flex-end' },
  price: { fontSize: 18, fontWeight: '800', color: colors.navy },
  unit: { fontSize: 11, color: colors.muted },
  book: { fontSize: 13, fontWeight: '700', color: colors.teal, marginTop: 6 },
});
