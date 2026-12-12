// Данные интерактивной карты маршрута Kamloops → Mount Revelstoke & Glacier.
// Линия маршрута — реальная дорога (OSRM поверх OpenStreetMap). Заправки,
// отели и кафе — реальные объекты из OpenStreetMap (поиск Nominatim,
// декабрь 2026), отобранные в пределах 3,5 км от дороги. Список не
// исчерпывающий: это то, что нанесено на карту, а не все заведения.
// Координаты везде в порядке [долгота, широта], как требует MapLibre.

// Линия маршрута (kamloops-revelstoke-glacier.line.json) грузится отдельно, только когда
// открывается карта: см. lineId и data/routes/lines.js.

export const KAMLOOPS_REVELSTOKE_GLACIER_EXPLORER = {
  lineId: 'kamloops-revelstoke-glacier',
  provinceIso: 'CA-BC',
  from: { name: 'Kamloops', coords: [-120.3394, 50.6758] },
  to: { name: 'Rogers Pass', coords: [-117.5212, 51.3013] },
  via: ['Salmon Arm', 'Craigellachie', 'Revelstoke'],

  stops: [
    { name: 'Kamloops', km: 0, coords: [-120.3394, 50.6758] },
    { name: 'Salmon Arm', km: 110, coords: [-119.2791, 50.7005] },
    { name: 'Craigellachie', km: 166, coords: [-118.724, 50.9752] },
    { name: 'Revelstoke', km: 214, coords: [-118.1957, 50.998] },
    { name: 'Rogers Pass', km: 282, coords: [-117.5212, 51.3013] },
  ],

  numbers: {
    stats: [
      { key: 'distance', label: 'Distance', value: '282', unit: 'km', note: 'Kamloops to Rogers Pass in Glacier National Park' },
      { key: 'time', label: 'Drive Time', value: '~3h50m', unit: '', note: 'Non-stop, without avalanche-control or construction delays' },
      { key: 'road', label: 'Road Type', value: 'Hwy 1', unit: '', note: 'Paved highway throughout, mountain grades through Rogers Pass' },
    ],
    legs: [
      { from: 'Kamloops', to: 'Salmon Arm', km: 110, road: 'Hwy 1', note: 'Hwy 1 east along the Shuswap' },
      { from: 'Salmon Arm', to: 'Craigellachie', km: 56, road: 'Hwy 1', note: 'Hwy 1 · Shuswap to the Eagle Pass side' },
      { from: 'Craigellachie', to: 'Revelstoke', km: 47, road: 'Hwy 1', note: 'Hwy 1 · Craigellachie to the Columbia River valley' },
      { from: 'Revelstoke', to: 'Rogers Pass', km: 68, road: 'Hwy 1 · steep grade', note: 'Hwy 1 · steep grade into Glacier National Park' },
    ],
  },

  fuel: {
    summary: 'Gas is easy in Kamloops, Salmon Arm, Revelstoke. Fill up in Revelstoke before the climb into Glacier National Park: we found no station mapped between Revelstoke and Rogers Pass. Pins are the stations mapped in OpenStreetMap.',
    // longestGapKm намеренно не указан: выгрузка OpenStreetMap по этому
    // маршруту неполная, и посчитанный по ней разрыв был бы больше реального.
    items: [
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Kamloops', km: 2, coords: [-120.3159903, 50.6737827] },
      { name: 'Shell', brand: 'Shell', town: 'Kamloops', km: 4, coords: [-120.2906942, 50.67549] },
      { name: 'Chevron', brand: 'Chevron', town: 'Kamloops', km: 4, coords: [-120.2839784, 50.6778385] },
      { name: 'Shell', brand: 'Shell', town: 'Salmon Arm', km: 109, coords: [-119.2972059, 50.6973285] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Salmon Arm', km: 109, coords: [-119.295803, 50.698661] },
      { name: 'Co-op', brand: 'Co-op', town: 'Salmon Arm', km: 110, coords: [-119.2859217, 50.6993215] },
      { name: 'Centex', brand: 'Centex', town: 'Revelstoke', km: 212, coords: [-118.2094469, 51.0080578] },
      { name: 'Esso', brand: 'Esso', town: 'Revelstoke', km: 212, coords: [-118.2049355, 51.0054472] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Revelstoke', km: 213, coords: [-118.1975049, 51.0011865] },
    ],
  },

  cell: {
    note: 'Approximate — based on carrier coverage maps. Download offline maps before Revelstoke.',
    segments: [
      { fromKm: 0, toKm: 214, level: 'good', label: 'Kamloops → Revelstoke', text: 'Reliable along the corridor' },
      { fromKm: 214, toKm: 282, level: 'fair', label: 'Revelstoke → Rogers Pass', text: 'Starts dropping on the climb into Glacier National Park' },
    ],
  },

  weather: {
    intro: 'Rogers Pass is one of the most avalanche-controlled stretches of highway in Canada: Parks Canada counts 135 avalanche paths in 43 km of the Trans-Canada here. Plan around closures, not around the map.',
    months: [
      { m: 'Jan', level: 'caution' }, { m: 'Feb', level: 'caution' }, { m: 'Mar', level: 'caution' },
      { m: 'Apr', level: 'fair' }, { m: 'May', level: 'fair' }, { m: 'Jun', level: 'good' },
      { m: 'Jul', level: 'good' }, { m: 'Aug', level: 'good' }, { m: 'Sep', level: 'good' },
      { m: 'Oct', level: 'fair' }, { m: 'Nov', level: 'caution' }, { m: 'Dec', level: 'caution' },
    ],
    levels: [
      {
        level: 'good',
        title: 'Best to Drive',
        items: [
          'June – September on dry pavement',
          'Fill up in Revelstoke before the climb into Glacier National Park',
          'Mount Revelstoke’s Meadows in the Sky Parkway: the lower road opens from late May, the summit area from about mid-July to mid-October (Parks Canada)',
        ],
      },
      {
        level: 'fair',
        title: 'Drive With Care',
        items: [
          'Winter tires or chains are required on BC highways, including Hwy 1, from 1 October to 30 April',
          'Many visitor facilities in Glacier National Park are closed from October to May because of snow and avalanche risk',
          'Do not stop below avalanche paths: those sections of Hwy 1 are marked no stopping',
        ],
      },
      {
        level: 'nogo',
        title: "Don't Drive",
        items: [
          'Avalanche control is under way: closures can last 2 to 8 hours or longer',
          'A highway closure is posted on DriveBC for the Trans-Canada through Glacier National Park',
          'Heavy snow with a Parks Canada or DriveBC warning for Rogers Pass',
        ],
      },
    ],
    links: [
      { label: 'DriveBC — highway conditions', href: 'https://drivebc.ca' },
      { label: 'Parks Canada — Glacier National Park', href: 'https://parks.canada.ca/pn-np/bc/glacier' },
      { label: 'Parks Canada — Mount Revelstoke National Park', href: 'https://parks.canada.ca/pn-np/bc/revelstoke' },
    ],
  },

  hotels: [
    { name: 'Crossroads Inn', type: 'Hotel', town: 'Kamloops', km: 1, coords: [-120.3276193, 50.6746175] },
    { name: 'Parkview Motel', type: 'Motel', town: 'Kamloops', km: 2, coords: [-120.3146309, 50.6734253] },
    { name: 'Rider\'s Motor Inn', type: 'Motel', town: 'Kamloops', km: 4, coords: [-120.2883099, 50.676817] },
    { name: 'Hilltop Inn Salmon Arm', type: 'Hotel', town: 'Salmon Arm', km: 111, coords: [-119.2676988, 50.7032242] },
    { name: 'Super 8 by Wyndham Salmon Arm', type: 'Hotel', town: 'Salmon Arm', km: 113, coords: [-119.2512468, 50.7076881] },
    { name: 'Calvan Motel', type: 'Motel', town: 'Salmon Arm', km: 117, coords: [-119.226851, 50.7341449] },
    { name: 'Grizz Hotel', type: 'Hotel', town: 'Revelstoke', km: 214, coords: [-118.1973365, 50.9987574] },
    { name: 'Basecamp Suites Revelstoke', type: 'Hotel', town: 'Revelstoke', km: 214, coords: [-118.1953823, 50.9979161] },
    { name: 'The Explorers Society Hotel', type: 'Hotel', town: 'Revelstoke', km: 214, coords: [-118.1959847, 50.9989802] },
  ],

  eats: [
    { name: 'Krob Krua Thai', type: 'Restaurant', town: 'Kamloops', km: 0, coords: [-120.3347215, 50.6750842] },
    { name: 'Jacob’s Noodle & Cutlet', type: 'Restaurant', town: 'Kamloops', km: 1, coords: [-120.332187, 50.675309] },
    { name: 'Jade Buffet', type: 'Restaurant', town: 'Salmon Arm', km: 110, coords: [-119.2833532, 50.7000525] },
    { name: 'Wings', type: 'Restaurant', town: 'Salmon Arm', km: 110, coords: [-119.2853711, 50.7000384] },
    { name: 'Padrinos Pizzaria', type: 'Restaurant', town: 'Revelstoke', km: 213, coords: [-118.1962479, 50.9994835] },
    { name: 'Frisby Ridge Sushi', type: 'Restaurant', town: 'Revelstoke', km: 214, coords: [-118.196485, 50.9993252] },
  ],
};

export default KAMLOOPS_REVELSTOKE_GLACIER_EXPLORER;
