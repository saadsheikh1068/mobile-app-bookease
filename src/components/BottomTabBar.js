import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors } from '../theme';

const TABS = [
  { key: 'home', label: 'Home', icon: '⌂' },
  { key: 'services', label: 'Services', icon: '▦' },
  { key: 'bookings', label: 'My Bookings', icon: '▤' },
  { key: 'profile', label: 'Profile', icon: '◉' },
];

// Simple state-based tab bar (no navigation library needed for this prototype).
export default function BottomTabBar({ activeTab, onSelect, bookingCount }) {
  return (
    <View style={styles.bar}>
      {TABS.map((tab) => {
        const active = tab.key === activeTab;
        return (
          <Pressable
            key={tab.key}
            style={styles.tab}
            onPress={() => onSelect(tab.key)}
            accessibilityRole="button"
            accessibilityLabel={tab.label}
          >
            <View>
              <Text style={[styles.icon, active && styles.active]}>{tab.icon}</Text>
              {tab.key === 'bookings' && bookingCount > 0 ? (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{bookingCount}</Text>
                </View>
              ) : null}
            </View>
            <Text style={[styles.label, active && styles.active]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    paddingTop: 8,
    paddingBottom: 14,
  },
  tab: { flex: 1, alignItems: 'center' },
  icon: { fontSize: 21, color: colors.muted },
  label: { fontSize: 11, color: colors.muted, marginTop: 2 },
  active: { color: colors.navy, fontWeight: '700' },
  badge: {
    position: 'absolute',
    top: -4,
    right: -14,
    minWidth: 17,
    height: 17,
    borderRadius: 9,
    backgroundColor: colors.coral,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: { color: '#FFFFFF', fontSize: 10, fontWeight: '800' },
});
