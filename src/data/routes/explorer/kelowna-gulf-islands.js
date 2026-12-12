// Данные интерактивной карты маршрута Kelowna → the Gulf Islands.
// Линия маршрута — реальная дорога (OSRM поверх OpenStreetMap; паромные отрезки
// входят в линию и в расстояние). Заправки, отели и кафе — реальные объекты из
// OpenStreetMap (поиск Nominatim, декабрь 2026), отобранные в пределах 3,5 км
// от дороги. Список не исчерпывающий: это то, что нанесено на карту.
// Координаты везде в порядке [долгота, широта], как требует MapLibre.

// Линия маршрута (kelowna-gulf-islands.line.json) грузится отдельно, только когда
// открывается карта: см. lineId и data/routes/lines.js.

export const KELOWNA_GULF_ISLANDS_EXPLORER = {
  lineId: 'kelowna-gulf-islands',
  provinceIso: 'CA-BC',
  from: { name: 'Kelowna', coords: [-119.496, 49.888] },
  to: { name: 'Tsawwassen ferry terminal', coords: [-123.1317, 49.0057] },
  via: ['Merritt', 'Hope', 'Vancouver'],

  stops: [
    { name: 'Kelowna', km: 0, coords: [-119.496, 49.888] },
    { name: 'Merritt', km: 128, coords: [-120.7938, 50.1113] },
    { name: 'Hope', km: 250, coords: [-121.4419, 49.3858] },
    { name: 'Vancouver', km: 403, coords: [-123.1207, 49.2827] },
    { name: 'Tsawwassen ferry terminal', km: 440, coords: [-123.1317, 49.0057] },
  ],

  numbers: {
    stats: [
      { key: 'distance', label: 'Distance', value: '440', unit: 'km', note: 'Kelowna to Tsawwassen ferry terminal' },
      { key: 'time', label: 'Drive Time', value: '~5h52', unit: '', note: 'Non-stop, without closures or construction delays' },
      { key: 'road', label: 'Road Type', value: 'Hwy 97 and 97A', unit: '', note: 'Hwy 97 and 97A · Hwy 5' },
    ],
    legs: [
      { from: 'Kelowna', to: 'Merritt', km: 128, road: 'Hwy 97 / 97A', note: 'Kelowna to Merritt' },
      { from: 'Merritt', to: 'Hope', km: 122, road: 'Hwy 5 · Coquihalla', note: 'Merritt to Hope' },
      { from: 'Hope', to: 'Vancouver', km: 153, road: 'Hwy 1', note: 'Hope to Vancouver' },
      { from: 'Vancouver', to: 'Tsawwassen ferry terminal', km: 36, road: 'Hwy 1', note: 'Vancouver to Tsawwassen ferry terminal' },
    ],
  },

  fuel: {
    summary: 'Gas is easy in Kelowna, Merritt, Hope, Vancouver. Pins are the stations mapped in OpenStreetMap.',
    // longestGapKm намеренно не указан: выгрузка OpenStreetMap по этому
    // маршруту неполная, и посчитанный по ней разрыв был бы больше реального.
    items: [
      { name: 'Shell', brand: 'Shell', town: 'Kelowna', km: 0, coords: [-119.4892724, 49.8839384] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Kelowna', km: 0, coords: [-119.4878687, 49.8832319] },
      { name: 'Chevron', brand: 'Chevron', town: 'Kelowna', km: 1, coords: [-119.4953074, 49.8832077] },
      { name: 'Super Save', brand: 'Super Save', town: 'Merritt', km: 126, coords: [-120.776696, 50.10902] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Merritt', km: 129, coords: [-120.7882294, 50.1115211] },
      { name: 'Canco', brand: 'Canco', town: 'Merritt', km: 129, coords: [-120.7816108, 50.1097367] },
      { name: 'Husky', brand: 'Husky', town: 'Hope', km: 248, coords: [-121.4370549, 49.3752994] },
      { name: 'Chevron', brand: 'Chevron', town: 'Hope', km: 251, coords: [-121.4426367, 49.3775546] },
      { name: 'Flying J', brand: 'Flying J', town: 'Hope', km: 255, coords: [-121.4831889, 49.3654449] },
      { name: 'Chevron', brand: 'Chevron', town: 'Vancouver', km: 405, coords: [-123.1453059, 49.2686468] },
      { name: 'Shell', brand: 'Shell', town: 'Vancouver', km: 409, coords: [-123.139966, 49.234691] },
      { name: 'Esso', brand: 'Esso', town: 'Vancouver', km: 409, coords: [-123.1392, 49.2339074] },
    ],
  },

  cell: {
    note: 'Approximate — based on carrier coverage maps. Download offline maps before the mountain sections.',
    segments: [
      { fromKm: 0, toKm: 128, level: 'good', label: 'Kelowna → Merritt', text: 'Reliable along the corridor' },
      { fromKm: 128, toKm: 250, level: 'fair', label: 'Merritt → Hope', text: 'Coverage is approximate on the Coquihalla' },
      { fromKm: 250, toKm: 403, level: 'good', label: 'Hope → Vancouver', text: 'Reliable along the corridor' },
      { fromKm: 403, toKm: 440, level: 'good', label: 'Vancouver → Tsawwassen ferry terminal', text: 'Reliable along the corridor' },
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
    { name: 'The Royal Anne Hotel', type: 'Hotel', town: 'Kelowna', km: 0, coords: [-119.4958121, 49.8866234] },
    { name: 'Hotel Zedd Kelowna', type: 'Hotel', town: 'Kelowna', km: 1, coords: [-119.499124, 49.8848286] },
    { name: 'Prestige Inn Kelowna', type: 'Hotel', town: 'Kelowna', km: 1, coords: [-119.4985952, 49.883928] },
    { name: 'Road Runner Motel', type: 'Motel', town: 'Merritt', km: 126, coords: [-120.7712841, 50.1077252] },
    { name: 'Merritt Lodge Motel', type: 'Motel', town: 'Merritt', km: 126, coords: [-120.7718496, 50.1078757] },
    { name: 'Ranchland Villa Motel', type: 'Motel', town: 'Merritt', km: 127, coords: [-120.7802498, 50.1100376] },
    { name: 'Inn the Mountains', type: 'Motel', town: 'Hope', km: 248, coords: [-121.4422625, 49.3797772] },
    { name: 'Mount Hope Motel', type: 'Motel', town: 'Hope', km: 248, coords: [-121.4368978, 49.3747672] },
    { name: 'Inn Towne Motel', type: 'Motel', town: 'Hope', km: 250, coords: [-121.4468838, 49.3829529] },
    { name: 'Ambassador Hotel', type: 'Hotel', town: 'Vancouver', km: 404, coords: [-123.1262123, 49.2767389] },
    { name: 'Best Western Premier Chateau Granville Hotel & Suites & Conference Centre', type: 'Hotel', town: 'Vancouver', km: 404, coords: [-123.1247284, 49.2776626] },
    { name: 'Hotel Belmont Vancouver', type: 'Hotel', town: 'Vancouver', km: 404, coords: [-123.1227879, 49.2789156] },
  ],

  eats: [
    { name: 'Fresh Healthy Cafe', type: 'Restaurant', town: 'Kelowna', km: 1, coords: [-119.4975882, 49.8861699] },
    { name: 'Ginza Japanese Restaurant', type: 'Restaurant', town: 'Kelowna', km: 1, coords: [-119.4975017, 49.886171] },
    { name: 'Grand Pub & Grill Ltd', type: 'Restaurant', town: 'Merritt', km: 129, coords: [-120.7865807, 50.1111807] },
    { name: 'Mongos Mongolian Grill', type: 'Restaurant', town: 'Merritt', km: 129, coords: [-120.7863033, 50.1109615] },
    { name: 'Kimchi Restaurant', type: 'Restaurant', town: 'Hope', km: 249, coords: [-121.4345123, 49.3818816] },
    { name: 'Hope Pizza Place', type: 'Restaurant', town: 'Hope', km: 251, coords: [-121.4431573, 49.377653] },
    { name: 'Menya Raizo', type: 'Restaurant', town: 'Vancouver', km: 401, coords: [-123.1130715, 49.2633439] },
    { name: 'Sushi California', type: 'Restaurant', town: 'Vancouver', km: 401, coords: [-123.1125009, 49.2629908] },
  ],
};

export default KELOWNA_GULF_ISLANDS_EXPLORER;
