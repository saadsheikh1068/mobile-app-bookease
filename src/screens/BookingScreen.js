import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../theme';
import { upcomingDays, TIME_SLOTS } from '../data/services';

// Booking flow: pick a day, pick a time slot, confirm.
// Confirming calls onConfirm(booking), which adds it to My Bookings state in App.js.
export default function BookingScreen({ service, onBack, onConfirm }) {
  const days = useMemo(() => upcomingDays(7), []);
  const [selectedDay, setSelectedDay] = useState(days[1]);
  const [selectedTime, setSelectedTime] = useState(null);
  const [error, setError] = useState('');

  if (!service) {
    return (
      <View style={styles.screen}>
        <Text style={styles.title}>Choose a service first</Text>
        <Pressable style={styles.primaryBtn} onPress={onBack}>
          <Text style={styles.primaryBtnText}>Browse services</Text>
        </Pressable>
      </View>
    );
  }

  const confirm = () => {
    if (!selectedTime) {
      setError('Please choose a time slot to continue.');
      return;
    }
    onConfirm({
      id: `bk-${Date.now()}`,
      serviceId: service.id,
      serviceName: service.name,
      provider: service.provider,
      dateLabel: selectedDay.label,
      time: selectedTime,
      price: service.price,
      status: 'Confirmed',
    });
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Pressable onPress={onBack} accessibilityRole="button" accessibilityLabel="Back">
        <Text style={styles.back}>‹ Back</Text>
      </Pressable>

      <View style={styles.headerCard}>
        <View style={[styles.iconBox, { backgroundColor: service.tint }]}>
          <Text style={styles.icon}>{service.icon}</Text>
        </View>
        <View style={styles.headerBody}>
          <Text style={styles.title}>{service.name}</Text>
          <Text style={styles.provider}>{service.provider}</Text>
          <Text style={styles.meta}>
            ★ {service.rating.toFixed(1)} ({service.reviews} demo reviews) · {service.duration}
          </Text>
        </View>
      </View>
      <Text style={styles.blurb}>{service.blurb}</Text>

      <Text style={styles.heading}>Choose a day</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {days.map((day) => {
          const active = day.key === selectedDay.key;
          return (
            <Pressable
              key={day.key}
              onPress={() => setSelectedDay(day)}
              style={[styles.dayChip, active && styles.chipActive]}
            >
              <Text style={[styles.dayWeekday, active && styles.chipTextActive]}>{day.weekday}</Text>
              <Text style={[styles.dayNum, active && styles.chipTextActive]}>{day.dayNum}</Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <Text style={styles.heading}>Choose a time</Text>
      <View style={styles.slotGrid}>
        {TIME_SLOTS.map((slot) => {
          const active = slot === selectedTime;
          return (
            <Pressable
              key={slot}
              onPress={() => {
                setSelectedTime(slot);
                setError('');
              }}
              style={[styles.slot, active && styles.chipActive]}
            >
              <Text style={[styles.slotText, active && styles.chipTextActive]}>{slot}</Text>
            </Pressable>
          );
        })}
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <View style={styles.summary}>
        <Text style={styles.summaryLabel}>
          {selectedDay.label}
          {selectedTime ? ` · ${selectedTime}` : ' · pick a time'}
        </Text>
        <Text style={styles.summaryPrice}>
          ${service.price} <Text style={styles.summaryUnit}>/ {service.unit}</Text>
        </Text>
      </View>

      <Pressable style={styles.primaryBtn} onPress={confirm}>
        <Text style={styles.primaryBtnText}>Confirm booking</Text>
      </Pressable>
      <Text style={styles.footnote}>
        Prototype only — no real booking, payment or provider is involved.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.md, paddingBottom: spacing.xl },
  back: { fontSize: 16, fontWeight: '700', color: colors.navy, marginBottom: spacing.sm },
  headerCard: { flexDirection: 'row', alignItems: 'center' },
  iconBox: {
    width: 60,
    height: 60,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  icon: { fontSize: 28, color: '#FFFFFF' },
  headerBody: { flex: 1 },
  title: { fontSize: 22, fontWeight: '800', color: colors.ink },
  provider: { fontSize: 14, color: colors.muted, marginTop: 2 },
  meta: { fontSize: 12.5, color: colors.muted, marginTop: 4 },
  blurb: { fontSize: 14.5, color: colors.ink, lineHeight: 21, marginTop: spacing.md },
  heading: { fontSize: 17, fontWeight: '800', color: colors.ink, marginTop: spacing.lg, marginBottom: spacing.sm },
  row: { gap: spacing.sm, paddingRight: spacing.md },
  dayChip: {
    width: 56,
    paddingVertical: 10,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: 'center',
  },
  dayWeekday: { fontSize: 12, color: colors.muted, fontWeight: '600' },
  dayNum: { fontSize: 18, fontWeight: '800', color: colors.ink, marginTop: 2 },
  slotGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  slot: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: radius.pill,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
  },
  slotText: { fontSize: 13.5, fontWeight: '600', color: colors.ink },
  chipActive: { backgroundColor: colors.navy, borderColor: colors.navy },
  chipTextActive: { color: '#FFFFFF' },
  error: { color: '#C0392B', fontSize: 13.5, marginTop: spacing.md },
  summary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    padding: spacing.md,
    marginTop: spacing.lg,
  },
  summaryLabel: { fontSize: 14, fontWeight: '600', color: colors.ink },
  summaryPrice: { fontSize: 20, fontWeight: '800', color: colors.navy },
  summaryUnit: { fontSize: 12, fontWeight: '500', color: colors.muted },
  primaryBtn: {
    backgroundColor: colors.gold,
    borderRadius: radius.pill,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: spacing.md,
  },
  primaryBtnText: { fontSize: 16, fontWeight: '800', color: colors.navy },
  footnote: { fontSize: 12, color: colors.muted, textAlign: 'center', marginTop: spacing.md },
});
