// Fictional demo data for the BookEase sample/concept prototype.
// Names, prices and ratings below are invented for demonstration only —
// they do not describe real businesses, customers or results.

export const CATEGORIES = ['All', 'Home', 'Repairs', 'Beauty', 'Wellness'];

export const SERVICES = [
  {
    id: 'svc-cleaning',
    name: 'Deep Home Cleaning',
    provider: 'Sparkle Crew (demo)',
    category: 'Home',
    price: 49,
    unit: 'visit',
    duration: '2–3 hrs',
    rating: 4.9,
    reviews: 128,
    icon: '✦',
    tint: '#0E9F8A',
    blurb: 'Kitchen, bathrooms and living areas, deep-cleaned by a two-person team.',
  },
  {
    id: 'svc-plumbing',
    name: 'Plumber Visit & Repair',
    provider: 'FixFlow Plumbing (demo)',
    category: 'Repairs',
    price: 65,
    unit: 'visit',
    duration: '60–90 min',
    rating: 4.8,
    reviews: 96,
    icon: '🔧',
    tint: '#2563EB',
    blurb: 'Leaks, taps and blocked drains diagnosed and fixed on the spot.',
  },
  {
    id: 'svc-salon',
    name: 'Haircut & Styling',
    provider: 'Studio Nine Salon (demo)',
    category: 'Beauty',
    price: 35,
    unit: 'session',
    duration: '45 min',
    rating: 5.0,
    reviews: 214,
    icon: '✂',
    tint: '#C9A227',
    blurb: 'Consultation, precision cut and finish styling with a senior stylist.',
  },
  {
    id: 'svc-electrician',
    name: 'Electrician Call-Out',
    provider: 'VoltEdge (demo)',
    category: 'Repairs',
    price: 59,
    unit: 'visit',
    duration: '60 min',
    rating: 4.7,
    reviews: 73,
    icon: '⚡',
    tint: '#FF7A59',
    blurb: 'Lighting, sockets and fault-finding by a certified electrician.',
  },
  {
    id: 'svc-massage',
    name: 'At-Home Massage',
    provider: 'Calm Hands Therapy (demo)',
    category: 'Wellness',
    price: 55,
    unit: 'session',
    duration: '60 min',
    rating: 4.9,
    reviews: 167,
    icon: '❀',
    tint: '#8B5CF6',
    blurb: 'Relaxing full-body massage at home — table and oils included.',
  },
  {
    id: 'svc-painting',
    name: 'Room Painting',
    provider: 'FreshCoat Painters (demo)',
    category: 'Home',
    price: 189,
    unit: 'room',
    duration: '1 day',
    rating: 4.8,
    reviews: 54,
    icon: '◧',
    tint: '#0B1F3A',
    blurb: 'Prep, two coats and tidy-up for one standard room, paint included.',
  },
  {
    id: 'svc-nails',
    name: 'Manicure & Pedicure',
    provider: 'Polished Nail Bar (demo)',
    category: 'Beauty',
    price: 29,
    unit: 'session',
    duration: '50 min',
    rating: 4.8,
    reviews: 142,
    icon: '◆',
    tint: '#EC4899',
    blurb: 'Shape, care and polish — gel finish available as an add-on.',
  },
  {
    id: 'svc-yoga',
    name: 'Private Yoga Session',
    provider: 'Flow State Yoga (demo)',
    category: 'Wellness',
    price: 40,
    unit: 'session',
    duration: '60 min',
    rating: 5.0,
    reviews: 88,
    icon: '☯',
    tint: '#16A34A',
    blurb: 'One-to-one session tailored to your level, at home or online.',
  },
];

// Next 7 days as selectable booking dates (labels built at runtime).
export function upcomingDays(count = 7) {
  const days = [];
  const today = new Date();
  for (let i = 0; i < count; i += 1) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
    days.push({
      key: d.toISOString().slice(0, 10),
      weekday: d.toLocaleDateString('en-US', { weekday: 'short' }),
      dayNum: d.getDate(),
      label: d.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      }),
    });
  }
  return days;
}

export const TIME_SLOTS = [
  '09:00 AM',
  '10:30 AM',
  '12:00 PM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
  '06:30 PM',
];

// Seed bookings so "My Bookings" is not empty on first launch (demo data).
export const DEMO_BOOKINGS = [
  {
    id: 'bk-demo-1',
    serviceId: 'svc-cleaning',
    serviceName: 'Deep Home Cleaning',
    provider: 'Sparkle Crew (demo)',
    dateLabel: 'Sat, Dec 27',
    time: '10:30 AM',
    price: 49,
    status: 'Confirmed',
  },
  {
    id: 'bk-demo-2',
    serviceId: 'svc-salon',
    serviceName: 'Haircut & Styling',
    provider: 'Studio Nine Salon (demo)',
    dateLabel: 'Mon, Dec 29',
    time: '02:00 PM',
    price: 35,
    status: 'Confirmed',
  },
];
