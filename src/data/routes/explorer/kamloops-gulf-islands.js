// Данные интерактивной карты маршрута Kamloops → the Gulf Islands.
// Линия маршрута — реальная дорога (OSRM поверх OpenStreetMap; паромные отрезки
// входят в линию и в расстояние). Заправки, отели и кафе — реальные объекты из
// OpenStreetMap (поиск Nominatim, декабрь 2026), отобранные в пределах 3,5 км
// от дороги. Список не исчерпывающий: это то, что нанесено на карту.
// Координаты везде в порядке [долгота, широта], как требует MapLibre.

// Линия маршрута (kamloops-gulf-islands.line.json) грузится отдельно, только когда
// открывается карта: см. lineId и data/routes/lines.js.

export const KAMLOOPS_GULF_ISLANDS_EXPLORER = {
  lineId: 'kamloops-gulf-islands',
  provinceIso: 'CA-BC',
  from: { name: 'Kamloops', coords: [-120.3394, 50.6758] },
  to: { name: 'Tsawwassen ferry terminal', coords: [-123.1317, 49.0057] },
  via: ['Merritt', 'Hope', 'Vancouver'],

  stops: [
    { name: 'Kamloops', km: 0, coords: [-120.3394, 50.6758] },
    { name: 'Merritt', km: 86, coords: [-120.7938, 50.1113] },
    { name: 'Hope', km: 208, coords: [-121.4419, 49.3858] },
    { name: 'Vancouver', km: 362, coords: [-123.1207, 49.2827] },
    { name: 'Tsawwassen ferry terminal', km: 398, coords: [-123.1317, 49.0057] },
  ],

  numbers: {
    stats: [
      { key: 'distance', label: 'Distance', value: '398', unit: 'km', note: 'Kamloops to Tsawwassen ferry terminal' },
      { key: 'time', label: 'Drive Time', value: '~5h15', unit: '', note: 'Non-stop, without closures or construction delays' },
      { key: 'road', label: 'Road Type', value: 'Hwy 5', unit: '', note: 'Hwy 5 · Hwy 1' },
    ],
    legs: [
      { from: 'Kamloops', to: 'Merritt', km: 86, road: 'Hwy 1', note: 'Kamloops to Merritt' },
      { from: 'Merritt', to: 'Hope', km: 122, road: 'Hwy 5 · Coquihalla', note: 'Merritt to Hope' },
      { from: 'Hope', to: 'Vancouver', km: 153, road: 'Hwy 1', note: 'Hope to Vancouver' },
      { from: 'Vancouver', to: 'Tsawwassen ferry terminal', km: 36, road: 'Hwy 1', note: 'Vancouver to Tsawwassen ferry terminal' },
    ],
  },

  fuel: {
    summary: 'Gas is easy in Kamloops, Merritt, Hope, Vancouver. Pins are the stations mapped in OpenStreetMap.',
    // longestGapKm намеренно не указан: выгрузка OpenStreetMap по этому
    // маршруту неполная, и посчитанный по ней разрыв был бы больше реального.
    items: [
      { name: 'Esso', brand: 'Esso', town: 'Kamloops', km: 2, coords: [-120.3538444, 50.6695825] },
      { name: 'Mobil', brand: 'Mobil', town: 'Kamloops', km: 2, coords: [-120.355905, 50.6675025] },
      { name: 'Petro Canada Truck Stop', brand: 'Petro Canada Truck Stop', town: 'Kamloops', km: 7, coords: [-120.3978142, 50.6595702] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Merritt', km: 86, coords: [-120.7882294, 50.1115211] },
      { name: 'Super Save', brand: 'Super Save', town: 'Merritt', km: 88, coords: [-120.776696, 50.10902] },
      { name: 'Canco', brand: 'Canco', town: 'Merritt', km: 88, coords: [-120.7816108, 50.1097367] },
      { name: 'Husky', brand: 'Husky', town: 'Hope', km: 206, coords: [-121.4370549, 49.3752994] },
      { name: 'Chevron', brand: 'Chevron', town: 'Hope', km: 210, coords: [-121.4426367, 49.3775546] },
      { name: 'Flying J', brand: 'Flying J', town: 'Hope', km: 213, coords: [-121.4831889, 49.3654449] },
      { name: 'Chevron', brand: 'Chevron', town: 'Vancouver', km: 364, coords: [-123.1453059, 49.2686468] },
      { name: 'Shell', brand: 'Shell', town: 'Vancouver', km: 368, coords: [-123.139966, 49.234691] },
      { name: 'Esso', brand: 'Esso', town: 'Vancouver', km: 368, coords: [-123.1392, 49.2339074] },
    ],
  },

  cell: {
    note: 'Approximate — based on carrier coverage maps. Download offline maps before the mountain sections.',
    segments: [
      { fromKm: 0, toKm: 86, level: 'good', label: 'Kamloops → Merritt', text: 'Reliable along the corridor' },
      { fromKm: 86, toKm: 208, level: 'fair', label: 'Merritt → Hope', text: 'Coverage is approximate on the Coquihalla' },
      { fromKm: 208, toKm: 362, level: 'good', label: 'Hope → Vancouver', text: 'Reliable along the corridor' },
      { fromKm: 362, toKm: 398, level: 'good', label: 'Vancouver → Tsawwassen ferry terminal', text: 'Reliable along the corridor' },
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
      { level: 'fair', title: 'Drive With Care', items: ['Winter tires or chains are required on most BC highways from 1 October to 30 April; on some highways outside mountain passes the rule ends on 31 March', 'The Coquihalla (Hwy 5) can close in severe storms'] },
      { level: 'nogo', title: "Don't Drive", items: ['A highway closure is posted on DriveBC for your route'] },
    ],
    links: [
      { label: 'DriveBC — highway conditions', href: 'https://drivebc.ca' },
      { label: 'BC Ferries — current conditions', href: 'https://www.bcferries.com/current-conditions/departures' },
      { label: 'Parks Canada — Gulf Islands National Park Reserve', href: 'https://parks.canada.ca/pn-np/bc/gulf' },
    ],
  },

  hotels: [
    { name: 'Grandview Motel', type: 'Motel', town: 'Kamloops', km: 1, coords: [-120.3510861, 50.6740414] },
    { name: 'Lucky Yeung', type: 'Motel', town: 'Kamloops', km: 2, coords: [-120.3538143, 50.6713388] },
    { name: 'Best Western', type: 'Hotel', town: 'Kamloops', km: 2, coords: [-120.3549747, 50.6718398] },
    { name: 'Coldwater Hotel', type: 'Hotel', town: 'Merritt', km: 86, coords: [-120.7897114, 50.1105941] },
    { name: 'Road Runner Motel', type: 'Motel', town: 'Merritt', km: 88, coords: [-120.7712841, 50.1077252] },
    { name: 'Merritt Lodge Motel', type: 'Motel', town: 'Merritt', km: 88, coords: [-120.7718496, 50.1078757] },
    { name: 'Mount Hope Motel', type: 'Motel', town: 'Hope', km: 206, coords: [-121.4368978, 49.3747672] },
    { name: 'Inn the Mountains', type: 'Motel', town: 'Hope', km: 207, coords: [-121.4422625, 49.3797772] },
    { name: 'Inn Towne Motel', type: 'Motel', town: 'Hope', km: 209, coords: [-121.4468838, 49.3829529] },
    { name: 'Ambassador Hotel', type: 'Hotel', town: 'Vancouver', km: 362, coords: [-123.1262123, 49.2767389] },
    { name: 'Best Western Premier Chateau Granville Hotel & Suites & Conference Centre', type: 'Hotel', town: 'Vancouver', km: 362, coords: [-123.1247284, 49.2776626] },
    { name: 'Hotel Belmont Vancouver', type: 'Hotel', town: 'Vancouver', km: 362, coords: [-123.1227879, 49.2789156] },
  ],

  eats: [
    { name: 'Brownstone', type: 'Restaurant', town: 'Kamloops', km: 0, coords: [-120.3387048, 50.6764305] },
    { name: 'Peter\'s Pasta', type: 'Restaurant', town: 'Kamloops', km: 0, coords: [-120.3375581, 50.6758447] },
    { name: 'Grand Pub & Grill Ltd', type: 'Restaurant', town: 'Merritt', km: 87, coords: [-120.7865807, 50.1111807] },
    { name: 'Mongos Mongolian Grill', type: 'Restaurant', town: 'Merritt', km: 87, coords: [-120.7863033, 50.1109615] },
    { name: 'Kimchi Restaurant', type: 'Restaurant', town: 'Hope', km: 208, coords: [-121.4345123, 49.3818816] },
    { name: 'Hope Pizza Place', type: 'Restaurant', town: 'Hope', km: 210, coords: [-121.4431573, 49.377653] },
    { name: 'Menya Raizo', type: 'Restaurant', town: 'Vancouver', km: 359, coords: [-123.1130715, 49.2633439] },
    { name: 'Sushi California', type: 'Restaurant', town: 'Vancouver', km: 359, coords: [-123.1125009, 49.2629908] },
  ],
};

export default KAMLOOPS_GULF_ISLANDS_EXPLORER;
