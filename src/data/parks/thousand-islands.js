// Thousand Islands National Park — данные страницы /park/thousand-islands
//
// Фото: снимок пользователя (/on/parks/thousand-islands.jpg) — вид сверху на
// острова и воду на закате. Место съёмки не подтверждено.
// Достопримечательности с иконками, галереи нет.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, Thousand Islands (главная): гранитные острова на реке
//   Св. Лаврентия, переходная зона между Канадским щитом и горами
//   Адирондак; на острова — только на лодке; каякинг (своя лодка или
//   прокат), аудиотуры в приложении Parks Canada; кемпинг на островах и
//   oTENTik; Mallorytown — 2 County Road 5; 613-923-5261, 1-888-773-8888,
//   pnmille-iles-thousandislandsnp@pc.gc.ca; экстренно — 911; дикие
//   животные и пожары — 1-877-852-3100; закрыт на сезон до мая 2027.
// - Parks Canada, Hours (2026): Mallorytown Landing — 15 мая — 7 сентября
//   (потом самостоятельная регистрация до 12 октября); тропы Jones Creek и
//   Landons Bay — 15 мая — 12 октября; острова — 15 мая — 12 октября.
// - Parks Canada, Hiking: Jones Creek — от 20-минутных прогулок до 2-часовых
//   походов, смотровые площадки, скалы, сосны (12 км сети — Parks Canada
//   facilities, по поиску); Landons Bay — 6 троп, Lookout Trail — "лучший
//   природный вид в районе Тысячи островов" (7 км сети); Mallorytown
//   Landing — Smoky Fire Trail 850 м, Six Nations Trail 1.1 км (закрыт после
//   бури); Grenadier Island — тропы к историческим зданиям; тропы открыты
//   круглый год, но вне сезона не обслуживаются; Wolf и Hawk Loop —
//   временно закрыты (стройка парковки).
// - Parks Canada, Facilities: 19 островных участков между Kingston и
//   Brockville; на большинстве — причалы, компостные туалеты, тропы,
//   навесы, простые стоянки.
// - Wikipedia: основан в 1904 — первый национальный парк Канады к востоку
//   от Скалистых гор; до 2013 — St. Lawrence Islands National Park; 24.4 км²
//   (на карточке 24); 21 остров + островки; в Frontenac Arch Biosphere
//   Reserve; ирокезы ловили рыбу здесь летом в начале 1600-х; башня
//   Cathcart Tower на Cedar Island — история войны 1812 года.
// - НЕ использовано: виды под угрозой (полоз, черепахи) — не подтверждены.

const IMAGE = '/on/parks/thousand-islands.jpg';

