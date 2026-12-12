// Данные интерактивной карты маршрута Victoria → Vancouver.
// Линия маршрута — реальная дорога (OSRM поверх OpenStreetMap; паромные отрезки
// входят в линию и в расстояние). Заправки, отели и кафе — реальные объекты из
// OpenStreetMap (поиск Nominatim, декабрь 2026), отобранные в пределах 3,5 км
// от дороги. Список не исчерпывающий: это то, что нанесено на карту.
// Координаты везде в порядке [долгота, широта], как требует MapLibre.

// Линия маршрута (victoria-vancouver.line.json) грузится отдельно, только когда
// открывается карта: см. lineId и data/routes/lines.js.

export const VICTORIA_VANCOUVER_EXPLORER = {
  lineId: 'victoria-vancouver',
  provinceIso: 'CA-BC',
  from: { name: 'Victoria', coords: [-123.3656, 48.4284] },
  to: { name: 'Vancouver', coords: [-123.1207, 49.2827] },
  via: ['Swartz Bay ferry terminal', 'Tsawwassen ferry terminal'],

  stops: [
    { name: 'Victoria', km: 0, coords: [-123.3656, 48.4284] },
    { name: 'Swartz Bay ferry terminal', km: 32, coords: [-123.41003, 48.68888] },
    { name: 'Tsawwassen ferry terminal', km: 79, coords: [-123.1317, 49.0057] },
    { name: 'Vancouver', km: 117, coords: [-123.1207, 49.2827] },
  ],

  numbers: {
    stats: [
      { key: 'distance', label: 'Distance', value: '117', unit: 'km', note: 'Victoria to Vancouver, including the ferry crossing' },
      { key: 'time', label: 'Drive Time', value: '~3h02', unit: '', note: 'Non-stop, ferry crossing included but not waiting time' },
      { key: 'road', label: 'Road Type', value: 'Hwy 1', unit: '', note: 'Hwy 1' },
    ],
    legs: [
      { from: 'Victoria', to: 'Swartz Bay ferry terminal', km: 32, road: 'Hwy 1', note: 'Victoria to Swartz Bay ferry terminal' },
      { from: 'Swartz Bay ferry terminal', to: 'Tsawwassen ferry terminal', km: 47, road: 'BC Ferries', note: 'Ferry crossing, about 1h 34' },
      { from: 'Tsawwassen ferry terminal', to: 'Vancouver', km: 37, road: 'Hwy 1', note: 'Tsawwassen ferry terminal to Vancouver' },
    ],
  },

  fuel: {
    summary: 'Gas is easy in Victoria, Vancouver. Pins are the stations mapped in OpenStreetMap.',
    // longestGapKm намеренно не указан: выгрузка OpenStreetMap по этому
    // маршруту неполная, и посчитанный по ней разрыв был бы больше реального.
    items: [
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Victoria', km: 1, coords: [-123.367039, 48.4377557] },
      { name: 'Co-op', brand: 'Co-op', town: 'Victoria', km: 1, coords: [-123.3692209, 48.439249] },
      { name: 'Chevron', brand: 'Chevron', town: 'Victoria', km: 1, coords: [-123.358711, 48.4325169] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Vancouver', km: 111, coords: [-123.1276449, 49.2342169] },
      { name: 'Shell', brand: 'Shell', town: 'Vancouver', km: 112, coords: [-123.1271669, 49.2488754] },
      { name: 'Esso', brand: 'Esso', town: 'Vancouver', km: 116, coords: [-123.130012, 49.2791956] },
    ],
  },

  cell: {
    note: 'Approximate — based on carrier coverage maps. Download offline maps before the mountain sections.',
    segments: [
      { fromKm: 0, toKm: 32, level: 'good', label: 'Victoria → Swartz Bay ferry terminal', text: 'Reliable along the corridor' },
      { fromKm: 32, toKm: 79, level: 'poor', label: 'Swartz Bay ferry terminal → Tsawwassen ferry terminal', text: 'Weak to none mid-crossing' },
      { fromKm: 79, toKm: 117, level: 'good', label: 'Tsawwassen ferry terminal → Vancouver', text: 'Reliable along the corridor' },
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
    { name: 'Hotel Rialto', type: 'Hotel', town: 'Victoria', km: 0, coords: [-123.3649464, 48.4279258] },
    { name: 'Victorian Royal Suites', type: 'Hotel', town: 'Victoria', km: 0, coords: [-123.3670024, 48.4278184] },
    { name: 'Best Western Plus Carlton Plaza', type: 'Hotel', town: 'Victoria', km: 0, coords: [-123.3654701, 48.4274478] },
    { name: 'The Douglas, Autograph Collection', type: 'Hotel', town: 'Vancouver', km: 115, coords: [-123.1139417, 49.2757138] },
    { name: 'Moda Hotel', type: 'Hotel', town: 'Vancouver', km: 116, coords: [-123.1204392, 49.2794729] },
    { name: 'Rosedale on Robson Suite Hotel', type: 'Hotel', town: 'Vancouver', km: 116, coords: [-123.116222, 49.2783489] },
  ],

  eats: [
    { name: 'Yua', type: 'Restaurant', town: 'Victoria', km: 0, coords: [-123.3661362, 48.4294877] },
    { name: 'The Palms Restaurant & Lounge', type: 'Restaurant', town: 'Victoria', km: 0, coords: [-123.3647695, 48.427886] },
    { name: 'Sedap Plus', type: 'Restaurant', town: 'Vancouver', km: 113, coords: [-123.1152483, 49.2589022] },
    { name: 'Hot Delivery', type: 'Restaurant', town: 'Vancouver', km: 113, coords: [-123.1148321, 49.2585641] },
  ],
};

export default VICTORIA_VANCOUVER_EXPLORER;
