// Данные интерактивной карты маршрута Nanaimo → Kootenay.
// Линия маршрута — реальная дорога (OSRM поверх OpenStreetMap; паромные отрезки
// входят в линию и в расстояние). Заправки, отели и кафе — реальные объекты из
// OpenStreetMap (поиск Nominatim, декабрь 2026), отобранные в пределах 3,5 км
// от дороги. Список не исчерпывающий: это то, что нанесено на карту.
// Координаты везде в порядке [долгота, широта], как требует MapLibre.

// Линия маршрута (nanaimo-kootenay.line.json) грузится отдельно, только когда
// открывается карта: см. lineId и data/routes/lines.js.

export const NANAIMO_KOOTENAY_EXPLORER = {
  lineId: 'nanaimo-kootenay',
  provinceIso: 'CA-BC',
  from: { name: 'Nanaimo', coords: [-123.94, 49.1659] },
  to: { name: 'Radium Hot Springs', coords: [-116.0655, 50.6215] },
  via: ['Departure Bay ferry terminal', 'Horseshoe Bay ferry terminal', 'Vancouver', 'Hope', 'Merritt', 'Kamloops', 'Salmon Arm', 'Revelstoke', 'Rogers Pass', 'Golden'],

  stops: [
    { name: 'Nanaimo', km: 0, coords: [-123.94, 49.1659] },
    { name: 'Departure Bay ferry terminal', km: 3, coords: [-123.95566, 49.19332] },
    { name: 'Horseshoe Bay ferry terminal', km: 160, coords: [-123.27351, 49.37366] },
    { name: 'Vancouver', km: 180, coords: [-123.1207, 49.2827] },
    { name: 'Hope', km: 334, coords: [-121.4419, 49.3858] },
    { name: 'Merritt', km: 455, coords: [-120.7938, 50.1113] },
    { name: 'Kamloops', km: 543, coords: [-120.3394, 50.6758] },
    { name: 'Salmon Arm', km: 654, coords: [-119.2791, 50.7005] },
    { name: 'Revelstoke', km: 757, coords: [-118.1957, 50.998] },
    { name: 'Rogers Pass', km: 825, coords: [-117.5212, 51.3013] },
    { name: 'Golden', km: 906, coords: [-116.9645, 51.2992] },
    { name: 'Radium Hot Springs', km: 1011, coords: [-116.0655, 50.6215] },
  ],

  numbers: {
    stats: [
      { key: 'distance', label: 'Distance', value: '1011', unit: 'km', note: 'Nanaimo to Radium Hot Springs, including the ferry crossing' },
      { key: 'time', label: 'Drive Time', value: '~15h53', unit: '', note: 'Non-stop, ferry crossing included but not waiting time' },
      { key: 'road', label: 'Road Type', value: 'Hwy 5', unit: '', note: 'Hwy 5 · Hwy 1 · Hwy 95' },
    ],
    legs: [
      { from: 'Nanaimo', to: 'Departure Bay ferry terminal', km: 3, road: 'Hwy 1', note: 'Nanaimo to Departure Bay ferry terminal' },
      { from: 'Departure Bay ferry terminal', to: 'Horseshoe Bay ferry terminal', km: 156, road: 'BC Ferries', note: 'Ferry crossing, about 1h 40' },
      { from: 'Horseshoe Bay ferry terminal', to: 'Vancouver', km: 21, road: 'Hwy 1', note: 'Horseshoe Bay ferry terminal to Vancouver' },
      { from: 'Vancouver', to: 'Hope', km: 154, road: 'Hwy 1', note: 'Vancouver to Hope' },
      { from: 'Hope', to: 'Merritt', km: 122, road: 'Hwy 5 · Coquihalla', note: 'Hope to Merritt' },
      { from: 'Merritt', to: 'Kamloops', km: 88, road: 'Hwy 1', note: 'Merritt to Kamloops' },
      { from: 'Kamloops', to: 'Salmon Arm', km: 110, road: 'Hwy 1', note: 'Kamloops to Salmon Arm' },
      { from: 'Salmon Arm', to: 'Revelstoke', km: 103, road: 'Hwy 1', note: 'Salmon Arm to Revelstoke' },
      { from: 'Revelstoke', to: 'Rogers Pass', km: 68, road: 'Hwy 1 · steep grade', note: 'Revelstoke to Rogers Pass' },
      { from: 'Rogers Pass', to: 'Golden', km: 80, road: 'Hwy 1 · steep grade', note: 'Rogers Pass to Golden' },
      { from: 'Golden', to: 'Radium Hot Springs', km: 106, road: 'Hwy 95', note: 'Golden to Radium Hot Springs' },
    ],
  },

  fuel: {
    summary: 'Gas is easy in Nanaimo, Vancouver, Hope, Merritt, Kamloops, Salmon Arm, Revelstoke, Golden, Radium Hot Springs. Fill up in Revelstoke before the climb into Glacier National Park: we found no station mapped between Revelstoke and Golden. Fill up in Radium Hot Springs, because there is no fuel inside Kootenay National Park. Pins are the stations mapped in OpenStreetMap.',
    // longestGapKm намеренно не указан: выгрузка OpenStreetMap по этому
    // маршруту неполная, и посчитанный по ней разрыв был бы больше реального.
    items: [
      { name: 'Chevron', brand: 'Chevron', town: 'Nanaimo', km: 0, coords: [-123.938929, 49.1670186] },
      { name: 'Shell', brand: 'Shell', town: 'Nanaimo', km: 8, coords: [-123.933766, 49.1581279] },
      { name: 'Co-op', brand: 'Co-op', town: 'Nanaimo', km: 8, coords: [-123.934731, 49.1633133] },
      { name: 'Esso', brand: 'Esso', town: 'Vancouver', km: 139, coords: [-123.130012, 49.2791956] },
      { name: 'Shell', brand: 'Shell', town: 'Vancouver', km: 183, coords: [-123.1012239, 49.2694644] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Vancouver', km: 185, coords: [-123.0779668, 49.262655] },
      { name: 'Chevron', brand: 'Chevron', town: 'Hope', km: 335, coords: [-121.4301486, 49.375928] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Hope', km: 336, coords: [-121.4288285, 49.3753409] },
      { name: 'Centex', brand: 'Centex', town: 'Hope', km: 336, coords: [-121.4251294, 49.3756725] },
      { name: 'Super Save', brand: 'Super Save', town: 'Merritt', km: 454, coords: [-120.776696, 50.10902] },
      { name: 'Canco', brand: 'Canco', town: 'Merritt', km: 454, coords: [-120.7816108, 50.1097367] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Merritt', km: 456, coords: [-120.7882294, 50.1115211] },
      { name: 'Esso', brand: 'Esso', town: 'Kamloops', km: 540, coords: [-120.3538444, 50.6695825] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Kamloops', km: 545, coords: [-120.3159903, 50.6737827] },
      { name: 'Shell', brand: 'Shell', town: 'Kamloops', km: 547, coords: [-120.2906942, 50.67549] },
      { name: 'Shell', brand: 'Shell', town: 'Salmon Arm', km: 652, coords: [-119.2972059, 50.6973285] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Salmon Arm', km: 652, coords: [-119.295803, 50.698661] },
      { name: 'Co-op', brand: 'Co-op', town: 'Salmon Arm', km: 653, coords: [-119.2859217, 50.6993215] },
      { name: 'Centex', brand: 'Centex', town: 'Revelstoke', km: 756, coords: [-118.2094469, 51.0080578] },
      { name: 'Esso', brand: 'Esso', town: 'Revelstoke', km: 756, coords: [-118.2049355, 51.0054472] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Revelstoke', km: 757, coords: [-118.1975049, 51.0011865] },
      { name: 'Fas Gas', brand: 'Fas Gas', town: 'Golden', km: 903, coords: [-116.9692436, 51.3107218] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Golden', km: 905, coords: [-116.9650829, 51.2998053] },
      { name: 'Centex', brand: 'Centex', town: 'Golden', km: 905, coords: [-116.9682126, 51.3028503] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Radium Hot Springs', km: 1009, coords: [-116.071278, 50.6228475] },
      { name: 'Esso', brand: 'Esso', town: 'Radium Hot Springs', km: 1009, coords: [-116.0709189, 50.6222361] },
      { name: 'RADIUM Gas Plus & Auto Repair', brand: 'RADIUM Gas Plus & Auto Repair', town: 'Radium Hot Springs', km: 1009, coords: [-116.0721875, 50.6211478] },
    ],
  },

  cell: {
    note: 'Approximate — based on carrier coverage maps. Download offline maps before the mountain sections.',
    segments: [
      { fromKm: 0, toKm: 3, level: 'good', label: 'Nanaimo → Departure Bay ferry terminal', text: 'Reliable along the corridor' },
      { fromKm: 3, toKm: 160, level: 'poor', label: 'Departure Bay ferry terminal → Horseshoe Bay ferry terminal', text: 'Weak to none mid-crossing' },
      { fromKm: 160, toKm: 180, level: 'good', label: 'Horseshoe Bay ferry terminal → Vancouver', text: 'Reliable along the corridor' },
      { fromKm: 180, toKm: 334, level: 'good', label: 'Vancouver → Hope', text: 'Reliable along the corridor' },
      { fromKm: 334, toKm: 455, level: 'fair', label: 'Hope → Merritt', text: 'Coverage is approximate on the Coquihalla' },
      { fromKm: 455, toKm: 543, level: 'good', label: 'Merritt → Kamloops', text: 'Reliable along the corridor' },
      { fromKm: 543, toKm: 654, level: 'good', label: 'Kamloops → Salmon Arm', text: 'Reliable along the corridor' },
      { fromKm: 654, toKm: 757, level: 'good', label: 'Salmon Arm → Revelstoke', text: 'Reliable along the corridor' },
      { fromKm: 757, toKm: 825, level: 'fair', label: 'Revelstoke → Rogers Pass', text: 'Starts dropping on the climb into Glacier National Park' },
      { fromKm: 825, toKm: 906, level: 'poor', label: 'Rogers Pass → Golden', text: 'Notoriously poor to none through the pass' },
      { fromKm: 906, toKm: 1011, level: 'good', label: 'Golden → Radium Hot Springs', text: 'Reliable along the corridor' },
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
      { level: 'good', title: 'Best to Drive', items: ['June – September on dry pavement', 'Reserve the ferry ahead in summer and arrive early', 'Mount Revelstoke’s Meadows in the Sky Parkway: the lower road opens from late May, the summit area from about mid-July to mid-October (Parks Canada)', 'Top off in Radium before Highway 93 South: there is no fuel in the park'] },
      { level: 'fair', title: 'Drive With Care', items: ['Winter tires or chains are required on most BC highways from 1 October to 30 April; on some highways outside mountain passes the rule ends on 31 March', 'The Coquihalla (Hwy 5) can close in severe storms', 'Weather can disrupt BC Ferries sailings, so check the BC Ferries site before you leave', 'Many visitor facilities in Glacier National Park are closed from October to May because of snow and avalanche risk'] },
      { level: 'nogo', title: "Don't Drive", items: ['Avalanche control is under way: closures can last 2 to 8 hours or longer', 'Do not stop below avalanche paths on Hwy 1: those sections are marked no stopping', 'A highway closure is posted on DriveBC for your route', 'BC Ferries has cancelled your sailing for weather and you have no alternative booked'] },
    ],
    links: [
      { label: 'DriveBC — highway conditions', href: 'https://drivebc.ca' },
      { label: 'BC Ferries — current conditions', href: 'https://www.bcferries.com/current-conditions/departures' },
      { label: 'Parks Canada — Kootenay National Park', href: 'https://parks.canada.ca/pn-np/bc/kootenay' },
    ],
  },

  hotels: [
    { name: 'The Buccaneer Inn', type: 'Motel', town: 'Nanaimo', km: 2, coords: [-123.947974, 49.185862] },
    { name: 'Harbour Light Motel', type: 'Motel', town: 'Nanaimo', km: 8, coords: [-123.9346, 49.1577075] },
    { name: 'Diplomat Motel', type: 'Motel', town: 'Nanaimo', km: 8, coords: [-123.9335353, 49.1558139] },
    { name: 'Moda Hotel', type: 'Hotel', town: 'Vancouver', km: 138, coords: [-123.1204392, 49.2794729] },
    { name: 'Sandman Hotel Vancouver City Centre', type: 'Hotel', town: 'Vancouver', km: 181, coords: [-123.1134047, 49.2790272] },
    { name: 'Blu Hotel', type: 'Hotel', town: 'Vancouver', km: 181, coords: [-123.114459, 49.2781605] },
    { name: 'Inn Towne Motel', type: 'Motel', town: 'Hope', km: 333, coords: [-121.4468838, 49.3829529] },
    { name: 'Inntowne Motel', type: 'Motel', town: 'Hope', km: 333, coords: [-121.4469548, 49.3832177] },
    { name: 'Best Continental Motel', type: 'Hotel', town: 'Hope', km: 333, coords: [-121.4425602, 49.3779326] },
    { name: 'Ranchland Villa Motel', type: 'Motel', town: 'Merritt', km: 454, coords: [-120.7802498, 50.1100376] },
    { name: 'Road Runner Motel', type: 'Motel', town: 'Merritt', km: 454, coords: [-120.7712841, 50.1077252] },
    { name: 'Coldwater Hotel', type: 'Hotel', town: 'Merritt', km: 456, coords: [-120.7897114, 50.1105941] },
    { name: 'Lucky Yeung', type: 'Motel', town: 'Kamloops', km: 541, coords: [-120.3538143, 50.6713388] },
    { name: 'Crossroads Inn', type: 'Hotel', town: 'Kamloops', km: 544, coords: [-120.3276193, 50.6746175] },
    { name: 'Parkview Motel', type: 'Motel', town: 'Kamloops', km: 545, coords: [-120.3146309, 50.6734253] },
    { name: 'Hilltop Inn Salmon Arm', type: 'Hotel', town: 'Salmon Arm', km: 655, coords: [-119.2676988, 50.7032242] },
    { name: 'Super 8 by Wyndham Salmon Arm', type: 'Hotel', town: 'Salmon Arm', km: 656, coords: [-119.2512468, 50.7076881] },
    { name: 'Calvan Motel', type: 'Motel', town: 'Salmon Arm', km: 661, coords: [-119.226851, 50.7341449] },
    { name: 'Grizz Hotel', type: 'Hotel', town: 'Revelstoke', km: 757, coords: [-118.1973365, 50.9987574] },
    { name: 'Basecamp Suites Revelstoke', type: 'Hotel', town: 'Revelstoke', km: 757, coords: [-118.1953823, 50.9979161] },
    { name: 'The Explorers Society Hotel', type: 'Hotel', town: 'Revelstoke', km: 757, coords: [-118.1959847, 50.9989802] },
    { name: 'Prestige Inn Golden', type: 'Hotel', town: 'Golden', km: 903, coords: [-116.9718917, 51.3112825] },
    { name: 'Super 8 by Wyndham Golden', type: 'Motel', town: 'Golden', km: 903, coords: [-116.9713953, 51.3104512] },
    { name: 'Holiday Inn Express', type: 'Hotel', town: 'Golden', km: 903, coords: [-116.9746217, 51.3154107] },
    { name: 'Prestige Radium Hot Springs Resort, BW Premier Collection', type: 'Hotel', town: 'Radium Hot Springs', km: 1009, coords: [-116.0733725, 50.6217602] },
    { name: 'Lido Motel', type: 'Motel', town: 'Radium Hot Springs', km: 1010, coords: [-116.0700731, 50.6178888] },
    { name: 'Cedar Motel', type: 'Motel', town: 'Radium Hot Springs', km: 1010, coords: [-116.0697942, 50.617528] },
  ],

  eats: [
    { name: 'Flamez Chicken', type: 'Restaurant', town: 'Nanaimo', km: 0, coords: [-123.9403242, 49.1659255] },
    { name: 'Banh Mi An', type: 'Restaurant', town: 'Nanaimo', km: 0, coords: [-123.9405789, 49.1658717] },
    { name: 'Sedap Plus', type: 'Restaurant', town: 'Vancouver', km: 136, coords: [-123.1152483, 49.2589022] },
    { name: 'Hot Delivery', type: 'Restaurant', town: 'Vancouver', km: 136, coords: [-123.1148321, 49.2585641] },
    { name: 'Hope Pizza Place', type: 'Restaurant', town: 'Hope', km: 333, coords: [-121.4431573, 49.377653] },
    { name: 'Kingpin Lounge', type: 'Restaurant', town: 'Hope', km: 335, coords: [-121.4348856, 49.3815417] },
    { name: 'Chloe\'s Diner', type: 'Restaurant', town: 'Merritt', km: 454, coords: [-120.7723564, 50.1079368] },
    { name: 'Grand Pub & Grill Ltd', type: 'Restaurant', town: 'Merritt', km: 455, coords: [-120.7865807, 50.1111807] },
    { name: 'Krob Krua Thai', type: 'Restaurant', town: 'Kamloops', km: 544, coords: [-120.3347215, 50.6750842] },
    { name: 'Jacob’s Noodle & Cutlet', type: 'Restaurant', town: 'Kamloops', km: 544, coords: [-120.332187, 50.675309] },
    { name: 'Jade Buffet', type: 'Restaurant', town: 'Salmon Arm', km: 653, coords: [-119.2833532, 50.7000525] },
    { name: 'Wings', type: 'Restaurant', town: 'Salmon Arm', km: 653, coords: [-119.2853711, 50.7000384] },
    { name: 'Padrinos Pizzaria', type: 'Restaurant', town: 'Revelstoke', km: 757, coords: [-118.1962479, 50.9994835] },
    { name: 'Frisby Ridge Sushi', type: 'Restaurant', town: 'Revelstoke', km: 757, coords: [-118.196485, 50.9993252] },
    { name: 'Papa Bear\'s Kitchen', type: 'Restaurant', town: 'Golden', km: 906, coords: [-116.96342, 51.2960002] },
    { name: 'Golden Sushi', type: 'Restaurant', town: 'Golden', km: 906, coords: [-116.9626246, 51.2962783] },
    { name: 'Rockies Pizzeria', type: 'Restaurant', town: 'Radium Hot Springs', km: 1009, coords: [-116.0706196, 50.6211849] },
    { name: 'Radium Family Restaurant', type: 'Restaurant', town: 'Radium Hot Springs', km: 1009, coords: [-116.0718505, 50.6210035] },
  ],
};

export default NANAIMO_KOOTENAY_EXPLORER;