export const THOUSAND_ISLANDS = {
  slug: 'thousand-islands',
  name: 'Thousand Islands National Park',
  shortName: 'Thousand Islands',
  province: 'Ontario',
  tag: 'St. Lawrence River · Est. 1904',
  heroImage: IMAGE,
  heroCaption: 'Thousand Islands region · St. Lawrence River',
  description:
    'Granite islands scattered along the St. Lawrence River, where the Canadian Shield meets the Adirondack Mountains. Paddle between them, camp on an island of your own, and explore Canada’s first national park east of the Rockies.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1904' },
    { label: 'Area', value: '24 km²' },
    { label: 'Rating', value: '4.6 ★' },
    { label: 'Island Properties', value: '19' },
    { label: 'Season', value: 'May 15 — Oct 12' },
    { label: 'Access', value: 'Boat To Islands' },
  ],

  badges: ['Paddling', 'Island Camping', 'Biosphere Reserve'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 4 },
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 1 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 3 },
  ],

  spotlight: {
    tag: 'First In The East',
    emoji: '🏝️',
    title: 'Canada’s First National Park East Of The Rockies',
    text: 'Created in 1904 and known as St. Lawrence Islands National Park until 2013, this is one of Canada’s smallest national parks — about 24 km² of islands and shoreline between Kingston and Brockville. It sits in the Frontenac Arch Biosphere Reserve, a granite bridge where the Canadian Shield crosses the river toward the Adirondacks. People have fished these islands for thousands of years, and Cathcart Tower on Cedar Island recalls the War of 1812.',
    stats: [
      { value: '1904', label: 'Park established', level: 'gold' },
      { value: '19', label: 'Island properties', level: 'blue' },
      { value: '2013', label: 'Renamed Thousand Islands', level: 'safe' },
      { value: '1812', label: 'Cathcart Tower history', level: 'danger' },
    ],
  },

  attractions: [
    {
      name: 'Island Camping',
      icon: '🏕️',
      tag: 'Iconic',
      tagLevel: 'gold',
      meta: '28 reservable and 32 first-come island campsites · Boat access only · Primitive sites with composting toilets',
      status: {label:'Closed for season',level:'closed',until:'2027-05-31'},
      details: {
        "lead": "Parks Canada lists 28 reservable and 32 first-come, first-served campsites on the park’s islands. Island access is by boat only, and campers arrange their own transportation.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Island sites",
                "text": "Primitive sites with composting toilets cost $19.50 a night. Most islands have docks, trails and simple sites."
              },
              {
                "title": "oTENTiks",
                "text": "Parks Canada lists oTENTiks at McDonald Island and Gordon Island, and says five roofed oTENTik accommodations are at Mallorytown Landing. An oTENTik is $147.50 a night."
              },
              {
                "title": "Docks",
                "text": "Shallow-water docks for campers are at Aubrey, Beau Rivage, McDonald, Camelot, Gordon, Mulcaster and Georgina. They cannot be reserved."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Permits",
                "text": "Every vessel needs a valid mooring or beaching permit, bought on arrival at the island. It is not included in camping fees."
              },
              {
                "title": "Docking limit",
                "text": "Docking is limited to 3 consecutive nights per island or mooring buoy. Overnight passes expire at 11 am."
              },
              {
                "title": "No drinking water",
                "text": "Potable water is not available on park islands. Filter, treat or boil water before drinking."
              },
              {
                "title": "Firewood",
                "text": "All firewood must be bought in the park. Collecting from the forest is prohibited."
              },
              {
                "title": "Rules",
                "text": "Check-in is at 2 pm and check-out 11 am (oTENTik check-in 3 pm). Quiet hours are 10 pm to 8 am, and liquor is prohibited on docks."
              },
              {
                "title": "Season",
                "text": "Parks Canada’s 2026 season ran May 15 to October 12. The park is temporarily closed and reopens in May 2027. Facilities are not maintained after Thanksgiving."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Reservations",
            "text": "Book at reservation.pc.gc.ca or call 1-877-737-3783. Online changes cost $11.50, by phone $13.50."
          },
          {
            "label": "No shuttle info",
            "text": "Parks Canada’s pages read give no shuttle or rental operators for reaching the islands. Its map page says to start from Mallorytown Landing."
          },
          {
            "label": "Fees",
            "text": "Youth 17 and under are free. Parks Canada’s fee page lists no per-person admission price. Daily parking is $9.50 per vehicle."
          },
          {
            "label": "Contact",
            "text": "Park office 613-923-5261 or 1-888-773-8888, pnmille-iles-thousandislandsnp@pc.gc.ca. The park is temporarily closed and reopens in May 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Report wildlife incidents and wildfires to 1-877-852-3100. Cell service varies, and many islands have a civic address at the dock to give to emergency services."
          }
        ],
        "link": {
          "label": "Parks Canada: camping in Thousand Islands",
          "url": "https://parks.canada.ca/pn-np/on/1000/activ/camping"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Landons Bay Lookout',
      icon: '🔭',
      tag: 'Viewpoint',
      tagLevel: 'blue',
      meta: 'Six trails · Lookout Trail has long been called the best natural view in the area · 1-hour loop with stairs',
      status: {label:'Off-season',level:'caution',until:'2027-05-31'},
      details: {
        "lead": "Parks Canada says you can spend an hour or all day on the six trails at Landons Bay, and that the view from the Lookout Trail has long been recognized as the best natural view in the Thousand Islands area.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Lookout Trail",
                "text": "Rated medium in the audio tour, with multiple sets of stairs. A one-hour loop."
              },
              {
                "title": "Halstead Creek and Donevan",
                "text": "Medium difficulty, a two-hour loop in the audio tour."
              },
              {
                "title": "Audio tour",
                "text": "Parks Canada’s audio tour here is about the five-lined skink and the gray ratsnake."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Off-season",
                "text": "The trails open year round for hiking and snowshoeing, but are not maintained after Thanksgiving. Parks Canada’s 2026 trail season ran May 15 to October 12."
              },
              {
                "title": "No camping",
                "text": "Camping and overnight stays are not permitted at Landons Bay."
              },
              {
                "title": "Audio tour",
                "text": "Audio tours are free on the Parks Canada National App and available any time. There is no Wi-Fi on site, so download them first."
              },
              {
                "title": "Ticks",
                "text": "Parks Canada warns of Lyme disease and anaplasmosis risk from ticks. Check yourself after walks."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Address",
            "text": "302 Thousand Islands Parkway. GPS 44.353189, -76.076254."
          },
          {
            "label": "Trail lengths",
            "text": "Parks Canada’s pages give no length for each Landons Bay trail."
          },
          {
            "label": "Contact",
            "text": "Park office 613-923-5261 or 1-888-773-8888, pnmille-iles-thousandislandsnp@pc.gc.ca. The park is temporarily closed and reopens in May 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Report wildlife incidents and wildfires to 1-877-852-3100. Cell service varies, and many islands have a civic address at the dock to give to emergency services."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking in Thousand Islands",
          "url": "https://parks.canada.ca/pn-np/on/1000/activ/randon-hike"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Jones Creek',
      icon: '🌲',
      tag: 'Hiking',
      tagLevel: 'safe',
      meta: 'Trails from an easy 20-minute walk to a moderate 2-hour hike · Trailhead on the Thousand Islands Parkway',
      status: {label:'Off-season',level:'caution',until:'2027-05-31'},
      details: {
        "lead": "Parks Canada says the trails vary from an easy 20-minute walk to a moderate 2-hour hike. The trailhead is on the Thousand Islands Parkway, north of Brown’s Bay.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Eel and Turtle Loops",
                "text": "Rated easy in the audio tour, each about a one-hour loop."
              },
              {
                "title": "Painted turtle",
                "text": "The audio tour here is about the painted turtle."
              },
              {
                "title": "History",
                "text": "Parks Canada’s landscape page describes Jones Creek as a stop to visit Indigenous encampments."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Toilet",
                "text": "A composting toilet is a quick 5-minute walk from the parking lot."
              },
              {
                "title": "No camping",
                "text": "Camping and overnight stays are not permitted at Jones Creek."
              },
              {
                "title": "Off-season",
                "text": "The trails open year round, but are not maintained after Thanksgiving. The 2026 trail season ran May 15 to October 12."
              },
              {
                "title": "Audio tour",
                "text": "Audio tours are free on the Parks Canada National App and available any time. There is no Wi-Fi on site, so download them first."
              },
              {
                "title": "Ticks",
                "text": "Parks Canada warns of Lyme disease and anaplasmosis risk from ticks. Check yourself after walks."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Address",
            "text": "1270 Thousand Islands Parkway. GPS 44.489717, -75.821567."
          },
          {
            "label": "Trail lengths",
            "text": "Parks Canada’s pages give no length for each Jones Creek trail."
          },
          {
            "label": "Contact",
            "text": "Park office 613-923-5261 or 1-888-773-8888, pnmille-iles-thousandislandsnp@pc.gc.ca. The park is temporarily closed and reopens in May 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Report wildlife incidents and wildfires to 1-877-852-3100. Cell service varies, and many islands have a civic address at the dock to give to emergency services."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking in Thousand Islands",
          "url": "https://parks.canada.ca/pn-np/on/1000/activ/randon-hike"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Mallorytown Landing',
      icon: '⛵',
      tag: 'Gateway',
      tagLevel: 'olive',
      meta: '1121 Thousand Islands Parkway · 5 oTENTiks · Boat launch · 2 km of trails',
      status: {label:'Closed for season',level:'closed',until:'2027-05-31'},
      details: {
        "lead": "The park’s mainland hub, with a visitor centre, picnic areas, a playground, butterfly gardens, a 40-metre mural and interpretive programs at the Cabin.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Stay",
                "text": "Five oTENTik roofed accommodations are on site, at $147.50 a night."
              },
              {
                "title": "On the water",
                "text": "Boats and kayaks can launch, beach and dock at Mallorytown Landing. Launching is $15.00 a day."
              },
              {
                "title": "Trails",
                "text": "Parks Canada lists 2 km of trails with easy and moderate loops, including the 850 m Smoky Fire Trail."
              },
              {
                "title": "Audio tour",
                "text": "The audio tour here is about the monarch butterfly."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Six Nations Trail",
                "text": "The 1.1 km Six Nations Trail is closed because of damage from a severe storm. Parks Canada gives no reopening date."
              },
              {
                "title": "Hours",
                "text": "In 2026 the visitor centre and washrooms were open 9:00 am to 4:00 pm from May 15 to September 7, then self-registration until October 12."
              },
              {
                "title": "Season",
                "text": "Parks Canada’s 2026 season ran May 15 to October 12. The park is temporarily closed and reopens in May 2027. Facilities are not maintained after Thanksgiving."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Parking",
            "text": "$9.50 per vehicle per day, $24.50 for a vehicle with a boat trailer (includes launch), $34.75 for a bus."
          },
          {
            "label": "Fees",
            "text": "Youth 17 and under are free. Parks Canada’s fee page lists no per-person admission price. Daily parking is $9.50 per vehicle."
          },
          {
            "label": "Contact",
            "text": "Park office 613-923-5261 or 1-888-773-8888, pnmille-iles-thousandislandsnp@pc.gc.ca. The park is temporarily closed and reopens in May 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Report wildlife incidents and wildfires to 1-877-852-3100. Cell service varies, and many islands have a civic address at the dock to give to emergency services."
          }
        ],
        "link": {
          "label": "Parks Canada: Mallorytown Landing",
          "url": "https://parks.canada.ca/pn-np/on/1000/activ/mallorytown"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Grenadier Island',
      icon: '🏚️',
      tag: 'History',
      tagLevel: 'danger',
      meta: 'Trails to historic buildings · Township Road crosses the island · Advanced paddlers only',
      status: {label:'Closed for season',level:'closed',until:'2027-05-31'},
      details: {
        "lead": "Parks Canada says trails at Central, North and East Grenadier lead to historic buildings and the Township Road that crosses the island.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Historic buildings",
                "text": "The trails lead to historic buildings. Parks Canada’s pages do not name them."
              },
              {
                "title": "Deep history",
                "text": "A ceramic pot of the Point Peninsula Culture, about 2,500 years old, was found off Grenadier Island in 1979. Early French accounts mention Toniata, believed to be Grenadier Island."
              },
              {
                "title": "Facilities",
                "text": "Parks Canada’s paddling page says Central Grenadier has drinking water and bathrooms with electricity and flush toilets. Its camping page says potable water is not available on park islands, so bring your own."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Advanced paddlers",
                "text": "Parks Canada recommends this area only for advanced paddlers, because the large channel has unpredictable conditions."
              },
              {
                "title": "Getting there",
                "text": "The closest access point is Mallorytown Landing. Every vessel needs a mooring or beaching permit, bought on arrival."
              },
              {
                "title": "Season",
                "text": "Parks Canada’s 2026 season ran May 15 to October 12. The park is temporarily closed and reopens in May 2027. Facilities are not maintained after Thanksgiving."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages give no trail lengths or building names for Grenadier Island."
          },
          {
            "label": "Contact",
            "text": "Park office 613-923-5261 or 1-888-773-8888, pnmille-iles-thousandislandsnp@pc.gc.ca. The park is temporarily closed and reopens in May 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Report wildlife incidents and wildfires to 1-877-852-3100. Cell service varies, and many islands have a civic address at the dock to give to emergency services."
          }
        ],
        "link": {
          "label": "Parks Canada: park map",
          "url": "https://parks.canada.ca/pn-np/on/1000/visit/cartes-maps"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Cedar Island',
      icon: '🗼',
      tag: 'War Of 1812',
      tagLevel: 'purple',
      meta: 'Island site on Parks Canada’s park map · Closest access: Cataraqui Canoe Club boat launch · Tower history not on Parks Canada’s pages',
      status: {label:'Closed for season',level:'closed',until:'2027-05-31'},
      details: {
        "lead": "Cedar Island is listed as site 1 on Parks Canada’s park map, with docking space and a public boat launch as the closest access point. It is also the island of Cathcart Tower, though Parks Canada’s pages give no details about the tower.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Docking",
                "text": "Parks Canada lists more than 300 ft of available docking space."
              },
              {
                "title": "Access",
                "text": "The closest access point is the Cataraqui Canoe Club public boat launch. Parking fees apply."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Permits",
                "text": "Every vessel needs a valid mooring or beaching permit, bought on arrival at the island."
              },
              {
                "title": "Plan the river",
                "text": "Parks Canada says travel on the river requires planning and attention to weather conditions. Use a navigational chart to avoid hidden rocks and shoals."
              },
              {
                "title": "Season",
                "text": "Parks Canada’s 2026 season ran May 15 to October 12. The park is temporarily closed and reopens in May 2027. Facilities are not maintained after Thanksgiving."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages give no history of Cathcart Tower, no War of 1812 details and no landing or entry rules. Ask the park office."
          },
          {
            "label": "Contact",
            "text": "Park office 613-923-5261 or 1-888-773-8888, pnmille-iles-thousandislandsnp@pc.gc.ca. The park is temporarily closed and reopens in May 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Report wildlife incidents and wildfires to 1-877-852-3100. Cell service varies, and many islands have a civic address at the dock to give to emergency services."
          }
        ],
        "link": {
          "label": "Parks Canada: park map",
          "url": "https://parks.canada.ca/pn-np/on/1000/visit/cartes-maps"
        },
        "checked": "December 2026"
      },
    },
  ],

  wildlifeWarning:
    'Many animals share these islands — coyotes, deer, foxes, beavers, and raccoons. Keep food and garbage sealed and out of reach, especially on island campsites, and never feed wildlife. Report wildlife incidents to 1-877-852-3100.',
  wildlife: [
    { name: 'White-tailed Deer', level: 'safe', chance: '★★★☆☆ Mainland trails' },
    { name: 'Raccoon', level: 'safe', chance: '★★★★☆ Campsites at night' },
    { name: 'Beaver', level: 'safe', chance: '★★★☆☆ Quiet bays' },
    { name: 'Red Fox', level: 'safe', chance: '★★☆☆☆ Forest edges' },
    { name: 'Turkey Vulture', level: 'safe', chance: '★★★★☆ Overhead' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'June — August',
      level: 'safe',
      text: 'Full services at Mallorytown Landing until early September. Prime paddling and island camping season — book campsites and oTENTiks ahead.',
      rating: 5,
      note: 'Peak season',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September — mid-October',
      level: 'danger',
      text: 'Self-serve registration after Labour Day. Island facilities and mainland trailheads stay open until mid-October.',
      rating: 4,
      note: 'Quieter',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'November — April',
      level: 'caution',
      text: 'Facilities close for the season. Trails can still be used for hiking and snowshoeing, but they are not maintained.',
      rating: 1,
      note: 'Off season',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'May',
      level: 'olive',
      text: 'The park reopens on May 15 — a quiet time to paddle before summer crowds.',
      rating: 3,
      note: 'Season opens',
    },
  ],

  trailsNote: {
    title: 'Trail Details Are Limited',
    text: 'Parks Canada does not rank trails by popularity, so this list starts with the trails its audio tours and hiking page highlight. It gives few lengths. The Six Nations Trail is closed after storm damage, and the Wolf and Hawk Loop closure still shows on the hiking page. Trails stay open in winter but are not maintained after Thanksgiving.',
  },

  trailsUrl: 'https://parks.canada.ca/pn-np/on/1000/activ/randon-hike',
  trailsLinkLabel: 'All Trails On Parks Canada',
  trails: [
    {
      "name": "Lookout Trail",
      "status": {
        "label": "Off-season",
        "level": "caution",
        "until": "2027-05-31"
      },
      "length": "Loop",
      "time": "1 hour",
      "area": "Landons Bay",
      "difficulty": "Best View",
      "level": "blue",
      "details": {
        "lead": "Parks Canada says the view from the Lookout Trail has long been recognized as the best natural view in the Thousand Islands area.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The view",
                "text": "The lookout is the draw of the six Landons Bay trails."
              },
              {
                "title": "The loop",
                "text": "Rated medium in Parks Canada’s audio tour, a one-hour loop."
              },
              {
                "title": "Stairs",
                "text": "The trail includes multiple sets of stairs."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Off-season",
                "text": "Trails stay open year round for hiking and snowshoeing, but are not maintained after Thanksgiving. The 2026 trail season ran May 15 to October 12."
              },
              {
                "title": "No camping",
                "text": "Camping and overnight stays are not permitted at Landons Bay."
              },
              {
                "title": "Audio tour",
                "text": "Free on the Parks Canada National App, any time. There is no Wi-Fi on site, so download it first."
              },
              {
                "title": "Ticks",
                "text": "Parks Canada warns of Lyme disease and anaplasmosis risk from ticks. Check yourself after walks."
              },
              {
                "title": "Dogs",
                "text": "Parks Canada advises keeping your dog on a leash, to protect it and the animals it meets."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Address",
            "text": "302 Thousand Islands Parkway. GPS 44.353189, -76.076254."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages give no length for this trail. Its hiking page says a trail brochure is available at the trailhead."
          },
          {
            "label": "Parking",
            "text": "Daily parking is $9.50 per vehicle, and a parking permit is valid at Jones Creek, Mallorytown Landing and Landons Bay. Youth 17 and under are free."
          },
          {
            "label": "Contact",
            "text": "Park office 613-923-5261 or 1-888-773-8888. The park is temporarily closed and reopens in May 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Report wildlife incidents and wildfires to 1-877-852-3100. Cell service varies."
          }
        ],
        "link": {
          "label": "Parks Canada: audio tours",
          "url": "https://parks.canada.ca/pn-np/on/1000/activ/app"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Halstead Creek & Donevan Trails",
      "status": {
        "label": "Off-season",
        "level": "caution",
        "until": "2027-05-31"
      },
      "length": "Loop",
      "time": "2 hours",
      "area": "Landons Bay",
      "difficulty": "Medium",
      "level": "caution",
      "details": {
        "lead": "A longer loop through the fields, forests and wetlands of the Landons Bay reserve, listed together in Parks Canada’s audio tour.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Habitats",
                "text": "The trails cross fields, forests and wetlands."
              },
              {
                "title": "The loop",
                "text": "Rated medium, about two hours."
              },
              {
                "title": "Network",
                "text": "Parks Canada’s services page describes a 7 km trail network at Landons Bay, with six trails and a scenic lookout."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Off-season",
                "text": "Trails stay open year round for hiking and snowshoeing, but are not maintained after Thanksgiving. The 2026 trail season ran May 15 to October 12."
              },
              {
                "title": "Audio tour",
                "text": "Free on the Parks Canada National App, any time. There is no Wi-Fi on site, so download it first."
              },
              {
                "title": "Ticks",
                "text": "Parks Canada warns of Lyme disease and anaplasmosis risk from ticks. Check yourself after walks."
              },
              {
                "title": "Dogs",
                "text": "Parks Canada advises keeping your dog on a leash, to protect it and the animals it meets."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages give no separate lengths for Halstead Creek and Donevan, and do not name the other three Landons Bay trails."
          },
          {
            "label": "Parking",
            "text": "Daily parking is $9.50 per vehicle, and a parking permit is valid at Jones Creek, Mallorytown Landing and Landons Bay. Youth 17 and under are free."
          },
          {
            "label": "Contact",
            "text": "Park office 613-923-5261 or 1-888-773-8888. The park is temporarily closed and reopens in May 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Report wildlife incidents and wildfires to 1-877-852-3100. Cell service varies."
          }
        ],
        "link": {
          "label": "Parks Canada: audio tours",
          "url": "https://parks.canada.ca/pn-np/on/1000/activ/app"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Eel & Turtle Loops",
      "status": {
        "label": "Off-season",
        "level": "caution",
        "until": "2027-05-31"
      },
      "length": "Loop",
      "time": "1 hour",
      "area": "Jones Creek",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "Two easy loops at Jones Creek, listed in Parks Canada’s audio tour. The wider Jones Creek network runs from an easy 20-minute walk to a moderate 2-hour hike.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loops",
                "text": "Rated easy, about a one-hour loop."
              },
              {
                "title": "The network",
                "text": "Parks Canada’s services page lists a 12 km network with wildlife viewing, lookout points, a scenic wetland boardwalk and geocaches."
              },
              {
                "title": "Painted turtle",
                "text": "The audio tour here is about the painted turtle."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Trailhead",
                "text": "The Jones Creek trailhead is on the Thousand Islands Parkway, north of Brown’s Bay, about 6 km east of Mallorytown Landing. A composting toilet is a 5-minute walk from the parking lot."
              },
              {
                "title": "Off-season",
                "text": "Trails stay open year round for hiking and snowshoeing, but are not maintained after Thanksgiving. The 2026 trail season ran May 15 to October 12."
              },
              {
                "title": "No camping",
                "text": "Camping and overnight stays are not permitted at Jones Creek."
              },
              {
                "title": "Ticks",
                "text": "Parks Canada warns of Lyme disease and anaplasmosis risk from ticks. Check yourself after walks."
              },
              {
                "title": "Dogs",
                "text": "Parks Canada advises keeping your dog on a leash, to protect it and the animals it meets."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Address",
            "text": "1270 Thousand Islands Parkway. GPS 44.489717, -75.821567."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages give no separate lengths for the loops and do not name the other Jones Creek trails."
          },
          {
            "label": "Parking",
            "text": "Daily parking is $9.50 per vehicle, and a parking permit is valid at Jones Creek, Mallorytown Landing and Landons Bay. Youth 17 and under are free."
          },
          {
            "label": "Contact",
            "text": "Park office 613-923-5261 or 1-888-773-8888. The park is temporarily closed and reopens in May 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Report wildlife incidents and wildfires to 1-877-852-3100. Cell service varies."
          }
        ],
        "link": {
          "label": "Parks Canada: audio tours",
          "url": "https://parks.canada.ca/pn-np/on/1000/activ/app"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Smoky Fire Trail",
      "status": {
        "label": "Off-season",
        "level": "caution",
        "until": "2027-05-31"
      },
      "length": "850 m",
      "area": "Mallorytown Landing",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "A short trail through a red pine plantation on what was once farmland. Parks Canada calls the Mallorytown trails relatively easy, though with some ups and downs.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Red pines",
                "text": "The trail passes through a red pine plantation on former farmland."
              },
              {
                "title": "Landing",
                "text": "Mallorytown Landing has a visitor centre, picnic areas, a playground, butterfly gardens and river views."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Off-season",
                "text": "Trails stay open year round for hiking and snowshoeing, but are not maintained after Thanksgiving. The 2026 trail season ran May 15 to October 12."
              },
              {
                "title": "Season",
                "text": "Mallorytown Landing’s visitor centre and washrooms were open 9:00 am to 4:00 pm from May 15 to September 7, 2026, then self-registration until October 12."
              },
              {
                "title": "Ticks",
                "text": "Parks Canada warns of Lyme disease and anaplasmosis risk from ticks. Check yourself after walks."
              },
              {
                "title": "Dogs",
                "text": "Parks Canada advises keeping your dog on a leash, to protect it and the animals it meets."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Address",
            "text": "1121 Thousand Islands Parkway (401 exit 675)."
          },
          {
            "label": "Parking",
            "text": "Daily parking is $9.50 per vehicle, and a parking permit is valid at Jones Creek, Mallorytown Landing and Landons Bay. Youth 17 and under are free."
          },
          {
            "label": "Contact",
            "text": "Park office 613-923-5261 or 1-888-773-8888. The park is temporarily closed and reopens in May 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Report wildlife incidents and wildfires to 1-877-852-3100. Cell service varies."
          }
        ],
        "link": {
          "label": "Parks Canada: Mallorytown Landing",
          "url": "https://parks.canada.ca/pn-np/on/1000/activ/mallorytown"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Mallorytown Playground Loop",
      "status": {
        "label": "Off-season",
        "level": "caution",
        "until": "2027-05-31"
      },
      "length": "Short loop",
      "time": "20–30 min",
      "area": "Mallorytown Landing",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "An easy, stroller-friendly loop around the playground and picnic area, listed in Parks Canada’s audio tour about the monarch butterfly.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Stroller friendly",
                "text": "Parks Canada rates it easy and stroller friendly, 20 to 30 minutes."
              },
              {
                "title": "Butterflies",
                "text": "The audio tour is about the monarch butterfly, and the landing has butterfly gardens."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Off-season",
                "text": "Trails stay open year round for hiking and snowshoeing, but are not maintained after Thanksgiving. The 2026 trail season ran May 15 to October 12."
              },
              {
                "title": "Audio tour",
                "text": "Free on the Parks Canada National App, any time. There is no Wi-Fi on site, so download it first."
              },
              {
                "title": "Dogs",
                "text": "Parks Canada advises keeping your dog on a leash, to protect it and the animals it meets."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages give no length for this trail. Its hiking page says a trail brochure is available at the trailhead."
          },
          {
            "label": "Parking",
            "text": "Daily parking is $9.50 per vehicle, and a parking permit is valid at Jones Creek, Mallorytown Landing and Landons Bay. Youth 17 and under are free."
          },
          {
            "label": "Contact",
            "text": "Park office 613-923-5261 or 1-888-773-8888. The park is temporarily closed and reopens in May 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Report wildlife incidents and wildfires to 1-877-852-3100. Cell service varies."
          }
        ],
        "link": {
          "label": "Parks Canada: audio tours",
          "url": "https://parks.canada.ca/pn-np/on/1000/activ/app"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Six Nations Trail",
      "status": {
        "label": "Closed",
        "level": "closed"
      },
      "length": "1.1 km",
      "area": "Mallorytown Landing",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "Parks Canada says the Six Nations Trail is closed because of damage from a recent and severe storm. It gives no reopening date.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The trail",
                "text": "1.1 km at Mallorytown Landing, rated relatively easy with some ups and downs when open."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed",
                "text": "Do not enter a closed trail. Parks Canada’s hiking page was last updated November 17, 2025, so ask the park office about its current status."
              },
              {
                "title": "Try instead",
                "text": "The 850 m Smoky Fire Trail at the same site is listed as open."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Status",
            "text": "Parks Canada’s pages give no closure date or reopening date for this trail."
          },
          {
            "label": "Contact",
            "text": "Park office 613-923-5261 or 1-888-773-8888. The park is temporarily closed and reopens in May 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Report wildlife incidents and wildfires to 1-877-852-3100. Cell service varies."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking in Thousand Islands",
          "url": "https://parks.canada.ca/pn-np/on/1000/activ/randon-hike"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Wolf & Hawk Loop",
      "status": {
        "label": "Status unconfirmed",
        "level": "caution"
      },
      "length": "Loops",
      "area": "Thousand Islands Parkway",
      "difficulty": "Check Status",
      "level": "caution",
      "details": {
        "lead": "Parks Canada closed access to the Wolf and Hawk Loop trails for construction of a new eight-space parking lot. Its closure bulletin ended on December 31, 2025, but the hiking page still shows the closure.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The closure",
                "text": "The bulletin was issued November 17, 2025 and ended December 31, 2025. The hiking page still says access is temporarily closed."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Confirm first",
                "text": "Ask the park office whether the loops have reopened before you plan a hike."
              },
              {
                "title": "Off-season",
                "text": "Trails stay open year round for hiking and snowshoeing, but are not maintained after Thanksgiving. The 2026 trail season ran May 15 to October 12."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages give no length, time or difficulty for these loops."
          },
          {
            "label": "Contact",
            "text": "Park office 613-923-5261 or 1-888-773-8888. The park is temporarily closed and reopens in May 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Report wildlife incidents and wildfires to 1-877-852-3100. Cell service varies."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking in Thousand Islands",
          "url": "https://parks.canada.ca/pn-np/on/1000/activ/randon-hike"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Grenadier Island Trails",
      "status": {
        "label": "Closed for season",
        "level": "closed",
        "until": "2027-05-31"
      },
      "length": "Island trails",
      "area": "Boat access",
      "difficulty": "History",
      "level": "danger",
      "details": {
        "lead": "Parks Canada says trails on Grenadier Island lead to historic buildings and the Township Road that crosses the island.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Historic buildings",
                "text": "Trails at Central, North and East Grenadier lead to historic buildings and the Township Road."
              },
              {
                "title": "Facilities",
                "text": "Parks Canada’s paddling page says Central Grenadier has drinking water and flush toilets. Its camping page says potable water is not available on park islands, so bring your own."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Advanced paddlers",
                "text": "Parks Canada recommends this area only for advanced paddlers, because the large channel has unpredictable conditions. The closest access point is Mallorytown Landing."
              },
              {
                "title": "Permits",
                "text": "Every vessel needs a mooring or beaching permit, bought on arrival at the island."
              },
              {
                "title": "Ticks",
                "text": "Parks Canada warns of Lyme disease and anaplasmosis risk from ticks. Check yourself after walks."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages give no trail lengths, times or difficulty for Grenadier Island."
          },
          {
            "label": "Contact",
            "text": "Park office 613-923-5261 or 1-888-773-8888. The park is temporarily closed and reopens in May 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Report wildlife incidents and wildfires to 1-877-852-3100. Cell service varies."
          }
        ],
        "link": {
          "label": "Parks Canada: park maps",
          "url": "https://parks.canada.ca/pn-np/on/1000/visit/cartes-maps"
        },
        "checked": "December 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '🚗',
      title: 'By Car',
      text: 'The park lies along the St. Lawrence between Kingston and Brockville. Mallorytown Landing, Jones Creek, and Landons Bay are reached from the Thousand Islands Parkway.',
      time: 'Mallorytown: 2 County Road 5',
    },
    {
      icon: '🛶',
      title: 'By Boat Or Kayak',
      text: 'The islands can only be reached by boat. Bring your own or rent one locally; boats launch from Mallorytown Landing.',
      time: 'Boat access only for islands',
    },
    {
      icon: '📱',
      title: 'No Boat?',
      text: 'Parks Canada lists options for visitors without a boat — check their “getting here” page before you plan an island trip.',
      time: 'Plan ahead',
    },
  ],

  entryPass: {
    title: 'Fees & Reservations',
    text: 'Regular Parks Canada fees apply. Youth 17 and under enter free. Island campsites and oTENTiks are reserved online.',
    buyText: 'After Labour Day, registration is self-serve.',
    url: 'https://reservation.pc.gc.ca',
  },

  stay: [
    {
      icon: '🏝️',
      title: 'Island Campsites',
      text: 'Primitive campsites on park islands, most with docks, shelters, and composting toilets. Bring everything you need by boat.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '⛺',
      title: 'oTENTiks',
      text: 'Ready-to-camp tent-cabins at Mallorytown Landing and on some islands.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '🏘️',
      title: 'Kingston & Gananoque',
      text: 'Stay in nearby towns along the river and visit the park for the day.',
      links: [{ label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Gananoque+Ontario', level: 'blue' }],
    },
  ],

  practical: [
    {
      icon: '📞',
      title: 'Emergency',
      lines: ['911', 'Wildlife incidents & wildfires:', '1-877-852-3100'],
    },
    {
      icon: 'ℹ️',
      title: 'Park Information',
      lines: ['613-923-5261', '1-888-773-8888'],
    },
    {
      icon: '🛶',
      title: 'On The River',
      text: 'Large ships travel the St. Lawrence. Wear a life jacket and keep clear of shipping traffic.',
    },
    {
      icon: '🎧',
      title: 'Audio Tours',
      text: 'Self-guided audio tours are available in the Parks Canada app.',
    },
    {
      icon: '🗺️',
      title: 'Trail Brochures',
      text: 'Brochures with lengths, difficulty, and lookouts are posted at trailheads.',
    },
    {
      icon: '🚁',
      title: 'No Drones',
      text: 'Recreational drones are not permitted in national parks.',
    },
  ],

  gallery: [],
};

export default THOUSAND_ISLANDS;
