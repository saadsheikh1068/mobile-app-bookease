import React, { useMemo, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { colors, spacing } from '../theme';
import { SERVICES, CATEGORIES } from '../data/services';
import ServiceCard from '../components/ServiceCard';
import CategoryChips from '../components/CategoryChips';

export default function ServicesScreen({ initialCategory, onBookService }) {
  const [category, setCategory] = useState(initialCategory || 'All');

  const visible = useMemo(
    () =>
      category === 'All'
        ? SERVICES
        : SERVICES.filter((service) => service.category === category),
    [category]
  );

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Services</Text>
      <Text style={styles.subtitle}>Tap a service to pick a date and time.</Text>
      <CategoryChips categories={CATEGORIES} selected={category} onSelect={setCategory} />
      <FlatList
        data={visible}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ServiceCard service={item} onPress={onBookService} />}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>No demo services in this category yet.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg, paddingHorizontal: spacing.md, paddingTop: spacing.md },
  title: { fontSize: 26, fontWeight: '800', color: colors.ink },
  subtitle: { fontSize: 14, color: colors.muted, marginTop: 3 },
  list: { paddingBottom: spacing.xl },
  empty: { textAlign: 'center', color: colors.muted, marginTop: spacing.xl },
});
