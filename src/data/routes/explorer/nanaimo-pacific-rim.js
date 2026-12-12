// Данные интерактивной карты маршрута Nanaimo → Pacific Rim.
// Линия маршрута — реальная дорога (OSRM поверх OpenStreetMap; паромные отрезки
// входят в линию и в расстояние). Заправки, отели и кафе — реальные объекты из
// OpenStreetMap (поиск Nominatim, декабрь 2026), отобранные в пределах 3,5 км
// от дороги. Список не исчерпывающий: это то, что нанесено на карту.
// Координаты везде в порядке [долгота, широта], как требует MapLibre.

// Линия маршрута (nanaimo-pacific-rim.line.json) грузится отдельно, только когда
// открывается карта: см. lineId и data/routes/lines.js.

export const NANAIMO_PACIFIC_RIM_EXPLORER = {
  lineId: 'nanaimo-pacific-rim',
  provinceIso: 'CA-BC',
  from: { name: 'Nanaimo', coords: [-123.94, 49.1659] },
  to: { name: 'Tofino', coords: [-125.9065, 49.153] },
  via: ['Parksville', 'Port Alberni'],

  stops: [
    { name: 'Nanaimo', km: 0, coords: [-123.94, 49.1659] },
    { name: 'Parksville', km: 38, coords: [-124.315, 49.3191] },
    { name: 'Port Alberni', km: 90, coords: [-124.8055, 49.2339] },
    { name: 'Tofino', km: 217, coords: [-125.9065, 49.153] },
  ],

  numbers: {
    stats: [
      { key: 'distance', label: 'Distance', value: '217', unit: 'km', note: 'Nanaimo to Tofino' },
      { key: 'time', label: 'Drive Time', value: '~3h31', unit: '', note: 'Non-stop, without closures or construction delays' },
      { key: 'road', label: 'Road Type', value: 'Hwy 4', unit: '', note: 'Hwy 4' },
    ],
    legs: [
      { from: 'Nanaimo', to: 'Parksville', km: 38, road: 'Hwy 1', note: 'Nanaimo to Parksville' },
      { from: 'Parksville', to: 'Port Alberni', km: 52, road: 'Hwy 1', note: 'Parksville to Port Alberni' },
      { from: 'Port Alberni', to: 'Tofino', km: 127, road: 'Hwy 4', note: 'Port Alberni to Tofino' },
    ],
  },

  fuel: {
    summary: 'Gas is easy in Nanaimo, Parksville, Port Alberni, Tofino. Fill up in Port Alberni before the run across the island. Pins are the stations mapped in OpenStreetMap.',
    // longestGapKm намеренно не указан: выгрузка OpenStreetMap по этому
    // маршруту неполная, и посчитанный по ней разрыв был бы больше реального.
    items: [
      { name: 'Chevron', brand: 'Chevron', town: 'Nanaimo', km: 0, coords: [-123.938929, 49.1670186] },
      { name: 'Gas\'n\'Go', brand: 'Gas\'n\'Go', town: 'Nanaimo', km: 3, coords: [-123.9864391, 49.168803] },
      { name: 'Husky', brand: 'Husky', town: 'Nanaimo', km: 5, coords: [-123.985774, 49.1864716] },
      { name: 'Chevron', brand: 'Chevron', town: 'Parksville', km: 38, coords: [-124.3132032, 49.32073] },
      { name: 'Co-op', brand: 'Co-op', town: 'Parksville', km: 38, coords: [-124.307464, 49.3200992] },
      { name: 'Shell', brand: 'Shell', town: 'Parksville', km: 38, coords: [-124.301848, 49.3187862] },
      { name: 'Mobil', brand: 'Mobil', town: 'Port Alberni', km: 85, coords: [-124.7847848, 49.266509] },
      { name: 'Esso', brand: 'Esso', town: 'Port Alberni', km: 86, coords: [-124.7938997, 49.2646226] },
      { name: 'Chevron', brand: 'Chevron', town: 'Port Alberni', km: 87, coords: [-124.8095315, 49.2593938] },
      { name: 'Co-op', brand: 'Co-op', town: 'Tofino', km: 215, coords: [-125.891621, 49.1450191] },
      { name: 'Gas N Go', brand: 'Gas N Go', town: 'Tofino', km: 215, coords: [-125.890509, 49.142013] },
    ],
  },

  cell: {
    note: 'Approximate — based on carrier coverage maps. Download offline maps before the mountain sections.',
    segments: [
      { fromKm: 0, toKm: 38, level: 'good', label: 'Nanaimo → Parksville', text: 'Reliable along the corridor' },
      { fromKm: 38, toKm: 90, level: 'good', label: 'Parksville → Port Alberni', text: 'Reliable along the corridor' },
      { fromKm: 90, toKm: 217, level: 'fair', label: 'Port Alberni → Tofino', text: 'Coverage is approximate across the island' },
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
      { level: 'fair', title: 'Drive With Care', items: ['Winter tires or chains are required on most BC highways from 1 October to 30 April; on some highways outside mountain passes the rule ends on 31 March'] },
      { level: 'nogo', title: "Don't Drive", items: ['A highway closure is posted on DriveBC for your route'] },
    ],
    links: [
      { label: 'DriveBC — highway conditions', href: 'https://drivebc.ca' },
      { label: 'Parks Canada — Pacific Rim National Park Reserve', href: 'https://parks.canada.ca/pn-np/bc/pacificrim' },
    ],
  },

  hotels: [
    { name: 'Best Western Dorchester Hotel', type: 'Hotel', town: 'Nanaimo', km: 0, coords: [-123.9365415, 49.1674475] },
    { name: 'The Coast Bastion Inn', type: 'Hotel', town: 'Nanaimo', km: 0, coords: [-123.9360115, 49.166532] },
    { name: 'Courtyard by Marriott', type: 'Hotel', town: 'Nanaimo', km: 0, coords: [-123.9354119, 49.1650855] },
    { name: 'Arbutus Grove Motel', type: 'Motel', town: 'Parksville', km: 32, coords: [-124.2609507, 49.3062243] },
    { name: 'The Beach Club Resort', type: 'Hotel', town: 'Parksville', km: 38, coords: [-124.3160709, 49.3225565] },
    { name: 'Coast Parksville Hotel', type: 'Hotel', town: 'Parksville', km: 38, coords: [-124.3230117, 49.32279] },
    { name: 'Bluebird Motel', type: 'Motel', town: 'Port Alberni', km: 89, coords: [-124.8069446, 49.2444413] },
    { name: 'Best Western Barclay Hotel', type: 'Hotel', town: 'Port Alberni', km: 93, coords: [-124.8061746, 49.2536259] },
    { name: 'Somass Motel & RV', type: 'Hotel', town: 'Port Alberni', km: 95, coords: [-124.8223458, 49.2606216] },
    { name: 'Dolphin Motel', type: 'Motel', town: 'Tofino', km: 213, coords: [-125.892999, 49.1253741] },
    { name: 'Tofino Resort and Marina', type: 'Motel', town: 'Tofino', km: 216, coords: [-125.8955868, 49.1498023] },
    { name: 'Tofino Motel - Harbourside', type: 'Motel', town: 'Tofino', km: 217, coords: [-125.9013485, 49.1523458] },
  ],

  eats: [
    { name: 'Flamez Chicken', type: 'Restaurant', town: 'Nanaimo', km: 0, coords: [-123.9403242, 49.1659255] },
    { name: 'Banh Mi An', type: 'Restaurant', town: 'Nanaimo', km: 0, coords: [-123.9405789, 49.1658717] },
    { name: 'Realm Food Co', type: 'Restaurant', town: 'Parksville', km: 38, coords: [-124.3123657, 49.3191005] },
    { name: 'Bread and Honey Food Company', type: 'Restaurant', town: 'Parksville', km: 38, coords: [-124.3153133, 49.3203743] },
    { name: 'Little Bavaria Restaurant', type: 'Restaurant', town: 'Port Alberni', km: 90, coords: [-124.8059302, 49.2341159] },
    { name: 'Pescadores Bistro', type: 'Restaurant', town: 'Port Alberni', km: 94, coords: [-124.8135208, 49.2579245] },
    { name: 'Wolf in the Fog', type: 'Restaurant', town: 'Tofino', km: 217, coords: [-125.9025342, 49.1521661] },
    { name: 'The Shed', type: 'Restaurant', town: 'Tofino', km: 217, coords: [-125.9030266, 49.1521975] },
  ],
};

export default NANAIMO_PACIFIC_RIM_EXPLORER;
