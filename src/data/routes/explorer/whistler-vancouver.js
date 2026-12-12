// Данные интерактивной карты маршрута Whistler → Vancouver.
// Линия маршрута — реальная дорога (OSRM поверх OpenStreetMap; паромные отрезки
// входят в линию и в расстояние). Заправки, отели и кафе — реальные объекты из
// OpenStreetMap (поиск Nominatim, декабрь 2026), отобранные в пределах 3,5 км
// от дороги. Список не исчерпывающий: это то, что нанесено на карту.
// Координаты везде в порядке [долгота, широта], как требует MapLibre.

// Линия маршрута (whistler-vancouver.line.json) грузится отдельно, только когда
// открывается карта: см. lineId и data/routes/lines.js.

export const WHISTLER_VANCOUVER_EXPLORER = {
  lineId: 'whistler-vancouver',
  provinceIso: 'CA-BC',
  from: { name: 'Whistler', coords: [-122.9574, 50.1163] },
  to: { name: 'Vancouver', coords: [-123.1207, 49.2827] },
  via: ['Squamish'],

  stops: [
    { name: 'Whistler', km: 0, coords: [-122.9574, 50.1163] },
    { name: 'Squamish', km: 59, coords: [-123.1558, 49.7016] },
    { name: 'Vancouver', km: 122, coords: [-123.1207, 49.2827] },
  ],

  numbers: {
    stats: [
      { key: 'distance', label: 'Distance', value: '122', unit: 'km', note: 'Whistler to Vancouver' },
      { key: 'time', label: 'Drive Time', value: '~2h01', unit: '', note: 'Non-stop, without closures or construction delays' },
      { key: 'road', label: 'Road Type', value: 'Hwy 99', unit: '', note: 'Hwy 99' },
    ],
    legs: [
      { from: 'Whistler', to: 'Squamish', km: 59, road: 'Hwy 99 · Sea to Sky', note: 'Whistler to Squamish' },
      { from: 'Squamish', to: 'Vancouver', km: 64, road: 'Hwy 99 · Sea to Sky', note: 'Squamish to Vancouver' },
    ],
  },

  fuel: {
    summary: 'Gas is easy in Whistler, Squamish, Vancouver. Pins are the stations mapped in OpenStreetMap.',
    // longestGapKm намеренно не указан: выгрузка OpenStreetMap по этому
    // маршруту неполная, и посчитанный по ней разрыв был бы больше реального.
    items: [
      { name: 'Columbia Fuels', brand: 'Columbia Fuels', town: 'Whistler', km: 0, coords: [-122.9542154, 50.1379518] },
      { name: 'Co-op', brand: 'Co-op', town: 'Whistler', km: 4, coords: [-122.9930378, 50.0949833] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Squamish', km: 58, coords: [-123.1461654, 49.7051178] },
      { name: 'Co-op', brand: 'Co-op', town: 'Squamish', km: 59, coords: [-123.1516677, 49.7013123] },
      { name: 'Shell', brand: 'Shell', town: 'Squamish', km: 60, coords: [-123.1447752, 49.6995003] },
      { name: 'Esso', brand: 'Esso', town: 'Vancouver', km: 122, coords: [-123.130012, 49.2791956] },
      { name: 'Chevron', brand: 'Chevron', town: 'Vancouver', km: 122, coords: [-123.1182523, 49.2945792] },
      { name: 'False Creek Fuels', brand: 'False Creek Fuels', town: 'Vancouver', km: 122, coords: [-123.1381052, 49.2756631] },
    ],
  },

  cell: {
    note: 'Approximate — based on carrier coverage maps. Download offline maps before the mountain sections.',
    segments: [
      { fromKm: 0, toKm: 59, level: 'good', label: 'Whistler → Squamish', text: 'Reliable along the corridor' },
      { fromKm: 59, toKm: 122, level: 'good', label: 'Squamish → Vancouver', text: 'Reliable along the corridor' },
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
      { level: 'good', title: 'Best to Drive', items: ['June – September on dry pavement'] },
      { level: 'fair', title: 'Drive With Care', items: ['Winter tires or chains are required on most BC highways from 1 October to 30 April; on some highways outside mountain passes the rule ends on 31 March', 'Winter traction is required by law on Hwy 99 north of Horseshoe Bay'] },
      { level: 'nogo', title: "Don't Drive", items: ['A highway closure is posted on DriveBC for your route'] },
    ],
    links: [
      { label: 'DriveBC — highway conditions', href: 'https://drivebc.ca' },
    ],
  },

  hotels: [
    { name: 'Delta Whistler Village Suites', type: 'Hotel', town: 'Whistler', km: 0, coords: [-122.9563223, 50.1166602] },
    { name: 'Pinnacle Hotel Whistler Village', type: 'Hotel', town: 'Whistler', km: 0, coords: [-122.9574306, 50.117445] },
    { name: 'Hearthstone Lodge', type: 'Hotel', town: 'Whistler', km: 0, coords: [-122.956593, 50.1150835] },
    { name: 'Sea to Sky Hotel and Conference Centre', type: 'Hotel', town: 'Squamish', km: 54, coords: [-123.133552, 49.739264] },
    { name: 'Sandman Hotel & Suites Squamish', type: 'Hotel', town: 'Squamish', km: 56, coords: [-123.1496582, 49.7255258] },
    { name: 'Mountain Retreat', type: 'Hotel', town: 'Squamish', km: 57, coords: [-123.1488479, 49.7159113] },
    { name: 'L\' Hermitage', type: 'Hotel', town: 'Vancouver', km: 122, coords: [-123.116967, 49.2805221] },
    { name: 'Moda Hotel', type: 'Hotel', town: 'Vancouver', km: 122, coords: [-123.1204392, 49.2794729] },
    { name: 'Hilton Vancouver Downtown', type: 'Hotel', town: 'Vancouver', km: 122, coords: [-123.116926, 49.2798649] },
  ],

  eats: [
    { name: 'HY\'s Steakhouse and Cocktail Bar', type: 'Restaurant', town: 'Whistler', km: 0, coords: [-122.9572422, 50.1166388] },
    { name: 'Alta Bistro', type: 'Restaurant', town: 'Whistler', km: 0, coords: [-122.95747, 50.117186] },
    { name: 'Steve\'s poke bar', type: 'Restaurant', town: 'Squamish', km: 58, coords: [-123.1490136, 49.7038072] },
    { name: 'Indian Spice', type: 'Restaurant', town: 'Squamish', km: 58, coords: [-123.1505655, 49.7014136] },
    { name: 'Hu Tieu Mom Vietnamese Restaurant', type: 'Restaurant', town: 'Vancouver', km: 122, coords: [-123.1142738, 49.2633955] },
    { name: 'Marulilu Cafe', type: 'Restaurant', town: 'Vancouver', km: 122, coords: [-123.114097, 49.2633589] },
  ],
};

export default WHISTLER_VANCOUVER_EXPLORER;
