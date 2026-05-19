export interface Route {
  id: string;
  from: string;
  to: string;
  duration: string;
  distance: string;
  schedule: string[];
  price: number;
  availableSeats: number;
  stops: string[];
  pickupLocations: { id: string; name: string; type: 'station' | 'railway' | 'airport' | 'hotel'; desc: string; coords: { lat: number; lng: number } }[];
  busId: string;
}

export interface Bus {
  id: string;
  name: string;
  type: string;
  capacity: number;
  features: string[];
  rating: number;
  license: string;
  insuranceNumber: string;
}

export const MOCK_BUSES: Bus[] = [
  {
    id: 'bus-1',
    name: 'Setra S 517 HD',
    type: 'Premium Class',
    capacity: 49,
    features: ['High-speed Wi-Fi', 'USB-charger', 'Bio-toilet', 'Climate control', 'Coffee machine', 'Adjustable seats'],
    rating: 4.9,
    license: 'AE 5543 BC',
    insuranceNumber: 'UA-9988-123'
  },
  {
    id: 'bus-2',
    name: 'Mercedes-Benz Tourismo',
    type: 'Comfort Class',
    capacity: 53,
    features: ['Wi-Fi', 'USB-charger', 'Climate control', 'Bio-toilet', 'Premium Audio'],
    rating: 4.8,
    license: 'CE 2024 OP',
    insuranceNumber: 'UA-7766-345'
  },
  {
    id: 'bus-3',
    name: 'Neoplan Starliner',
    type: 'VIP Executive',
    capacity: 36,
    features: ['Ultra-speed Wi-Fi', 'Individual sockets', 'Mini-bar', 'Lux seats', 'Toilet', 'Kitchenette'],
    rating: 5.0,
    license: 'KA 8888 AK',
    insuranceNumber: 'UA-1122-888'
  }
];

// Helper to generate pickup locations for any city
const getPickupLocations = (city: string) => {
  return [
    { id: `${city.toLowerCase()}-1`, name: 'Центральний автовокзал', type: 'station' as const, desc: 'вул. Центральна, 1', coords: { lat: 48.271, lng: 25.952 } },
    { id: `${city.toLowerCase()}-2`, name: 'Залізничний вокзал', type: 'railway' as const, desc: 'пл. Вокзальна, 1', coords: { lat: 48.300, lng: 25.932 } }
  ];
};

