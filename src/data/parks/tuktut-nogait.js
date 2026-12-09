// Tuktut Nogait National Park — данные страницы /park/tuktut-nogait
//
// Фото: по просьбе — стадо оленей (карибу), бегущее по заснеженной тундре
// (/nt/parks/tuktut-nogait.jpg). Место и время съёмки не указаны, поэтому не
// подтверждено, что это парк; сезон на снимке — зима. Старый
// /nt/parks/tuktut-nogait.png остаётся: его использует страница провинции
// (src/data/provinces/nt.js). Галереи нет.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, Tuktut Nogait (главная): 18,890 км², ~170 км к северу от
//   Полярного круга; пологие холмы, три большие реки, крутые каньоны,
//   водопады, карибу; «один из самых изолированных парков Северной
//   Америки»; открыт с ограничениями — походы и сплав запрещены в каньонах
//   Hornaday ниже озера Uyarsivik, включая La Roncière Falls; всем нужен
//   permit и регистрация; некоммерческим группам — минимум 2 лодки,
//   спутниковая связь; спасатели в Инувике — зависят от погоды и самолётов;
//   дроны запрещены (до $25,000); PO Box 91, Paulatuk NT X0E 1N0;
//   867-580-3233; infoinuvik-inuvikinfo@pc.gc.ca.
// - Parks Canada (через поиск): La Roncière Falls — 21 м (другие сайты
//   пишут 23 м → взяли 21 м Parks Canada).
// - Wikipedia / Canadian Encyclopedia: основан в 1998 (на карточках было
//   1996 → исправлено) благодаря инуитам Паулатука; «tuktut nogait» на
//   инувиалуктун — «молодые карибу»; места отёла стада Bluenose-West;
//   реки Hornaday, Brock, Roscoe; в каньонах гнездятся сапсаны, зимняки,
//   кречеты, беркуты; >400 археологических мест — стоянки, тайники, могилы,
//   опоры для каяков; овцебыки, гризли, голец, росомахи, волки; 12
//   посетителей в 2022-23.
// - Площадь: на карточках 16,340, Wikipedia 18,100, Parks Canada 18,890 →
//   взяли Parks Canada.
// - НЕ использовано: даты сезона, расстояние до Инувика, цены.

const IMAGE = '/nt/parks/tuktut-nogait.jpg';

