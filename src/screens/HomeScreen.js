import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../theme';
import { SERVICES, CATEGORIES } from '../data/services';
import ServiceCard from '../components/ServiceCard';

export default function HomeScreen({ onBookService, onBrowseCategory, upcomingCount }) {
  const popular = [...SERVICES].sort((a, b) => b.reviews - a.reviews).slice(0, 3);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>BOOKEASE · SAMPLE APP</Text>
        <Text style={styles.heroTitle}>Home services,{'\n'}booked in minutes.</Text>
        <Text style={styles.heroSub}>
          Cleaning, repairs, beauty and wellness — pick a pro, choose a time, done.
        </Text>
        <View style={styles.searchPill}>
          <Text style={styles.searchText}>⌕  Search “deep cleaning”…</Text>
        </View>
      </View>

      {upcomingCount > 0 ? (
        <View style={styles.nextCard}>
          <Text style={styles.nextLabel}>UPCOMING</Text>
          <Text style={styles.nextText}>
            You have {upcomingCount} booking{upcomingCount === 1 ? '' : 's'} coming up.
          </Text>
        </View>
      ) : null}

      <Text style={styles.heading}>Browse by category</Text>
      <View style={styles.categoryGrid}>
        {CATEGORIES.filter((c) => c !== 'All').map((category) => (
          <Pressable
            key={category}
            style={styles.categoryTile}
            onPress={() => onBrowseCategory(category)}
          >
            <Text style={styles.categoryName}>{category}</Text>
            <Text style={styles.categoryCount}>
              {SERVICES.filter((s) => s.category === category).length} services
            </Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.heading}>Most booked this week</Text>
      {popular.map((service) => (
        <ServiceCard key={service.id} service={service} onPress={onBookService} />
      ))}

      <Text style={styles.footnote}>
        Demo prototype — all services, prices and ratings are fictional sample data.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.md, paddingBottom: spacing.xl },
  hero: {
    backgroundColor: colors.navy,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  eyebrow: { color: colors.gold, fontSize: 11, fontWeight: '800', letterSpacing: 1.6 },
  heroTitle: { color: '#FFFFFF', fontSize: 29, fontWeight: '800', marginTop: 8, lineHeight: 35 },
  heroSub: { color: '#C7D3E6', fontSize: 14, marginTop: 8, lineHeight: 20 },
  searchPill: {
    backgroundColor: '#FFFFFF',
    borderRadius: radius.pill,
    paddingHorizontal: 16,
    paddingVertical: 11,
    marginTop: spacing.md,
  },
  searchText: { color: colors.muted, fontSize: 14 },
  nextCard: {
    backgroundColor: colors.goldSoft,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  nextLabel: { fontSize: 11, fontWeight: '800', letterSpacing: 1.4, color: '#8A6D14' },
  nextText: { fontSize: 14.5, fontWeight: '600', color: colors.ink, marginTop: 3 },
  heading: { fontSize: 18, fontWeight: '800', color: colors.ink, marginVertical: spacing.sm + 2 },
  categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  categoryTile: {
    width: '48.5%',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  categoryName: { fontSize: 16, fontWeight: '700', color: colors.navy },
  categoryCount: { fontSize: 12.5, color: colors.muted, marginTop: 3 },
  footnote: { fontSize: 12, color: colors.muted, textAlign: 'center', marginTop: spacing.md },
});