export const MOCK_ROUTES: Route[] = [
  // Chernivtsi <-> Kyiv
  {
    id: 'route-cv-kyiv',
    from: 'Чернівці',
    to: 'Київ',
    duration: '8 год 30 хв',
    distance: '510 км',
    schedule: ['08:00', '14:30', '22:00'],
    price: 650,
    availableSeats: 32,
    busId: 'bus-2',
    stops: ['Снятин', 'Коломия', 'Івано-Франківськ', 'Львів', 'Житомир'],
    pickupLocations: getPickupLocations('Чернівці')
  },
  {
    id: 'route-kyiv-cv',
    from: 'Київ',
    to: 'Чернівці',
    duration: '8 год 30 хв',
    distance: '510 км',
    schedule: ['09:00', '15:00', '21:30'],
    price: 650,
    availableSeats: 28,
    busId: 'bus-2',
    stops: ['Житомир', 'Львів', 'Івано-Франківськ', 'Коломия', 'Снятин'],
    pickupLocations: getPickupLocations('Київ')
  },
  // Chernivtsi <-> Lviv
  {
    id: 'route-cv-lviv',
    from: 'Чернівці',
    to: 'Львів',
    duration: '4 год 45 хв',
    distance: '270 км',
    schedule: ['07:00', '12:00', '18:30'],
    price: 380,
    availableSeats: 41,
    busId: 'bus-1',
    stops: ['Снятин', 'Коломия', 'Івано-Франківськ', 'Галич'],
    pickupLocations: getPickupLocations('Чернівці')
  },
  {
    id: 'route-lviv-cv',
    from: 'Львів',
    to: 'Чернівці',
    duration: '45 год 45 хв',
    distance: '270 км',
    schedule: ['08:00', '14:00', '19:30'],
    price: 380,
    availableSeats: 35,
    busId: 'bus-1',
    stops: ['Галич', 'Івано-Франківськ', 'Коломия', 'Снятин'],
    pickupLocations: getPickupLocations('Львів')
  },
  // Chernivtsi <-> Warsaw
  {
    id: 'route-cv-warsaw',
    from: 'Чернівці',
    to: 'Варшава',
    duration: '14 год 00 хв',
    distance: '760 км',
    schedule: ['09:00', '17:00'],
    price: 1800,
    availableSeats: 18,
    busId: 'bus-3',
    stops: ['Івано-Франківськ', 'Львів', 'Люблін'],
    pickupLocations: getPickupLocations('Чернівці')
  },
  {
    id: 'route-warsaw-cv',
    from: 'Варшава',
    to: 'Чернівці',
    duration: '14 год 00 хв',
    distance: '760 км',
    schedule: ['10:00', '18:00'],
    price: 1800,
    availableSeats: 22,
    busId: 'bus-3',
    stops: ['Люблін', 'Львів', 'Івано-Франківськ'],
    pickupLocations: getPickupLocations('Варшава')
  },
  // Chernivtsi <-> Prague
  {
    id: 'route-cv-prague',
    from: 'Чернівці',
    to: 'Прага',
    duration: '19 год 30 хв',
    distance: '1150 км',
    schedule: ['06:00', '13:00'],
    price: 2400,
    availableSeats: 12,
    busId: 'bus-3',
    stops: ['Львів', 'Краків', 'Катовіце', 'Брно'],
    pickupLocations: getPickupLocations('Чернівці')
  },
  {
    id: 'route-prague-cv',
    from: 'Прага',
    to: 'Чернівці',
    duration: '19 год 30 хв',
    distance: '1150 км',
    schedule: ['07:00', '15:00'],
    price: 2400,
    availableSeats: 15,
    busId: 'bus-3',
    stops: ['Брно', 'Катовіце', 'Краків', 'Львів'],
    pickupLocations: getPickupLocations('Прага')
  },
  // Chernivtsi <-> Bucharest
  {
    id: 'route-cv-bucharest',
    from: 'Чернівці',
    to: 'Бухарест',
    duration: '9 год 15 хв',
    distance: '520 км',
    schedule: ['08:30', '16:00'],
    price: 1200,
    availableSeats: 30,
    busId: 'bus-1',
    stops: ['Порубне (Кордон)', 'Сучава', 'Бакеу', 'Фокшани'],
    pickupLocations: getPickupLocations('Чернівці')
  },
  {
    id: 'route-bucharest-cv',
    from: 'Бухарест',
    to: 'Чернівці',
    duration: '9-15 хв',
    distance: '520 км',
    schedule: ['09:00', '17:30'],
    price: 1200,
    availableSeats: 26,
    busId: 'bus-1',
    stops: ['Фокшани', 'Бакеу', 'Сучава', 'Порубне (Кордон)'],
    pickupLocations: getPickupLocations('Бухарест')
  },
  // Kyiv <-> Lviv
  {
    id: 'route-kyiv-lviv',
    from: 'Київ',
    to: 'Львів',
    duration: '6 год 30 хв',
    distance: '540 км',
    schedule: ['08:00', '15:00'],
    price: 450,
    availableSeats: 38,
    busId: 'bus-2',
    stops: ['Житомир', 'Рівне'],
    pickupLocations: getPickupLocations('Київ')
  },
  {
    id: 'route-lviv-kyiv',
    from: 'Львів',
    to: 'Київ',
    duration: '6 год 30 хв',
    distance: '540 км',
    schedule: ['09:00', '16:00'],
    price: 450,
    availableSeats: 40,
    busId: 'bus-2',
    stops: ['Рівне', 'Житомир'],
    pickupLocations: getPickupLocations('Львів')
  },
  // Warsaw <-> Prague
  {
    id: 'route-warsaw-prague',
    from: 'Варшава',
    to: 'Прага',
    duration: '9 год 00 хв',
    distance: '680 км',
    schedule: ['08:00', '21:00'],
    price: 1200,
    availableSeats: 28,
    busId: 'bus-3',
    stops: ['Лодзь', 'Вроцлав', 'Градець-Кралове'],
    pickupLocations: getPickupLocations('Варшава')
  },
  {
    id: 'route-prague-warsaw',
    from: 'Прага',
    to: 'Варшава',
    duration: '9-00 хв',
    distance: '680 км',
    schedule: ['09:00', '22:00'],
    price: 1200,
    availableSeats: 25,
    busId: 'bus-3',
    stops: ['Градець-Кралове', 'Вроцлав', 'Лодзь'],
    pickupLocations: getPickupLocations('Прага')
  },
  // Lviv <-> Warsaw
  {
    id: 'route-lviv-warsaw',
    from: 'Львів',
    to: 'Варшава',
    duration: '8 год 00 хв',
    distance: '400 км',
    schedule: ['08:00', '22:00'],
    price: 1100,
    availableSeats: 30,
    busId: 'bus-1',
    stops: ['Гребенне (Кордон)', 'Люблін'],
    pickupLocations: getPickupLocations('Львів')
  },
  {
    id: 'route-warsaw-lviv',
    from: 'Варшава',
    to: 'Львів',
    duration: '8 год 00 хв',
    distance: '400 км',
    schedule: ['09:00', '23:00'],
    price: 1100,
    availableSeats: 27,
    busId: 'bus-1',
    stops: ['Люблін', 'Гребенне (Кордон)'],
    pickupLocations: getPickupLocations('Варшава')
  },
  // Lviv <-> Prague
  {
    id: 'route-lviv-prague',
    from: 'Львів',
    to: 'Прага',
    duration: '14 год 00 хв',
    distance: '860 км',
    schedule: ['10:00', '18:00'],
    price: 1900,
    availableSeats: 20,
    busId: 'bus-3',
    stops: ['Краковець (Кордон)', 'Краків', 'Катовіце', 'Брно'],
    pickupLocations: getPickupLocations('Львів')
  },
  {
    id: 'route-prague-lviv',
    from: 'Прага',
    to: 'Львів',
    duration: '14-00 хв',
    distance: '860 км',
    schedule: ['11:00', '19:00'],
    price: 1900,
    availableSeats: 24,
    busId: 'bus-3',
    stops: ['Брно', 'Катовіце', 'Краків', 'Краковець (Кордон)'],
    pickupLocations: getPickupLocations('Прага')
  }
];
