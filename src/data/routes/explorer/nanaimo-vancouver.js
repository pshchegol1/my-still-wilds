// Данные интерактивной карты маршрута Nanaimo → Vancouver.
// Линия маршрута — реальная дорога (OSRM поверх OpenStreetMap; паромные отрезки
// входят в линию и в расстояние). Заправки, отели и кафе — реальные объекты из
// OpenStreetMap (поиск Nominatim, декабрь 2026), отобранные в пределах 3,5 км
// от дороги. Список не исчерпывающий: это то, что нанесено на карту.
// Координаты везде в порядке [долгота, широта], как требует MapLibre.

// Линия маршрута (nanaimo-vancouver.line.json) грузится отдельно, только когда
// открывается карта: см. lineId и data/routes/lines.js.

export const NANAIMO_VANCOUVER_EXPLORER = {
  lineId: 'nanaimo-vancouver',
  provinceIso: 'CA-BC',
  from: { name: 'Nanaimo', coords: [-123.94, 49.1659] },
  to: { name: 'Vancouver', coords: [-123.1207, 49.2827] },
  via: ['Departure Bay ferry terminal', 'Horseshoe Bay ferry terminal'],

  stops: [
    { name: 'Nanaimo', km: 0, coords: [-123.94, 49.1659] },
    { name: 'Departure Bay ferry terminal', km: 3, coords: [-123.95566, 49.19332] },
    { name: 'Horseshoe Bay ferry terminal', km: 160, coords: [-123.27351, 49.37366] },
    { name: 'Vancouver', km: 180, coords: [-123.1207, 49.2827] },
  ],

  numbers: {
    stats: [
      { key: 'distance', label: 'Distance', value: '180', unit: 'km', note: 'Nanaimo to Vancouver, including the ferry crossing' },
      { key: 'time', label: 'Drive Time', value: '~4h40', unit: '', note: 'Non-stop, ferry crossing included but not waiting time' },
      { key: 'road', label: 'Road Type', value: 'Hwy 1', unit: '', note: 'Hwy 1' },
    ],
    legs: [
      { from: 'Nanaimo', to: 'Departure Bay ferry terminal', km: 3, road: 'Hwy 1', note: 'Nanaimo to Departure Bay ferry terminal' },
      { from: 'Departure Bay ferry terminal', to: 'Horseshoe Bay ferry terminal', km: 156, road: 'BC Ferries', note: 'Ferry crossing, about 1h 40' },
      { from: 'Horseshoe Bay ferry terminal', to: 'Vancouver', km: 21, road: 'Hwy 1', note: 'Horseshoe Bay ferry terminal to Vancouver' },
    ],
  },

  fuel: {
    summary: 'Gas is easy in Nanaimo, Vancouver. Pins are the stations mapped in OpenStreetMap.',
    // longestGapKm намеренно не указан: выгрузка OpenStreetMap по этому
    // маршруту неполная, и посчитанный по ней разрыв был бы больше реального.
    items: [
      { name: 'Chevron', brand: 'Chevron', town: 'Nanaimo', km: 0, coords: [-123.938929, 49.1670186] },
      { name: 'Shell', brand: 'Shell', town: 'Nanaimo', km: 8, coords: [-123.933766, 49.1581279] },
      { name: 'Co-op', brand: 'Co-op', town: 'Nanaimo', km: 8, coords: [-123.934731, 49.1633133] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Vancouver', km: 133, coords: [-123.1276449, 49.2342169] },
      { name: 'Shell', brand: 'Shell', town: 'Vancouver', km: 135, coords: [-123.1271669, 49.2488754] },
      { name: 'Esso', brand: 'Esso', town: 'Vancouver', km: 138, coords: [-123.130012, 49.2791956] },
    ],
  },

  cell: {
    note: 'Approximate — based on carrier coverage maps. Download offline maps before the mountain sections.',
    segments: [
      { fromKm: 0, toKm: 3, level: 'good', label: 'Nanaimo → Departure Bay ferry terminal', text: 'Reliable along the corridor' },
      { fromKm: 3, toKm: 160, level: 'poor', label: 'Departure Bay ferry terminal → Horseshoe Bay ferry terminal', text: 'Weak to none mid-crossing' },
      { fromKm: 160, toKm: 180, level: 'good', label: 'Horseshoe Bay ferry terminal → Vancouver', text: 'Reliable along the corridor' },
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
      { level: 'good', title: 'Best to Drive', items: ['June – September on dry pavement', 'Reserve the ferry ahead in summer and arrive early'] },
      { level: 'fair', title: 'Drive With Care', items: ['Winter tires or chains are required on most BC highways from 1 October to 30 April; on some highways outside mountain passes the rule ends on 31 March', 'Weather can disrupt BC Ferries sailings, so check the BC Ferries site before you leave'] },
      { level: 'nogo', title: "Don't Drive", items: ['A highway closure is posted on DriveBC for your route', 'BC Ferries has cancelled your sailing for weather and you have no alternative booked'] },
    ],
    links: [
      { label: 'DriveBC — highway conditions', href: 'https://drivebc.ca' },
      { label: 'BC Ferries — current conditions', href: 'https://www.bcferries.com/current-conditions/departures' },
    ],
  },

  hotels: [
    { name: 'The Buccaneer Inn', type: 'Motel', town: 'Nanaimo', km: 2, coords: [-123.947974, 49.185862] },
    { name: 'Harbour Light Motel', type: 'Motel', town: 'Nanaimo', km: 8, coords: [-123.9346, 49.1577075] },
    { name: 'Diplomat Motel', type: 'Motel', town: 'Nanaimo', km: 8, coords: [-123.9335353, 49.1558139] },
    { name: 'Moda Hotel', type: 'Hotel', town: 'Vancouver', km: 138, coords: [-123.1204392, 49.2794729] },
    { name: 'The Douglas, Autograph Collection', type: 'Hotel', town: 'Vancouver', km: 138, coords: [-123.1139417, 49.2757138] },
    { name: 'Rosedale on Robson Suite Hotel', type: 'Hotel', town: 'Vancouver', km: 138, coords: [-123.116222, 49.2783489] },
  ],

  eats: [
    { name: 'Flamez Chicken', type: 'Restaurant', town: 'Nanaimo', km: 0, coords: [-123.9403242, 49.1659255] },
    { name: 'Banh Mi An', type: 'Restaurant', town: 'Nanaimo', km: 0, coords: [-123.9405789, 49.1658717] },
    { name: 'Sedap Plus', type: 'Restaurant', town: 'Vancouver', km: 136, coords: [-123.1152483, 49.2589022] },
    { name: 'Hot Delivery', type: 'Restaurant', town: 'Vancouver', km: 136, coords: [-123.1148321, 49.2585641] },
  ],
};

export default NANAIMO_VANCOUVER_EXPLORER;
