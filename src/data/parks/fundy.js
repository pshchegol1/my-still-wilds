// Fundy National Park — данные страницы /park/fundy
//
// Фото: снимок пользователя (/nb/parks/fundy.jpg) — водопад в мшистом
// лесу с деревянным настилом тропы. Тот же снимок и в карточке парка
// (all-parks), где раньше стоял Hopewell Rocks (он не в нацпарке).
// Галереи нет.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, Fundy (главная): неуступленная территория мигмак;
//   «самые высокие приливы в мире»; в парке прилив до 12 м и больше; гулять
//   по дну при отливе, каноэ/каяк на приливе; водопады в акадийском лесу;
//   лосось Inner Bay of Fundy — восстановление; мост Point Wolfe закрыт с
//   8 сентября до декабря 2026 на ремонт; 8642 Route 114, NB E4H 4V2;
//   506-887-6000; fundy@pc.gc.ca; 911; не экстренно — 1-877-852-3100;
//   молодёжь бесплатно.
// - Parks Canada, Hiking: >100 км троп — от петли 0.5 км до кольца ~50 км;
//   Fundy Circuit 48 км; Dobson Trail 58 км до Riverview; Fundy Footpath
//   41 км до Big Salmon River (Wikipedia даёт 64.3 км → взяли Parks Canada).
// - Parks Canada, страницы троп: Dickson Falls 1.5 км петля, ~30 мин,
//   средняя, самый фотографируемый водопад; Third Vault Falls 7.4 км т/о,
//   3-4 ч, сложная, водопад 16 м — самый большой в парке; Matthews Head
//   4.5 км петля, 1.5-2 ч, сложная, смотровая на красном конгломерате.
// - Wikipedia: основан 10 апреля 1948 (в тексте есть и 1946 → взяли 1948,
//   как в инфобоксе и на карточке); 207 км² (на карточках 206); рядом с
//   Alma; >25 водопадов; одни из последних чистых древостоев красной ели;
//   ~38 видов млекопитающих — лоси, олени, чёрные медведи; >260 видов птиц;
//   сапсан исчез к 1948 и возвращён; 5 кемпингов (Chignecto North,
//   Headquarters, Cannontown, Point Wolfe, Lakeview) — 521 место, плюс
//   oTENTik, юрты, Ôasis; крытые мосты; гольф-поле 9 лунок Stanley Thompson;
//   303,575 посетителей 2022-23.
// - НЕ использовано: статус Dark Sky (не подтверждён в найденных
//   источниках), расстояния до Moncton/Saint John, Caribou Plain (источники
//   расходятся).

const IMAGE = '/nb/parks/fundy.jpg';

