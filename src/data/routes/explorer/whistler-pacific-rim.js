// Данные интерактивной карты маршрута Whistler → Pacific Rim.
// Линия маршрута — реальная дорога (OSRM поверх OpenStreetMap; паромные отрезки
// входят в линию и в расстояние). Заправки, отели и кафе — реальные объекты из
// OpenStreetMap (поиск Nominatim, декабрь 2026), отобранные в пределах 3,5 км
// от дороги. Список не исчерпывающий: это то, что нанесено на карту.
// Координаты везде в порядке [долгота, широта], как требует MapLibre.

// Линия маршрута (whistler-pacific-rim.line.json) грузится отдельно, только когда
// открывается карта: см. lineId и data/routes/lines.js.

export const WHISTLER_PACIFIC_RIM_EXPLORER = {
  lineId: 'whistler-pacific-rim',
  provinceIso: 'CA-BC',
  from: { name: 'Whistler', coords: [-122.9574, 50.1163] },
  to: { name: 'Tofino', coords: [-125.9065, 49.153] },
  via: ['Squamish', 'Horseshoe Bay ferry terminal', 'Departure Bay ferry terminal', 'Nanaimo', 'Parksville', 'Port Alberni'],

  stops: [
    { name: 'Whistler', km: 0, coords: [-122.9574, 50.1163] },
    { name: 'Squamish', km: 59, coords: [-123.1558, 49.7016] },
    { name: 'Horseshoe Bay ferry terminal', km: 104, coords: [-123.27351, 49.37366] },
    { name: 'Departure Bay ferry terminal', km: 259, coords: [-123.95566, 49.19332] },
    { name: 'Nanaimo', km: 263, coords: [-123.94, 49.1659] },
    { name: 'Parksville', km: 301, coords: [-124.315, 49.3191] },
    { name: 'Port Alberni', km: 354, coords: [-124.8055, 49.2339] },
    { name: 'Tofino', km: 480, coords: [-125.9065, 49.153] },
  ],

  numbers: {
    stats: [
      { key: 'distance', label: 'Distance', value: '480', unit: 'km', note: 'Whistler to Tofino, including the ferry crossing' },
      { key: 'time', label: 'Drive Time', value: '~9h28', unit: '', note: 'Non-stop, ferry crossing included but not waiting time' },
      { key: 'road', label: 'Road Type', value: 'Hwy 99', unit: '', note: 'Hwy 99 · Hwy 4' },
    ],
    legs: [
      { from: 'Whistler', to: 'Squamish', km: 59, road: 'Hwy 99 · Sea to Sky', note: 'Whistler to Squamish' },
      { from: 'Squamish', to: 'Horseshoe Bay ferry terminal', km: 45, road: 'Hwy 1', note: 'Squamish to Horseshoe Bay ferry terminal' },
      { from: 'Horseshoe Bay ferry terminal', to: 'Departure Bay ferry terminal', km: 155, road: 'BC Ferries', note: 'Ferry crossing, about 1h 40' },
      { from: 'Departure Bay ferry terminal', to: 'Nanaimo', km: 4, road: 'Hwy 1', note: 'Departure Bay ferry terminal to Nanaimo' },
      { from: 'Nanaimo', to: 'Parksville', km: 38, road: 'Hwy 1', note: 'Nanaimo to Parksville' },
      { from: 'Parksville', to: 'Port Alberni', km: 52, road: 'Hwy 1', note: 'Parksville to Port Alberni' },
      { from: 'Port Alberni', to: 'Tofino', km: 127, road: 'Hwy 4', note: 'Port Alberni to Tofino' },
    ],
  },

  fuel: {
    summary: 'Gas is easy in Whistler, Squamish, Nanaimo, Parksville, Port Alberni, Tofino. Fill up in Port Alberni before the run across the island. Pins are the stations mapped in OpenStreetMap.',
    // longestGapKm намеренно не указан: выгрузка OpenStreetMap по этому
    // маршруту неполная, и посчитанный по ней разрыв был бы больше реального.
    items: [
      { name: 'Columbia Fuels', brand: 'Columbia Fuels', town: 'Whistler', km: 0, coords: [-122.9542154, 50.1379518] },
      { name: 'Co-op', brand: 'Co-op', town: 'Whistler', km: 4, coords: [-122.9930378, 50.0949833] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Squamish', km: 58, coords: [-123.1461654, 49.7051178] },
      { name: 'Co-op', brand: 'Co-op', town: 'Squamish', km: 59, coords: [-123.1516677, 49.7013123] },
      { name: 'Shell', brand: 'Shell', town: 'Squamish', km: 60, coords: [-123.1447752, 49.6995003] },
      { name: 'Shell', brand: 'Shell', town: 'Nanaimo', km: 255, coords: [-123.933766, 49.1581279] },
      { name: 'Co-op', brand: 'Co-op', town: 'Nanaimo', km: 256, coords: [-123.934731, 49.1633133] },
      { name: 'Chevron', brand: 'Chevron', town: 'Nanaimo', km: 256, coords: [-123.938929, 49.1670186] },
      { name: 'Chevron', brand: 'Chevron', town: 'Parksville', km: 302, coords: [-124.3132032, 49.32073] },
      { name: 'Co-op', brand: 'Co-op', town: 'Parksville', km: 302, coords: [-124.307464, 49.3200992] },
      { name: 'Shell', brand: 'Shell', town: 'Parksville', km: 302, coords: [-124.301848, 49.3187862] },
      { name: 'Mobil', brand: 'Mobil', town: 'Port Alberni', km: 349, coords: [-124.7847848, 49.266509] },
      { name: 'Esso', brand: 'Esso', town: 'Port Alberni', km: 349, coords: [-124.7938997, 49.2646226] },
      { name: 'Chevron', brand: 'Chevron', town: 'Port Alberni', km: 351, coords: [-124.8095315, 49.2593938] },
      { name: 'Gas N Go', brand: 'Gas N Go', town: 'Tofino', km: 478, coords: [-125.890509, 49.142013] },
      { name: 'Co-op', brand: 'Co-op', town: 'Tofino', km: 479, coords: [-125.891621, 49.1450191] },
    ],
  },

  cell: {
    note: 'Approximate — based on carrier coverage maps. Download offline maps before the mountain sections.',
    segments: [
      { fromKm: 0, toKm: 59, level: 'good', label: 'Whistler → Squamish', text: 'Reliable along the corridor' },
      { fromKm: 59, toKm: 104, level: 'good', label: 'Squamish → Horseshoe Bay ferry terminal', text: 'Reliable along the corridor' },
      { fromKm: 104, toKm: 259, level: 'poor', label: 'Horseshoe Bay ferry terminal → Departure Bay ferry terminal', text: 'Weak to none mid-crossing' },
      { fromKm: 259, toKm: 263, level: 'good', label: 'Departure Bay ferry terminal → Nanaimo', text: 'Reliable along the corridor' },
      { fromKm: 263, toKm: 301, level: 'good', label: 'Nanaimo → Parksville', text: 'Reliable along the corridor' },
      { fromKm: 301, toKm: 354, level: 'good', label: 'Parksville → Port Alberni', text: 'Reliable along the corridor' },
      { fromKm: 354, toKm: 480, level: 'fair', label: 'Port Alberni → Tofino', text: 'Coverage is approximate across the island' },
    ],
  },

  weather: {
    intro: 'This route crosses mountain highways where winter rules apply. Plan around closures, not around the map.',
    months: [
      { m: 'Jan', level: 'caution' },
      { m: 'Feb', level: 'caution' },
      { m: 'Mar', level: 'caution' },
      { m: 'Apr', level: 'fair' },
      { m: 'May', level: 'fair' },
      { m: 'Jun', level: 'good' },
      { m: 'Jul', level: 'good' },
      { m: 'Aug', level: 'good' },
      { m: 'Sep', level: 'good' },
      { m: 'Oct', level: 'fair' },
      { m: 'Nov', level: 'caution' },
      { m: 'Dec', level: 'caution' },
    ],
    levels: [
      { level: 'good', title: 'Best to Drive', items: ['June – September on dry pavement', 'Reserve the ferry ahead in summer and arrive early', 'Start early: Parks Canada says Hwy 4 is very busy in summer'] },
      { level: 'fair', title: 'Drive With Care', items: ['Winter tires or chains are required on most BC highways from 1 October to 30 April; on some highways outside mountain passes the rule ends on 31 March', 'Winter traction is required by law on Hwy 99 north of Horseshoe Bay', 'Weather can disrupt BC Ferries sailings, so check the BC Ferries site before you leave'] },
      { level: 'nogo', title: "Don't Drive", items: ['A highway closure is posted on DriveBC for your route', 'BC Ferries has cancelled your sailing for weather and you have no alternative booked'] },
    ],
    links: [
      { label: 'DriveBC — highway conditions', href: 'https://drivebc.ca' },
      { label: 'BC Ferries — current conditions', href: 'https://www.bcferries.com/current-conditions/departures' },
      { label: 'Parks Canada — Pacific Rim National Park Reserve', href: 'https://parks.canada.ca/pn-np/bc/pacificrim' },
    ],
  },

  hotels: [
    { name: 'Delta Whistler Village Suites', type: 'Hotel', town: 'Whistler', km: 0, coords: [-122.9563223, 50.1166602] },
    { name: 'Pinnacle Hotel Whistler Village', type: 'Hotel', town: 'Whistler', km: 0, coords: [-122.9574306, 50.117445] },
    { name: 'Hearthstone Lodge', type: 'Hotel', town: 'Whistler', km: 0, coords: [-122.956593, 50.1150835] },
    { name: 'Sea to Sky Hotel and Conference Centre', type: 'Hotel', town: 'Squamish', km: 54, coords: [-123.133552, 49.739264] },
    { name: 'Sandman Hotel & Suites Squamish', type: 'Hotel', town: 'Squamish', km: 56, coords: [-123.1496582, 49.7255258] },
    { name: 'Mountain Retreat', type: 'Hotel', town: 'Squamish', km: 57, coords: [-123.1488479, 49.7159113] },
    { name: 'Harbour Light Motel', type: 'Motel', town: 'Nanaimo', km: 255, coords: [-123.9346, 49.1577075] },
    { name: 'Diplomat Motel', type: 'Motel', town: 'Nanaimo', km: 255, coords: [-123.9335353, 49.1558139] },
    { name: 'The Buccaneer Inn', type: 'Motel', town: 'Nanaimo', km: 258, coords: [-123.947974, 49.185862] },
    { name: 'Arbutus Grove Motel', type: 'Motel', town: 'Parksville', km: 295, coords: [-124.2609507, 49.3062243] },
    { name: 'The Beach Club Resort', type: 'Hotel', town: 'Parksville', km: 301, coords: [-124.3160709, 49.3225565] },
    { name: 'Coast Parksville Hotel', type: 'Hotel', town: 'Parksville', km: 301, coords: [-124.3230117, 49.32279] },
    { name: 'Bluebird Motel', type: 'Motel', town: 'Port Alberni', km: 352, coords: [-124.8069446, 49.2444413] },
    { name: 'Best Western Barclay Hotel', type: 'Hotel', town: 'Port Alberni', km: 356, coords: [-124.8061746, 49.2536259] },
    { name: 'Somass Motel & RV', type: 'Hotel', town: 'Port Alberni', km: 358, coords: [-124.8223458, 49.2606216] },
    { name: 'Dolphin Motel', type: 'Motel', town: 'Tofino', km: 476, coords: [-125.892999, 49.1253741] },
    { name: 'Tofino Resort and Marina', type: 'Motel', town: 'Tofino', km: 479, coords: [-125.8955868, 49.1498023] },
    { name: 'Tofino Motel - Harbourside', type: 'Motel', town: 'Tofino', km: 480, coords: [-125.9013485, 49.1523458] },
  ],

  eats: [
    { name: 'HY\'s Steakhouse and Cocktail Bar', type: 'Restaurant', town: 'Whistler', km: 0, coords: [-122.9572422, 50.1166388] },
    { name: 'Alta Bistro', type: 'Restaurant', town: 'Whistler', km: 0, coords: [-122.95747, 50.117186] },
    { name: 'Steve\'s poke bar', type: 'Restaurant', town: 'Squamish', km: 58, coords: [-123.1490136, 49.7038072] },
    { name: 'Indian Spice', type: 'Restaurant', town: 'Squamish', km: 58, coords: [-123.1505655, 49.7014136] },
    { name: 'Flamez Chicken', type: 'Restaurant', town: 'Nanaimo', km: 263, coords: [-123.9403242, 49.1659255] },
    { name: 'Banh Mi An', type: 'Restaurant', town: 'Nanaimo', km: 263, coords: [-123.9405789, 49.1658717] },
    { name: 'Bread and Honey Food Company', type: 'Restaurant', town: 'Parksville', km: 301, coords: [-124.3153133, 49.3203743] },
    { name: 'Realm Food Co', type: 'Restaurant', town: 'Parksville', km: 302, coords: [-124.3123657, 49.3191005] },
    { name: 'Little Bavaria Restaurant', type: 'Restaurant', town: 'Port Alberni', km: 354, coords: [-124.8059302, 49.2341159] },
    { name: 'Pescadores Bistro', type: 'Restaurant', town: 'Port Alberni', km: 357, coords: [-124.8135208, 49.2579245] },
    { name: 'Wolf in the Fog', type: 'Restaurant', town: 'Tofino', km: 480, coords: [-125.9025342, 49.1521661] },
    { name: 'The Shed', type: 'Restaurant', town: 'Tofino', km: 480, coords: [-125.9030266, 49.1521975] },
  ],
};

export default WHISTLER_PACIFIC_RIM_EXPLORER;
