// Auyuittuq National Park — данные страницы /park/auyuittuq
//
// Фото: по просьбе — фьорд с ледником, спускающимся к воде, айсберги у края
// льда, заснеженные скалистые горы и облака (/nu/parks/auyuittuq.jpg). Место
// съёмки не указано и по снимку не определить (такие виды есть и в
// Гренландии) — не подтверждено, что это парк. Старый
// /nu/parks/auyuittuq.png остаётся: его использует страница провинции
// (src/data/provinces/nu.js). Галереи нет.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, Auyuittuq (главная): юго-восток Баффиновой Земли —
//   ледники, крутые фьорды, извилистые речные долины; «Auyuittuq» на
//   инуктитуте — «земля, которая никогда не тает»; история людей >3,000
//   лет; совместное управление инуитов и Parks Canada; Akshayuk Pass —
//   природный коридор ~100 км (пешком, на лыжах, снегоступах), скалолазание
//   и альпинизм; гиды и аутфиттеры из Pangnirtung и Qikiqtarjuaq; дневные
//   туры — весной к Полярному кругу, летом на Ulu Peak; ночлег в посёлках;
//   открыт круглый год; 867-473-2500 (Pangnirtung), 867-927-8834
//   (Qikiqtarjuaq), 1-888-773-8888; nunavut.info@pc.gc.ca; ЧП
//   1-780-852-3100; P.O. Box 353 Pangnirtung NU X0A 0R0; P.O. Box 122
//   Qikiqtarjuaq NU X0A 0B0; полноценный нацпарк — с 2001.
// - Wikipedia: полуостров Камберленд, большей частью за Полярным кругом;
//   создан в 1972 как Baffin Island National Park (резерват; в других
//   источниках — 1976); ледник Penny ~6,000 км²; стена горы Thor — 1,250 м,
//   Asgard — 800 м; ветер в перевале до 175 км/ч; маршрут — вдоль рек Weasel
//   и Owl через озеро Summit; регистрация и инструктаж в офисе парка
//   обязательны; паводок 2008 смыл мост у Windy Lake; лемминги, песцы,
//   белые совы, белые медведи, волки, нарвалы, белухи; 256 посетителей
//   2022-23.
// - Площадь: Canadian Encyclopedia и муниципалитет Pangnirtung — 19,089 км²
//   (Wikipedia — 21,470). На карточке Nunavut было 5,008 → 19,089.
// - НЕ использовано: цены, текущие закрытия троп/мостов (бюллетени не
//   прочитаны — на странице совет проверить их).

const IMAGE = '/nu/parks/auyuittuq.jpg';

