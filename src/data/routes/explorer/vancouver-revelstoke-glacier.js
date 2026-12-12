// Данные интерактивной карты маршрута Vancouver → Mount Revelstoke & Glacier.
// Линия маршрута — реальная дорога (OSRM поверх OpenStreetMap). Заправки,
// отели и кафе — реальные объекты из OpenStreetMap (поиск Nominatim,
// декабрь 2026), отобранные в пределах 3,5 км от дороги. Список не
// исчерпывающий: это то, что нанесено на карту, а не все заведения.
// Координаты везде в порядке [долгота, широта], как требует MapLibre.

// Линия маршрута (vancouver-revelstoke-glacier.line.json) грузится отдельно, только когда
// открывается карта: см. lineId и data/routes/lines.js.

export const VANCOUVER_REVELSTOKE_GLACIER_EXPLORER = {
  lineId: 'vancouver-revelstoke-glacier',
  provinceIso: 'CA-BC',
  from: { name: 'Vancouver', coords: [-123.1207, 49.2827] },
  to: { name: 'Rogers Pass', coords: [-117.5212, 51.3013] },
  via: ['Hope', 'Merritt', 'Kamloops', 'Salmon Arm', 'Revelstoke'],

  stops: [
    { name: 'Vancouver', km: 0, coords: [-123.1207, 49.2827] },
    { name: 'Hope', km: 154, coords: [-121.4419, 49.3858] },
    { name: 'Merritt', km: 275, coords: [-120.7938, 50.1113] },
    { name: 'Kamloops', km: 363, coords: [-120.3394, 50.6758] },
    { name: 'Salmon Arm', km: 473, coords: [-119.2791, 50.7005] },
    { name: 'Revelstoke', km: 577, coords: [-118.1957, 50.998] },
    { name: 'Rogers Pass', km: 645, coords: [-117.5212, 51.3013] },
  ],

  numbers: {
    stats: [
      { key: 'distance', label: 'Distance', value: '645', unit: 'km', note: 'Vancouver to Rogers Pass in Glacier National Park' },
      { key: 'time', label: 'Drive Time', value: '~8h30m', unit: '', note: 'Non-stop, without avalanche-control or construction delays' },
      { key: 'road', label: 'Road Type', value: 'Hwy 1 · Hwy 5 · Hwy 1', unit: '', note: 'Paved highway throughout, mountain grades through Rogers Pass' },
    ],
    legs: [
      { from: 'Vancouver', to: 'Hope', km: 154, road: 'Hwy 1', note: 'Hwy 1 up the Fraser Valley' },
      { from: 'Hope', to: 'Merritt', km: 122, road: 'Hwy 5 · Coquihalla', note: 'Hwy 5 · the Coquihalla' },
      { from: 'Merritt', to: 'Kamloops', km: 88, road: 'Hwy 1', note: 'Hwy 5 to Kamloops' },
      { from: 'Kamloops', to: 'Salmon Arm', km: 110, road: 'Hwy 1', note: 'Hwy 1 east along the Shuswap' },
      { from: 'Salmon Arm', to: 'Revelstoke', km: 103, road: 'Hwy 1', note: 'Hwy 1 east to the Columbia River valley' },
      { from: 'Revelstoke', to: 'Rogers Pass', km: 68, road: 'Hwy 1 · steep grade', note: 'Hwy 1 · steep grade into Glacier National Park' },
    ],
  },

  fuel: {
    summary: 'Gas is easy in Vancouver, Hope, Merritt, Kamloops, Salmon Arm, Revelstoke. Fill up in Revelstoke before the climb into Glacier National Park: we found no station mapped between Revelstoke and Rogers Pass. Pins are the stations mapped in OpenStreetMap.',
    // longestGapKm намеренно не указан: выгрузка OpenStreetMap по этому
    // маршруту неполная, и посчитанный по ней разрыв был бы больше реального.
    items: [
      { name: 'Esso', brand: 'Esso', town: 'Vancouver', km: 0, coords: [-123.130012, 49.2791956] },
      { name: 'Shell', brand: 'Shell', town: 'Vancouver', km: 3, coords: [-123.1012239, 49.2694644] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Vancouver', km: 4, coords: [-123.0779668, 49.262655] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Hope', km: 155, coords: [-121.4288285, 49.3753409] },
      { name: 'Centex', brand: 'Centex', town: 'Hope', km: 155, coords: [-121.4251294, 49.3756725] },
      { name: 'Chevron', brand: 'Chevron', town: 'Hope', km: 155, coords: [-121.4301486, 49.375928] },
      { name: 'Super Save', brand: 'Super Save', town: 'Merritt', km: 274, coords: [-120.776696, 50.10902] },
      { name: 'Canco', brand: 'Canco', town: 'Merritt', km: 274, coords: [-120.7816108, 50.1097367] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Merritt', km: 276, coords: [-120.7882294, 50.1115211] },
      { name: 'Esso', brand: 'Esso', town: 'Kamloops', km: 360, coords: [-120.3538444, 50.6695825] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Kamloops', km: 365, coords: [-120.3159903, 50.6737827] },
      { name: 'Shell', brand: 'Shell', town: 'Kamloops', km: 367, coords: [-120.2906942, 50.67549] },
      { name: 'Shell', brand: 'Shell', town: 'Salmon Arm', km: 472, coords: [-119.2972059, 50.6973285] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Salmon Arm', km: 472, coords: [-119.295803, 50.698661] },
      { name: 'Co-op', brand: 'Co-op', town: 'Salmon Arm', km: 473, coords: [-119.2859217, 50.6993215] },
      { name: 'Centex', brand: 'Centex', town: 'Revelstoke', km: 575, coords: [-118.2094469, 51.0080578] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Revelstoke', km: 576, coords: [-118.1975049, 51.0011865] },
      { name: 'Esso', brand: 'Esso', town: 'Revelstoke', km: 576, coords: [-118.2049355, 51.0054472] },
    ],
  },

  cell: {
    note: 'Approximate — based on carrier coverage maps. Download offline maps before Revelstoke.',
    segments: [
      { fromKm: 0, toKm: 276, level: 'good', label: 'Vancouver → Merritt', text: 'Strong through the Fraser Valley; coverage is approximate on the Coquihalla' },
      { fromKm: 276, toKm: 577, level: 'good', label: 'Merritt → Revelstoke', text: 'Reliable along Kamloops and the Shuswap corridor' },
      { fromKm: 577, toKm: 645, level: 'fair', label: 'Revelstoke → Rogers Pass', text: 'Starts dropping on the climb into Glacier National Park' },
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
    { name: 'Hilton Vancouver Downtown', type: 'Hotel', town: 'Vancouver', km: 0, coords: [-123.116926, 49.2798649] },
    { name: 'Sandman Hotel Vancouver City Centre', type: 'Hotel', town: 'Vancouver', km: 1, coords: [-123.1134047, 49.2790272] },
    { name: 'Blu Hotel', type: 'Hotel', town: 'Vancouver', km: 1, coords: [-123.114459, 49.2781605] },
    { name: 'Best Continental Motel', type: 'Hotel', town: 'Hope', km: 152, coords: [-121.4425602, 49.3779326] },
    { name: 'Inn Towne Motel', type: 'Motel', town: 'Hope', km: 153, coords: [-121.4468838, 49.3829529] },
    { name: 'Inntowne Motel', type: 'Motel', town: 'Hope', km: 153, coords: [-121.4469548, 49.3832177] },
    { name: 'Road Runner Motel', type: 'Motel', town: 'Merritt', km: 273, coords: [-120.7712841, 50.1077252] },
    { name: 'Ranchland Villa Motel', type: 'Motel', town: 'Merritt', km: 274, coords: [-120.7802498, 50.1100376] },
    { name: 'Coldwater Hotel', type: 'Hotel', town: 'Merritt', km: 276, coords: [-120.7897114, 50.1105941] },
    { name: 'Lucky Yeung', type: 'Motel', town: 'Kamloops', km: 360, coords: [-120.3538143, 50.6713388] },
    { name: 'Crossroads Inn', type: 'Hotel', town: 'Kamloops', km: 364, coords: [-120.3276193, 50.6746175] },
    { name: 'Parkview Motel', type: 'Motel', town: 'Kamloops', km: 365, coords: [-120.3146309, 50.6734253] },
    { name: 'Hilltop Inn Salmon Arm', type: 'Hotel', town: 'Salmon Arm', km: 474, coords: [-119.2676988, 50.7032242] },
    { name: 'Super 8 by Wyndham Salmon Arm', type: 'Hotel', town: 'Salmon Arm', km: 476, coords: [-119.2512468, 50.7076881] },
    { name: 'Calvan Motel', type: 'Motel', town: 'Salmon Arm', km: 480, coords: [-119.226851, 50.7341449] },
    { name: 'Grizz Hotel', type: 'Hotel', town: 'Revelstoke', km: 577, coords: [-118.1973365, 50.9987574] },
    { name: 'Basecamp Suites Revelstoke', type: 'Hotel', town: 'Revelstoke', km: 577, coords: [-118.1953823, 50.9979161] },
    { name: 'The Explorers Society Hotel', type: 'Hotel', town: 'Revelstoke', km: 577, coords: [-118.1959847, 50.9989802] },
  ],

  eats: [
    { name: 'Menya Raizo', type: 'Restaurant', town: 'Vancouver', km: 3, coords: [-123.1130715, 49.2633439] },
    { name: 'Sushi California', type: 'Restaurant', town: 'Vancouver', km: 3, coords: [-123.1125009, 49.2629908] },
    { name: 'Hope Pizza Place', type: 'Restaurant', town: 'Hope', km: 152, coords: [-121.4431573, 49.377653] },
    { name: 'Kingpin Lounge', type: 'Restaurant', town: 'Hope', km: 154, coords: [-121.4348856, 49.3815417] },
    { name: 'Chloe\'s Diner', type: 'Restaurant', town: 'Merritt', km: 273, coords: [-120.7723564, 50.1079368] },
    { name: 'Grand Pub & Grill Ltd', type: 'Restaurant', town: 'Merritt', km: 274, coords: [-120.7865807, 50.1111807] },
    { name: 'Krob Krua Thai', type: 'Restaurant', town: 'Kamloops', km: 364, coords: [-120.3347215, 50.6750842] },
    { name: 'Jacob’s Noodle & Cutlet', type: 'Restaurant', town: 'Kamloops', km: 364, coords: [-120.332187, 50.675309] },
    { name: 'Jade Buffet', type: 'Restaurant', town: 'Salmon Arm', km: 473, coords: [-119.2833532, 50.7000525] },
    { name: 'Wings', type: 'Restaurant', town: 'Salmon Arm', km: 473, coords: [-119.2853711, 50.7000384] },
    { name: 'Padrinos Pizzaria', type: 'Restaurant', town: 'Revelstoke', km: 577, coords: [-118.1962479, 50.9994835] },
    { name: 'Frisby Ridge Sushi', type: 'Restaurant', town: 'Revelstoke', km: 577, coords: [-118.196485, 50.9993252] },
  ],
};

export default VANCOUVER_REVELSTOKE_GLACIER_EXPLORER;
