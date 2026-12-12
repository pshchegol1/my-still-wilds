// Данные интерактивной карты маршрута Victoria → Pacific Rim.
// Линия маршрута — реальная дорога (OSRM поверх OpenStreetMap; паромные отрезки
// входят в линию и в расстояние). Заправки, отели и кафе — реальные объекты из
// OpenStreetMap (поиск Nominatim, декабрь 2026), отобранные в пределах 3,5 км
// от дороги. Список не исчерпывающий: это то, что нанесено на карту.
// Координаты везде в порядке [долгота, широта], как требует MapLibre.

// Линия маршрута (victoria-pacific-rim.line.json) грузится отдельно, только когда
// открывается карта: см. lineId и data/routes/lines.js.

export const VICTORIA_PACIFIC_RIM_EXPLORER = {
  lineId: 'victoria-pacific-rim',
  provinceIso: 'CA-BC',
  from: { name: 'Victoria', coords: [-123.3656, 48.4284] },
  to: { name: 'Tofino', coords: [-125.9065, 49.153] },
  via: ['Nanaimo', 'Parksville', 'Port Alberni'],

  stops: [
    { name: 'Victoria', km: 0, coords: [-123.3656, 48.4284] },
    { name: 'Nanaimo', km: 111, coords: [-123.94, 49.1659] },
    { name: 'Parksville', km: 149, coords: [-124.315, 49.3191] },
    { name: 'Port Alberni', km: 201, coords: [-124.8055, 49.2339] },
    { name: 'Tofino', km: 328, coords: [-125.9065, 49.153] },
  ],

  numbers: {
    stats: [
      { key: 'distance', label: 'Distance', value: '328', unit: 'km', note: 'Victoria to Tofino' },
      { key: 'time', label: 'Drive Time', value: '~5h17', unit: '', note: 'Non-stop, without closures or construction delays' },
      { key: 'road', label: 'Road Type', value: 'Hwy 4', unit: '', note: 'Hwy 4' },
    ],
    legs: [
      { from: 'Victoria', to: 'Nanaimo', km: 111, road: 'Hwy 1', note: 'Victoria to Nanaimo' },
      { from: 'Nanaimo', to: 'Parksville', km: 38, road: 'Hwy 1', note: 'Nanaimo to Parksville' },
      { from: 'Parksville', to: 'Port Alberni', km: 52, road: 'Hwy 1', note: 'Parksville to Port Alberni' },
      { from: 'Port Alberni', to: 'Tofino', km: 127, road: 'Hwy 4', note: 'Port Alberni to Tofino' },
    ],
  },

  fuel: {
    summary: 'Gas is easy in Victoria, Nanaimo, Parksville, Port Alberni, Tofino. Fill up in Port Alberni before the run across the island. Pins are the stations mapped in OpenStreetMap.',
    // longestGapKm намеренно не указан: выгрузка OpenStreetMap по этому
    // маршруту неполная, и посчитанный по ней разрыв был бы больше реального.
    items: [
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Victoria', km: 1, coords: [-123.367039, 48.4377557] },
      { name: 'Co-op', brand: 'Co-op', town: 'Victoria', km: 1, coords: [-123.3692209, 48.439249] },
      { name: 'Chevron', brand: 'Chevron', town: 'Victoria', km: 1, coords: [-123.358711, 48.4325169] },
      { name: 'Co-op', brand: 'Co-op', town: 'Nanaimo', km: 110, coords: [-123.934731, 49.1633133] },
      { name: 'Shell', brand: 'Shell', town: 'Nanaimo', km: 110, coords: [-123.933766, 49.1581279] },
      { name: 'Chevron', brand: 'Chevron', town: 'Nanaimo', km: 111, coords: [-123.938929, 49.1670186] },
      { name: 'Chevron', brand: 'Chevron', town: 'Parksville', km: 149, coords: [-124.3132032, 49.32073] },
      { name: 'Co-op', brand: 'Co-op', town: 'Parksville', km: 149, coords: [-124.307464, 49.3200992] },
      { name: 'Shell', brand: 'Shell', town: 'Parksville', km: 149, coords: [-124.301848, 49.3187862] },
      { name: 'Mobil', brand: 'Mobil', town: 'Port Alberni', km: 196, coords: [-124.7847848, 49.266509] },
      { name: 'Esso', brand: 'Esso', town: 'Port Alberni', km: 197, coords: [-124.7938997, 49.2646226] },
      { name: 'Chevron', brand: 'Chevron', town: 'Port Alberni', km: 198, coords: [-124.8095315, 49.2593938] },
      { name: 'Co-op', brand: 'Co-op', town: 'Tofino', km: 326, coords: [-125.891621, 49.1450191] },
      { name: 'Gas N Go', brand: 'Gas N Go', town: 'Tofino', km: 326, coords: [-125.890509, 49.142013] },
    ],
  },

  cell: {
    note: 'Approximate — based on carrier coverage maps. Download offline maps before the mountain sections.',
    segments: [
      { fromKm: 0, toKm: 111, level: 'good', label: 'Victoria → Nanaimo', text: 'Reliable along the corridor' },
      { fromKm: 111, toKm: 149, level: 'good', label: 'Nanaimo → Parksville', text: 'Reliable along the corridor' },
      { fromKm: 149, toKm: 201, level: 'good', label: 'Parksville → Port Alberni', text: 'Reliable along the corridor' },
      { fromKm: 201, toKm: 328, level: 'fair', label: 'Port Alberni → Tofino', text: 'Coverage is approximate across the island' },
    ],
  },

  weather: {
    intro: 'Coastal weather and ferries set the pace on this route. Plan around sailings and closures, not around the map.',
    months: [
      { m: 'Jan', level: 'fair' },
      { m: 'Feb', level: 'fair' },
      { m: 'Mar', level: 'fair' },
      { m: 'Apr', level: 'good' },
      { m: 'May', level: 'good' },
      { m: 'Jun', level: 'good' },
      { m: 'Jul', level: 'good' },
      { m: 'Aug', level: 'good' },
      { m: 'Sep', level: 'good' },
      { m: 'Oct', level: 'fair' },
      { m: 'Nov', level: 'fair' },
      { m: 'Dec', level: 'fair' },
    ],
    levels: [
      { level: 'good', title: 'Best to Drive', items: ['June – September on dry pavement', 'Start early: Parks Canada says Hwy 4 is very busy in summer'] },
      { level: 'fair', title: 'Drive With Care', items: ['Winter tires or chains are required on most BC highways from 1 October to 30 April; on some highways outside mountain passes the rule ends on 31 March', 'The Malahat on Hwy 1 has the winter tire or chain rule'] },
      { level: 'nogo', title: "Don't Drive", items: ['A highway closure is posted on DriveBC for your route'] },
    ],
    links: [
      { label: 'DriveBC — highway conditions', href: 'https://drivebc.ca' },
      { label: 'Parks Canada — Pacific Rim National Park Reserve', href: 'https://parks.canada.ca/pn-np/bc/pacificrim' },
    ],
  },

  hotels: [
    { name: 'Hotel Rialto', type: 'Hotel', town: 'Victoria', km: 0, coords: [-123.3649464, 48.4279258] },
    { name: 'Victorian Royal Suites', type: 'Hotel', town: 'Victoria', km: 0, coords: [-123.3670024, 48.4278184] },
    { name: 'Best Western Plus Carlton Plaza', type: 'Hotel', town: 'Victoria', km: 0, coords: [-123.3654701, 48.4274478] },
    { name: 'Value Lodge Motel', type: 'Motel', town: 'Nanaimo', km: 109, coords: [-123.934166, 49.1488028] },
    { name: 'Harbour Light Motel', type: 'Motel', town: 'Nanaimo', km: 110, coords: [-123.9346, 49.1577075] },
    { name: 'Diplomat Motel', type: 'Motel', town: 'Nanaimo', km: 110, coords: [-123.9335353, 49.1558139] },
    { name: 'Arbutus Grove Motel', type: 'Motel', town: 'Parksville', km: 143, coords: [-124.2609507, 49.3062243] },
    { name: 'The Beach Club Resort', type: 'Hotel', town: 'Parksville', km: 149, coords: [-124.3160709, 49.3225565] },
    { name: 'Coast Parksville Hotel', type: 'Hotel', town: 'Parksville', km: 149, coords: [-124.3230117, 49.32279] },
    { name: 'Bluebird Motel', type: 'Motel', town: 'Port Alberni', km: 200, coords: [-124.8069446, 49.2444413] },
    { name: 'Best Western Barclay Hotel', type: 'Hotel', town: 'Port Alberni', km: 204, coords: [-124.8061746, 49.2536259] },
    { name: 'Somass Motel & RV', type: 'Hotel', town: 'Port Alberni', km: 206, coords: [-124.8223458, 49.2606216] },
    { name: 'Dolphin Motel', type: 'Motel', town: 'Tofino', km: 324, coords: [-125.892999, 49.1253741] },
    { name: 'Tofino Motel - Harbourside', type: 'Motel', town: 'Tofino', km: 327, coords: [-125.9013485, 49.1523458] },
    { name: 'Tofino Resort and Marina', type: 'Motel', town: 'Tofino', km: 327, coords: [-125.8955868, 49.1498023] },
  ],

  eats: [
    { name: 'Yua', type: 'Restaurant', town: 'Victoria', km: 0, coords: [-123.3661362, 48.4294877] },
    { name: 'The Palms Restaurant & Lounge', type: 'Restaurant', town: 'Victoria', km: 0, coords: [-123.3647695, 48.427886] },
    { name: 'Bamboo Garden', type: 'Restaurant', town: 'Nanaimo', km: 110, coords: [-123.9350856, 49.1630932] },
    { name: 'Nanda Chicken', type: 'Restaurant', town: 'Nanaimo', km: 111, coords: [-123.9371746, 49.1640214] },
    { name: 'Realm Food Co', type: 'Restaurant', town: 'Parksville', km: 149, coords: [-124.3123657, 49.3191005] },
    { name: 'Bread and Honey Food Company', type: 'Restaurant', town: 'Parksville', km: 149, coords: [-124.3153133, 49.3203743] },
    { name: 'Little Bavaria Restaurant', type: 'Restaurant', town: 'Port Alberni', km: 201, coords: [-124.8059302, 49.2341159] },
    { name: 'Pescadores Bistro', type: 'Restaurant', town: 'Port Alberni', km: 205, coords: [-124.8135208, 49.2579245] },
    { name: 'Wolf in the Fog', type: 'Restaurant', town: 'Tofino', km: 328, coords: [-125.9025342, 49.1521661] },
    { name: 'The Shed', type: 'Restaurant', town: 'Tofino', km: 328, coords: [-125.9030266, 49.1521975] },
  ],
};

export default VICTORIA_PACIFIC_RIM_EXPLORER;