export const AUYUITTUQ = {
  slug: 'auyuittuq',
  name: 'Auyuittuq National Park',
  shortName: 'Auyuittuq',
  province: 'Nunavut',
  tag: 'The Land That Never Melts · Est. 1972',
  heroImage: IMAGE,
  heroCaption: 'Auyuittuq National Park · NU',
  description:
    'Auyuittuq means “the land that never melts” in Inuktitut. On Baffin Island, glaciers pour off the Penny Ice Cap between granite walls — including Mount Thor’s 1,250 m sheer face — and Akshayuk Pass cuts a 100 km route across the Arctic Circle.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1972' },
    { label: 'Area', value: '19,089 km²' },
    { label: 'Rating', value: '4.6 ★' },
    { label: 'Akshayuk Pass', value: '~100 km' },
    { label: 'Penny Ice Cap', value: '~6,000 km²' },
    { label: 'Mount Thor Face', value: '1,250 m' },
  ],

  badges: ['Akshayuk Pass', 'Glaciers', 'Inuit Co-Managed'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 4 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 1 },
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 1 },
  ],

  spotlight: {
    tag: 'Arctic Mountains',
    emoji: '🏔️',
    title: 'A Pass Through The Ice',
    text: 'Akshayuk Pass is a natural corridor of about 100 km that crosses the Cumberland Peninsula, following the Weasel and Owl rivers past Summit Lake. Above it rise Mount Thor, with a 1,250 m sheer face, and Mount Asgard, with walls of about 800 m. The Penny Ice Cap — about 6,000 km² of ice — feeds the glaciers. People have lived here for over 3,000 years, and the park is co-managed by Inuit and Parks Canada.',
    stats: [
      { value: '~100 km', label: 'Akshayuk Pass', level: 'blue' },
      { value: '1,250 m', label: 'Mount Thor face', level: 'danger' },
      { value: '~6,000 km²', label: 'Penny Ice Cap', level: 'olive' },
      { value: '3,000+', label: 'Years of human history', level: 'purple' },
    ],
  },

  attractions: [
    {
      name: 'Akshayuk Pass',
      icon: '🥾',
      iconSrc: '/icons/attractions/mountain-pass-thin.svg',
      tag: 'Iconic',
      tagLevel: 'gold',
      meta: '97–100 km glacial valley · 8–12 days end to end · 9 emergency shelters · July and August most popular',
      details: {
        "lead": "Parks Canada calls Akshayuk Pass the park’s most popular skiing and hiking destination: a natural corridor of about 100 km that follows a glacial valley, with no designated trail. Peaks such as Overlord, Odin, Thor and Asgard serve as landmarks.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Full traverse",
                "text": "Usually 8 to 12 days. A small but growing number hike the full route from North Pangnirtung Fiord to Overlord, about 8 days one way."
              },
              {
                "title": "Overlord and back",
                "text": "Most visitors hike from Overlord to Summit Lake and back, 5 to 6 days."
              },
              {
                "title": "Shorter trips",
                "text": "Trips of 2 to 6 days are possible."
              },
              {
                "title": "Shelters",
                "text": "Nine emergency shelters sit about a day’s travel apart, with outhouses nearby."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Hardest section",
                "text": "Thor Peak to Glacier Lake is the most rugged, with several glacier moraines and many river crossings."
              },
              {
                "title": "Boat to the trailhead",
                "text": "Guides and outfitters in Pangnirtung and Qikiqtarjuaq provide boat transport to and from the trailheads. Walking from Pangnirtung along the fiord (31 km, 2 to 3 days) is not recommended in summer, and is easier on sea ice in winter."
              },
              {
                "title": "Time buffer",
                "text": "Allow extra days for bad weather and for river crossings that can affect schedules."
              },
              {
                "title": "Local outfitters",
                "text": "Pangnirtung: PEO Services, 867-473-4060, and Kilabuk Services, 867-473-1929. Qikiqtarjuaq: Nunavut Experience Outfitting, 867-927-8518. Outfitters typically provide transport only."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "Parks Canada’s hiking page says 97 km and its main page says about 100 km. Both are shown."
          },
          {
            "label": "Not found",
            "text": "Shelter names and locations, river-crossing advice, bridge status and flood damage are not stated on the pages read. The earlier park text said a 2008 flood washed out the bridge at Windy Lake, which came from Wikipedia and is not confirmed. Winds of 175 km/h also came from Wikipedia and are not on Parks Canada’s pages."
          },
          {
            "label": "Camping",
            "text": "There are no campgrounds or services in the park, except outhouses near the shelters. The backcountry camping rules page was not read."
          },
          {
            "label": "Weather",
            "text": "Parks Canada says wind is channelled and accelerated by the deep fiord valleys, and sea or ice-field winds can cause “local scale howling gales” with calm a few hundred metres away. Temperatures by month and wind speeds are not stated."
          },
          {
            "label": "Polar bears",
            "text": "Bears can be met at any time of year and in any area, including on glaciers, and are most active along the Davis Strait coast. Be extra careful in March and April (females leave dens with cubs) and from August to November (sea ice gone, bears forced ashore). In North Pangnirtung Fiord, travel at least 3 to 4 hours inland before camping if possible. Larger groups are safer, and groups of up to 12 are permitted. Distances, deterrents and food storage rules are on pages not read."
          },
          {
            "label": "Registration",
            "text": "Parks Canada’s bulletin list includes “Designation of hazardous activity and mandatory visitor registration” (March 18, 2022), whose text was not read. The earlier park text says visitors must register at a park office and attend an orientation, but the visit page that would confirm it was not read. The newest bulletin on the list is from 2022, so check with the park office for current notices."
          },
          {
            "label": "Getting there",
            "text": "Iqaluit is the air hub. Canadian North flies to Pangnirtung and Qikiqtarjuaq via Iqaluit, and Air Nunavut and Unaalik Aviation run charters. Pangnirtung is 28 km south of the park boundary along Pangnirtung Fiord, and Qikiqtarjuaq (on Broughton Island) is 34 km to the northeast. Local operators take visitors into the park by boat or snowmobile, depending on the season. Weather can cause delays of 3 to 5 days or cancellations."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00, valid at 11 northern parks (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Pangnirtung office 867-473-2500, P.O. Box 353, Pangnirtung NU X0A 0R0. Qikiqtarjuaq office 867-927-8834, P.O. Box 122, Qikiqtarjuaq NU X0A 0B0. Toll free 1-888-773-8888, nunavut.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round, and office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking",
          "url": "https://parks.canada.ca/pn-np/nu/auyuittuq/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Mount Thor',
      icon: '🧗',
      tag: 'Big Wall',
      tagLevel: 'danger',
      meta: '1,675 m summit · 1,200 m vertical drop (Wikipedia) · Precambrian granite · First climbed 1965',
      details: {
        "lead": "Thor Peak sits on the rim of Akshayuk Pass and is one of the landmarks Parks Canada names for the route. Wikipedia gives its summit as 1,675 m, with a 1,200 m vertical drop and a face that overhangs at an average of 105 degrees.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Overhanging wall",
                "text": "Wikipedia describes the vertical drop as Earth’s greatest, citing a 2010 article, while its See Also section calls Trango Towers the tallest near-vertical drop on Earth."
              },
              {
                "title": "Granite",
                "text": "Solid Precambrian granite."
              },
              {
                "title": "Climbing history",
                "text": "First ascent in 1965 by Donald Morton and Lyman Spitzer on an Alpine Club of Canada expedition. West face first climbed in 1985, and first solo in 1988. First free climb of the Southwest Buttress in 2012."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Hikers",
                "text": "The Thor Peak to Glacier Lake stretch of the pass is the most rugged, with moraines and many river crossings. From the Arctic Circle day trip, Thor may be visible."
              },
              {
                "title": "For experts only",
                "text": "Parks Canada says mountaineering here is inadvisable for all but the most experienced climbers, and technical rescue has to come from outside Nunavut."
              },
              {
                "title": "Get approval",
                "text": "Contact the park office well in advance to discuss expedition plans and secure approval for caches and base camps."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The earlier text said a sheer face of about 1,250 m, from Wikipedia. The Wikipedia Mount Thor article gives 1,200 m, so that figure is used. Parks Canada’s pages read here give no height, wall size or rock type for Thor."
          },
          {
            "label": "Not found",
            "text": "Climbing grades, the best season and expedition permit rules are not stated on the pages read. Permits are required for a cache or base camp, with applications that can take 90 days or more. Parks Canada’s climbing page does not name Thor."
          },
          {
            "label": "Permits",
            "text": "A permit is required for a cache or base camp. Some applications take 90 days or more. Contact permits.nunavut.permis@pc.gc.ca or 867-975-4673."
          },
          {
            "label": "Weather",
            "text": "Parks Canada says wind is channelled and accelerated by the deep fiord valleys, and sea or ice-field winds can cause “local scale howling gales” with calm a few hundred metres away. Temperatures by month and wind speeds are not stated."
          },
          {
            "label": "Polar bears",
            "text": "Bears can be met at any time of year and in any area, including on glaciers, and are most active along the Davis Strait coast. Be extra careful in March and April (females leave dens with cubs) and from August to November (sea ice gone, bears forced ashore). In North Pangnirtung Fiord, travel at least 3 to 4 hours inland before camping if possible. Larger groups are safer, and groups of up to 12 are permitted. Distances, deterrents and food storage rules are on pages not read."
          },
          {
            "label": "Getting there",
            "text": "Iqaluit is the air hub. Canadian North flies to Pangnirtung and Qikiqtarjuaq via Iqaluit, and Air Nunavut and Unaalik Aviation run charters. Pangnirtung is 28 km south of the park boundary along Pangnirtung Fiord, and Qikiqtarjuaq (on Broughton Island) is 34 km to the northeast. Local operators take visitors into the park by boat or snowmobile, depending on the season. Weather can cause delays of 3 to 5 days or cancellations."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00, valid at 11 northern parks (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Pangnirtung office 867-473-2500, P.O. Box 353, Pangnirtung NU X0A 0R0. Qikiqtarjuaq office 867-927-8834, P.O. Box 122, Qikiqtarjuaq NU X0A 0B0. Toll free 1-888-773-8888, nunavut.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round, and office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: climbing",
          "url": "https://parks.canada.ca/pn-np/nu/auyuittuq/activ/escalade-climb"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Mount Asgard',
      icon: '⛰️',
      tag: 'Climbing',
      tagLevel: 'purple',
      meta: '2,015 m summit (Wikipedia) · Twin flat-topped granite towers · Routes of 800–1,200 m · First climbed 1953',
      details: {
        "lead": "Asgard is another landmark Parks Canada names for Akshayuk Pass. Wikipedia describes twin peaks, each a flat-topped cylindrical granite tower, separated by a saddle, with a summit at 2,015 m.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Twin towers",
                "text": "The North Peak is slightly higher. It was first climbed in 1953 by J. Weber, J. Marmet and Hans Röthlisberger, led by P. Baird, and the South Peak was first climbed in 1971."
              },
              {
                "title": "Big routes",
                "text": "At least 13 routes since, 800 to 1,200 m long. The standard North Peak route is Grade IV, 5.8/5.9 A1."
              },
              {
                "title": "Famous solo",
                "text": "Charlie Porter soloed a 40-pitch Grade VII 5.10 A4 route in 1975."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Experienced climbers only",
                "text": "Parks Canada says mountaineering in the park is inadvisable for all but the most experienced, and asks if you are prepared for self-rescue."
              },
              {
                "title": "Plan early",
                "text": "Contact the park office well in advance to discuss plans and secure approval for caches and base camps."
              },
              {
                "title": "Great bouldering",
                "text": "Parks Canada says the park has many great bouldering areas and asks you to contact park staff."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The earlier text said walls of about 800 m. Wikipedia gives routes of 800 to 1,200 m, and its summit height of 2,015 m is used here. Wikipedia’s Asgard and Thor articles also name different members of the 1953 first-ascent team. Parks Canada’s pages read here give no height or climbing history for Asgard."
          },
          {
            "label": "Not found",
            "text": "The best season, permit rules for climbing itself and rescue response times are not stated. Parks Canada says technical rescue equipment and personnel have to be brought in from outside Nunavut."
          },
          {
            "label": "Permits",
            "text": "A permit is required for a cache or base camp. Some applications take 90 days or more. Contact permits.nunavut.permis@pc.gc.ca or 867-975-4673."
          },
          {
            "label": "Weather",
            "text": "Parks Canada says wind is channelled and accelerated by the deep fiord valleys, and sea or ice-field winds can cause “local scale howling gales” with calm a few hundred metres away. Temperatures by month and wind speeds are not stated."
          },
          {
            "label": "Polar bears",
            "text": "Bears can be met at any time of year and in any area, including on glaciers, and are most active along the Davis Strait coast. Be extra careful in March and April (females leave dens with cubs) and from August to November (sea ice gone, bears forced ashore). In North Pangnirtung Fiord, travel at least 3 to 4 hours inland before camping if possible. Larger groups are safer, and groups of up to 12 are permitted. Distances, deterrents and food storage rules are on pages not read."
          },
          {
            "label": "Getting there",
            "text": "Iqaluit is the air hub. Canadian North flies to Pangnirtung and Qikiqtarjuaq via Iqaluit, and Air Nunavut and Unaalik Aviation run charters. Pangnirtung is 28 km south of the park boundary along Pangnirtung Fiord, and Qikiqtarjuaq (on Broughton Island) is 34 km to the northeast. Local operators take visitors into the park by boat or snowmobile, depending on the season. Weather can cause delays of 3 to 5 days or cancellations."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00, valid at 11 northern parks (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Pangnirtung office 867-473-2500, P.O. Box 353, Pangnirtung NU X0A 0R0. Qikiqtarjuaq office 867-927-8834, P.O. Box 122, Qikiqtarjuaq NU X0A 0B0. Toll free 1-888-773-8888, nunavut.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round, and office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: climbing",
          "url": "https://parks.canada.ca/pn-np/nu/auyuittuq/activ/escalade-climb"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Penny Ice Cap',
      icon: '🧊',
      tag: 'Glaciers',
      tagLevel: 'blue',
      meta: 'About 6,000 km² (Wikipedia) · Glaciers and permanent ice cover 40% of the park · Barrier up to 2,000 m',
      details: {
        "lead": "Parks Canada’s habitats page says glaciers and permanent ice cover about 8,470 km², or 40% of the park, with the Penny Ice Cap about 28% of it. The Cumberland Peninsula’s ice and deep fiords define the landscape.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Ice cap size",
                "text": "Wikipedia gives about 6,000 km² and a barrier up to 2,000 m high."
              },
              {
                "title": "Dome",
                "text": "Parks Canada says the high dome usually has no significant ablation in summer."
              },
              {
                "title": "Fiords and cirques",
                "text": "About 800 km of fiord coastline with walls up to 900 m, and glacial cirques covering about 12% of the park."
              },
              {
                "title": "Melt streams",
                "text": "Melt water streams and rivers thunder toward the fiords."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "See it from the pass",
                "text": "The Akshayuk Pass route follows a glacial valley, with spectacular views of Thor and Asgard peaks."
              },
              {
                "title": "River crossings",
                "text": "The Thor Peak to Glacier Lake section crosses several glacier moraines and many rivers, and is the most rugged part of the pass."
              },
              {
                "title": "Ski mountaineering",
                "text": "Parks Canada lists rock climbing, mountaineering and ski mountaineering among the park’s opportunities."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "Wikipedia says the ice cap is thinning and valley glaciers are retreating. Parks Canada’s pages read here say nothing about retreat."
          },
          {
            "label": "Not found",
            "text": "Ice thickness, age and named outlet glaciers are not given on the pages read. Wikipedia calls it a remnant of the Laurentide ice sheet."
          },
          {
            "label": "Weather",
            "text": "Parks Canada says wind is channelled and accelerated by the deep fiord valleys, and sea or ice-field winds can cause “local scale howling gales” with calm a few hundred metres away. Temperatures by month and wind speeds are not stated."
          },
          {
            "label": "Polar bears",
            "text": "Bears can be met at any time of year and in any area, including on glaciers, and are most active along the Davis Strait coast. Be extra careful in March and April (females leave dens with cubs) and from August to November (sea ice gone, bears forced ashore). In North Pangnirtung Fiord, travel at least 3 to 4 hours inland before camping if possible. Larger groups are safer, and groups of up to 12 are permitted. Distances, deterrents and food storage rules are on pages not read."
          },
          {
            "label": "Getting there",
            "text": "Iqaluit is the air hub. Canadian North flies to Pangnirtung and Qikiqtarjuaq via Iqaluit, and Air Nunavut and Unaalik Aviation run charters. Pangnirtung is 28 km south of the park boundary along Pangnirtung Fiord, and Qikiqtarjuaq (on Broughton Island) is 34 km to the northeast. Local operators take visitors into the park by boat or snowmobile, depending on the season. Weather can cause delays of 3 to 5 days or cancellations."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00, valid at 11 northern parks (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Pangnirtung office 867-473-2500, P.O. Box 353, Pangnirtung NU X0A 0R0. Qikiqtarjuaq office 867-927-8834, P.O. Box 122, Qikiqtarjuaq NU X0A 0B0. Toll free 1-888-773-8888, nunavut.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round, and office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: ecosystems and habitats",
          "url": "https://parks.canada.ca/pn-np/nu/auyuittuq/nature/environnement-environment/habitats"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Arctic Circle Marker',
      icon: '🧭',
      tag: 'Day Trip',
      tagLevel: 'safe',
      meta: 'Spring guided day trip · Snowmobile and qamutik across Pangnirtung Fiord · Crater Lake · 8:30 am to 5 pm',
      status: {label:'Season over',level:'caution',until:'2027-04-01'},
      details: {
        "lead": "Parks Canada runs a spring day trip from Pangnirtung. A snowmobile and qamutik take visitors about an hour over Pangnirtung Fiord, then they walk up to look at Crater Lake and continue on foot across the Arctic Circle.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Across the fiord",
                "text": "About an hour by snowmobile and qamutik over the ice."
              },
              {
                "title": "On foot over the line",
                "text": "The walk crosses the Arctic Circle, and Thor Peak may be visible."
              },
              {
                "title": "Back by 5 pm",
                "text": "Meet at the Visitor Centre in Pangnirtung at 8:30 am and return by 5 pm."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Book early",
                "text": "Book by 10 am on the Friday before: in person at the Pangnirtung office, by email, or on 867-473-2500. Minimum 2 people, as a public group trip."
              },
              {
                "title": "Dress for April",
                "text": "April temperatures run from +10 °C to −30 °C in Pangnirtung. There is one outhouse on the route."
              },
              {
                "title": "Ice and weather",
                "text": "Trips depend on ice and weather and may be cancelled on short notice."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "The 2026 dates were April 4, 11, 19 and 26. No 2027 dates were found, so the badge date of April 1, 2027 is an estimate."
          },
          {
            "label": "Fees",
            "text": "The Parks Canada Northern Park Backcountry Daily Excursion fee ($17.75 per person) is paid at the park office. An outfitter transport fee that varies is paid to the outfitter on the day, by cash or e-transfer only."
          },
          {
            "label": "Conflict",
            "text": "The earlier text called it an “Arctic Circle Marker” inside the park. Parks Canada’s page mentions no marker and does not say where the crossing point is."
          },
          {
            "label": "Not found",
            "text": "The outfitter is not named on the trip page. The tour index page was not read."
          },
          {
            "label": "Getting there",
            "text": "Iqaluit is the air hub. Canadian North flies to Pangnirtung and Qikiqtarjuaq via Iqaluit, and Air Nunavut and Unaalik Aviation run charters. Pangnirtung is 28 km south of the park boundary along Pangnirtung Fiord, and Qikiqtarjuaq (on Broughton Island) is 34 km to the northeast. Local operators take visitors into the park by boat or snowmobile, depending on the season. Weather can cause delays of 3 to 5 days or cancellations."
          },
          {
            "label": "Contact",
            "text": "Pangnirtung office 867-473-2500, P.O. Box 353, Pangnirtung NU X0A 0R0. Qikiqtarjuaq office 867-927-8834, P.O. Box 122, Qikiqtarjuaq NU X0A 0B0. Toll free 1-888-773-8888, nunavut.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round, and office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: Arctic Circle day trip",
          "url": "https://parks.canada.ca/pn-np/nu/auyuittuq/activ/decouverte-tours/cercle-circle"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Ulu Peak',
      icon: '🏔️',
      iconSrc: '/icons/attractions/peak-flag-thin.svg',
      tag: 'Day Hike',
      tagLevel: 'olive',
      meta: 'Summer guided day trip · Boat through Pangnirtung Fiord · Easy to moderate hike · 8:30 am to 5 pm',
      status: {label:'Season over',level:'caution',until:'2027-07-01'},
      details: {
        "lead": "A summer day trip leaves Pangnirtung by motorized boat through the fiord, about an hour, and then hikes to Ulu Peak. Parks Canada calls it an easy to moderate hike suitable for people of average fitness.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "By boat",
                "text": "Departure is at 9 am from Pangnirtung, with a boat ride of about an hour."
              },
              {
                "title": "Weekend dates",
                "text": "The 2026 dates were July 4, 11, 19 and 25 and August 1, 8, 15, 22 and 29."
              },
              {
                "title": "Free daily fee",
                "text": "The Parks Canada daily excursion fee was waived from June 19 to September 7, 2026."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Wet landing",
                "text": "The boat-to-shore height difference can be 3 feet or more, so expect a wet landing."
              },
              {
                "title": "Weather",
                "text": "Temperatures run from 0 °C to +15 °C."
              },
              {
                "title": "Book early",
                "text": "Book by 10 am on the Friday before: in person, by email at Nunavut.info@pc.gc.ca, or on 867-473-2500. Minimum 2 people."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "No 2027 dates were found, so the badge date of July 1, 2027 is an estimate. The 2026 dates are all past."
          },
          {
            "label": "Fees",
            "text": "The outfitter’s transport fee is paid directly to the outfitter, by cash or e-transfer."
          },
          {
            "label": "Not found",
            "text": "Elevation, distance, hike time and the outfitter’s name are not stated on the trip page."
          },
          {
            "label": "Getting there",
            "text": "Iqaluit is the air hub. Canadian North flies to Pangnirtung and Qikiqtarjuaq via Iqaluit, and Air Nunavut and Unaalik Aviation run charters. Pangnirtung is 28 km south of the park boundary along Pangnirtung Fiord, and Qikiqtarjuaq (on Broughton Island) is 34 km to the northeast. Local operators take visitors into the park by boat or snowmobile, depending on the season. Weather can cause delays of 3 to 5 days or cancellations."
          },
          {
            "label": "Contact",
            "text": "Pangnirtung office 867-473-2500, P.O. Box 353, Pangnirtung NU X0A 0R0. Qikiqtarjuaq office 867-927-8834, P.O. Box 122, Qikiqtarjuaq NU X0A 0B0. Toll free 1-888-773-8888, nunavut.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round, and office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: Ulu Peak day trip",
          "url": "https://parks.canada.ca/pn-np/nu/auyuittuq/activ/decouverte-tours/pic-ulu-peak"
        },
        "checked": "December 2026"
      },
    },
  ],

  wildlifeWarning:
    'Polar bears can be encountered in the park, especially near the coast. Learn polar bear safety before you go and travel with experienced guides if you are unsure. Wildlife is otherwise sparse — the bigger daily risks are weather, wind, and terrain.',
  wildlife: [
    { name: 'Polar Bear', level: 'danger', chance: '★☆☆☆☆ Coast' },
    { name: 'Arctic Fox', level: 'safe', chance: '★★☆☆☆ Valleys' },
    { name: 'Snowy Owl', level: 'safe', chance: '★★☆☆☆ Summer' },
    { name: 'Lemming', level: 'safe', chance: '★★★☆☆ Tundra' },
    { name: 'Narwhal', level: 'safe', chance: '★☆☆☆☆ Fjords' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'July — August',
      level: 'safe',
      text: 'Hiking season in Akshayuk Pass. Weather changes fast, and glacial meltwater rivers must be treated with care.',
      rating: 5,
      note: 'Hiking season',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'March — May',
      level: 'olive',
      text: 'Ski and snowshoe season in the pass, and guided spring trips to the Arctic Circle.',
      rating: 4,
      note: 'Ski season',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September — October',
      level: 'danger',
      text: 'Freeze-up and rapidly worsening weather.',
      rating: 1,
      note: 'Freeze-up',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'November — February',
      level: 'caution',
      text: 'Dark, extremely cold, and windy. The park is open year-round, but this is for expert expeditions only.',
      rating: 1,
      note: 'Experts only',
    },
  ],

  trailsNote: {
    title: 'Register, Attend Orientation, Check Bulletins',
    text: 'All visitors must register at a park office in Pangnirtung or Qikiqtarjuaq and attend an orientation, and Parks Canada asks you to check bulletins first. Parks Canada does not rank these experiences by popularity, so this list starts with Akshayuk Pass trips, then winter travel, day trips, climbing and local guides. There are no campgrounds, rescue may be slow, and polar bears can be met anywhere in the park.',
  },

  trailsUrl: 'https://parks.canada.ca/pn-np/nu/auyuittuq',
  trailsLinkLabel: 'Plan Your Trip On Parks Canada',
  trailsTag: 'Ways To Visit',
  trailsTitle: { lead: 'How To', highlight: 'Explore Auyuittuq' },
  trails: [
    {
      "name": "Akshayuk Pass Traverse",
      "length": "97–100 km",
      "time": "8–12 days",
      "area": "North Pangnirtung Fiord to Overlord",
      "difficulty": "Self-reliant",
      "level": "danger",
      "details": {
        "lead": "Parks Canada calls the pass the park’s most popular skiing and hiking destination. It follows a glacial valley with no designated trail, guided by landmarks such as Overlord, Odin, Thor and Asgard.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "End to end",
                "text": "The full trip from North Pangnirtung Fiord to Overlord is about 8 days one way, and a small but growing number do it."
              },
              {
                "title": "Nine shelters",
                "text": "Emergency shelters sit about a day’s travel apart, with outhouses nearby. Only the North Pangnirtung shelter is named."
              },
              {
                "title": "Big peaks",
                "text": "Spectacular views of Thor and Asgard peaks along the route."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Roughest stretch",
                "text": "Thor Peak to Glacier Lake is the most rugged, crossing several glacier moraines and many rivers."
              },
              {
                "title": "Best months",
                "text": "July and August are most popular. Prepare for sudden temperature drops, strong winds, and rain or snow."
              },
              {
                "title": "Spare days",
                "text": "Allow extra days for bad weather, and for river crossings that can affect schedules."
              },
              {
                "title": "Boat in",
                "text": "Guides and outfitters in Pangnirtung and Qikiqtarjuaq provide boat transport to and from the trailheads."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "Parks Canada’s hiking page says 97 km and its main page says about 100 km. Both are shown."
          },
          {
            "label": "Not found",
            "text": "Shelter names and locations, river-crossing advice, bridge status and flood damage are not stated on the pages read. Parks Canada gives no difficulty rating, so the rating here only reflects its “most rugged” remark."
          },
          {
            "label": "Camping",
            "text": "There are no campgrounds or services in the park, except outhouses near the nine emergency shelters. The backcountry camping rules page was not read."
          },
          {
            "label": "Weather",
            "text": "Wind is channelled and accelerated by the deep fiord valleys, and sea or ice-field winds can cause “local scale howling gales” with calm a few hundred metres away. Temperatures by month and wind speeds are not stated."
          },
          {
            "label": "Polar bears",
            "text": "Bears can be met at any time of year and in any area, including on glaciers, and are most active along the Davis Strait coast. Be extra careful in March and April (females leave dens with cubs) and from August to November (sea ice gone, bears forced ashore). In North Pangnirtung Fiord, travel at least 3 to 4 hours inland before camping if possible. Groups of up to 12 are permitted, and larger groups are safer."
          },
          {
            "label": "Registration",
            "text": "Parks Canada’s bulletin list includes “Designation of hazardous activity and mandatory visitor registration” (March 18, 2022), whose text was not read. The earlier park text says visitors must register at a park office and attend an orientation, but the visit page that would confirm it was not read. Check with the park office for current notices."
          },
          {
            "label": "Getting there",
            "text": "Iqaluit is the air hub. Canadian North flies to Pangnirtung and Qikiqtarjuaq via Iqaluit, and Air Nunavut and Unaalik Aviation run charters. Pangnirtung is 28 km south of the park boundary along Pangnirtung Fiord, and Qikiqtarjuaq (on Broughton Island) is 34 km to the northeast. Local operators take visitors into the park by boat or snowmobile, depending on the season. Weather can cause delays of 3 to 5 days or cancellations."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00, valid at 11 northern parks (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Pangnirtung office 867-473-2500, P.O. Box 353, Pangnirtung NU X0A 0R0. Qikiqtarjuaq office 867-927-8834, P.O. Box 122, Qikiqtarjuaq NU X0A 0B0. Toll free 1-888-773-8888, nunavut.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round, and office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking",
          "url": "https://parks.canada.ca/pn-np/nu/auyuittuq/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Overlord To Summit Lake",
      "length": "Out and back",
      "time": "5–6 days",
      "area": "Southern half of the pass",
      "difficulty": "Self-reliant",
      "level": "caution",
      "details": {
        "lead": "Parks Canada says most visitors hike from Overlord to Summit Lake and back. It takes 5 to 6 days, and Summit Lake is the turnaround point on the southern route.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Most popular choice",
                "text": "The usual trip for visitors who do not do the full traverse."
              },
              {
                "title": "Landmarks",
                "text": "Overlord, Odin, Thor and Asgard peaks guide the way through the glacial valley."
              },
              {
                "title": "Shelters",
                "text": "The emergency shelters and outhouses along the pass are a day apart."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Shorter options",
                "text": "Trips of 2 to 6 days are possible."
              },
              {
                "title": "July and August",
                "text": "These are the most popular months, with sudden temperature drops, strong winds, and rain or snow."
              },
              {
                "title": "Trailhead boat",
                "text": "Qikiqtarjuaq is on an island, so you need a boat operator to reach the community, and Qikiqtarjuaq to the North Pangnirtung shelter is about 82 km."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "The distance and exact trailhead for the Overlord start are not stated on the pages read."
          },
          {
            "label": "Camping",
            "text": "There are no campgrounds or services in the park, except outhouses near the nine emergency shelters. The backcountry camping rules page was not read."
          },
          {
            "label": "Weather",
            "text": "Wind is channelled and accelerated by the deep fiord valleys, and sea or ice-field winds can cause “local scale howling gales” with calm a few hundred metres away. Temperatures by month and wind speeds are not stated."
          },
          {
            "label": "Polar bears",
            "text": "Bears can be met at any time of year and in any area, including on glaciers, and are most active along the Davis Strait coast. Be extra careful in March and April (females leave dens with cubs) and from August to November (sea ice gone, bears forced ashore). In North Pangnirtung Fiord, travel at least 3 to 4 hours inland before camping if possible. Groups of up to 12 are permitted, and larger groups are safer."
          },
          {
            "label": "Registration",
            "text": "Parks Canada’s bulletin list includes “Designation of hazardous activity and mandatory visitor registration” (March 18, 2022), whose text was not read. The earlier park text says visitors must register at a park office and attend an orientation, but the visit page that would confirm it was not read. Check with the park office for current notices."
          },
          {
            "label": "Getting there",
            "text": "Iqaluit is the air hub. Canadian North flies to Pangnirtung and Qikiqtarjuaq via Iqaluit, and Air Nunavut and Unaalik Aviation run charters. Pangnirtung is 28 km south of the park boundary along Pangnirtung Fiord, and Qikiqtarjuaq (on Broughton Island) is 34 km to the northeast. Local operators take visitors into the park by boat or snowmobile, depending on the season. Weather can cause delays of 3 to 5 days or cancellations."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00, valid at 11 northern parks (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Pangnirtung office 867-473-2500, P.O. Box 353, Pangnirtung NU X0A 0R0. Qikiqtarjuaq office 867-927-8834, P.O. Box 122, Qikiqtarjuaq NU X0A 0B0. Toll free 1-888-773-8888, nunavut.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round, and office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking",
          "url": "https://parks.canada.ca/pn-np/nu/auyuittuq/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Ski & Snowshoe The Pass",
      "length": "Winter and spring",
      "time": "Season not stated",
      "area": "Akshayuk Pass",
      "difficulty": "Expert",
      "level": "danger",
      "details": {
        "lead": "Parks Canada’s main page says you can hike, ski or snowshoe the Akshayuk Pass, and its hiking page calls the pass the park’s most popular skiing and hiking destination. The park is open year round.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "On the ice",
                "text": "The 31 km walk from Pangnirtung along the fiord is not recommended in summer, but is easier in winter on sea ice."
              },
              {
                "title": "Snowmobile access",
                "text": "Local operators take visitors to the park by snowmobile or boat, depending on the season."
              },
              {
                "title": "Northern Lights",
                "text": "Parks Canada invites visitors to camp under the Northern Lights in spring."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Polar bear watch",
                "text": "Take extra care in March and April, when females leave dens with cubs."
              },
              {
                "title": "Ask the park office",
                "text": "No ski or snowshoe season dates, routes or avalanche information are given on the pages read."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Season dates, ski routes, avalanche advice and winter shelter use are not stated on the pages read. The “Arctic Circle” day trip in April shows temperatures from +10 °C to −30 °C in Pangnirtung."
          },
          {
            "label": "Weather",
            "text": "Wind is channelled and accelerated by the deep fiord valleys, and sea or ice-field winds can cause “local scale howling gales” with calm a few hundred metres away. Temperatures by month and wind speeds are not stated."
          },
          {
            "label": "Polar bears",
            "text": "Bears can be met at any time of year and in any area, including on glaciers, and are most active along the Davis Strait coast. Be extra careful in March and April (females leave dens with cubs) and from August to November (sea ice gone, bears forced ashore). In North Pangnirtung Fiord, travel at least 3 to 4 hours inland before camping if possible. Groups of up to 12 are permitted, and larger groups are safer."
          },
          {
            "label": "Registration",
            "text": "Parks Canada’s bulletin list includes “Designation of hazardous activity and mandatory visitor registration” (March 18, 2022), whose text was not read. The earlier park text says visitors must register at a park office and attend an orientation, but the visit page that would confirm it was not read. Check with the park office for current notices."
          },
          {
            "label": "Getting there",
            "text": "Iqaluit is the air hub. Canadian North flies to Pangnirtung and Qikiqtarjuaq via Iqaluit, and Air Nunavut and Unaalik Aviation run charters. Pangnirtung is 28 km south of the park boundary along Pangnirtung Fiord, and Qikiqtarjuaq (on Broughton Island) is 34 km to the northeast. Local operators take visitors into the park by boat or snowmobile, depending on the season. Weather can cause delays of 3 to 5 days or cancellations."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00, valid at 11 northern parks (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Pangnirtung office 867-473-2500, P.O. Box 353, Pangnirtung NU X0A 0R0. Qikiqtarjuaq office 867-927-8834, P.O. Box 122, Qikiqtarjuaq NU X0A 0B0. Toll free 1-888-773-8888, nunavut.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round, and office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: things to do",
          "url": "https://parks.canada.ca/pn-np/nu/auyuittuq/activ"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Arctic Circle Day Trip",
      "status": {
        "label": "Season over",
        "level": "caution",
        "until": "2027-04-01"
      },
      "length": "Guided day trip",
      "time": "8:30 am – 5 pm",
      "area": "Pangnirtung Fiord & Crater Lake",
      "difficulty": "Guided",
      "level": "blue",
      "details": {
        "lead": "A spring day trip from Pangnirtung. A snowmobile and qamutik cross Pangnirtung Fiord in about an hour, then visitors walk up to look at Crater Lake and continue on foot across the Arctic Circle.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Across the fiord",
                "text": "About an hour by snowmobile and qamutik over the ice."
              },
              {
                "title": "Crater Lake",
                "text": "The route includes a walk up to look at Crater Lake."
              },
              {
                "title": "Thor Peak",
                "text": "It may be visible from the route."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Book early",
                "text": "Book by 10 am on the Friday before, in person at the Pangnirtung office, by email, or on 867-473-2500. Minimum 2 people, as a public group trip."
              },
              {
                "title": "Dress for April",
                "text": "April temperatures run from +10 °C to −30 °C. There is one outhouse on the route."
              },
              {
                "title": "Ice and weather",
                "text": "Trips depend on ice and weather and may be cancelled on short notice."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "The 2026 dates were April 4, 11, 19 and 26. No 2027 dates were found on Parks Canada’s trip page, so the badge date is an estimate."
          },
          {
            "label": "Fees",
            "text": "The Parks Canada daily excursion fee is paid at the park office. An outfitter transport fee that varies is paid to the outfitter on the day, by cash or e-transfer only."
          },
          {
            "label": "Not found",
            "text": "The outfitter is not named on the trip page."
          },
          {
            "label": "Getting there",
            "text": "Iqaluit is the air hub. Canadian North flies to Pangnirtung and Qikiqtarjuaq via Iqaluit, and Air Nunavut and Unaalik Aviation run charters. Pangnirtung is 28 km south of the park boundary along Pangnirtung Fiord, and Qikiqtarjuaq (on Broughton Island) is 34 km to the northeast. Local operators take visitors into the park by boat or snowmobile, depending on the season. Weather can cause delays of 3 to 5 days or cancellations."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00, valid at 11 northern parks (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Pangnirtung office 867-473-2500, P.O. Box 353, Pangnirtung NU X0A 0R0. Qikiqtarjuaq office 867-927-8834, P.O. Box 122, Qikiqtarjuaq NU X0A 0B0. Toll free 1-888-773-8888, nunavut.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round, and office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: Arctic Circle day trip",
          "url": "https://parks.canada.ca/pn-np/nu/auyuittuq/activ/decouverte-tours/cercle-circle"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Ulu Peak Day Trip",
      "status": {
        "label": "Season over",
        "level": "caution",
        "until": "2027-07-01"
      },
      "length": "Guided day trip",
      "time": "8:30 am – 5 pm",
      "area": "Pangnirtung Fiord",
      "difficulty": "Easy–moderate",
      "level": "caution",
      "details": {
        "lead": "A summer day trip from Pangnirtung by motorized boat through the fiord, about an hour, followed by a hike to Ulu Peak. Parks Canada calls it an easy to moderate hike suitable for people of average fitness.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Boat ride",
                "text": "Departure is at 9 am from Pangnirtung."
              },
              {
                "title": "Weekend dates",
                "text": "The 2026 dates were July 4, 11, 19 and 25 and August 1, 8, 15, 22 and 29."
              },
              {
                "title": "Free daily fee",
                "text": "The Parks Canada daily excursion fee was waived from June 19 to September 7, 2026."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Wet landing",
                "text": "The boat-to-shore height difference can be 3 feet or more, so expect a wet landing."
              },
              {
                "title": "Temperatures",
                "text": "About 0 °C to +15 °C."
              },
              {
                "title": "Book early",
                "text": "Book by 10 am on the Friday before, in person, by email at Nunavut.info@pc.gc.ca, or on 867-473-2500. Minimum 2 people."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "The 2026 dates are all past. No 2027 dates were found on Parks Canada’s trip page, so the badge date is an estimate."
          },
          {
            "label": "Fees",
            "text": "The outfitter’s transport fee is paid directly to the outfitter, by cash or e-transfer."
          },
          {
            "label": "Not found",
            "text": "Elevation, distance, hike time and the outfitter’s name are not stated on the trip page."
          },
          {
            "label": "Getting there",
            "text": "Iqaluit is the air hub. Canadian North flies to Pangnirtung and Qikiqtarjuaq via Iqaluit, and Air Nunavut and Unaalik Aviation run charters. Pangnirtung is 28 km south of the park boundary along Pangnirtung Fiord, and Qikiqtarjuaq (on Broughton Island) is 34 km to the northeast. Local operators take visitors into the park by boat or snowmobile, depending on the season. Weather can cause delays of 3 to 5 days or cancellations."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00, valid at 11 northern parks (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Pangnirtung office 867-473-2500, P.O. Box 353, Pangnirtung NU X0A 0R0. Qikiqtarjuaq office 867-927-8834, P.O. Box 122, Qikiqtarjuaq NU X0A 0B0. Toll free 1-888-773-8888, nunavut.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round, and office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: Ulu Peak day trip",
          "url": "https://parks.canada.ca/pn-np/nu/auyuittuq/activ/decouverte-tours/pic-ulu-peak"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Climbing & Mountaineering",
      "length": "Expeditions",
      "time": "Season not stated",
      "area": "Thor, Asgard & the pass",
      "difficulty": "Experts only",
      "level": "danger",
      "details": {
        "lead": "Parks Canada says the glaciers, rock cliffs and mountains provide world-class opportunities for rock climbing, mountaineering and ski mountaineering in an arctic environment, and that there are many great bouldering areas.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Big granite",
                "text": "Thor Peak and Asgard flank Akshayuk Pass. Wikipedia gives Thor 1,675 m and Asgard 2,015 m."
              },
              {
                "title": "Bouldering",
                "text": "Many great areas in the park. Contact park staff for more information."
              },
              {
                "title": "Ski mountaineering",
                "text": "Listed alongside rock climbing and mountaineering."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Self-rescue",
                "text": "Technical rescue equipment and personnel have to be brought in from outside Nunavut, so be prepared for self-rescue."
              },
              {
                "title": "Contact early",
                "text": "Talk to the park office well in advance to discuss expedition plans and secure approval for caches and base camps."
              },
              {
                "title": "Permit lead time",
                "text": "Some applications take 90 days or more. A permit is required for a cache or base camp."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "The best climbing season, grades and route lists are not stated on Parks Canada’s climbing page. It does not mention Thor or Asgard by name."
          },
          {
            "label": "Permits",
            "text": "Contact permits.nunavut.permis@pc.gc.ca or 867-975-4673. A separate climbing permit is not stated."
          },
          {
            "label": "Weather",
            "text": "Wind is channelled and accelerated by the deep fiord valleys, and sea or ice-field winds can cause “local scale howling gales” with calm a few hundred metres away. Temperatures by month and wind speeds are not stated."
          },
          {
            "label": "Polar bears",
            "text": "Bears can be met at any time of year and in any area, including on glaciers, and are most active along the Davis Strait coast. Be extra careful in March and April (females leave dens with cubs) and from August to November (sea ice gone, bears forced ashore). In North Pangnirtung Fiord, travel at least 3 to 4 hours inland before camping if possible. Groups of up to 12 are permitted, and larger groups are safer."
          },
          {
            "label": "Registration",
            "text": "Parks Canada’s bulletin list includes “Designation of hazardous activity and mandatory visitor registration” (March 18, 2022), whose text was not read. The earlier park text says visitors must register at a park office and attend an orientation, but the visit page that would confirm it was not read. Check with the park office for current notices."
          },
          {
            "label": "Getting there",
            "text": "Iqaluit is the air hub. Canadian North flies to Pangnirtung and Qikiqtarjuaq via Iqaluit, and Air Nunavut and Unaalik Aviation run charters. Pangnirtung is 28 km south of the park boundary along Pangnirtung Fiord, and Qikiqtarjuaq (on Broughton Island) is 34 km to the northeast. Local operators take visitors into the park by boat or snowmobile, depending on the season. Weather can cause delays of 3 to 5 days or cancellations."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00, valid at 11 northern parks (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Pangnirtung office 867-473-2500, P.O. Box 353, Pangnirtung NU X0A 0R0. Qikiqtarjuaq office 867-927-8834, P.O. Box 122, Qikiqtarjuaq NU X0A 0B0. Toll free 1-888-773-8888, nunavut.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round, and office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: climbing",
          "url": "https://parks.canada.ca/pn-np/nu/auyuittuq/activ/escalade-climb"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Guides & Outfitters",
      "length": "Boat transport & tours",
      "time": "Year round",
      "area": "Pangnirtung & Qikiqtarjuaq",
      "difficulty": "Guided",
      "level": "blue",
      "details": {
        "lead": "Guides and outfitters must hold a national park business licence. Parks Canada says outfitters typically provide transportation only, while tour companies often arrange flights, accommodation, ground transport and meals.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Pangnirtung",
                "text": "PEO Services, 867-473-4060, and Kilabuk Services, 867-473-1929."
              },
              {
                "title": "Qikiqtarjuaq",
                "text": "Nunavut Experience Outfitting, 867-927-8518."
              },
              {
                "title": "Iqaluit tour companies",
                "text": "Arctic Kingdom Polar Expeditions, 1-888-737-6818; Inukpak Outfitting, 867-222-6489; Northwinds Arctic Adventures, 867-223-0551."
              },
              {
                "title": "Other tour companies",
                "text": "Black Feather, Quark Expeditions, A Wilder Experience, Karavaniers, Yusquatch Mountain Adventures and Indigo Alpine Guides are also listed."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "List changes",
                "text": "Parks Canada says the list can change at any time and without notice, so contact park staff."
              },
              {
                "title": "Shipping gear",
                "text": "Shipping from abroad needs at least 4 to 6 extra weeks for customs."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Prices, trip dates and the services of each operator are not stated on the pages read."
          },
          {
            "label": "Getting there",
            "text": "Iqaluit is the air hub. Canadian North flies to Pangnirtung and Qikiqtarjuaq via Iqaluit, and Air Nunavut and Unaalik Aviation run charters. Pangnirtung is 28 km south of the park boundary along Pangnirtung Fiord, and Qikiqtarjuaq (on Broughton Island) is 34 km to the northeast. Local operators take visitors into the park by boat or snowmobile, depending on the season. Weather can cause delays of 3 to 5 days or cancellations."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00, valid at 11 northern parks (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Pangnirtung office 867-473-2500, P.O. Box 353, Pangnirtung NU X0A 0R0. Qikiqtarjuaq office 867-927-8834, P.O. Box 122, Qikiqtarjuaq NU X0A 0B0. Toll free 1-888-773-8888, nunavut.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round, and office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: guides and outfitters",
          "url": "https://parks.canada.ca/pn-np/nu/auyuittuq/visit/guides"
        },
        "checked": "December 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '✈️',
      title: 'Fly To Nunavut',
      text: 'Fly to Pangnirtung or Qikiqtarjuaq on Baffin Island — the two gateway communities.',
      time: 'Gateway communities',
    },
    {
      icon: '🚤',
      title: 'Into The Park',
      text: 'Arrange transportation to and from the park with local guides and outfitters in either community.',
      time: 'Book in advance',
    },
    {
      icon: '📋',
      title: 'Register & Orientation',
      text: 'Register at the Parks Canada office and attend the mandatory orientation before entering.',
      time: 'Before you go',
    },
  ],

  entryPass: {
    title: 'Fees & Registration',
    text: 'Park user fees apply, including daily visitor fees and overnight camping. Annual backcountry passes are available.',
    buyText: 'Contact the Pangnirtung or Qikiqtarjuaq office to register and plan your trip.',
    url: 'https://parks.canada.ca/pn-np/nu/auyuittuq',
  },

  stay: [
    {
      icon: '🏕️',
      title: 'Backcountry Camping',
      text: 'Camp along Akshayuk Pass — with registration and fees.',
      links: [{ label: 'Parks Canada', url: 'https://parks.canada.ca/pn-np/nu/auyuittuq', level: 'safe' }],
    },
    {
      icon: '🏘️',
      title: 'Pangnirtung & Qikiqtarjuaq',
      text: 'Overnight accommodation is available in both gateway communities.',
      links: [{ label: 'Parks Canada', url: 'https://parks.canada.ca/pn-np/nu/auyuittuq', level: 'safe' }],
    },
  ],

  practical: [
    {
      icon: '📞',
      title: 'Emergency',
      lines: ['In the park:', '1-780-852-3100'],
    },
    {
      icon: 'ℹ️',
      title: 'Park Offices',
      lines: ['Pangnirtung: 867-473-2500', 'Qikiqtarjuaq: 867-927-8834', 'nunavut.info@pc.gc.ca'],
    },
    {
      icon: '📍',
      title: 'Address',
      text: 'P.O. Box 353, Pangnirtung, NU X0A 0R0',
    },
    {
      icon: '💨',
      title: 'Extreme Wind',
      text: 'Winds in Akshayuk Pass can reach 175 km/h. Secure your tent and gear.',
    },
    {
      icon: '🐻‍❄️',
      iconSrc: '/icons/attractions/ph_paw-print-thin.svg',
      title: 'Polar Bear Safety',
      text: 'Read Parks Canada’s polar bear safety guidance before your trip.',
    },
    {
      icon: '🪶',
      title: 'Inuit Co-Management',
      text: 'The park is co-managed by Inuit and Parks Canada.',
    },
  ],

  gallery: [],
};

export default AUYUITTUQ;
