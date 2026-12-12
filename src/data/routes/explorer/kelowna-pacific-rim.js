// Данные интерактивной карты маршрута Kelowna → Pacific Rim.
// Линия маршрута — реальная дорога (OSRM поверх OpenStreetMap; паромные отрезки
// входят в линию и в расстояние). Заправки, отели и кафе — реальные объекты из
// OpenStreetMap (поиск Nominatim, декабрь 2026), отобранные в пределах 3,5 км
// от дороги. Список не исчерпывающий: это то, что нанесено на карту.
// Координаты везде в порядке [долгота, широта], как требует MapLibre.

// Линия маршрута (kelowna-pacific-rim.line.json) грузится отдельно, только когда
// открывается карта: см. lineId и data/routes/lines.js.

export const KELOWNA_PACIFIC_RIM_EXPLORER = {
  lineId: 'kelowna-pacific-rim',
  provinceIso: 'CA-BC',
  from: { name: 'Kelowna', coords: [-119.496, 49.888] },
  to: { name: 'Tofino', coords: [-125.9065, 49.153] },
  via: ['Merritt', 'Hope', 'Vancouver', 'Horseshoe Bay ferry terminal', 'Departure Bay ferry terminal', 'Nanaimo', 'Parksville', 'Port Alberni'],

  stops: [
    { name: 'Kelowna', km: 0, coords: [-119.496, 49.888] },
    { name: 'Merritt', km: 128, coords: [-120.7938, 50.1113] },
    { name: 'Hope', km: 250, coords: [-121.4419, 49.3858] },
    { name: 'Vancouver', km: 403, coords: [-123.1207, 49.2827] },
    { name: 'Horseshoe Bay ferry terminal', km: 425, coords: [-123.27351, 49.37366] },
    { name: 'Departure Bay ferry terminal', km: 580, coords: [-123.95566, 49.19332] },
    { name: 'Nanaimo', km: 584, coords: [-123.94, 49.1659] },
    { name: 'Parksville', km: 622, coords: [-124.315, 49.3191] },
    { name: 'Port Alberni', km: 674, coords: [-124.8055, 49.2339] },
    { name: 'Tofino', km: 801, coords: [-125.9065, 49.153] },
  ],

  numbers: {
    stats: [
      { key: 'distance', label: 'Distance', value: '801', unit: 'km', note: 'Kelowna to Tofino, including the ferry crossing' },
      { key: 'time', label: 'Drive Time', value: '~13h20', unit: '', note: 'Non-stop, ferry crossing included but not waiting time' },
      { key: 'road', label: 'Road Type', value: 'Hwy 97 and 97A', unit: '', note: 'Hwy 97 and 97A · Hwy 5 · Hwy 4' },
    ],
    legs: [
      { from: 'Kelowna', to: 'Merritt', km: 128, road: 'Hwy 97 / 97A', note: 'Kelowna to Merritt' },
      { from: 'Merritt', to: 'Hope', km: 122, road: 'Hwy 5 · Coquihalla', note: 'Merritt to Hope' },
      { from: 'Hope', to: 'Vancouver', km: 153, road: 'Hwy 1', note: 'Hope to Vancouver' },
      { from: 'Vancouver', to: 'Horseshoe Bay ferry terminal', km: 21, road: 'Hwy 1', note: 'Vancouver to Horseshoe Bay ferry terminal' },
      { from: 'Horseshoe Bay ferry terminal', to: 'Departure Bay ferry terminal', km: 155, road: 'BC Ferries', note: 'Ferry crossing, about 1h 40' },
      { from: 'Departure Bay ferry terminal', to: 'Nanaimo', km: 4, road: 'Hwy 1', note: 'Departure Bay ferry terminal to Nanaimo' },
      { from: 'Nanaimo', to: 'Parksville', km: 38, road: 'Hwy 1', note: 'Nanaimo to Parksville' },
      { from: 'Parksville', to: 'Port Alberni', km: 52, road: 'Hwy 1', note: 'Parksville to Port Alberni' },
      { from: 'Port Alberni', to: 'Tofino', km: 127, road: 'Hwy 4', note: 'Port Alberni to Tofino' },
    ],
  },

  fuel: {
    summary: 'Gas is easy in Kelowna, Merritt, Hope, Vancouver, Nanaimo, Parksville, Port Alberni, Tofino. Fill up in Port Alberni before the run across the island. Pins are the stations mapped in OpenStreetMap.',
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
      { name: 'Esso', brand: 'Esso', town: 'Vancouver', km: 446, coords: [-123.130012, 49.2791956] },
      { name: 'Chevron', brand: 'Chevron', town: 'Vancouver', km: 448, coords: [-123.1453059, 49.2686468] },
      { name: 'Shell', brand: 'Shell', town: 'Vancouver', km: 451, coords: [-123.139966, 49.234691] },
      { name: 'Shell', brand: 'Shell', town: 'Nanaimo', km: 576, coords: [-123.933766, 49.1581279] },
      { name: 'Co-op', brand: 'Co-op', town: 'Nanaimo', km: 576, coords: [-123.934731, 49.1633133] },
      { name: 'Chevron', brand: 'Chevron', town: 'Nanaimo', km: 577, coords: [-123.938929, 49.1670186] },
      { name: 'Chevron', brand: 'Chevron', town: 'Parksville', km: 622, coords: [-124.3132032, 49.32073] },
      { name: 'Co-op', brand: 'Co-op', town: 'Parksville', km: 622, coords: [-124.307464, 49.3200992] },
      { name: 'Shell', brand: 'Shell', town: 'Parksville', km: 622, coords: [-124.301848, 49.3187862] },
      { name: 'Mobil', brand: 'Mobil', town: 'Port Alberni', km: 669, coords: [-124.7847848, 49.266509] },
      { name: 'Esso', brand: 'Esso', town: 'Port Alberni', km: 670, coords: [-124.7938997, 49.2646226] },
      { name: 'Chevron', brand: 'Chevron', town: 'Port Alberni', km: 671, coords: [-124.8095315, 49.2593938] },
      { name: 'Co-op', brand: 'Co-op', town: 'Tofino', km: 799, coords: [-125.891621, 49.1450191] },
      { name: 'Gas N Go', brand: 'Gas N Go', town: 'Tofino', km: 799, coords: [-125.890509, 49.142013] },
    ],
  },

  cell: {
    note: 'Approximate — based on carrier coverage maps. Download offline maps before the mountain sections.',
    segments: [
      { fromKm: 0, toKm: 128, level: 'good', label: 'Kelowna → Merritt', text: 'Reliable along the corridor' },
      { fromKm: 128, toKm: 250, level: 'fair', label: 'Merritt → Hope', text: 'Coverage is approximate on the Coquihalla' },
      { fromKm: 250, toKm: 403, level: 'good', label: 'Hope → Vancouver', text: 'Reliable along the corridor' },
      { fromKm: 403, toKm: 425, level: 'good', label: 'Vancouver → Horseshoe Bay ferry terminal', text: 'Reliable along the corridor' },
      { fromKm: 425, toKm: 580, level: 'poor', label: 'Horseshoe Bay ferry terminal → Departure Bay ferry terminal', text: 'Weak to none mid-crossing' },
      { fromKm: 580, toKm: 584, level: 'good', label: 'Departure Bay ferry terminal → Nanaimo', text: 'Reliable along the corridor' },
      { fromKm: 584, toKm: 622, level: 'good', label: 'Nanaimo → Parksville', text: 'Reliable along the corridor' },
      { fromKm: 622, toKm: 674, level: 'good', label: 'Parksville → Port Alberni', text: 'Reliable along the corridor' },
      { fromKm: 674, toKm: 801, level: 'fair', label: 'Port Alberni → Tofino', text: 'Coverage is approximate across the island' },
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
      { level: 'good', title: 'Best to Drive', items: ['June – September on dry pavement', 'Reserve the ferry ahead in summer and arrive early', 'Start early: Parks Canada says Hwy 4 is very busy in summer'] },
      { level: 'fair', title: 'Drive With Care', items: ['Winter tires or chains are required on most BC highways from 1 October to 30 April; on some highways outside mountain passes the rule ends on 31 March', 'The Coquihalla (Hwy 5) can close in severe storms', 'Weather can disrupt BC Ferries sailings, so check the BC Ferries site before you leave'] },
      { level: 'nogo', title: "Don't Drive", items: ['A highway closure is posted on DriveBC for your route', 'BC Ferries has cancelled your sailing for weather and you have no alternative booked'] },
    ],
    links: [
      { label: 'DriveBC — highway conditions', href: 'https://drivebc.ca' },
      { label: 'BC Ferries — current conditions', href: 'https://www.bcferries.com/current-conditions/departures' },
      { label: 'Parks Canada — Pacific Rim National Park Reserve', href: 'https://parks.canada.ca/pn-np/bc/pacificrim' },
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
    { name: 'Sandman Hotel Vancouver City Centre', type: 'Hotel', town: 'Vancouver', km: 402, coords: [-123.1134047, 49.2790272] },
    { name: 'Ambassador Hotel', type: 'Hotel', town: 'Vancouver', km: 446, coords: [-123.1262123, 49.2767389] },
    { name: 'Best Western Premier Chateau Granville Hotel & Suites & Conference Centre', type: 'Hotel', town: 'Vancouver', km: 446, coords: [-123.1247284, 49.2776626] },
    { name: 'Diplomat Motel', type: 'Motel', town: 'Nanaimo', km: 575, coords: [-123.9335353, 49.1558139] },
    { name: 'Harbour Light Motel', type: 'Motel', town: 'Nanaimo', km: 576, coords: [-123.9346, 49.1577075] },
    { name: 'The Buccaneer Inn', type: 'Motel', town: 'Nanaimo', km: 579, coords: [-123.947974, 49.185862] },
    { name: 'Arbutus Grove Motel', type: 'Motel', town: 'Parksville', km: 616, coords: [-124.2609507, 49.3062243] },
    { name: 'The Beach Club Resort', type: 'Hotel', town: 'Parksville', km: 622, coords: [-124.3160709, 49.3225565] },
    { name: 'Coast Parksville Hotel', type: 'Hotel', town: 'Parksville', km: 622, coords: [-124.3230117, 49.32279] },
    { name: 'Bluebird Motel', type: 'Motel', town: 'Port Alberni', km: 673, coords: [-124.8069446, 49.2444413] },
    { name: 'Best Western Barclay Hotel', type: 'Hotel', town: 'Port Alberni', km: 677, coords: [-124.8061746, 49.2536259] },
    { name: 'Somass Motel & RV', type: 'Hotel', town: 'Port Alberni', km: 678, coords: [-124.8223458, 49.2606216] },
    { name: 'Dolphin Motel', type: 'Motel', town: 'Tofino', km: 797, coords: [-125.892999, 49.1253741] },
    { name: 'Tofino Motel - Harbourside', type: 'Motel', town: 'Tofino', km: 800, coords: [-125.9013485, 49.1523458] },
    { name: 'Tofino Resort and Marina', type: 'Motel', town: 'Tofino', km: 800, coords: [-125.8955868, 49.1498023] },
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
    { name: 'Flamez Chicken', type: 'Restaurant', town: 'Nanaimo', km: 584, coords: [-123.9403242, 49.1659255] },
    { name: 'Banh Mi An', type: 'Restaurant', town: 'Nanaimo', km: 584, coords: [-123.9405789, 49.1658717] },
    { name: 'Realm Food Co', type: 'Restaurant', town: 'Parksville', km: 622, coords: [-124.3123657, 49.3191005] },
    { name: 'Bread and Honey Food Company', type: 'Restaurant', town: 'Parksville', km: 622, coords: [-124.3153133, 49.3203743] },
    { name: 'Little Bavaria Restaurant', type: 'Restaurant', town: 'Port Alberni', km: 674, coords: [-124.8059302, 49.2341159] },
    { name: 'Pescadores Bistro', type: 'Restaurant', town: 'Port Alberni', km: 678, coords: [-124.8135208, 49.2579245] },
    { name: 'Wolf in the Fog', type: 'Restaurant', town: 'Tofino', km: 801, coords: [-125.9025342, 49.1521661] },
    { name: 'The Shed', type: 'Restaurant', town: 'Tofino', km: 801, coords: [-125.9030266, 49.1521975] },
  ],
};

export default KELOWNA_PACIFIC_RIM_EXPLORER;