export const TUKTUT_NOGAIT = {
  slug: 'tuktut-nogait',
  name: 'Tuktut Nogait National Park',
  shortName: 'Tuktut Nogait',
  province: 'Northwest Territories',
  tag: 'Young Caribou · Est. 1998',
  heroImage: IMAGE,
  heroCaption: 'Tuktut Nogait National Park · NT',
  description:
    'Tuktut Nogait means “young caribou” in Inuvialuktun. North of the Arctic Circle, rolling tundra, deep river canyons, and waterfalls shelter the calving grounds of the Bluenose-West caribou herd — in one of the most isolated parks in North America.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1998' },
    { label: 'Area', value: '18,890 km²' },
    { label: 'Rating', value: '4.4 ★' },
    { label: 'Visitors', value: '12 In 2022–23' },
    { label: 'Archaeological Sites', value: '400+' },
    { label: 'Arctic Circle', value: '~170 km North' },
  ],

  badges: ['Caribou Calving', 'River Canyons', 'Remote Arctic'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 1 },
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 1 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 1 },
  ],

  spotlight: {
    tag: 'Caribou Nursery',
    emoji: '🦌',
    title: 'Where The Bluenose-West Caribou Give Birth',
    text: 'The park protects the calving grounds of the Bluenose-West caribou herd. Created in 1998 through the efforts of the Inuit of Paulatuk, it also holds more than 400 archaeological sites — old campsites, food caches, graves, and kayak rests. Along the canyons of the Hornaday, Brock, and Roscoe rivers, falcons and eagles nest on steep rock walls.',
    stats: [
      { value: '12', label: 'Visitors in 2022–23', level: 'danger' },
      { value: '400+', label: 'Archaeological sites', level: 'purple' },
      { value: '21 m', label: 'La Roncière Falls', level: 'blue' },
      { value: '3', label: 'Major rivers', level: 'gold' },
    ],
  },

  attractions: [
    {
      name: 'Bluenose-West Caribou',
      icon: '🦌',
      tag: 'Iconic',
      tagLevel: 'gold',
      meta: 'Protects most of the core calving and post-calving grounds of the Bluenose West herd · Caribou return in mid-June',
      details: {
        "lead": "Parks Canada says the park encompasses most of the core calving and post-calving grounds of the Bluenose West caribou herd. The caribou return to the park in mid-June to give birth.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Calving grounds",
                "text": "Most of the herd’s core calving and post-calving grounds lie inside the park."
              },
              {
                "title": "River corridors",
                "text": "Mammals and birds are most concentrated along the park’s river corridors."
              },
              {
                "title": "Other mammals",
                "text": "Muskoxen, grizzly bears, wolves, red foxes, wolverines, Arctic ground squirrels and collared lemmings are also listed."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Timing",
                "text": "Mid-June is when caribou return to give birth. Parks Canada calls July the most reliable weather month."
              },
              {
                "title": "Wildlife viewing",
                "text": "Animal watching and photography are both on Parks Canada’s list of activities."
              },
              {
                "title": "Muskoxen",
                "text": "Muskoxen can be extremely dangerous and should not be approached. Rutting bulls are the main concern, and they will charge."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Herd size, migration route and conservation status are not given on the pages read. The park name’s meaning, “young caribou” in the earlier description, is also not stated on these pages."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no safe distance in metres for muskoxen or bears."
          },
          {
            "label": "Getting there",
            "text": "No roads or trails lead to the park. Paulatuk is 40 km by air to the west. Inuvik has daily scheduled flights from southern Canada, and Aklak Air flies Inuvik–Paulatuk on Tuesday, Wednesday and Friday (schedules may change). Charter floatplane access from Norman Wells or Inuvik to several lakes in the park is available by permit."
          },
          {
            "label": "Permit & registration",
            "text": "Paddlers and hikers must get a Parks Canada permit and register before entering. All visitors register with the Parks Canada office in Inuvik and attend an orientation session. A Superintendent’s Notice (May 29, 2025) also requires a permit for all entry and travel, fuel caching and food caching. Non-commercial paddling parties must carry a communication device (Garmin inReach is the example given) and submit contact numbers before registration."
          },
          {
            "label": "Rescue",
            "text": "The search and rescue team is based in Inuvik and shared across Western Arctic parks. Response may be delayed by poor weather, geography and aircraft availability. There are no visitor facilities in the park."
          },
          {
            "label": "Rules",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000. Firearms are not permitted in the park. It is illegal to touch, feed, approach or entice wildlife. Compasses are unreliable in some areas, so carry a GPS."
          },
          {
            "label": "Fees",
            "text": "Free admission for youth, and other fees still apply. The amounts are not stated on the pages read, because the detailed fee page was not read."
          },
          {
            "label": "Contact",
            "text": "867-580-3233, infoinuvik-inuvikinfo@pc.gc.ca, PO Box 91, Paulatuk NT X0E 1N0. The visitor centre is open year round, with no hours stated. No emergency number is given on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: wildlife",
          "url": "https://parks.canada.ca/pn-np/nt/tuktutnogait/nature-science/environ/faune_wildlife"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Hornaday River',
      icon: '🛶',
      tag: 'Paddling',
      tagLevel: 'blue',
      meta: 'Routes of 145 or 185 km · 8–12 days · Best in July · Canyons below Uyarsivik Lake are closed',
      status: {label:'Lower canyons closed',level:'caution'},
      details: {
        "lead": "Parks Canada describes two Hornaday River trips of 145 km and 185 km, each taking 8 to 12 days, with most paddlers finishing at Uyarsivik (Cache) Lake. Below that lake the river runs through canyons of extreme Class III and IV white water, and access to them is prohibited.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Upland tundra",
                "text": "The open upper river flows through rolling tundra, with wildflowers best seen on day hikes during a paddling trip."
              },
              {
                "title": "Char fishery",
                "text": "The river supports an important subsistence fishery of Arctic char for the residents of Paulatuk."
              },
              {
                "title": "Canyon scale",
                "text": "The canyons reach 170 m high, but they are in the closed section."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Trip length",
                "text": "Both routes take 8 to 12 days, and July is the best month to paddle."
              },
              {
                "title": "Two boats",
                "text": "Parks Canada highly recommends at least two watercraft per non-commercial party, to maximise self-rescue."
              },
              {
                "title": "Crossings",
                "text": "Crossing the Hornaday and Brock rivers can be extremely dangerous, especially after heavy rain and during spring melt. Attempt it only at low water and only if competent at swift-water crossings."
              },
              {
                "title": "Flash floods",
                "text": "Runoff drains fast into narrow box canyons, so avoid canyons during long rain or hot spring days."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Closure",
            "text": "Access to the canyons downstream of Uyarsivik Lake is prohibited, including La Roncière Falls. Parks Canada gives no reason, start date or end date, so the badge has no end date."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages give different numbers for the Hornaday: one page calls the Upper Hornaday 360 km and the canyons 45 km of extreme white water, while another gives routes of 145 and 185 km and about 40 km of largely unnavigable canyons in three sections. Both sets are on Parks Canada pages and neither is dated as newer. The earlier text named the Brock and Roscoe as the other two major rivers, but Parks Canada’s pages do not name them, and mention only the Brock in the safety page."
          },
          {
            "label": "Getting there",
            "text": "No roads or trails lead to the park. Paulatuk is 40 km by air to the west. Inuvik has daily scheduled flights from southern Canada, and Aklak Air flies Inuvik–Paulatuk on Tuesday, Wednesday and Friday (schedules may change). Charter floatplane access from Norman Wells or Inuvik to several lakes in the park is available by permit."
          },
          {
            "label": "Permit & registration",
            "text": "Paddlers and hikers must get a Parks Canada permit and register before entering. All visitors register with the Parks Canada office in Inuvik and attend an orientation session. A Superintendent’s Notice (May 29, 2025) also requires a permit for all entry and travel, fuel caching and food caching. Non-commercial paddling parties must carry a communication device (Garmin inReach is the example given) and submit contact numbers before registration."
          },
          {
            "label": "Rescue",
            "text": "The search and rescue team is based in Inuvik and shared across Western Arctic parks. Response may be delayed by poor weather, geography and aircraft availability. There are no visitor facilities in the park."
          },
          {
            "label": "Rules",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000. Firearms are not permitted in the park. It is illegal to touch, feed, approach or entice wildlife. Compasses are unreliable in some areas, so carry a GPS."
          },
          {
            "label": "Fees",
            "text": "Free admission for youth, and other fees still apply. The amounts are not stated on the pages read, because the detailed fee page was not read."
          },
          {
            "label": "Contact",
            "text": "867-580-3233, infoinuvik-inuvikinfo@pc.gc.ca, PO Box 91, Paulatuk NT X0E 1N0. The visitor centre is open year round, with no hours stated. No emergency number is given on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: Hornaday River",
          "url": "https://parks.canada.ca/pn-np/nt/tuktutnogait/activ/activ/2015act2"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'La Roncière Falls',
      icon: '💧',
      tag: 'Closed Area',
      tagLevel: 'danger',
      meta: 'Access to the canyons below Uyarsivik Lake is prohibited · 21 m high in the final canyon section',
      status: {label:'Canyons closed',level:'closed'},
      details: {
        "lead": "Parks Canada says access to the canyons downstream of Uyarsivik Lake on the Hornaday River is prohibited, and this includes La Roncière Falls. Hiking is permitted anywhere else, but not into the canyons around the falls.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "In the canyons",
                "text": "The falls are 21 m high and lie in the final canyon section of the Hornaday, downstream of Uyarsivik Lake. The canyons reach 170 m high."
              },
              {
                "title": "Closed to both",
                "text": "The restriction applies to hikers and to paddlers."
              },
              {
                "title": "Waterfalls in the park",
                "text": "Parks Canada lists waterfalls among the park’s features, together with rolling hills, three major rivers and steep canyons."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Hike elsewhere",
                "text": "Hiking is permitted anywhere in the park except these canyons."
              },
              {
                "title": "Canyon hazards",
                "text": "In the park’s canyons there are no guardrails at waterfalls, and edges are steep and unstable. Avoid undercut banks and overhanging cliffs."
              },
              {
                "title": "Check before you go",
                "text": "Ask the Inuvik office about the closure when you register."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Closure",
            "text": "Parks Canada does not state the reason, the start date, an end date or reopening conditions on the pages read. The badge has no end date. The park is described as “open with restrictions”."
          },
          {
            "label": "Conflict",
            "text": "Parks Canada’s Camping II page gives the falls as 21 m high, so that figure stands, although other sites say 23 m. The closure comes from the main page. The older Camping II and “Backpack the canyons” pages do not mention it, and the backpacking page still describes a Hornaday Canyons hike."
          },
          {
            "label": "Getting there",
            "text": "No roads or trails lead to the park. Paulatuk is 40 km by air to the west. Inuvik has daily scheduled flights from southern Canada, and Aklak Air flies Inuvik–Paulatuk on Tuesday, Wednesday and Friday (schedules may change). Charter floatplane access from Norman Wells or Inuvik to several lakes in the park is available by permit."
          },
          {
            "label": "Permit & registration",
            "text": "Paddlers and hikers must get a Parks Canada permit and register before entering. All visitors register with the Parks Canada office in Inuvik and attend an orientation session. A Superintendent’s Notice (May 29, 2025) also requires a permit for all entry and travel, fuel caching and food caching. Non-commercial paddling parties must carry a communication device (Garmin inReach is the example given) and submit contact numbers before registration."
          },
          {
            "label": "Rescue",
            "text": "The search and rescue team is based in Inuvik and shared across Western Arctic parks. Response may be delayed by poor weather, geography and aircraft availability. There are no visitor facilities in the park."
          },
          {
            "label": "Rules",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000. Firearms are not permitted in the park. It is illegal to touch, feed, approach or entice wildlife. Compasses are unreliable in some areas, so carry a GPS."
          },
          {
            "label": "Contact",
            "text": "867-580-3233, infoinuvik-inuvikinfo@pc.gc.ca, PO Box 91, Paulatuk NT X0E 1N0. The visitor centre is open year round, with no hours stated. No emergency number is given on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: Tuktut Nogait National Park",
          "url": "https://parks.canada.ca/pn-np/nt/tuktutnogait"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Canyon Raptors',
      icon: '🦅',
      tag: 'Birds',
      tagLevel: 'olive',
      meta: 'Peregrine falcons, rough-legged hawks, gyrfalcons and golden eagles nest on the canyon walls',
      details: {
        "lead": "Parks Canada says raptors nest along the steep walls of the river canyons: peregrine falcons, rough-legged hawks, gyrfalcons and golden eagles. The park is a major breeding and nesting ground for migratory birds.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Four raptors",
                "text": "Peregrine falcon, rough-legged hawk, gyrfalcon and golden eagle."
              },
              {
                "title": "Tundra birds",
                "text": "Tundra swans, sandhill cranes, Lapland longspurs, horned larks, jaegers, golden plovers, and Arctic and red-throated loons."
              },
              {
                "title": "Regional list",
                "text": "Parks Canada’s regional birds page lists about 30 species, including snowy owl, merlin, snow goose, willow ptarmigan and Arctic tern."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Follow the rivers",
                "text": "Birds and mammals are most concentrated along the park’s river corridors."
              },
              {
                "title": "Stay out of closed canyons",
                "text": "The Hornaday canyons below Uyarsivik Lake are closed, so raptor watching there is not allowed."
              },
              {
                "title": "Bugs",
                "text": "Mosquitoes and black flies can be very bothersome on warm, calm days. Bring repellent, a bug jacket and a bug hat."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Nesting dates, viewing spots and the best time of year for raptors are not given on the pages read. Bird watching is on the list of activities."
          },
          {
            "label": "Getting there",
            "text": "No roads or trails lead to the park. Paulatuk is 40 km by air to the west. Inuvik has daily scheduled flights from southern Canada, and Aklak Air flies Inuvik–Paulatuk on Tuesday, Wednesday and Friday (schedules may change). Charter floatplane access from Norman Wells or Inuvik to several lakes in the park is available by permit."
          },
          {
            "label": "Permit & registration",
            "text": "Paddlers and hikers must get a Parks Canada permit and register before entering. All visitors register with the Parks Canada office in Inuvik and attend an orientation session. A Superintendent’s Notice (May 29, 2025) also requires a permit for all entry and travel, fuel caching and food caching. Non-commercial paddling parties must carry a communication device (Garmin inReach is the example given) and submit contact numbers before registration."
          },
          {
            "label": "Rescue",
            "text": "The search and rescue team is based in Inuvik and shared across Western Arctic parks. Response may be delayed by poor weather, geography and aircraft availability. There are no visitor facilities in the park."
          },
          {
            "label": "Rules",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000. Firearms are not permitted in the park. It is illegal to touch, feed, approach or entice wildlife. Compasses are unreliable in some areas, so carry a GPS."
          },
          {
            "label": "Contact",
            "text": "867-580-3233, infoinuvik-inuvikinfo@pc.gc.ca, PO Box 91, Paulatuk NT X0E 1N0. The visitor centre is open year round, with no hours stated. No emergency number is given on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: wildlife",
          "url": "https://parks.canada.ca/pn-np/nt/tuktutnogait/nature-science/environ/faune_wildlife"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Ancient Sites',
      icon: '🏺',
      tag: 'Heritage',
      tagLevel: 'purple',
      meta: 'Over 360 archaeological sites · People here since 1000 AD · Tent rings, caches, hunting blinds',
      details: {
        "lead": "Parks Canada says recent surveys found over 360 archaeological sites in the park. Visitors may see tent rings, caches, rock alignments, meat drying areas and hunting blinds, especially along river corridors.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Since 1000 AD",
                "text": "Human occupation dates to about 1000 AD. The oldest sites are likely Thule or Copper Inuit, and more recent ones Inuvialuit and possibly early trappers and traders."
              },
              {
                "title": "No Dorset or Dene sites",
                "text": "None have been found to date."
              },
              {
                "title": "Inuvialuit today",
                "text": "In the north-west, people fish for Arctic char, hunt caribou and trap. Commercial or sport hunting is not permitted."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Look, don’t touch",
                "text": "Leave everything exactly as you find it. Parks Canada’s Superintendent’s Notice requires a permit for all archaeological research and collection."
              },
              {
                "title": "Paulatuk history",
                "text": "A Hudson’s Bay Company outpost opened at Letty Harbour in 1930 and closed in 1937. A Roman Catholic mission was set up at Paulatuk in 1935."
              },
              {
                "title": "Harvest rights",
                "text": "Inuvialuit beneficiaries have a right to subsistence harvesting in the park under the Inuvialuit Final Agreement and the Tuktut Nogait Agreement."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The earlier text said more than 400 archaeological sites, which came from Wikipedia. Parks Canada’s culture page says over 360, so this card uses 360."
          },
          {
            "label": "Not found",
            "text": "Graves and kayak supports are not mentioned on the page read, and nor are rules on touching or removing artefacts beyond the permit notice. No National Historic Site designation is stated. The culture page also gives “mid 18th century” for the first outsiders and 1867–68 for Father Petitot, which do not agree."
          },
          {
            "label": "Getting there",
            "text": "No roads or trails lead to the park. Paulatuk is 40 km by air to the west. Inuvik has daily scheduled flights from southern Canada, and Aklak Air flies Inuvik–Paulatuk on Tuesday, Wednesday and Friday (schedules may change). Charter floatplane access from Norman Wells or Inuvik to several lakes in the park is available by permit."
          },
          {
            "label": "Permit & registration",
            "text": "Paddlers and hikers must get a Parks Canada permit and register before entering. All visitors register with the Parks Canada office in Inuvik and attend an orientation session. A Superintendent’s Notice (May 29, 2025) also requires a permit for all entry and travel, fuel caching and food caching. Non-commercial paddling parties must carry a communication device (Garmin inReach is the example given) and submit contact numbers before registration."
          },
          {
            "label": "Rescue",
            "text": "The search and rescue team is based in Inuvik and shared across Western Arctic parks. Response may be delayed by poor weather, geography and aircraft availability. There are no visitor facilities in the park."
          },
          {
            "label": "Rules",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000. Firearms are not permitted in the park. It is illegal to touch, feed, approach or entice wildlife. Compasses are unreliable in some areas, so carry a GPS."
          },
          {
            "label": "Contact",
            "text": "867-580-3233, infoinuvik-inuvikinfo@pc.gc.ca, PO Box 91, Paulatuk NT X0E 1N0. The visitor centre is open year round, with no hours stated. No emergency number is given on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: culture",
          "url": "https://parks.canada.ca/pn-np/nt/tuktutnogait/culture"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Rolling Tundra',
      icon: '🌿',
      tag: 'Hiking',
      tagLevel: 'safe',
      meta: 'Hike anywhere except the closed canyons · Routes follow rivers, canyons and eskers · July is the most reliable month',
      details: {
        "lead": "Parks Canada says hiking is permitted anywhere in the park except the Hornaday canyons downstream from Uyarsivik Lake. Most hiking routes follow unmistakable natural landmarks such as rivers, canyons and eskers.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Open country",
                "text": "Vast expanses of tundra and broadly rolling uplands and lowlands, part of the Tundra Hills Natural Region."
              },
              {
                "title": "Wildflowers",
                "text": "Best seen while backpacking or on day hikes during paddling expeditions."
              },
              {
                "title": "Ski touring",
                "text": "Listed by Parks Canada as an activity, with backcountry camping and photography."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Bears",
                "text": "Grizzlies live throughout the park and are especially abundant in more vegetated areas. Travel in groups, make noise near streams and dense shrub, and leave the area at once if you see a large dead animal."
              },
              {
                "title": "Weather",
                "text": "Weather can be extremely hostile, with long rain, cold winds, snowstorms and frost even in mid-summer. Sudden heavy fog can appear in summer and early fall."
              },
              {
                "title": "Water",
                "text": "Giardiasis cases have been reported. Filter (under 0.5 microns), boil or chemically treat all water."
              },
              {
                "title": "Terrain",
                "text": "Avoid steep slopes in rain because of stone, sand and mud slides."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "Parks Canada says the park is open year round, though July is the most reliable weather month."
          },
          {
            "label": "Not found",
            "text": "Named hiking routes, distances, difficulty ratings and camping rules are not given on the pages read. The camping subpages were not read."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no safe distance in metres for muskoxen or bears."
          },
          {
            "label": "Getting there",
            "text": "No roads or trails lead to the park. Paulatuk is 40 km by air to the west. Inuvik has daily scheduled flights from southern Canada, and Aklak Air flies Inuvik–Paulatuk on Tuesday, Wednesday and Friday (schedules may change). Charter floatplane access from Norman Wells or Inuvik to several lakes in the park is available by permit."
          },
          {
            "label": "Permit & registration",
            "text": "Paddlers and hikers must get a Parks Canada permit and register before entering. All visitors register with the Parks Canada office in Inuvik and attend an orientation session. A Superintendent’s Notice (May 29, 2025) also requires a permit for all entry and travel, fuel caching and food caching. Non-commercial paddling parties must carry a communication device (Garmin inReach is the example given) and submit contact numbers before registration."
          },
          {
            "label": "Rescue",
            "text": "The search and rescue team is based in Inuvik and shared across Western Arctic parks. Response may be delayed by poor weather, geography and aircraft availability. There are no visitor facilities in the park."
          },
          {
            "label": "Rules",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000. Firearms are not permitted in the park. It is illegal to touch, feed, approach or entice wildlife. Compasses are unreliable in some areas, so carry a GPS."
          },
          {
            "label": "Fees",
            "text": "Free admission for youth, and other fees still apply. The amounts are not stated on the pages read, because the detailed fee page was not read."
          },
          {
            "label": "Contact",
            "text": "867-580-3233, infoinuvik-inuvikinfo@pc.gc.ca, PO Box 91, Paulatuk NT X0E 1N0. The visitor centre is open year round, with no hours stated. No emergency number is given on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: things to do",
          "url": "https://parks.canada.ca/pn-np/nt/tuktutnogait/activ"
        },
        "checked": "December 2026"
      },
    },
  ],

  wildlifeWarning:
    'Grizzly bears and wolves live in Tuktut Nogait. This is one of the most isolated parks in North America — rescue depends on weather, aircraft, and staff and may take a long time. Be fully self-reliant and capable of handling emergencies.',
  wildlife: [
    { name: 'Caribou', level: 'safe', chance: '★★★☆☆ Calving grounds' },
    { name: 'Muskox', level: 'caution', chance: '★★★☆☆ Tundra' },
    { name: 'Grizzly Bear', level: 'danger', chance: '★★☆☆☆ River valleys' },
    { name: 'Wolverine', level: 'caution', chance: '★☆☆☆☆ Rare' },
    { name: 'Peregrine Falcon', level: 'safe', chance: '★★☆☆☆ Canyons' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'July — August',
      level: 'safe',
      text: 'The short Arctic summer — the only practical time to paddle and hike, under the midnight sun.',
      rating: 5,
      note: 'Only season',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September',
      level: 'danger',
      text: 'Freeze-up comes early this far north.',
      rating: 1,
      note: 'Freeze-up',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'October — May',
      level: 'caution',
      text: 'Long polar night and extreme cold. Not a visiting season.',
      rating: 1,
      note: 'Polar night',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'June',
      level: 'olive',
      text: 'Snowmelt and caribou calving. Register, get your permit, and arrange flights in advance.',
      rating: 1,
      note: 'Planning time',
    },
  ],

  trailsNote: {
    title: 'Some Canyons Are Closed',
    text: 'Access to the Hornaday River canyons downstream of Uyarsivik Lake is prohibited, including La Roncière Falls. All visitors need a Parks Canada permit and must register before entering. Parks Canada does not rank these experiences by popularity, so this list starts with the Hornaday paddles, then hiking, fishing, winter travel and the flights in. There are no trails and rescue may be delayed by weather and aircraft.',
  },

  trailsUrl: 'https://parks.canada.ca/pn-np/nt/tuktutnogait',
  trailsLinkLabel: 'Plan Your Trip On Parks Canada',
  trailsTag: 'Ways To Visit',
  trailsTitle: { lead: 'How To', highlight: 'Explore Tuktut Nogait' },
  trails: [
    {
      "name": "Hornaday River Paddle",
      "length": "145 km",
      "time": "8–12 days",
      "area": "Main Hornaday to Uyarsivik Lake",
      "difficulty": "Novice with wilderness skills",
      "level": "caution",
      "details": {
        "lead": "Parks Canada says the upper Hornaday suits novice paddlers who have advanced wilderness camping skills. A trip starting directly on the main river is 145 km, and most paddlers finish at Uyarsivik (Cache) Lake, above the closed canyons.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Tundra river",
                "text": "The river runs through open tundra, with wildflowers best seen on day hikes during the trip."
              },
              {
                "title": "Scenic camps",
                "text": "Parks Canada has identified scenic camping sites on the Hornaday River, listed in the Hornaday River Guide from the park office."
              },
              {
                "title": "Char fishery",
                "text": "The river supports an important subsistence Arctic char fishery for Paulatuk residents."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Best month",
                "text": "July is the best time to paddle."
              },
              {
                "title": "Two boats",
                "text": "Parks Canada highly recommends at least two watercraft per non-commercial party."
              },
              {
                "title": "Crossings",
                "text": "Crossing the Hornaday and Brock can be extremely dangerous after heavy rain and during spring melt. Attempt it only at low water and only if competent at swift-water crossings."
              },
              {
                "title": "Get the guide",
                "text": "Ask the Inuvik office for the Hornaday River Guide."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Closure",
            "text": "Access to the Hornaday River canyons downstream of Uyarsivik Lake is prohibited, including La Roncière Falls. Parks Canada gives no reason, start date or end date. The older Camping II and “Backpack the canyons” pages do not mention it."
          },
          {
            "label": "Conflict",
            "text": "One Parks Canada page calls the Upper Hornaday 360 km, while another gives routes of 145 and 185 km. This card uses the route lengths, which come with the trip duration."
          },
          {
            "label": "Not found",
            "text": "No per-day distances or named camps are given on the pages read."
          },
          {
            "label": "Permit & registration",
            "text": "Paddlers and hikers must get a Parks Canada permit and register before entering. All visitors register with the Parks Canada office in Inuvik and attend an orientation session. A Superintendent’s Notice (May 29, 2025) also requires a permit for all entry and travel, fuel caching and food caching. Non-commercial paddling parties must carry a communication device (Garmin inReach is the example given) and submit contact numbers before registration."
          },
          {
            "label": "Rescue",
            "text": "The search and rescue team is based in Inuvik and shared across Western Arctic parks. Response may be delayed by poor weather, geography and aircraft availability. There are no visitor facilities in the park."
          },
          {
            "label": "Rules",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000. Firearms are not permitted. There are no designated campsites: camp anywhere except at archaeological sites. Campfires are prohibited, so use a camp stove with bottled fuel (scheduled aircraft do not carry fuel; it is sold in Inuvik and some in Paulatuk). Pack out all garbage."
          },
          {
            "label": "Fees",
            "text": "Free admission for youth, and other fees still apply. The amounts are not stated on the pages read, because the detailed fee page was not read."
          },
          {
            "label": "Contact",
            "text": "867-580-3233, infoinuvik-inuvikinfo@pc.gc.ca, PO Box 91, Paulatuk NT X0E 1N0. Western Arctic Field Unit: 81 Kingmingya Road, Inuvik NT X0E 0T0. The visitor centre is open year round, with no hours stated. No emergency number is given on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: camping and paddling",
          "url": "https://parks.canada.ca/pn-np/nt/tuktutnogait/activ/activ/activ3"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Little Hornaday Route",
      "length": "185 km",
      "time": "8–12 days",
      "area": "Hornaday Lake to Uyarsivik Lake",
      "difficulty": "Class III · Experienced",
      "level": "danger",
      "details": {
        "lead": "The longer start is from Hornaday Lake down the Little Hornaday River, 185 km in total. Parks Canada says the Little Hornaday suits experienced paddlers who can handle Class III rapids.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Class III rapids",
                "text": "The Little Hornaday is the harder start, for experienced paddlers."
              },
              {
                "title": "Joins the main river",
                "text": "The route continues down the Hornaday and, for most paddlers, ends at Uyarsivik (Cache) Lake."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Swim risk",
                "text": "Rescue is far away, so scout rapids and have a self-rescue plan."
              },
              {
                "title": "Flash floods",
                "text": "Runoff drains fast into narrow box canyons, so avoid canyons during long rain or hot spring days."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Closure",
            "text": "Access to the Hornaday River canyons downstream of Uyarsivik Lake is prohibited, including La Roncière Falls. Parks Canada gives no reason, start date or end date. The older Camping II and “Backpack the canyons” pages do not mention it."
          },
          {
            "label": "Not found",
            "text": "The pages read give no rapid locations, portage details or water-level guidance."
          },
          {
            "label": "Permit & registration",
            "text": "Paddlers and hikers must get a Parks Canada permit and register before entering. All visitors register with the Parks Canada office in Inuvik and attend an orientation session. A Superintendent’s Notice (May 29, 2025) also requires a permit for all entry and travel, fuel caching and food caching. Non-commercial paddling parties must carry a communication device (Garmin inReach is the example given) and submit contact numbers before registration."
          },
          {
            "label": "Rescue",
            "text": "The search and rescue team is based in Inuvik and shared across Western Arctic parks. Response may be delayed by poor weather, geography and aircraft availability. There are no visitor facilities in the park."
          },
          {
            "label": "Rules",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000. Firearms are not permitted. There are no designated campsites: camp anywhere except at archaeological sites. Campfires are prohibited, so use a camp stove with bottled fuel (scheduled aircraft do not carry fuel; it is sold in Inuvik and some in Paulatuk). Pack out all garbage."
          },
          {
            "label": "Fees",
            "text": "Free admission for youth, and other fees still apply. The amounts are not stated on the pages read, because the detailed fee page was not read."
          },
          {
            "label": "Contact",
            "text": "867-580-3233, infoinuvik-inuvikinfo@pc.gc.ca, PO Box 91, Paulatuk NT X0E 1N0. Western Arctic Field Unit: 81 Kingmingya Road, Inuvik NT X0E 0T0. The visitor centre is open year round, with no hours stated. No emergency number is given on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: camping and paddling",
          "url": "https://parks.canada.ca/pn-np/nt/tuktutnogait/activ/activ/activ3"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Backpack Brock & Hornaday Canyons",
      "status": {
        "label": "Hornaday canyons closed",
        "level": "caution"
      },
      "length": "Multi-day",
      "area": "Brock River & Hornaday Canyons",
      "difficulty": "Self-reliant",
      "level": "danger",
      "details": {
        "lead": "Parks Canada’s backpacking page, last modified April 2026, describes a multi-day hike along the Brock River and the Hornaday Canyons, with canyons about 170 m deep, nesting raptors and Bluenose West caribou.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Deep canyons",
                "text": "The canyons are about 170 m deep."
              },
              {
                "title": "Raptors",
                "text": "Peregrine falcons, rough-legged hawks, gyrfalcons and golden eagles nest on the canyon walls."
              },
              {
                "title": "Caribou",
                "text": "Bluenose West caribou are mentioned on the page."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Check the closure",
                "text": "Hiking is permitted anywhere except into the Hornaday canyons downstream of Uyarsivik Lake, so plan around that section."
              },
              {
                "title": "Canyon hazards",
                "text": "There are no guardrails at waterfalls, and canyon edges are steep and unstable. Avoid undercut banks and overhanging cliffs."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Closure",
            "text": "Access to the Hornaday River canyons downstream of Uyarsivik Lake is prohibited, including La Roncière Falls. Parks Canada gives no reason, start date or end date. The older Camping II and “Backpack the canyons” pages do not mention it."
          },
          {
            "label": "Conflict",
            "text": "The backpacking page still describes hiking the Hornaday Canyons, while the main page prohibits access to the canyons below Uyarsivik Lake. The badge follows the main page."
          },
          {
            "label": "Not found",
            "text": "The page gives no distance, duration, difficulty, season, start or end points."
          },
          {
            "label": "Bears & muskoxen",
            "text": "Grizzlies live throughout the park and are especially abundant in more vegetated areas. Travel in groups, make noise near streams and dense shrub, and leave at once if you see a large dead animal. Muskoxen will charge, especially rutting bulls, so never approach them. Parks Canada gives no distance in metres."
          },
          {
            "label": "Permit & registration",
            "text": "Paddlers and hikers must get a Parks Canada permit and register before entering. All visitors register with the Parks Canada office in Inuvik and attend an orientation session. A Superintendent’s Notice (May 29, 2025) also requires a permit for all entry and travel, fuel caching and food caching. Non-commercial paddling parties must carry a communication device (Garmin inReach is the example given) and submit contact numbers before registration."
          },
          {
            "label": "Rescue",
            "text": "The search and rescue team is based in Inuvik and shared across Western Arctic parks. Response may be delayed by poor weather, geography and aircraft availability. There are no visitor facilities in the park."
          },
          {
            "label": "Rules",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000. Firearms are not permitted. There are no designated campsites: camp anywhere except at archaeological sites. Campfires are prohibited, so use a camp stove with bottled fuel (scheduled aircraft do not carry fuel; it is sold in Inuvik and some in Paulatuk). Pack out all garbage."
          },
          {
            "label": "Fees",
            "text": "Free admission for youth, and other fees still apply. The amounts are not stated on the pages read, because the detailed fee page was not read."
          },
          {
            "label": "Contact",
            "text": "867-580-3233, infoinuvik-inuvikinfo@pc.gc.ca, PO Box 91, Paulatuk NT X0E 1N0. Western Arctic Field Unit: 81 Kingmingya Road, Inuvik NT X0E 0T0. The visitor centre is open year round, with no hours stated. No emergency number is given on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: backpack the canyons",
          "url": "https://parks.canada.ca/pn-np/nt/tuktutnogait/activ/activ/2017act1"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Tundra Hiking",
      "length": "No designated trails",
      "time": "Mid-June – mid-August",
      "area": "Rivers, eskers & uplands",
      "difficulty": "Self-reliant",
      "level": "caution",
      "details": {
        "lead": "There are no designated trails. Hikers follow approximate routes using landmarks such as creeks, rivers, valleys, lakes, eskers and hills, and Parks Canada says route descriptions are available from the Inuvik office.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "End of June",
                "text": "Parks Canada notes the end of June for caribou migration and wildflowers."
              },
              {
                "title": "Natural landmarks",
                "text": "Most routes follow unmistakable features such as rivers, canyons and eskers."
              },
              {
                "title": "Late season",
                "text": "Hiking can run to the third week of August."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Late-season weather",
                "text": "Hikers in late season may meet winter-like conditions and fog delays."
              },
              {
                "title": "Navigation",
                "text": "Compasses are unreliable in some areas, so carry a GPS."
              },
              {
                "title": "Leave sites alone",
                "text": "If you find tent rings or food caches, leave them undisturbed and camp elsewhere. Do not build cairns or inuksuit, and scatter any rocks used to stabilise a camp when you leave."
              },
              {
                "title": "Water",
                "text": "Giardiasis cases have been reported. Filter (under 0.5 microns), boil or chemically treat all water."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "No named routes, distances or difficulty ratings are given on the pages read."
          },
          {
            "label": "Closed area",
            "text": "Hiking is permitted anywhere except into the Hornaday canyons downstream of Uyarsivik Lake, including around La Roncière Falls."
          },
          {
            "label": "Insects",
            "text": "Mosquitoes and black flies can be very bothersome on warm, calm days, though cool temperatures and wind usually keep them away. Bring repellent, a bug jacket and a bug hat."
          },
          {
            "label": "Bears & muskoxen",
            "text": "Grizzlies live throughout the park and are especially abundant in more vegetated areas. Travel in groups, make noise near streams and dense shrub, and leave at once if you see a large dead animal. Muskoxen will charge, especially rutting bulls, so never approach them. Parks Canada gives no distance in metres."
          },
          {
            "label": "Permit & registration",
            "text": "Paddlers and hikers must get a Parks Canada permit and register before entering. All visitors register with the Parks Canada office in Inuvik and attend an orientation session. A Superintendent’s Notice (May 29, 2025) also requires a permit for all entry and travel, fuel caching and food caching. Non-commercial paddling parties must carry a communication device (Garmin inReach is the example given) and submit contact numbers before registration."
          },
          {
            "label": "Rescue",
            "text": "The search and rescue team is based in Inuvik and shared across Western Arctic parks. Response may be delayed by poor weather, geography and aircraft availability. There are no visitor facilities in the park."
          },
          {
            "label": "Rules",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000. Firearms are not permitted. There are no designated campsites: camp anywhere except at archaeological sites. Campfires are prohibited, so use a camp stove with bottled fuel (scheduled aircraft do not carry fuel; it is sold in Inuvik and some in Paulatuk). Pack out all garbage."
          },
          {
            "label": "Fees",
            "text": "Free admission for youth, and other fees still apply. The amounts are not stated on the pages read, because the detailed fee page was not read."
          },
          {
            "label": "Contact",
            "text": "867-580-3233, infoinuvik-inuvikinfo@pc.gc.ca, PO Box 91, Paulatuk NT X0E 1N0. Western Arctic Field Unit: 81 Kingmingya Road, Inuvik NT X0E 0T0. The visitor centre is open year round, with no hours stated. No emergency number is given on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: camping and hiking",
          "url": "https://parks.canada.ca/pn-np/nt/tuktutnogait/activ/activ/activ3"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Fishing",
      "length": "Arctic char & lake trout",
      "time": "Permit required",
      "area": "Park waters",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "Arctic char and lake trout are the primary species, and grayling and whitefish are also named. You need an annual or daily Parks Canada fishing permit, and Government of the NWT fishing licences are not valid in the park.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Four species",
                "text": "Arctic char, lake trout, Arctic grayling and broad whitefish, with identification notes on the Parks Canada page."
              },
              {
                "title": "Youth",
                "text": "Under-16s may fish without a permit if accompanied by a permit holder aged 16 or older. Their catch counts toward the holder’s limit."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Limit",
                "text": "The daily catch and possession limit is one fish of any species."
              },
              {
                "title": "Barbless hooks",
                "text": "Barbless single hooks only. Natural bait, chemical attractants and lead tackle under 50 g are not allowed within 100 m of park waters."
              },
              {
                "title": "Closed waters",
                "text": "All waters downstream of La Roncière Falls, and Seven Island Lake with Akluk Creek, are closed to recreational fishing."
              },
              {
                "title": "Daylight only",
                "text": "No fishing from 2 hours after sunset to 1 hour before sunrise."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "One Parks Canada page says permits are sold by the Inuvik office, while another says Inuvik or Paulatuk. The creek is spelled “Akluk” on one page and “Alkuk” on the other."
          },
          {
            "label": "Inuvialuit land",
            "text": "Fishers on Inuvialuit private lands must register with the Paulatuk Hunters and Trappers Committee, (867) 580-3004, and carry a Government of the NWT fishing permit. Park fishing regulations do not apply to Inuvialuit Final Agreement beneficiaries."
          },
          {
            "label": "Not found",
            "text": "Permit prices and the fishing season dates are not stated. A Parks Canada bulletin on special fishing restrictions, issued May 29, 2025, was not read."
          },
          {
            "label": "Permit & registration",
            "text": "Paddlers and hikers must get a Parks Canada permit and register before entering. All visitors register with the Parks Canada office in Inuvik and attend an orientation session. A Superintendent’s Notice (May 29, 2025) also requires a permit for all entry and travel, fuel caching and food caching. Non-commercial paddling parties must carry a communication device (Garmin inReach is the example given) and submit contact numbers before registration."
          },
          {
            "label": "Rescue",
            "text": "The search and rescue team is based in Inuvik and shared across Western Arctic parks. Response may be delayed by poor weather, geography and aircraft availability. There are no visitor facilities in the park."
          },
          {
            "label": "Rules",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000. Firearms are not permitted. There are no designated campsites: camp anywhere except at archaeological sites. Campfires are prohibited, so use a camp stove with bottled fuel (scheduled aircraft do not carry fuel; it is sold in Inuvik and some in Paulatuk). Pack out all garbage."
          },
          {
            "label": "Fees",
            "text": "Free admission for youth, and other fees still apply. The amounts are not stated on the pages read, because the detailed fee page was not read."
          },
          {
            "label": "Contact",
            "text": "867-580-3233, infoinuvik-inuvikinfo@pc.gc.ca, PO Box 91, Paulatuk NT X0E 1N0. Western Arctic Field Unit: 81 Kingmingya Road, Inuvik NT X0E 0T0. The visitor centre is open year round, with no hours stated. No emergency number is given on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: fishing",
          "url": "https://parks.canada.ca/pn-np/nt/tuktutnogait/activ/activ/activ4"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Winter Ski Touring",
      "length": "Skiing & snowshoeing",
      "time": "Late March – early May",
      "area": "Park & Paulatuk",
      "difficulty": "Expert",
      "level": "danger",
      "details": {
        "lead": "Winter visits are rare. Parks Canada gives late March to early May as the best time, and ski touring is on its list of activities. Skiing or snowshoeing is possible, but temperatures can fall below −30 °C with blowing snow and wind.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Ski touring",
                "text": "Listed by Parks Canada as an activity."
              },
              {
                "title": "From Paulatuk",
                "text": "Skiing in from Paulatuk is mentioned as possible for experienced travellers."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Getting in",
                "text": "By ski-equipped aircraft, or by snow machine only as far as the park boundary."
              },
              {
                "title": "Ask first",
                "text": "Contact the Parks Canada office for winter travel information. Winter-like conditions run from October to May."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "No routes, distances or gear lists are given for winter travel on the pages read."
          },
          {
            "label": "Permit & registration",
            "text": "Paddlers and hikers must get a Parks Canada permit and register before entering. All visitors register with the Parks Canada office in Inuvik and attend an orientation session. A Superintendent’s Notice (May 29, 2025) also requires a permit for all entry and travel, fuel caching and food caching. Non-commercial paddling parties must carry a communication device (Garmin inReach is the example given) and submit contact numbers before registration."
          },
          {
            "label": "Rescue",
            "text": "The search and rescue team is based in Inuvik and shared across Western Arctic parks. Response may be delayed by poor weather, geography and aircraft availability. There are no visitor facilities in the park."
          },
          {
            "label": "Rules",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000. Firearms are not permitted. There are no designated campsites: camp anywhere except at archaeological sites. Campfires are prohibited, so use a camp stove with bottled fuel (scheduled aircraft do not carry fuel; it is sold in Inuvik and some in Paulatuk). Pack out all garbage."
          },
          {
            "label": "Fees",
            "text": "Free admission for youth, and other fees still apply. The amounts are not stated on the pages read, because the detailed fee page was not read."
          },
          {
            "label": "Contact",
            "text": "867-580-3233, infoinuvik-inuvikinfo@pc.gc.ca, PO Box 91, Paulatuk NT X0E 1N0. Western Arctic Field Unit: 81 Kingmingya Road, Inuvik NT X0E 0T0. The visitor centre is open year round, with no hours stated. No emergency number is given on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: fishing and winter travel",
          "url": "https://parks.canada.ca/pn-np/nt/tuktutnogait/activ/activ/activ4"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Flights To Paulatuk & The Park",
      "length": "Fly-in only",
      "time": "Scheduled and charter",
      "area": "Inuvik · Paulatuk · lakes",
      "difficulty": "Logistics",
      "level": "blue",
      "details": {
        "lead": "No roads or trails lead from Paulatuk to the park, which is 40 km by air to the east. Aklak Air is presently the only scheduled carrier serving Paulatuk, and air charters are available from Inuvik.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Scheduled flights",
                "text": "Inuvik to Paulatuk on Tuesday, Wednesday and Friday. Schedules may change."
              },
              {
                "title": "Floatplane charters",
                "text": "Charter floatplane access from Norman Wells or Inuvik to several lakes in the park is available by permit."
              },
              {
                "title": "Inuvik hub",
                "text": "Inuvik has daily scheduled flights from southern Canada."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Aircraft Access Permit",
                "text": "Required before taking off or landing in the park. It cannot be used for wildlife viewing, filming or photography, which need separate permits."
              },
              {
                "title": "Operators",
                "text": "Commercial aircraft operators must hold a National Parks Business Licence."
              },
              {
                "title": "Respect wildlife",
                "text": "Do not circle, chase or hover over wildlife. Avoid caribou calving grounds, bird colonies and raptor nests, and keep at least 2,000 ft above ground over the park except for landing and take-off."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Apply",
            "text": "Contact Parks Canada, Western Arctic Field Unit, PO Box 1840, 81 Kingmingya Road, Inuvik NT X0E 0T0, infoinuvik-inuvikinfo@pc.gc.ca. No online application is stated. Report illegal landings or wildlife harassment to park wardens at 1-877-852-3100."
          },
          {
            "label": "Not found",
            "text": "Charter operators, landing lakes, flight times and fees are not stated on the pages read. An “Aircraft Use” PDF brochure was linked but not read."
          },
          {
            "label": "Permit & registration",
            "text": "Paddlers and hikers must get a Parks Canada permit and register before entering. All visitors register with the Parks Canada office in Inuvik and attend an orientation session. A Superintendent’s Notice (May 29, 2025) also requires a permit for all entry and travel, fuel caching and food caching. Non-commercial paddling parties must carry a communication device (Garmin inReach is the example given) and submit contact numbers before registration."
          },
          {
            "label": "Rescue",
            "text": "The search and rescue team is based in Inuvik and shared across Western Arctic parks. Response may be delayed by poor weather, geography and aircraft availability. There are no visitor facilities in the park."
          },
          {
            "label": "Rules",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000. Firearms are not permitted. There are no designated campsites: camp anywhere except at archaeological sites. Campfires are prohibited, so use a camp stove with bottled fuel (scheduled aircraft do not carry fuel; it is sold in Inuvik and some in Paulatuk). Pack out all garbage."
          },
          {
            "label": "Fees",
            "text": "Free admission for youth, and other fees still apply. The amounts are not stated on the pages read, because the detailed fee page was not read."
          },
          {
            "label": "Contact",
            "text": "867-580-3233, infoinuvik-inuvikinfo@pc.gc.ca, PO Box 91, Paulatuk NT X0E 1N0. Western Arctic Field Unit: 81 Kingmingya Road, Inuvik NT X0E 0T0. The visitor centre is open year round, with no hours stated. No emergency number is given on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: flying in and around",
          "url": "https://parks.canada.ca/pn-np/nt/tuktutnogait/visit/aero"
        },
        "checked": "December 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '🛩️',
      title: 'By Air',
      text: 'The park is reached by air. Plan your flight with Parks Canada and licensed air operators.',
      time: 'Fly-in only',
    },
    {
      icon: '🏘️',
      title: 'Paulatuk',
      text: 'The nearest community and home of the park office.',
      time: 'PO Box 91, Paulatuk',
    },
    {
      icon: '📋',
      title: 'Register First',
      text: 'Get a Parks Canada permit and register before entering. Paddling groups must submit contact numbers and carry a satellite device.',
      time: 'Before you go',
    },
  ],

  entryPass: {
    title: 'Permit & Registration Required',
    text: 'All paddlers and hikers must get a Parks Canada permit and register before entering the park.',
    buyText: 'Contact the Paulatuk office to plan your trip.',
    url: 'https://parks.canada.ca/pn-np/nt/tuktutnogait',
  },

  stay: [
    {
      icon: '🏕️',
      title: 'Wilderness Camping',
      text: 'Camp on the tundra — there are no facilities in the park.',
      links: [{ label: 'Parks Canada', url: 'https://parks.canada.ca/pn-np/nt/tuktutnogait', level: 'safe' }],
    },
  ],

  practical: [
    {
      icon: '📞',
      title: 'Park Office',
      lines: ['867-580-3233', 'infoinuvik-inuvikinfo@pc.gc.ca'],
    },
    {
      icon: '📍',
      title: 'Address',
      text: 'PO Box 91, Paulatuk, NT X0E 1N0',
    },
    {
      icon: '🚁',
      title: 'No Drones',
      text: 'Recreational drones are prohibited — fines up to $25,000.',
    },
    {
      icon: '📡',
      title: 'Satellite Device',
      text: 'Paddling parties must carry a communication device such as an inReach.',
    },
    {
      icon: '🛶',
      title: 'Two Boats',
      text: 'Parks Canada strongly recommends at least two watercraft per paddling party.',
    },
    {
      icon: '🏺',
      title: 'Leave It Be',
      text: 'Don’t disturb archaeological sites — they are part of Inuvialuit heritage.',
    },
  ],

  gallery: [],
};

export default TUKTUT_NOGAIT;
