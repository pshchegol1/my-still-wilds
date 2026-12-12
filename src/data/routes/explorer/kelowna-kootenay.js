// Данные интерактивной карты маршрута Kelowna → Kootenay.
// Линия маршрута — реальная дорога (OSRM поверх OpenStreetMap; паромные отрезки
// входят в линию и в расстояние). Заправки, отели и кафе — реальные объекты из
// OpenStreetMap (поиск Nominatim, декабрь 2026), отобранные в пределах 3,5 км
// от дороги. Список не исчерпывающий: это то, что нанесено на карту.
// Координаты везде в порядке [долгота, широта], как требует MapLibre.

// Линия маршрута (kelowna-kootenay.line.json) грузится отдельно, только когда
// открывается карта: см. lineId и data/routes/lines.js.

export const KELOWNA_KOOTENAY_EXPLORER = {
  lineId: 'kelowna-kootenay',
  provinceIso: 'CA-BC',
  from: { name: 'Kelowna', coords: [-119.496, 49.888] },
  to: { name: 'Radium Hot Springs', coords: [-116.0655, 50.6215] },
  via: ['Vernon', 'Sicamous', 'Revelstoke', 'Rogers Pass', 'Golden'],

  stops: [
    { name: 'Kelowna', km: 0, coords: [-119.496, 49.888] },
    { name: 'Vernon', km: 51, coords: [-119.2721, 50.267] },
    { name: 'Sicamous', km: 126, coords: [-118.9758, 50.8386] },
    { name: 'Revelstoke', km: 199, coords: [-118.1957, 50.998] },
    { name: 'Rogers Pass', km: 267, coords: [-117.5212, 51.3013] },
    { name: 'Golden', km: 347, coords: [-116.9645, 51.2992] },
    { name: 'Radium Hot Springs', km: 453, coords: [-116.0655, 50.6215] },
  ],

  numbers: {
    stats: [
      { key: 'distance', label: 'Distance', value: '453', unit: 'km', note: 'Kelowna to Radium Hot Springs' },
      { key: 'time', label: 'Drive Time', value: '~6h46', unit: '', note: 'Non-stop, without closures or construction delays' },
      { key: 'road', label: 'Road Type', value: 'Hwy 97 and 97A', unit: '', note: 'Hwy 97 and 97A · Hwy 1 · Hwy 95' },
    ],
    legs: [
      { from: 'Kelowna', to: 'Vernon', km: 51, road: 'Hwy 97 / 97A', note: 'Kelowna to Vernon' },
      { from: 'Vernon', to: 'Sicamous', km: 75, road: 'Hwy 97 / 97A', note: 'Vernon to Sicamous' },
      { from: 'Sicamous', to: 'Revelstoke', km: 73, road: 'Hwy 1', note: 'Sicamous to Revelstoke' },
      { from: 'Revelstoke', to: 'Rogers Pass', km: 68, road: 'Hwy 1 · steep grade', note: 'Revelstoke to Rogers Pass' },
      { from: 'Rogers Pass', to: 'Golden', km: 80, road: 'Hwy 1 · steep grade', note: 'Rogers Pass to Golden' },
      { from: 'Golden', to: 'Radium Hot Springs', km: 106, road: 'Hwy 95', note: 'Golden to Radium Hot Springs' },
    ],
  },

  fuel: {
    summary: 'Gas is easy in Kelowna, Vernon, Sicamous, Revelstoke, Golden, Radium Hot Springs. Fill up in Revelstoke before the climb into Glacier National Park: we found no station mapped between Revelstoke and Golden. Fill up in Radium Hot Springs, because there is no fuel inside Kootenay National Park. Pins are the stations mapped in OpenStreetMap.',
    // longestGapKm намеренно не указан: выгрузка OpenStreetMap по этому
    // маршруту неполная, и посчитанный по ней разрыв был бы больше реального.
    items: [
      { name: 'Chevron', brand: 'Chevron', town: 'Kelowna', km: 0, coords: [-119.4953074, 49.8832077] },
      { name: 'Canco', brand: 'Canco', town: 'Kelowna', km: 2, coords: [-119.4820527, 49.8938125] },
      { name: 'North Glenmore Petrocanada', brand: 'North Glenmore Petrocanada', town: 'Kelowna', km: 6, coords: [-119.445222, 49.9161358] },
      { name: 'Co-op', brand: 'Co-op', town: 'Vernon', km: 50, coords: [-119.2733781, 50.2664979] },
      { name: 'Super Save', brand: 'Super Save', town: 'Vernon', km: 51, coords: [-119.2734471, 50.2684002] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Vernon', km: 51, coords: [-119.274234, 50.2702908] },
      { name: 'Shell', brand: 'Shell', town: 'Sicamous', km: 125, coords: [-118.9762459, 50.8370616] },
      { name: 'Yellow', brand: 'Yellow', town: 'Sicamous', km: 127, coords: [-118.9650636, 50.8392252] },
      { name: 'Chevron', brand: 'Chevron', town: 'Sicamous', km: 127, coords: [-118.967116, 50.8375392] },
      { name: 'Centex', brand: 'Centex', town: 'Revelstoke', km: 197, coords: [-118.2094469, 51.0080578] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Revelstoke', km: 198, coords: [-118.1975049, 51.0011865] },
      { name: 'Esso', brand: 'Esso', town: 'Revelstoke', km: 198, coords: [-118.2049355, 51.0054472] },
      { name: 'Fas Gas', brand: 'Fas Gas', town: 'Golden', km: 345, coords: [-116.9692436, 51.3107218] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Golden', km: 347, coords: [-116.9650829, 51.2998053] },
      { name: 'Centex', brand: 'Centex', town: 'Golden', km: 347, coords: [-116.9682126, 51.3028503] },
      { name: 'Petro-Canada', brand: 'Petro-Canada', town: 'Radium Hot Springs', km: 451, coords: [-116.071278, 50.6228475] },
      { name: 'Esso', brand: 'Esso', town: 'Radium Hot Springs', km: 451, coords: [-116.0709189, 50.6222361] },
      { name: 'RADIUM Gas Plus & Auto Repair', brand: 'RADIUM Gas Plus & Auto Repair', town: 'Radium Hot Springs', km: 451, coords: [-116.0721875, 50.6211478] },
    ],
  },

  cell: {
    note: 'Approximate — based on carrier coverage maps. Download offline maps before the mountain sections.',
    segments: [
      { fromKm: 0, toKm: 51, level: 'good', label: 'Kelowna → Vernon', text: 'Reliable along the corridor' },
      { fromKm: 51, toKm: 126, level: 'good', label: 'Vernon → Sicamous', text: 'Reliable along the corridor' },
      { fromKm: 126, toKm: 199, level: 'good', label: 'Sicamous → Revelstoke', text: 'Reliable along the corridor' },
      { fromKm: 199, toKm: 267, level: 'fair', label: 'Revelstoke → Rogers Pass', text: 'Starts dropping on the climb into Glacier National Park' },
      { fromKm: 267, toKm: 347, level: 'poor', label: 'Rogers Pass → Golden', text: 'Notoriously poor to none through the pass' },
      { fromKm: 347, toKm: 453, level: 'good', label: 'Golden → Radium Hot Springs', text: 'Reliable along the corridor' },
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
    { name: 'Delta Grand Okanagan Resort & Conference Centre', type: 'Hotel', town: 'Kelowna', km: 0, coords: [-119.497699, 49.8916059] },
    { name: 'The Royal Anne Hotel', type: 'Hotel', town: 'Kelowna', km: 0, coords: [-119.4958121, 49.8866234] },
    { name: 'The Royal Kelowna', type: 'Hotel', town: 'Kelowna', km: 1, coords: [-119.4985429, 49.892164] },
    { name: 'The Belair', type: 'Motel', town: 'Vernon', km: 51, coords: [-119.27415, 50.2679991] },
    { name: 'Courtyard Inn Vernon', type: 'Motel', town: 'Vernon', km: 51, coords: [-119.2741965, 50.2726141] },
    { name: 'Silver Star Motel', type: 'Motel', town: 'Vernon', km: 51, coords: [-119.2740811, 50.2690674] },
    { name: 'Anchor Riverfront Motel', type: 'Motel', town: 'Sicamous', km: 125, coords: [-118.9726811, 50.8384002] },
    { name: 'Paradise Motel', type: 'Hotel', town: 'Sicamous', km: 125, coords: [-118.9793765, 50.8363272] },
    { name: 'Monashee Motel', type: 'Motel', town: 'Sicamous', km: 128, coords: [-118.9543605, 50.8446871] },
    { name: 'Grizz Hotel', type: 'Hotel', town: 'Revelstoke', km: 199, coords: [-118.1973365, 50.9987574] },
    { name: 'Basecamp Suites Revelstoke', type: 'Hotel', town: 'Revelstoke', km: 199, coords: [-118.1953823, 50.9979161] },
    { name: 'The Explorers Society Hotel', type: 'Hotel', town: 'Revelstoke', km: 199, coords: [-118.1959847, 50.9989802] },
    { name: 'Holiday Inn Express', type: 'Hotel', town: 'Golden', km: 344, coords: [-116.9746217, 51.3154107] },
    { name: 'Prestige Inn Golden', type: 'Hotel', town: 'Golden', km: 345, coords: [-116.9718917, 51.3112825] },
    { name: 'Super 8 by Wyndham Golden', type: 'Motel', town: 'Golden', km: 345, coords: [-116.9713953, 51.3104512] },
    { name: 'Prestige Radium Hot Springs Resort, BW Premier Collection', type: 'Hotel', town: 'Radium Hot Springs', km: 451, coords: [-116.0733725, 50.6217602] },
    { name: 'Lido Motel', type: 'Motel', town: 'Radium Hot Springs', km: 451, coords: [-116.0700731, 50.6178888] },
    { name: 'Cedar Motel', type: 'Motel', town: 'Radium Hot Springs', km: 451, coords: [-116.0697942, 50.617528] },
  ],

  eats: [
    { name: 'Cactus Club Cafe', type: 'Restaurant', town: 'Kelowna', km: 0, coords: [-119.4971808, 49.8894669] },
    { name: 'Gather Restaurant', type: 'Restaurant', town: 'Kelowna', km: 0, coords: [-119.4937264, 49.8891448] },
    { name: 'Earl\'s Restaurant', type: 'Restaurant', town: 'Vernon', km: 50, coords: [-119.2734543, 50.2616365] },
    { name: 'Lunch Matters... Breakfast Too', type: 'Restaurant', town: 'Vernon', km: 50, coords: [-119.2739998, 50.2632337] },
    { name: 'Jin Yuan Chinese Restaurant', type: 'Restaurant', town: 'Sicamous', km: 125, coords: [-118.9775142, 50.8362129] },
    { name: 'G&G Kitchen and Tap', type: 'Restaurant', town: 'Sicamous', km: 125, coords: [-118.9768857, 50.8366872] },
    { name: 'Padrinos Pizzaria', type: 'Restaurant', town: 'Revelstoke', km: 199, coords: [-118.1962479, 50.9994835] },
    { name: 'Frisby Ridge Sushi', type: 'Restaurant', town: 'Revelstoke', km: 199, coords: [-118.196485, 50.9993252] },
    { name: 'Papa Bear\'s Kitchen', type: 'Restaurant', town: 'Golden', km: 348, coords: [-116.96342, 51.2960002] },
    { name: 'Golden Sushi', type: 'Restaurant', town: 'Golden', km: 348, coords: [-116.9626246, 51.2962783] },
    { name: 'Rockies Pizzeria', type: 'Restaurant', town: 'Radium Hot Springs', km: 451, coords: [-116.0706196, 50.6211849] },
    { name: 'Radium Family Restaurant', type: 'Restaurant', town: 'Radium Hot Springs', km: 451, coords: [-116.0718505, 50.6210035] },
  ],
};

export default KELOWNA_KOOTENAY_EXPLORER;
