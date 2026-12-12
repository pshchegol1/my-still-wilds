// Данные интерактивной карты маршрута Victoria → the Gulf Islands.
// Линия маршрута — реальная дорога (OSRM поверх OpenStreetMap; паромные отрезки
// входят в линию и в расстояние). Заправки, отели и кафе — реальные объекты из
// OpenStreetMap (поиск Nominatim, декабрь 2026), отобранные в пределах 3,5 км
// от дороги. Список не исчерпывающий: это то, что нанесено на карту.
// Координаты везде в порядке [долгота, широта], как требует MapLibre.

// Линия маршрута (victoria-gulf-islands.line.json) грузится отдельно, только когда
// открывается карта: см. lineId и data/routes/lines.js.

export const VICTORIA_GULF_ISLANDS_EXPLORER = {
  lineId: 'victoria-gulf-islands',
  provinceIso: 'CA-BC',
  from: { name: 'Victoria', coords: [-123.3656, 48.4284] },
  to: { name: 'Swartz Bay ferry terminal', coords: [-123.4101, 48.689] },
  via: [],

  stops: [
    { name: 'Victoria', km: 0, coords: [-123.3656, 48.4284] },
    { name: 'Swartz Bay ferry terminal', km: 32, coords: [-123.41003, 48.68888] },
  ],

  numbers: {
    stats: [
      { key: 'distance', label: 'Distance', value: '32', unit: 'km', note: 'Victoria to Swartz Bay ferry terminal' },
      { key: 'time', label: 'Drive Time', value: '~0h35', unit: '', note: 'Non-stop, without closures or construction delays' },
      { key: 'road', label: 'Road Type', value: 'Hwy 1', unit: '', note: 'Hwy 1' },
    ],
    legs: [
      { from: 'Victoria', to: 'Swartz Bay ferry terminal', km: 32, road: 'Hwy 1', note: 'Victoria to Swartz Bay ferry terminal' },
    ],
  },

  fuel: {
    summary: 'Gas is easy in Victoria. Pins are the stations mapped in OpenStreetMap.',
    // longestGapKm намеренно не указан: выгрузка OpenStreetMap по этому
    // маршруту неполная, и посчитанный по ней разрыв был бы больше реального.
    items: [
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Victoria', km: 1, coords: [-123.367039, 48.4377557] },
      { name: 'Co-op', brand: 'Co-op', town: 'Victoria', km: 1, coords: [-123.3692209, 48.439249] },
      { name: 'Chevron', brand: 'Chevron', town: 'Victoria', km: 1, coords: [-123.358711, 48.4325169] },
    ],
  },

  cell: {
    note: 'Approximate — based on carrier coverage maps. Download offline maps before the mountain sections.',
    segments: [
      { fromKm: 0, toKm: 32, level: 'good', label: 'Victoria → Swartz Bay ferry terminal', text: 'Reliable along the corridor' },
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
      { level: 'good', title: 'Best to Drive', items: ['June – September on dry pavement'] },
      { level: 'fair', title: 'Drive With Care', items: ['Winter tires or chains are required on most BC highways from 1 October to 30 April; on some highways outside mountain passes the rule ends on 31 March'] },
      { level: 'nogo', title: "Don't Drive", items: ['A highway closure is posted on DriveBC for your route'] },
    ],
    links: [
      { label: 'DriveBC — highway conditions', href: 'https://drivebc.ca' },
      { label: 'BC Ferries — current conditions', href: 'https://www.bcferries.com/current-conditions/departures' },
      { label: 'Parks Canada — Gulf Islands National Park Reserve', href: 'https://parks.canada.ca/pn-np/bc/gulf' },
    ],
  },

  hotels: [
    { name: 'Hotel Rialto', type: 'Hotel', town: 'Victoria', km: 0, coords: [-123.3649464, 48.4279258] },
    { name: 'Victorian Royal Suites', type: 'Hotel', town: 'Victoria', km: 0, coords: [-123.3670024, 48.4278184] },
    { name: 'Best Western Plus Carlton Plaza', type: 'Hotel', town: 'Victoria', km: 0, coords: [-123.3654701, 48.4274478] },
  ],

  eats: [
    { name: 'Yua', type: 'Restaurant', town: 'Victoria', km: 0, coords: [-123.3661362, 48.4294877] },
    { name: 'The Palms Restaurant & Lounge', type: 'Restaurant', town: 'Victoria', km: 0, coords: [-123.3647695, 48.427886] },
  ],
};

export default VICTORIA_GULF_ISLANDS_EXPLORER;
