// Данные интерактивной карты маршрута Kelowna → Mount Revelstoke & Glacier.
// Линия маршрута — реальная дорога (OSRM поверх OpenStreetMap). Заправки,
// отели и кафе — реальные объекты из OpenStreetMap (поиск Nominatim,
// декабрь 2026), отобранные в пределах 3,5 км от дороги. Список не
// исчерпывающий: это то, что нанесено на карту, а не все заведения.
// Координаты везде в порядке [долгота, широта], как требует MapLibre.

// Линия маршрута (kelowna-revelstoke-glacier.line.json) грузится отдельно, только когда
// открывается карта: см. lineId и data/routes/lines.js.

export const KELOWNA_REVELSTOKE_GLACIER_EXPLORER = {
  lineId: 'kelowna-revelstoke-glacier',
  provinceIso: 'CA-BC',
  from: { name: 'Kelowna', coords: [-119.496, 49.888] },
  to: { name: 'Rogers Pass', coords: [-117.5212, 51.3013] },
  via: ['Vernon', 'Sicamous', 'Revelstoke'],

  stops: [
    { name: 'Kelowna', km: 0, coords: [-119.496, 49.888] },
    { name: 'Vernon', km: 51, coords: [-119.2721, 50.267] },
    { name: 'Sicamous', km: 126, coords: [-118.9758, 50.8386] },
    { name: 'Revelstoke', km: 199, coords: [-118.1957, 50.998] },
    { name: 'Rogers Pass', km: 267, coords: [-117.5212, 51.3013] },
  ],

  numbers: {
    stats: [
      { key: 'distance', label: 'Distance', value: '267', unit: 'km', note: 'Kelowna to Rogers Pass in Glacier National Park' },
      { key: 'time', label: 'Drive Time', value: '~4h', unit: '', note: 'Non-stop, without avalanche-control or construction delays' },
      { key: 'road', label: 'Road Type', value: 'Hwy 97 · Hwy 97A · Hwy 1', unit: '', note: 'Paved highway throughout, mountain grades through Rogers Pass' },
    ],
    legs: [
      { from: 'Kelowna', to: 'Vernon', km: 51, road: 'Hwy 1', note: 'Hwy 97 north through the Okanagan' },
      { from: 'Vernon', to: 'Sicamous', km: 75, road: 'Hwy 1', note: 'Hwy 97A north to the Shuswap' },
      { from: 'Sicamous', to: 'Revelstoke', km: 73, road: 'Hwy 1', note: 'Hwy 1 east to the Columbia River valley' },
      { from: 'Revelstoke', to: 'Rogers Pass', km: 68, road: 'Hwy 1 · steep grade', note: 'Hwy 1 · steep grade into Glacier National Park' },
    ],
  },

  fuel: {
    summary: 'Gas is easy in Kelowna, Vernon, Sicamous, Revelstoke. Fill up in Revelstoke before the climb into Glacier National Park: we found no station mapped between Revelstoke and Rogers Pass. Pins are the stations mapped in OpenStreetMap.',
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
    ],
  },

  cell: {
    note: 'Approximate — based on carrier coverage maps. Download offline maps before Revelstoke.',
    segments: [
      { fromKm: 0, toKm: 199, level: 'good', label: 'Kelowna → Revelstoke', text: 'Reliable along the corridor' },
      { fromKm: 199, toKm: 267, level: 'fair', label: 'Revelstoke → Rogers Pass', text: 'Starts dropping on the climb into Glacier National Park' },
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
  ],
};

export default KELOWNA_REVELSTOKE_GLACIER_EXPLORER;