export const FUNDY = {
  slug: 'fundy',
  name: 'Fundy National Park',
  shortName: 'Fundy',
  province: 'New Brunswick',
  tag: 'World’s Highest Tides · Est. 1948',
  heroImage: IMAGE,
  heroCaption: 'Fundy National Park · NB',
  description:
    'On the shore of the Bay of Fundy, home of the world’s highest tides. Walk the ocean floor at low tide, paddle in on the rising water, then hike inland through Acadian forest to more than 25 waterfalls.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1948' },
    { label: 'Area', value: '207 km²' },
    { label: 'Rating', value: '4.6 ★' },
    { label: 'Tides', value: 'Up To 12 m+' },
    { label: 'Waterfalls', value: '25+' },
    { label: 'Trails', value: '100+ km' },
  ],

  badges: ['Highest Tides', 'Waterfalls', 'Acadian Forest'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 5 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 3 },
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 2 },
  ],

  spotlight: {
    tag: 'Tidal Wonder',
    emoji: '🌊',
    title: 'The Ocean Floor Twice A Day',
    text: 'The Bay of Fundy has the highest tides in the world. In the park, the water rises 12 metres or more — so a beach you walk across in the morning can be under the sea by afternoon. At low tide you can explore the exposed ocean floor; at high tide, you can paddle over the same spot. Inland, the Acadian forest hides more than 25 waterfalls and some of the last pure red spruce stands in eastern North America.',
    stats: [
      { value: '12 m+', label: 'Tidal range in the park', level: 'blue' },
      { value: '25+', label: 'Waterfalls', level: 'safe' },
      { value: '16 m', label: 'Third Vault Falls', level: 'gold' },
      { value: '260+', label: 'Bird species recorded', level: 'olive' },
    ],
  },

  attractions: [
    {
      name: 'Walk The Ocean Floor',
      icon: '🦀',
      iconSrc: '/icons/attractions/crab-thin.svg',
      tag: 'Iconic',
      tagLevel: 'gold',
      meta: 'Alma Beach: 100 m boardwalk, then over 1 km of tidal flats at low tide · Tides rise 12 m or more · Parking closed for construction',
      status: {label:'Parking closed',level:'caution',until:'2027-06-01'},
      details: {
        "lead": "Parks Canada says the difference between high and low tide can reach 12 metres, and 16 m at the head of the bay. At Alma Beach you can walk over 1 km out on the tidal flats at low tide.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Alma Beach",
                "text": "A wheelchair-accessible boardwalk of 100 m, about 10 minutes one way, leads to the beach."
              },
              {
                "title": "Tidal flats",
                "text": "At low tide the exposed flats stretch over 1 km, and the water rises 12 m or more."
              },
              {
                "title": "Guided walks",
                "text": "Parks Canada offers naturalist beach walks in spring, summer and fall."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Footwear",
                "text": "Bring rubber boots or aqua socks."
              },
              {
                "title": "Check the tide",
                "text": "Parks Canada links to Canadian Hydrographic Service tide predictions at tides.gc.ca, station 140. The tide cycle averages 6 h 13 min between high and low."
              },
              {
                "title": "Closed in 2026",
                "text": "The Alma Beach parking lot and trailhead are closed for construction, as noted on the trail conditions page."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no written tide safety rules, no tide times and no date for the end of the construction closure. Check the tide table before you go."
          },
          {
            "label": "Permit",
            "text": "A bulletin issued April 1, 2026 says a personal use permit is required for hiking, beaches, paddling, camping and parking. The permit price is not stated."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Parks Canada’s fee page is dated December 2025 and does not label its amounts as 2026."
          },
          {
            "label": "Contact",
            "text": "Headquarters at 8642 Route 114. Phone 506-887-6000, fundy@pc.gc.ca. The Headquarters Visitor Centre is open Sunday to Thursday 9 a.m. to 4:45 p.m. and Friday and Saturday 8 a.m. to 6:45 p.m. until May 14, 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada notes that the park is remote, so help may take time, and cell coverage is not available everywhere. Non-emergency incidents: 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: Alma Beach",
          "url": "https://parks.canada.ca/pn-np/nb/fundy/visit/sentiers-trails/alma"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Dickson Falls',
      icon: '💧',
      iconSrc: '/icons/attractions/waterfall-thin.svg',
      tag: 'Easy Walk',
      tagLevel: 'safe',
      meta: '1.5 km loop, 30 minutes · Boardwalk and stairs · Moderate · No bikes',
      details: {
        "lead": "Parks Canada lists Dickson Falls as a 1.5 km loop of about 30 minutes, rated moderate, with boardwalk and stairs.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Most photographed falls",
                "text": "Parks Canada calls it the park’s most photographed waterfall."
              },
              {
                "title": "Boardwalk",
                "text": "A boardwalk and stairs lead through the valley."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "No bikes",
                "text": "Bicycling is prohibited on this trail, one of 19 named trails in a bulletin issued April 1, 2026."
              },
              {
                "title": "Conditions",
                "text": "Check the park’s trail conditions page before you go, as notes there change through the season."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s trail page does not give the trailhead location, the elevation or the height of the falls."
          },
          {
            "label": "Permit",
            "text": "A bulletin issued April 1, 2026 says a personal use permit is required for hiking, beaches, paddling, camping and parking. The permit price is not stated."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Parks Canada’s fee page is dated December 2025 and does not label its amounts as 2026."
          },
          {
            "label": "Contact",
            "text": "Headquarters at 8642 Route 114. Phone 506-887-6000, fundy@pc.gc.ca. The Headquarters Visitor Centre is open Sunday to Thursday 9 a.m. to 4:45 p.m. and Friday and Saturday 8 a.m. to 6:45 p.m. until May 14, 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada notes that the park is remote, so help may take time, and cell coverage is not available everywhere. Non-emergency incidents: 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: Dickson Falls",
          "url": "https://parks.canada.ca/pn-np/nb/fundy/visit/sentiers-trails/dickson"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Third Vault Falls',
      icon: '🌊',
      tag: 'Biggest Falls',
      tagLevel: 'blue',
      meta: '16 m, the park’s highest falls · 7.4 km return, 3 to 4 hours · Difficult, steep sections · Limited access',
      status: {label:'Limited access',level:'caution',until:'2027-05-15'},
      details: {
        "lead": "Parks Canada lists Third Vault Falls as 7.4 km return, 3 to 4 hours, rated difficult with steep sections. The falls are 16 m high, the highest in the park.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Highest falls",
                "text": "At 16 m, the park’s highest waterfall."
              },
              {
                "title": "The hike",
                "text": "The trail runs through the forest, with steep sections."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Wet and muddy",
                "text": "The trail conditions page notes limited access, wet and muddy sections, and high water at stream crossings (November 21, 2026)."
              },
              {
                "title": "Laverty Road closed",
                "text": "The Laverty Road closure adds 1 km each way to reach Third Vault Falls."
              },
              {
                "title": "No bikes",
                "text": "Bicycling is prohibited on this trail, one of 19 named trails in a bulletin issued April 1, 2026."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s trail page does not describe the river crossing or give the trailhead. The Fundy Circuit page says crossings close when hazardous, with signs posted at the trailhead."
          },
          {
            "label": "Permit",
            "text": "A bulletin issued April 1, 2026 says a personal use permit is required for hiking, beaches, paddling, camping and parking. The permit price is not stated."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Parks Canada’s fee page is dated December 2025 and does not label its amounts as 2026."
          },
          {
            "label": "Contact",
            "text": "Headquarters at 8642 Route 114. Phone 506-887-6000, fundy@pc.gc.ca. The Headquarters Visitor Centre is open Sunday to Thursday 9 a.m. to 4:45 p.m. and Friday and Saturday 8 a.m. to 6:45 p.m. until May 14, 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada notes that the park is remote, so help may take time, and cell coverage is not available everywhere. Non-emergency incidents: 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: Third Vault Falls",
          "url": "https://parks.canada.ca/pn-np/nb/fundy/visit/sentiers-trails/thirdvault"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Point Wolfe Covered Bridge',
      icon: '🌉',
      tag: 'Landmark',
      tagLevel: 'danger',
      meta: 'Closed to vehicles and foot traffic since September 8, 2026 · Rehabilitation, reopening “December 2026” · Detours posted',
      status: {label:'Closed',level:'closed',until:'2026-12-31'},
      details: {
        "lead": "The Point Wolfe Covered Bridge is closed to vehicles and foot traffic from September 8, 2026 “until December 2026” for rehabilitation. No reopening notice or date has been published.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Clearance",
                "text": "The bridge allows vehicles and equipment up to 7.3 m (24 ft) long and 4.4 m (14.4 ft) high."
              },
              {
                "title": "Affected areas",
                "text": "While closed, Point Wolfe Campground, shelter and beach, several backcountry sites, and parts of the Fundy Footpath and Trans Canada Trail are cut off."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Detour A",
                "text": "The Goose River trail to the Bennett Lake parking lot, 15.1 km total."
              },
              {
                "title": "Detour B",
                "text": "The Goose River trail to the Foster Brook parking lot, 7.9 km total."
              },
              {
                "title": "Trailheads",
                "text": "The Shiphaven, Marven Lake, Coppermine and Goose River trailheads are affected."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s bridge page gives no history beyond one “journey back in time” line, and no confirmed reopening date. The page still showed the closure on December 4, 2026."
          },
          {
            "label": "Roads",
            "text": "The Point Wolfe road is also closed for the season, as listed on the trail conditions page."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Parks Canada’s fee page is dated December 2025 and does not label its amounts as 2026."
          },
          {
            "label": "Contact",
            "text": "Headquarters at 8642 Route 114. Phone 506-887-6000, fundy@pc.gc.ca. The Headquarters Visitor Centre is open Sunday to Thursday 9 a.m. to 4:45 p.m. and Friday and Saturday 8 a.m. to 6:45 p.m. until May 14, 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada notes that the park is remote, so help may take time, and cell coverage is not available everywhere. Non-emergency incidents: 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: Covered bridge",
          "url": "https://parks.canada.ca/pn-np/nb/fundy/visit/pont-couvert-covered-bridge"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Paddle The Tide',
      icon: '🛶',
      tag: 'On The Water',
      tagLevel: 'purple',
      meta: 'Bennett Lake when ice-free · Wolfe Lake from August 1 · Guided sea kayaking near Alma',
      details: {
        "lead": "Parks Canada’s paddling page lists Bennett Lake, open when ice-free, and Wolfe Lake, open from August 1 until it freezes. Guided sea kayaking near Alma is run by Outdoor Elements.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Bennett Lake",
                "text": "Open to paddling when the lake is ice-free. Outdoor Elements rents kayaks, canoes and paddle boards at the Bennett Lake Boathouse."
              },
              {
                "title": "Wolfe Lake",
                "text": "Open from August 1 until it freezes. Fishing there is fly-fishing only and catch-and-release, with barbless hooks."
              },
              {
                "title": "Sea kayaking",
                "text": "Guided sea kayaking near Alma, on the bay’s tides."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Outfitter",
                "text": "Outdoor Elements: 506-433-3060 or 877-433-3060, info@outdoorelements.ca."
              },
              {
                "title": "Treat the water",
                "text": "Parks Canada says to treat all surface water, by boiling for 10 minutes or filtering."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s paddling page gives no tide rules for sea kayaking and no rental prices. Ask the outfitter."
          },
          {
            "label": "Permit",
            "text": "A bulletin issued April 1, 2026 says a personal use permit is required for hiking, beaches, paddling, camping and parking. The permit price is not stated."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Parks Canada’s fee page is dated December 2025 and does not label its amounts as 2026."
          },
          {
            "label": "Contact",
            "text": "Headquarters at 8642 Route 114. Phone 506-887-6000, fundy@pc.gc.ca. The Headquarters Visitor Centre is open Sunday to Thursday 9 a.m. to 4:45 p.m. and Friday and Saturday 8 a.m. to 6:45 p.m. until May 14, 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada notes that the park is remote, so help may take time, and cell coverage is not available everywhere. Non-emergency incidents: 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: Paddling",
          "url": "https://parks.canada.ca/pn-np/nb/fundy/activ/pagaie-paddling"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Fundy Footpath',
      icon: '🥾',
      iconSrc: '/icons/attractions/trail-thin.svg',
      tag: 'Backcountry',
      tagLevel: 'olive',
      meta: 'About 41 km of coast between the Goose River trail and the Big Salmon River · Backcountry · Parts cut off by the bridge closure',
      status: {label:'Partly closed',level:'caution',until:'2027-05-15'},
      details: {
        "lead": "The park’s hiking page lists the Fundy Footpath as 41 km to the Big Salmon River. Parks Canada has no dedicated page for it among the pages read here, and Wikipedia gives a longer 64.3 km.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Coastal backcountry",
                "text": "The footpath is a backcountry route along the coast toward the Big Salmon River near St. Martins."
              },
              {
                "title": "Fundy Circuit",
                "text": "The separate Fundy Circuit is 48 km on seven linked trails, 3 to 5 days, with backcountry campsites that need reservations."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Bridge closure",
                "text": "Parts of the footpath and the Goose River trailhead are affected by the Point Wolfe Covered Bridge closure. Goose River is also listed as closed for the season since November 1, 2026."
              },
              {
                "title": "Backcountry fee",
                "text": "The fee page lists $15.00 for an adult in the backcountry, plus a reservation fee of $11.50 online or $13.50 by phone."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no footpath page, no tide-crossing rules, no permit steps and no shuttle details. Contact the park before you plan a trip."
          },
          {
            "label": "Permit",
            "text": "A bulletin issued April 1, 2026 says a personal use permit is required for hiking, beaches, paddling, camping and parking. The permit price is not stated."
          },
          {
            "label": "Contact",
            "text": "Headquarters at 8642 Route 114. Phone 506-887-6000, fundy@pc.gc.ca. The Headquarters Visitor Centre is open Sunday to Thursday 9 a.m. to 4:45 p.m. and Friday and Saturday 8 a.m. to 6:45 p.m. until May 14, 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada notes that the park is remote, so help may take time, and cell coverage is not available everywhere. Non-emergency incidents: 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: Hiking trails",
          "url": "https://parks.canada.ca/pn-np/nb/fundy/visit/sentiers-trails"
        },
        "checked": "December 2026"
      },
    },
  ],

  wildlifeWarning:
    'Moose, white-tailed deer, and black bears live in the park. Keep your distance, store food properly, and drive carefully at dawn and dusk. On the shore, the real danger is the tide — it comes in fast and can cut you off from the beach exit.',
  wildlife: [
    { name: 'Moose', level: 'caution', chance: '★★☆☆☆ Forest & bogs' },
    { name: 'White-tailed Deer', level: 'safe', chance: '★★★☆☆ Roadsides' },
    { name: 'Black Bear', level: 'danger', chance: '★★☆☆☆ Forest' },
    { name: 'Peregrine Falcon', level: 'safe', chance: '★★☆☆☆ Sea cliffs' },
    { name: 'Shorebirds', level: 'safe', chance: '★★★☆☆ Tidal flats' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'June — August',
      level: 'safe',
      text: 'Peak season for camping, beach walks at low tide, and paddling. Campgrounds fill up — reserve ahead.',
      rating: 5,
      note: 'Main season',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September — October',
      level: 'danger',
      text: 'Brilliant Acadian-forest colours along the waterfall trails. Point Wolfe Covered Bridge is closed for repairs until December 2026.',
      rating: 5,
      note: 'Fall colours',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'April — May',
      level: 'olive',
      text: 'Snowmelt makes the waterfalls at their strongest. Some services open later — check hours before you go.',
      rating: 3,
      note: 'Full waterfalls',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'December — March',
      level: 'caution',
      text: 'The park is always open, with winter activities offered. Check Parks Canada for current winter services.',
      rating: 2,
      note: 'Quiet season',
    },
  ],

  trailsNote: {
    title: 'Check The Tide Before You Head Out',
    text: 'Tides here rise 12 metres or more. Check tide times before walking on the beach, and leave well before the water returns. Parks Canada does not rank its trails by popularity, so this list starts with the park’s best-known falls and the Alma Beach tidal flats. Several trails are closed for the season or for repairs.',
  },

  trailsUrl: 'https://www.parks.canada.ca/pn-np/nb/fundy/visit/sentiers-trails',
  trailsLinkLabel: 'All Trails On Parks Canada',
  trails: [
    {
      "name": "Dickson Falls",
      "length": "1.5 km loop",
      "time": "30 min",
      "area": "Forest & brook",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "Parks Canada lists Dickson Falls as a 1.5 km loop of about 30 minutes, rated moderate, with boardwalk and stairs.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Most photographed falls",
                "text": "Parks Canada calls it the park’s most photographed waterfall."
              },
              {
                "title": "Boardwalk",
                "text": "A boardwalk and stairs lead through the valley."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "No bikes",
                "text": "Bicycling is prohibited on this trail, one of 19 named trails in a bulletin issued April 1, 2026."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s trail page does not give the trailhead location, the elevation or the height of the falls."
          },
          {
            "label": "Conditions",
            "text": "Check the park’s trail conditions page before you go. Several trails and roads are closed for the season or for repairs."
          },
          {
            "label": "Permit",
            "text": "A bulletin issued April 1, 2026 says a personal use permit is required for hiking, beaches, paddling, camping and parking. The permit price is not stated."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Parks Canada’s fee page is dated December 2025 and does not label its amounts as 2026."
          },
          {
            "label": "Contact",
            "text": "Headquarters at 8642 Route 114. Phone 506-887-6000, fundy@pc.gc.ca. The Headquarters Visitor Centre is open Sunday to Thursday 9 a.m. to 4:45 p.m. and Friday and Saturday 8 a.m. to 6:45 p.m. until May 14, 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada notes that the park is remote, so help may take time, and cell coverage is not available everywhere. Non-emergency incidents: 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: Dickson Falls",
          "url": "https://parks.canada.ca/pn-np/nb/fundy/visit/sentiers-trails/dickson"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Third Vault Falls",
      "status": {
        "label": "Limited access",
        "level": "caution",
        "until": "2027-05-15"
      },
      "length": "7.4 km return",
      "time": "3–4 hours",
      "area": "Forest",
      "difficulty": "Difficult",
      "level": "danger",
      "details": {
        "lead": "The falls are 16 m high, the highest in the park. Parks Canada rates the trail difficult, with steep sections.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Highest falls",
                "text": "At 16 m, the park’s highest waterfall."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Wet and muddy",
                "text": "The trail conditions page notes limited access, wet and muddy sections, and high water at stream crossings (November 21, 2026)."
              },
              {
                "title": "Laverty Road closed",
                "text": "The Laverty Road closure adds 1 km each way to reach Third Vault Falls."
              },
              {
                "title": "No bikes",
                "text": "Bicycling is prohibited on this trail, one of 19 named trails in a bulletin issued April 1, 2026."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s trail page does not describe the river crossing or give the trailhead."
          },
          {
            "label": "Conditions",
            "text": "Check the park’s trail conditions page before you go. Several trails and roads are closed for the season or for repairs."
          },
          {
            "label": "Permit",
            "text": "A bulletin issued April 1, 2026 says a personal use permit is required for hiking, beaches, paddling, camping and parking. The permit price is not stated."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Parks Canada’s fee page is dated December 2025 and does not label its amounts as 2026."
          },
          {
            "label": "Contact",
            "text": "Headquarters at 8642 Route 114. Phone 506-887-6000, fundy@pc.gc.ca. The Headquarters Visitor Centre is open Sunday to Thursday 9 a.m. to 4:45 p.m. and Friday and Saturday 8 a.m. to 6:45 p.m. until May 14, 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada notes that the park is remote, so help may take time, and cell coverage is not available everywhere. Non-emergency incidents: 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: Third Vault Falls",
          "url": "https://parks.canada.ca/pn-np/nb/fundy/visit/sentiers-trails/thirdvault"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Alma Beach",
      "status": {
        "label": "Parking closed",
        "level": "caution",
        "until": "2027-06-01"
      },
      "length": "100 m one way",
      "time": "10 min",
      "area": "Tidal flats",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "A wheelchair-accessible boardwalk leads to the beach. At low tide the exposed flats stretch over 1 km, and the water rises 12 m or more.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Tidal flats",
                "text": "Walk over 1 km out on the flats at low tide."
              },
              {
                "title": "Guided walks",
                "text": "Parks Canada offers naturalist beach walks in spring, summer and fall."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Footwear",
                "text": "Bring rubber boots or aqua socks."
              },
              {
                "title": "Check the tide",
                "text": "Parks Canada links to tide predictions at tides.gc.ca, station 140. A tide cycle averages 6 h 13 min between high and low."
              },
              {
                "title": "Closed in 2026",
                "text": "The Alma Beach parking lot and trailhead are closed for construction, with no end date given."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conditions",
            "text": "Check the park’s trail conditions page before you go. Several trails and roads are closed for the season or for repairs."
          },
          {
            "label": "Permit",
            "text": "A bulletin issued April 1, 2026 says a personal use permit is required for hiking, beaches, paddling, camping and parking. The permit price is not stated."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Parks Canada’s fee page is dated December 2025 and does not label its amounts as 2026."
          },
          {
            "label": "Contact",
            "text": "Headquarters at 8642 Route 114. Phone 506-887-6000, fundy@pc.gc.ca. The Headquarters Visitor Centre is open Sunday to Thursday 9 a.m. to 4:45 p.m. and Friday and Saturday 8 a.m. to 6:45 p.m. until May 14, 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada notes that the park is remote, so help may take time, and cell coverage is not available everywhere. Non-emergency incidents: 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: Alma Beach",
          "url": "https://parks.canada.ca/pn-np/nb/fundy/visit/sentiers-trails/alma"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Matthews Head",
      "length": "4.5 km loop",
      "time": "1.5–2 hours",
      "area": "Coast & forest",
      "difficulty": "Difficult",
      "level": "danger",
      "details": {
        "lead": "A 4.5 km loop of 1.5 to 2 hours, rated difficult, with a lookout on red conglomerate rock over the coast.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Coastal lookout",
                "text": "A viewpoint on red conglomerate rock."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Treat the water",
                "text": "Parks Canada says to treat all surface water, by boiling for 10 minutes or filtering."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "This trail was described from an earlier reading of Parks Canada’s trail page. It was not reread in December 2026, so check the trail conditions page for its status."
          },
          {
            "label": "Conditions",
            "text": "Check the park’s trail conditions page before you go. Several trails and roads are closed for the season or for repairs."
          },
          {
            "label": "Permit",
            "text": "A bulletin issued April 1, 2026 says a personal use permit is required for hiking, beaches, paddling, camping and parking. The permit price is not stated."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Parks Canada’s fee page is dated December 2025 and does not label its amounts as 2026."
          },
          {
            "label": "Contact",
            "text": "Headquarters at 8642 Route 114. Phone 506-887-6000, fundy@pc.gc.ca. The Headquarters Visitor Centre is open Sunday to Thursday 9 a.m. to 4:45 p.m. and Friday and Saturday 8 a.m. to 6:45 p.m. until May 14, 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada notes that the park is remote, so help may take time, and cell coverage is not available everywhere. Non-emergency incidents: 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking trails",
          "url": "https://parks.canada.ca/pn-np/nb/fundy/visit/sentiers-trails"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Fundy Circuit",
      "status": {
        "label": "Partly closed",
        "level": "caution",
        "until": "2027-05-15"
      },
      "length": "48 km",
      "time": "3–5 days",
      "area": "Backcountry",
      "difficulty": "Backcountry",
      "level": "danger",
      "details": {
        "lead": "The Fundy Circuit links seven trails in a 48 km backcountry route of 3 to 5 days, with backcountry campsites that need reservations.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Seven linked trails",
                "text": "A circuit of seven trails through the park’s backcountry."
              },
              {
                "title": "Backcountry campsites",
                "text": "Campsites must be reserved."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Crossings",
                "text": "Parks Canada says crossings are closed when hazardous, with signs posted at the trailhead."
              },
              {
                "title": "Closed trailheads",
                "text": "Coppermine, Shiphaven, Goose River, Marven Lake and Foster Brook are listed as closed for the season since November 1, 2026."
              },
              {
                "title": "Treat the water",
                "text": "Parks Canada says to treat all surface water, by boiling for 10 minutes or filtering."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Backcountry fee",
            "text": "The fee page lists $15.00 for an adult in the backcountry, plus a reservation fee of $11.50 online or $13.50 by phone."
          },
          {
            "label": "Footpath",
            "text": "The Fundy Circuit is not the Fundy Footpath."
          },
          {
            "label": "Conditions",
            "text": "Check the park’s trail conditions page before you go. Several trails and roads are closed for the season or for repairs."
          },
          {
            "label": "Permit",
            "text": "A bulletin issued April 1, 2026 says a personal use permit is required for hiking, beaches, paddling, camping and parking. The permit price is not stated."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Parks Canada’s fee page is dated December 2025 and does not label its amounts as 2026."
          },
          {
            "label": "Contact",
            "text": "Headquarters at 8642 Route 114. Phone 506-887-6000, fundy@pc.gc.ca. The Headquarters Visitor Centre is open Sunday to Thursday 9 a.m. to 4:45 p.m. and Friday and Saturday 8 a.m. to 6:45 p.m. until May 14, 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada notes that the park is remote, so help may take time, and cell coverage is not available everywhere. Non-emergency incidents: 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: Fundy Circuit",
          "url": "https://parks.canada.ca/pn-np/nb/fundy/visit/sentiers-trails/circuit"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Dobson Trail",
      "status": {
        "label": "Partly closed",
        "level": "caution",
        "until": "2027-05-15"
      },
      "length": "58 km",
      "time": "Multi-day",
      "area": "To Riverview",
      "difficulty": "Backcountry",
      "level": "danger",
      "details": {
        "lead": "Parks Canada’s hiking page lists the Dobson Trail as 58 km to Riverview.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Long distance",
                "text": "The longest trail Parks Canada lists, at 58 km."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Laverty Road closed",
                "text": "The Dobson Link is affected by the Laverty Road closure, which adds 6.5 km each way."
              },
              {
                "title": "Treat the water",
                "text": "Parks Canada says to treat all surface water, by boiling for 10 minutes or filtering."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no time, elevation or campsite details for the Dobson Trail."
          },
          {
            "label": "Conditions",
            "text": "Check the park’s trail conditions page before you go. Several trails and roads are closed for the season or for repairs."
          },
          {
            "label": "Permit",
            "text": "A bulletin issued April 1, 2026 says a personal use permit is required for hiking, beaches, paddling, camping and parking. The permit price is not stated."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Parks Canada’s fee page is dated December 2025 and does not label its amounts as 2026."
          },
          {
            "label": "Contact",
            "text": "Headquarters at 8642 Route 114. Phone 506-887-6000, fundy@pc.gc.ca. The Headquarters Visitor Centre is open Sunday to Thursday 9 a.m. to 4:45 p.m. and Friday and Saturday 8 a.m. to 6:45 p.m. until May 14, 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada notes that the park is remote, so help may take time, and cell coverage is not available everywhere. Non-emergency incidents: 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking trails",
          "url": "https://parks.canada.ca/pn-np/nb/fundy/visit/sentiers-trails"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Fundy Footpath",
      "status": {
        "label": "Partly closed",
        "level": "caution",
        "until": "2027-05-15"
      },
      "length": "41 km",
      "time": "Multi-day",
      "area": "To Big Salmon River",
      "difficulty": "Backcountry",
      "level": "danger",
      "details": {
        "lead": "The park’s hiking page lists the Fundy Footpath as 41 km to the Big Salmon River. Wikipedia gives a longer 64.3 km.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Coastal backcountry",
                "text": "A backcountry route along the coast toward the Big Salmon River near St. Martins."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Bridge closure",
                "text": "Parts of the footpath and the Goose River trailhead are affected by the Point Wolfe Covered Bridge closure, which runs from September 8, 2026 until December 2026."
              },
              {
                "title": "Treat the water",
                "text": "Parks Canada says to treat all surface water, by boiling for 10 minutes or filtering."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no footpath page, no tide-crossing rules, no permit steps and no shuttle details. Contact the park before you plan a trip."
          },
          {
            "label": "Conditions",
            "text": "Check the park’s trail conditions page before you go. Several trails and roads are closed for the season or for repairs."
          },
          {
            "label": "Permit",
            "text": "A bulletin issued April 1, 2026 says a personal use permit is required for hiking, beaches, paddling, camping and parking. The permit price is not stated."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Parks Canada’s fee page is dated December 2025 and does not label its amounts as 2026."
          },
          {
            "label": "Contact",
            "text": "Headquarters at 8642 Route 114. Phone 506-887-6000, fundy@pc.gc.ca. The Headquarters Visitor Centre is open Sunday to Thursday 9 a.m. to 4:45 p.m. and Friday and Saturday 8 a.m. to 6:45 p.m. until May 14, 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada notes that the park is remote, so help may take time, and cell coverage is not available everywhere. Non-emergency incidents: 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking trails",
          "url": "https://parks.canada.ca/pn-np/nb/fundy/visit/sentiers-trails"
        },
        "checked": "December 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '🚗',
      title: 'By Car',
      text: 'The park is on Route 114 next to the village of Alma, on the New Brunswick shore of the Bay of Fundy.',
      time: '8642 Route 114',
    },
    {
      icon: '✈️',
      title: 'By Plane',
      text: 'The nearest larger airports are in Moncton and Saint John. You will need a car to reach the park.',
      time: 'Then continue by car',
    },
    {
      icon: '🗺️',
      title: 'Road Trip',
      text: 'See our Moncton to the Bay of Fundy route for the drive and nearby stops like Hopewell Rocks.',
      time: 'Day trip or weekend',
    },
  ],

  entryPass: {
    title: 'Entry Pass Required',
    text: 'Daily visitor fees apply, or use a Parks Canada Discovery Pass. Youth 17 and under enter free. Fishing permits are sold on site.',
    buyText: 'Book campsites, oTENTiks, yurts, and Ôasis through Parks Canada reservations.',
    url: 'https://reservation.pc.gc.ca',
  },

  stay: [
    {
      icon: '🏕️',
      title: 'Five Campgrounds',
      text: 'Chignecto North, Headquarters, Cannontown, Point Wolfe, and Lakeview — together over 500 sites.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '⛺',
      title: 'oTENTiks, Yurts & Ôasis',
      text: 'Ready-to-camp options for a night in the park without bringing a tent.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '🏘️',
      title: 'Alma',
      text: 'A small fishing village right at the park entrance, with places to stay and eat.',
      links: [
        { label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Alma+New+Brunswick', level: 'blue' },
        { label: 'Airbnb', url: 'https://www.airbnb.ca/s/Alma--New-Brunswick', level: 'danger' },
      ],
    },
  ],

  practical: [
    {
      icon: '📞',
      title: 'Emergency',
      lines: ['911', 'Non-emergency (Dispatch):', '1-877-852-3100'],
    },
    {
      icon: 'ℹ️',
      title: 'Park Information',
      lines: ['506-887-6000', 'fundy@pc.gc.ca'],
    },
    {
      icon: '📍',
      title: 'Address',
      text: '8642 Route 114, Fundy National Park, NB E4H 4V2',
    },
    {
      icon: '🌊',
      title: 'Tide Times',
      text: 'Check the tide table before any beach walk — the water comes back fast.',
    },
    {
      icon: '🚧',
      title: 'Point Wolfe Bridge',
      text: 'Closed for repairs until December 2026 — this affects Point Wolfe access and some backcountry routes.',
    },
    {
      icon: '🪶',
      title: 'Mi’gmaq Territory',
      text: 'The park is on unceded Mi’gmaq territory.',
    },
  ],

  gallery: [],
};

export default FUNDY;
