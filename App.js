import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { colors } from './src/theme';
import { DEMO_BOOKINGS } from './src/data/services';
import BottomTabBar from './src/components/BottomTabBar';
import HomeScreen from './src/screens/HomeScreen';
import ServicesScreen from './src/screens/ServicesScreen';
import BookingScreen from './src/screens/BookingScreen';
import MyBookingsScreen from './src/screens/MyBookingsScreen';
import ProfileScreen from './src/screens/ProfileScreen';

/**
 * BookEase — sample/concept service-booking app prototype by Saad Solutions.
 * Not published to any app store; all data is fictional demo data.
 *
 * Navigation is deliberately simple state-based tab navigation:
 * `activeTab` picks the screen, `selectedService` opens the booking flow
 * on top of the tabs, and confirming a booking prepends it to `bookings`,
 * which My Bookings renders (with cancel support).
 */
export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [servicesCategory, setServicesCategory] = useState('All');
  // Bump this key to remount ServicesScreen when arriving via a category tile.
  const [servicesKey, setServicesKey] = useState(0);
  const [selectedService, setSelectedService] = useState(null);
  const [bookings, setBookings] = useState(DEMO_BOOKINGS);

  const openBooking = useCallback((service) => setSelectedService(service), []);

  const browseCategory = useCallback((category) => {
    setServicesCategory(category);
    setServicesKey((key) => key + 1);
    setActiveTab('services');
  }, []);

  const confirmBooking = useCallback((booking) => {
    setBookings((current) => [booking, ...current]);
    setSelectedService(null);
    setActiveTab('bookings');
    Alert.alert(
      'Booking confirmed (demo)',
      `${booking.serviceName} · ${booking.dateLabel} at ${booking.time}. ` +
        'This is a prototype — no real booking was made.'
    );
  }, []);

  const cancelBooking = useCallback((bookingId) => {
    setBookings((current) => current.filter((booking) => booking.id !== bookingId));
  }, []);

  const selectTab = useCallback((tab) => {
    setSelectedService(null);
    setActiveTab(tab);
  }, []);

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Text style={styles.logo}>Book<Text style={styles.logoAccent}>Ease</Text></Text>
        <Text style={styles.demoBadge}>DEMO</Text>
      </View>

      <View style={styles.body}>
        {selectedService ? (
          <BookingScreen
            service={selectedService}
            onBack={() => setSelectedService(null)}
            onConfirm={confirmBooking}
          />
        ) : activeTab === 'home' ? (
          <HomeScreen
            onBookService={openBooking}
            onBrowseCategory={browseCategory}
            upcomingCount={bookings.length}
          />
        ) : activeTab === 'services' ? (
          <ServicesScreen
            key={servicesKey}
            initialCategory={servicesCategory}
            onBookService={openBooking}
          />
        ) : activeTab === 'bookings' ? (
          <MyBookingsScreen
            bookings={bookings}
            onCancel={cancelBooking}
            onBrowse={() => selectTab('services')}
          />
        ) : (
          <ProfileScreen bookingCount={bookings.length} />
        )}
      </View>

      <BottomTabBar
        activeTab={activeTab}
        onSelect={selectTab}
        bookingCount={bookings.length}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg, paddingTop: 44 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  logo: { fontSize: 22, fontWeight: '800', color: colors.navy },
  logoAccent: { color: colors.gold },
  demoBadge: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
    color: colors.navy,
    backgroundColor: colors.goldSoft,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    overflow: 'hidden',
  },
  body: { flex: 1 },
});
