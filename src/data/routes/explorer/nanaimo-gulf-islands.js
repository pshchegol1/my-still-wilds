// Данные интерактивной карты маршрута Nanaimo → the Gulf Islands.
// Линия маршрута — реальная дорога (OSRM поверх OpenStreetMap; паромные отрезки
// входят в линию и в расстояние). Заправки, отели и кафе — реальные объекты из
// OpenStreetMap (поиск Nominatim, декабрь 2026), отобранные в пределах 3,5 км
// от дороги. Список не исчерпывающий: это то, что нанесено на карту.
// Координаты везде в порядке [долгота, широта], как требует MapLibre.

// Линия маршрута (nanaimo-gulf-islands.line.json) грузится отдельно, только когда
// открывается карта: см. lineId и data/routes/lines.js.

export const NANAIMO_GULF_ISLANDS_EXPLORER = {
  lineId: 'nanaimo-gulf-islands',
  provinceIso: 'CA-BC',
  from: { name: 'Nanaimo', coords: [-123.94, 49.1659] },
  to: { name: 'Swartz Bay ferry terminal', coords: [-123.4101, 48.689] },
  via: [],

  stops: [
    { name: 'Nanaimo', km: 0, coords: [-123.94, 49.1659] },
    { name: 'Swartz Bay ferry terminal', km: 133, coords: [-123.41003, 48.68888] },
  ],

  numbers: {
    stats: [
      { key: 'distance', label: 'Distance', value: '133', unit: 'km', note: 'Nanaimo to Swartz Bay ferry terminal' },
      { key: 'time', label: 'Drive Time', value: '~2h10', unit: '', note: 'Non-stop, without closures or construction delays' },
      { key: 'road', label: 'Road Type', value: 'Hwy 1', unit: '', note: 'Hwy 1' },
    ],
    legs: [
      { from: 'Nanaimo', to: 'Swartz Bay ferry terminal', km: 133, road: 'Hwy 1', note: 'Nanaimo to Swartz Bay ferry terminal' },
    ],
  },

  fuel: {
    summary: 'Gas is easy in Nanaimo. Pins are the stations mapped in OpenStreetMap.',
    // longestGapKm намеренно не указан: выгрузка OpenStreetMap по этому
    // маршруту неполная, и посчитанный по ней разрыв был бы больше реального.
    items: [
      { name: 'Chevron', brand: 'Chevron', town: 'Nanaimo', km: 0, coords: [-123.938929, 49.1670186] },
      { name: 'Shell', brand: 'Shell', town: 'Nanaimo', km: 1, coords: [-123.933766, 49.1581279] },
      { name: 'Co-op', brand: 'Co-op', town: 'Nanaimo', km: 1, coords: [-123.934731, 49.1633133] },
    ],
  },

  cell: {
    note: 'Approximate — based on carrier coverage maps. Download offline maps before the mountain sections.',
    segments: [
      { fromKm: 0, toKm: 133, level: 'good', label: 'Nanaimo → Swartz Bay ferry terminal', text: 'Reliable along the corridor' },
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
    { name: 'Harbour Light Motel', type: 'Motel', town: 'Nanaimo', km: 1, coords: [-123.9346, 49.1577075] },
    { name: 'Diplomat Motel', type: 'Motel', town: 'Nanaimo', km: 2, coords: [-123.9335353, 49.1558139] },
    { name: 'Value Lodge Motel', type: 'Motel', town: 'Nanaimo', km: 2, coords: [-123.934166, 49.1488028] },
  ],

  eats: [
    { name: 'Flamez Chicken', type: 'Restaurant', town: 'Nanaimo', km: 0, coords: [-123.9403242, 49.1659255] },
    { name: 'Banh Mi An', type: 'Restaurant', town: 'Nanaimo', km: 0, coords: [-123.9405789, 49.1658717] },
  ],
};

export default NANAIMO_GULF_ISLANDS_EXPLORER;
