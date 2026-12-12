// Данные интерактивной карты маршрута Whistler → Kootenay.
// Линия маршрута — реальная дорога (OSRM поверх OpenStreetMap; паромные отрезки
// входят в линию и в расстояние). Заправки, отели и кафе — реальные объекты из
// OpenStreetMap (поиск Nominatim, декабрь 2026), отобранные в пределах 3,5 км
// от дороги. Список не исчерпывающий: это то, что нанесено на карту.
// Координаты везде в порядке [долгота, широта], как требует MapLibre.

// Линия маршрута (whistler-kootenay.line.json) грузится отдельно, только когда
// открывается карта: см. lineId и data/routes/lines.js.

export const WHISTLER_KOOTENAY_EXPLORER = {
  lineId: 'whistler-kootenay',
  provinceIso: 'CA-BC',
  from: { name: 'Whistler', coords: [-122.9574, 50.1163] },
  to: { name: 'Radium Hot Springs', coords: [-116.0655, 50.6215] },
  via: ['Pemberton', 'Cache Creek', 'Kamloops', 'Salmon Arm', 'Revelstoke', 'Rogers Pass', 'Golden'],

  stops: [
    { name: 'Whistler', km: 0, coords: [-122.9574, 50.1163] },
    { name: 'Pemberton', km: 33, coords: [-122.8032, 50.3178] },
    { name: 'Cache Creek', km: 218, coords: [-121.3226, 50.811] },
    { name: 'Kamloops', km: 302, coords: [-120.3394, 50.6758] },
    { name: 'Salmon Arm', km: 413, coords: [-119.2791, 50.7005] },
    { name: 'Revelstoke', km: 516, coords: [-118.1957, 50.998] },
    { name: 'Rogers Pass', km: 584, coords: [-117.5212, 51.3013] },
    { name: 'Golden', km: 664, coords: [-116.9645, 51.2992] },
    { name: 'Radium Hot Springs', km: 770, coords: [-116.0655, 50.6215] },
  ],

  numbers: {
    stats: [
      { key: 'distance', label: 'Distance', value: '770', unit: 'km', note: 'Whistler to Radium Hot Springs' },
      { key: 'time', label: 'Drive Time', value: '~11h36', unit: '', note: 'Non-stop, without closures or construction delays' },
      { key: 'road', label: 'Road Type', value: 'Hwy 99 and Hwy 97C', unit: '', note: 'Hwy 99 and Hwy 97C · Hwy 1 · Hwy 95' },
    ],
    legs: [
      { from: 'Whistler', to: 'Pemberton', km: 33, road: 'Hwy 99 · Sea to Sky', note: 'Whistler to Pemberton' },
      { from: 'Pemberton', to: 'Cache Creek', km: 185, road: 'Hwy 1', note: 'Pemberton to Cache Creek' },
      { from: 'Cache Creek', to: 'Kamloops', km: 85, road: 'Hwy 1', note: 'Cache Creek to Kamloops' },
      { from: 'Kamloops', to: 'Salmon Arm', km: 110, road: 'Hwy 1', note: 'Kamloops to Salmon Arm' },
      { from: 'Salmon Arm', to: 'Revelstoke', km: 103, road: 'Hwy 1', note: 'Salmon Arm to Revelstoke' },
      { from: 'Revelstoke', to: 'Rogers Pass', km: 68, road: 'Hwy 1 · steep grade', note: 'Revelstoke to Rogers Pass' },
      { from: 'Rogers Pass', to: 'Golden', km: 80, road: 'Hwy 1 · steep grade', note: 'Rogers Pass to Golden' },
      { from: 'Golden', to: 'Radium Hot Springs', km: 106, road: 'Hwy 95', note: 'Golden to Radium Hot Springs' },
    ],
  },

  fuel: {
    summary: 'Gas is easy in Whistler, Pemberton, Cache Creek, Kamloops, Salmon Arm, Revelstoke, Golden, Radium Hot Springs. Fill up in Revelstoke before the climb into Glacier National Park: we found no station mapped between Revelstoke and Golden. Fill up in Radium Hot Springs, because there is no fuel inside Kootenay National Park. Pins are the stations mapped in OpenStreetMap.',
    // longestGapKm намеренно не указан: выгрузка OpenStreetMap по этому
    // маршруту неполная, и посчитанный по ней разрыв был бы больше реального.
    items: [
      { name: 'Co-op', brand: 'Co-op', town: 'Whistler', km: 0, coords: [-122.9930378, 50.0949833] },
      { name: 'Columbia Fuels', brand: 'Columbia Fuels', town: 'Whistler', km: 3, coords: [-122.9542154, 50.1379518] },
      { name: 'Chevron', brand: 'Chevron', town: 'Whistler', km: 5, coords: [-122.9537697, 50.155877] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Pemberton', km: 32, coords: [-122.7995071, 50.3176134] },
      { name: 'Pemberton Gas Bar', brand: 'Pemberton Gas Bar', town: 'Pemberton', km: 33, coords: [-122.7980067, 50.3167618] },
      { name: 'AC Gas', brand: 'AC Gas', town: 'Pemberton', km: 33, coords: [-122.8075763, 50.3220926] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Cache Creek', km: 217, coords: [-121.3282693, 50.8157551] },
      { name: 'Chevron', brand: 'Chevron', town: 'Cache Creek', km: 217, coords: [-121.3263532, 50.8120788] },
      { name: 'Husky', brand: 'Husky', town: 'Cache Creek', km: 218, coords: [-121.3248905, 50.8055949] },
      { name: 'Esso', brand: 'Esso', town: 'Kamloops', km: 299, coords: [-120.3538444, 50.6695825] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Kamloops', km: 304, coords: [-120.3159903, 50.6737827] },
      { name: 'Shell', brand: 'Shell', town: 'Kamloops', km: 306, coords: [-120.2906942, 50.67549] },
      { name: 'Shell', brand: 'Shell', town: 'Salmon Arm', km: 411, coords: [-119.2972059, 50.6973285] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Salmon Arm', km: 411, coords: [-119.295803, 50.698661] },
      { name: 'Co-op', brand: 'Co-op', town: 'Salmon Arm', km: 412, coords: [-119.2859217, 50.6993215] },
      { name: 'Centex', brand: 'Centex', town: 'Revelstoke', km: 514, coords: [-118.2094469, 51.0080578] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Revelstoke', km: 515, coords: [-118.1975049, 51.0011865] },
      { name: 'Esso', brand: 'Esso', town: 'Revelstoke', km: 515, coords: [-118.2049355, 51.0054472] },
      { name: 'Fas Gas', brand: 'Fas Gas', town: 'Golden', km: 662, coords: [-116.9692436, 51.3107218] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Golden', km: 664, coords: [-116.9650829, 51.2998053] },
      { name: 'Centex', brand: 'Centex', town: 'Golden', km: 664, coords: [-116.9682126, 51.3028503] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Radium Hot Springs', km: 768, coords: [-116.071278, 50.6228475] },
      { name: 'Esso', brand: 'Esso', town: 'Radium Hot Springs', km: 768, coords: [-116.0709189, 50.6222361] },
      { name: 'RADIUM Gas Plus & Auto Repair', brand: 'RADIUM Gas Plus & Auto Repair', town: 'Radium Hot Springs', km: 768, coords: [-116.0721875, 50.6211478] },
    ],
  },

  cell: {
    note: 'Approximate — based on carrier coverage maps. Download offline maps before the mountain sections.',
    segments: [
      { fromKm: 0, toKm: 33, level: 'fair', label: 'Whistler → Pemberton', text: 'Coverage is approximate between the towns' },
      { fromKm: 33, toKm: 218, level: 'fair', label: 'Pemberton → Cache Creek', text: 'Coverage is approximate between the towns' },
      { fromKm: 218, toKm: 302, level: 'good', label: 'Cache Creek → Kamloops', text: 'Reliable along the corridor' },
      { fromKm: 302, toKm: 413, level: 'good', label: 'Kamloops → Salmon Arm', text: 'Reliable along the corridor' },
      { fromKm: 413, toKm: 516, level: 'good', label: 'Salmon Arm → Revelstoke', text: 'Reliable along the corridor' },
      { fromKm: 516, toKm: 584, level: 'fair', label: 'Revelstoke → Rogers Pass', text: 'Starts dropping on the climb into Glacier National Park' },
      { fromKm: 584, toKm: 664, level: 'poor', label: 'Rogers Pass → Golden', text: 'Notoriously poor to none through the pass' },
      { fromKm: 664, toKm: 770, level: 'good', label: 'Golden → Radium Hot Springs', text: 'Reliable along the corridor' },
    ],
  },

  weather: {
    intro: 'This route includes Rogers Pass, one of the most avalanche-controlled stretches of highway in Canada. Plan around closures, not around the map.',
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
      { level: 'good', title: 'Best to Drive', items: ['June – September on dry pavement', 'Mount Revelstoke’s Meadows in the Sky Parkway: the lower road opens from late May, the summit area from about mid-July to mid-October (Parks Canada)', 'Top off in Radium before Highway 93 South: there is no fuel in the park'] },
      { level: 'fair', title: 'Drive With Care', items: ['Winter tires or chains are required on most BC highways from 1 October to 30 April; on some highways outside mountain passes the rule ends on 31 March', 'Many visitor facilities in Glacier National Park are closed from October to May because of snow and avalanche risk'] },
      { level: 'nogo', title: "Don't Drive", items: ['Avalanche control is under way: closures can last 2 to 8 hours or longer', 'Do not stop below avalanche paths on Hwy 1: those sections are marked no stopping', 'A highway closure is posted on DriveBC for your route'] },
    ],
    links: [
      { label: 'DriveBC — highway conditions', href: 'https://drivebc.ca' },
      { label: 'Parks Canada — Kootenay National Park', href: 'https://parks.canada.ca/pn-np/bc/kootenay' },
    ],
  },

  hotels: [
    { name: 'Delta Whistler Village Suites', type: 'Hotel', town: 'Whistler', km: 0, coords: [-122.9563223, 50.1166602] },
    { name: 'Pinnacle Hotel Whistler Village', type: 'Hotel', town: 'Whistler', km: 0, coords: [-122.9574306, 50.117445] },
    { name: 'Hearthstone Lodge', type: 'Hotel', town: 'Whistler', km: 0, coords: [-122.956593, 50.1150835] },
    { name: 'Pemberton Gateway Village Suites Hotel', type: 'Hotel', town: 'Pemberton', km: 32, coords: [-122.7984968, 50.3179293] },
    { name: 'Pemberton Hotel', type: 'Hotel', town: 'Pemberton', km: 33, coords: [-122.8068548, 50.321205] },
    { name: 'Pemberton Valley Lodge', type: 'Hotel', town: 'Pemberton', km: 34, coords: [-122.7930059, 50.3147901] },
    { name: 'Bear\'s Claw Lodge', type: 'Motel', town: 'Cache Creek', km: 217, coords: [-121.327394, 50.8151374] },
    { name: 'Castle Inn Motel', type: 'Motel', town: 'Cache Creek', km: 218, coords: [-121.3238735, 50.8101676] },
    { name: 'Nugget Road Motel', type: 'Motel', town: 'Cache Creek', km: 218, coords: [-121.3228717, 50.8098015] },
    { name: 'Lucky Yeung', type: 'Motel', town: 'Kamloops', km: 299, coords: [-120.3538143, 50.6713388] },
    { name: 'Crossroads Inn', type: 'Hotel', town: 'Kamloops', km: 303, coords: [-120.3276193, 50.6746175] },
    { name: 'Parkview Motel', type: 'Motel', town: 'Kamloops', km: 304, coords: [-120.3146309, 50.6734253] },
    { name: 'Hilltop Inn Salmon Arm', type: 'Hotel', town: 'Salmon Arm', km: 414, coords: [-119.2676988, 50.7032242] },
    { name: 'Super 8 by Wyndham Salmon Arm', type: 'Hotel', town: 'Salmon Arm', km: 415, coords: [-119.2512468, 50.7076881] },
    { name: 'Calvan Motel', type: 'Motel', town: 'Salmon Arm', km: 419, coords: [-119.226851, 50.7341449] },
    { name: 'Grizz Hotel', type: 'Hotel', town: 'Revelstoke', km: 516, coords: [-118.1973365, 50.9987574] },
    { name: 'Basecamp Suites Revelstoke', type: 'Hotel', town: 'Revelstoke', km: 516, coords: [-118.1953823, 50.9979161] },
    { name: 'The Explorers Society Hotel', type: 'Hotel', town: 'Revelstoke', km: 516, coords: [-118.1959847, 50.9989802] },
    { name: 'Holiday Inn Express', type: 'Hotel', town: 'Golden', km: 661, coords: [-116.9746217, 51.3154107] },
    { name: 'Prestige Inn Golden', type: 'Hotel', town: 'Golden', km: 662, coords: [-116.9718917, 51.3112825] },
    { name: 'Super 8 by Wyndham Golden', type: 'Motel', town: 'Golden', km: 662, coords: [-116.9713953, 51.3104512] },
    { name: 'Prestige Radium Hot Springs Resort, BW Premier Collection', type: 'Hotel', town: 'Radium Hot Springs', km: 768, coords: [-116.0733725, 50.6217602] },
    { name: 'Lido Motel', type: 'Motel', town: 'Radium Hot Springs', km: 769, coords: [-116.0700731, 50.6178888] },
    { name: 'Cedar Motel', type: 'Motel', town: 'Radium Hot Springs', km: 769, coords: [-116.0697942, 50.617528] },
  ],

  eats: [
    { name: 'HY\'s Steakhouse and Cocktail Bar', type: 'Restaurant', town: 'Whistler', km: 0, coords: [-122.9572422, 50.1166388] },
    { name: 'Alta Bistro', type: 'Restaurant', town: 'Whistler', km: 0, coords: [-122.95747, 50.117186] },
    { name: 'Mile One Eating House', type: 'Restaurant', town: 'Pemberton', km: 32, coords: [-122.7986322, 50.3178588] },
    { name: 'The Hwy Cafe', type: 'Restaurant', town: 'Pemberton', km: 39, coords: [-122.7270729, 50.3117311] },
    { name: 'Desert Hills Ranch Taco Stand', type: 'Restaurant', town: 'Cache Creek', km: 215, coords: [-121.345632, 50.8242569] },
    { name: 'Hungry Herbie’s', type: 'Restaurant', town: 'Cache Creek', km: 217, coords: [-121.3247916, 50.8114685] },
    { name: 'Krob Krua Thai', type: 'Restaurant', town: 'Kamloops', km: 303, coords: [-120.3347215, 50.6750842] },
    { name: 'Jacob’s Noodle & Cutlet', type: 'Restaurant', town: 'Kamloops', km: 303, coords: [-120.332187, 50.675309] },
    { name: 'Jade Buffet', type: 'Restaurant', town: 'Salmon Arm', km: 412, coords: [-119.2833532, 50.7000525] },
    { name: 'Wings', type: 'Restaurant', town: 'Salmon Arm', km: 412, coords: [-119.2853711, 50.7000384] },
    { name: 'Padrinos Pizzaria', type: 'Restaurant', town: 'Revelstoke', km: 516, coords: [-118.1962479, 50.9994835] },
    { name: 'Frisby Ridge Sushi', type: 'Restaurant', town: 'Revelstoke', km: 516, coords: [-118.196485, 50.9993252] },
    { name: 'Papa Bear\'s Kitchen', type: 'Restaurant', town: 'Golden', km: 665, coords: [-116.96342, 51.2960002] },
    { name: 'Golden Sushi', type: 'Restaurant', town: 'Golden', km: 665, coords: [-116.9626246, 51.2962783] },
    { name: 'Rockies Pizzeria', type: 'Restaurant', town: 'Radium Hot Springs', km: 768, coords: [-116.0706196, 50.6211849] },
    { name: 'Radium Family Restaurant', type: 'Restaurant', town: 'Radium Hot Springs', km: 768, coords: [-116.0718505, 50.6210035] },
  ],
};

export default WHISTLER_KOOTENAY_EXPLORER;
