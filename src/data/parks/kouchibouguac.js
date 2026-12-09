// Kouchibouguac National Park — данные страницы /park/kouchibouguac
//
// Фото: снимок пользователя (/nb/parks/kouchibouguac.jpg) — дюны с травой и пляж;
// песчаные дюны с травой и забором от песка у моря — похоже на дюны парка
// (Kellys Beach), но такой пейзаж бывает на многих берегах — точное место не
// подтверждено. Галереи нет.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, Kouchibouguac (главная): тёплые пляжи и эстуарии, леса и
//   болота; неуступленная территория мигмак; Dark Sky Preserve; пляжи,
//   велосипед, походы, каноэ, рыбалка, зима; палатки/трейлеры, oTENTik,
//   примитивный кемпинг; открыт круглый год; 186 Route 117, Kouchibouguac NB
//   E4X 2P1; 506-876-2443; kouchibouguac@pc.gc.ca; молодёжь бесплатно.
// - Parks Canada, Hiking (через поиск): Pines 0.9 км петля; Salt Marsh
//   0.9 км; Kellys Beach Boardwalk 1.2 км в одну сторону, 30-45 мин, самая
//   популярная тропа — солёное болото, лагуна, дюны; Bog 1.8 км; Osprey
//   5.3 км; 60 км велодорожек.
// - Parks Canada, Camping (через поиск): South Kouchibouguac — 312 мест,
//   2 км от Kellys Beach; Côte-à-Fabien — ~31-32 места, у лагуны, тише.
// - Wikipedia: основан в 1969; 238 км² (на карточке NB было 239 → теперь
//   238); барьерные острова, ~25 км дюн, лагуны, солёные болота, болота,
//   леса; Kouchibouguac — от мигмакского «река длинных приливов»; ~50
//   видов под охраной SARA, в т.ч. исчезающий зуёк (piping plover); вторая
//   по величине колония крачек в Северной Америке; серые и обыкновенные
//   тюлени; Dark Sky с 2009; при создании парка изъяли земли ~215 семей
//   (>1,200 человек) из 7 общин, в основном потомков мигмак и акадийцев;
//   243,489 посетителей 2022-23.
// - НЕ использовано: имя Jackie Vautour, расстояние до Moncton, даты
//   сезона, температура воды.

const IMAGE = '/nb/parks/kouchibouguac.jpg';

export const KOUCHIBOUGUAC = {
  slug: 'kouchibouguac',
  name: 'Kouchibouguac National Park',
  shortName: 'Kouchibouguac',
  province: 'New Brunswick',
  tag: 'Dunes, Lagoons & Dark Skies · Est. 1969',
  heroImage: IMAGE,
  heroCaption: 'Kouchibouguac National Park · NB',
  description:
    'Warm beaches, about 25 km of sand dunes, quiet lagoons, and salt marshes on New Brunswick’s east coast. Cycle 60 km of gentle trails, watch seals and terns, and stay for the stars in a dark-sky preserve.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1969' },
    { label: 'Area', value: '238 km²' },
    { label: 'Rating', value: '4.5 ★' },
    { label: 'Sand Dunes', value: '~25 km' },
    { label: 'Bike Trails', value: '60 km' },
    { label: 'Dark Sky', value: 'Since 2009' },
  ],

  badges: ['Warm Beaches', 'Cycling', 'Dark-Sky Preserve'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 4 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 3 },
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 2 },
  ],

  spotlight: {
    tag: 'River Of Long Tides',
    emoji: '🏖️',
    title: 'A Coast Of Dunes And Lagoons',
    text: 'The park’s name comes from the Mi’kmaq name of the Kouchibouguac River — “river of the long tides.” Barrier islands with about 25 km of sand dunes shelter calm lagoons and salt marshes. They are home to the second-largest tern colony in North America, grey and harbour seals, and endangered piping plovers. The park’s creation also displaced about 215 families, mostly of Acadian and Mi’kmaq descent — a history Parks Canada has since changed its rules to avoid repeating.',
    stats: [
      { value: '~25 km', label: 'Of sand dunes', level: 'gold' },
      { value: '#2', label: 'Tern colony in North America', level: 'blue' },
      { value: '~50', label: 'Species at risk protected', level: 'danger' },
      { value: '60 km', label: 'Of bike trails', level: 'safe' },
    ],
  },

  attractions: [
    {
      name: 'Kellys Beach',
      icon: '🏖️',
      tag: 'Iconic',
      tagLevel: 'gold',
      meta: 'Boardwalk over salt marsh and lagoon to the dunes · Lifeguards in season · Dogs not allowed',
      status: {label:'Services closed',level:'caution',until:'2027-06-15'},
      details: {
        "lead": "Parks Canada’s Kellys Beach boardwalk crosses salt marsh and lagoon to the dunes and the groomed beach. It is the park’s main beach, with lifeguards, a canteen and a pit toilet on the boardwalk.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Marsh, lagoon and dunes",
                "text": "The hiking list gives the Kellys Beach Boardwalk as 1.2 km one way, 30–45 minutes, rated easy, through salt marsh, lagoon and dunes."
              },
              {
                "title": "Easier access",
                "text": "Captions on the beach page say the boardwalk gives easier beach access for strollers and wheelchairs, and show portable Mobi Mat roll-out pathways on the sand."
              },
              {
                "title": "Lifeguards and canteen",
                "text": "The beaches table lists lifeguards and a canteen at Kellys Beach. The canteen usually runs from mid June to early September, at the boardwalk entrance."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Dogs on leash",
                "text": "Dogs must be on a leash at all times. They are not allowed on the Kellys Beach boardwalk or anywhere on the barrier islands (notice of April 1, 2026, in effect until further notice)."
              },
              {
                "title": "Protect the dunes",
                "text": "Respect the fences that protect piping plover nesting sites and the vegetation, and do not walk on the dunes or the marram grass."
              },
              {
                "title": "No bikes",
                "text": "Bicycles are not permitted on the boardwalk."
              },
              {
                "title": "Strong currents",
                "text": "Parks Canada says currents can be strong even for an accomplished swimmer, and park beaches are not tested for E. coli or other bacteria. Swimming temperatures are generally reached by June and last through August."
              },
              {
                "title": "Dogs at Callanders",
                "text": "Callanders Beach, 5 km from South Kouchibouguac campground, allows dogs on a leash and has a shallow lagoon for wading."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The Kellys Beach page says the boardwalk is “approximately 500 m” long, while a photo caption on the same page says about 1 km. The hiking list gives 1.2 km for the whole trail."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no lifeguard dates or hours, no tide information and no parking details for Kellys Beach."
          },
          {
            "label": "Plover closures",
            "text": "Several nesting beaches are closed to the public, normally from mid-April to the end of August. Parks Canada does not name them in the text, and a closure map is linked."
          },
          {
            "label": "Jellyfish",
            "text": "Parks Canada names Arctic red and white moon jellyfish as species found at the beaches."
          },
          {
            "label": "Hours",
            "text": "The park is open year-round. The Visitor Information Centre is closed for the season, with no reopening date posted. The Pijeboogwek shelter is open Thursday to Monday, 8:30 a.m. to 4:30 p.m."
          },
          {
            "label": "Admission",
            "text": "Daily peak-season admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Shoulder season (April 1 to the last Friday in June, and the day after Labour Day to November 30) is adult $5.00, senior $4.25, family or group $10.00. Winter trail use, until March 31: adult $12.00, senior $10.00, family or group $23.25. The fee page is dated December 2025 and does not label its amounts by year."
          },
          {
            "label": "Contact",
            "text": "186 Route 117, Kouchibouguac NB E4X 2P1. Phone 506-876-2443, toll free 1-888-773-8888, kouchibouguac@pc.gc.ca."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada’s 24-hour dispatch line is 1-877-852-3100. The pages read do not state a separate emergency number."
          }
        ],
        "link": {
          "label": "Parks Canada: Kellys Beach",
          "url": "https://parks.canada.ca/pn-np/nb/kouchibouguac/activ/plages-beaches/kellys"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Cycling Network',
      icon: '🚲',
      tag: 'Family Friendly',
      tagLevel: 'safe',
      meta: '60 km of gravel-topped bike paths · Sandstone Garden and Leaning Pine · Fat-bike trails groomed in winter',
      details: {
        "lead": "Parks Canada describes 60 km of well-maintained, gravel-topped bike paths through woods, bogs, lagoons and along the Kouchibouguac River, with rest shelters and plenty of signs.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Named stops",
                "text": "The cycling page points to the Sandstone Garden, the Leaning Pine photo spot and a less-travelled “bridge under the bridge” route over the Black River."
              },
              {
                "title": "Major Kollock Creek Trail",
                "text": "A moderate 6.3 km one-way bicycle trail, 45–90 minutes, running west to east from the Petit-Large shelter to the Major Kollock Creek parking lot. Parks Canada recommends mountain bikes."
              },
              {
                "title": "Year-round riding",
                "text": "The park grooms fat-bike trails in winter, which Parks Canada calls a year-round cycling destination."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Keep off the coast",
                "text": "Bikes are not permitted on the beach, dunes or coastal areas."
              },
              {
                "title": "Careful on boardwalks",
                "text": "On Major Kollock Creek, watch for hikers and long boardwalks. Bicycles are not permitted on the Kellys Beach boardwalk."
              },
              {
                "title": "Winter rules",
                "text": "Fat bikes must stay on the bike trails. Yield to snowshoers and cross-country skiers at intersections, because they have no brakes."
              },
              {
                "title": "Winter rentals",
                "text": "Fat bikes, skis, boots, poles and snowshoes are rented at the Pijeboogwek shelter by the hour, half day or full day. Quantities are limited, ID is required, and reservations are recommended for fat bikes."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Summer rentals",
            "text": "Ryans Equipment Rental Centre stays closed for the 2026 season, and the rentals page lists no summer bike rental. Bring your own bike."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no distances for individual bike trails, no e-bike rules, no rental prices (call 506-876-2443) and no groomed fat-bike distances or season dates."
          },
          {
            "label": "Hours",
            "text": "The park is open year-round. The Visitor Information Centre is closed for the season, with no reopening date posted. The Pijeboogwek shelter is open Thursday to Monday, 8:30 a.m. to 4:30 p.m."
          },
          {
            "label": "Admission",
            "text": "Daily peak-season admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Shoulder season (April 1 to the last Friday in June, and the day after Labour Day to November 30) is adult $5.00, senior $4.25, family or group $10.00. Winter trail use, until March 31: adult $12.00, senior $10.00, family or group $23.25. The fee page is dated December 2025 and does not label its amounts by year."
          },
          {
            "label": "Contact",
            "text": "186 Route 117, Kouchibouguac NB E4X 2P1. Phone 506-876-2443, toll free 1-888-773-8888, kouchibouguac@pc.gc.ca."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada’s 24-hour dispatch line is 1-877-852-3100. The pages read do not state a separate emergency number."
          }
        ],
        "link": {
          "label": "Parks Canada: cycling",
          "url": "https://parks.canada.ca/pn-np/nb/kouchibouguac/activ/velo-bike"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Seals & Terns',
      icon: '🐦',
      tag: 'Wildlife',
      tagLevel: 'blue',
      meta: 'Grey seals at Blacklands Gully · Common terns · Piping plovers on closed beaches',
      details: {
        "lead": "Most summer days, Parks Canada says, a few hundred grey seals, sometimes up to 1,000, gather around Blacklands Gully and sometimes haul out on the beach. Common terns and piping plovers use the beaches and lagoons.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Grey seals",
                "text": "Large males reach 3.3 m and over 400 kg, and females about 2.0 m and 250 kg. They eat mostly fish, squid and invertebrates."
              },
              {
                "title": "Common terns",
                "text": "The birdwatching page names the common tern among the park’s birds, with sandpipers, plovers and terns on the beaches and lagoons."
              },
              {
                "title": "Piping plover",
                "text": "An endangered shorebird that returns each spring from the Caribbean. Chicks typically hatch from late May to early June."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Beach closures",
                "text": "Several plover nesting beaches are closed to the public, normally from mid-April to the end of August."
              },
              {
                "title": "No pets",
                "text": "Pets are not allowed at Kellys Beach or on the barrier islands at any time."
              },
              {
                "title": "No ATVs",
                "text": "ATVs are not permitted in the park. Report violations to wardens at 1-877-852-3100."
              },
              {
                "title": "Best in summer",
                "text": "Shorebirds appear along the lagoons in summer, and the Christmas Bird Count takes place in mid-December."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no tern colony size, no “second-largest in North America” claim, no harbour seal page, no seal viewing distance and no named plover beaches."
          },
          {
            "label": "Plover numbers",
            "text": "Fewer than 250 breeding pairs are left in Canada. Since the early 1980s, 838 chicks have fledged in the park, about 19.7 a year."
          },
          {
            "label": "Hours",
            "text": "The park is open year-round. The Visitor Information Centre is closed for the season, with no reopening date posted. The Pijeboogwek shelter is open Thursday to Monday, 8:30 a.m. to 4:30 p.m."
          },
          {
            "label": "Admission",
            "text": "Daily peak-season admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Shoulder season (April 1 to the last Friday in June, and the day after Labour Day to November 30) is adult $5.00, senior $4.25, family or group $10.00. Winter trail use, until March 31: adult $12.00, senior $10.00, family or group $23.25. The fee page is dated December 2025 and does not label its amounts by year."
          },
          {
            "label": "Contact",
            "text": "186 Route 117, Kouchibouguac NB E4X 2P1. Phone 506-876-2443, toll free 1-888-773-8888, kouchibouguac@pc.gc.ca."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada’s 24-hour dispatch line is 1-877-852-3100. The pages read do not state a separate emergency number."
          }
        ],
        "link": {
          "label": "Parks Canada: grey seal",
          "url": "https://parks.canada.ca/pn-np/nb/kouchibouguac/nature/faune-fauna/phoque-seal"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Dark-Sky Preserve',
      icon: '🌌',
      tag: 'Stargazing',
      tagLevel: 'purple',
      meta: 'Royal Astronomical Society of Canada preserve · La Source viewing spot · Spring and Fall Star Fests',
      details: {
        "lead": "The park is a Dark Sky Preserve designated by the Royal Astronomical Society of Canada. Its lighting guidelines aim to return dark nights to birds, bats, insects and amphibians.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "La Source",
                "text": "Parks Canada’s premier stargazing spot in the park."
              },
              {
                "title": "Star Fests",
                "text": "The park hosts guided stargazing events through the year, such as the Spring and Fall Star Fests."
              },
              {
                "title": "Dark nights for nature",
                "text": "The lighting guidelines also cut energy use and support new astronomy programs."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Red flashlight",
                "text": "A red light helps keep your night vision."
              },
              {
                "title": "Dress warmly",
                "text": "Bring blankets, and binoculars or a telescope if you have one."
              },
              {
                "title": "Plan for new moon",
                "text": "Parks Canada suggests visiting around new moon phases, and checking the weather first."
              },
              {
                "title": "After 11 p.m.",
                "text": "To stay at La Source after 11 p.m., tell park staff by phone at 506-876-2443 or by email."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no designation year (this site shows 2009, which they do not confirm), no Star Fest dates and no Dark Sky Weekend. The events calendar loaded no entries."
          },
          {
            "label": "Hours",
            "text": "The park is open year-round. The Visitor Information Centre is closed for the season, with no reopening date posted. The Pijeboogwek shelter is open Thursday to Monday, 8:30 a.m. to 4:30 p.m."
          },
          {
            "label": "Admission",
            "text": "Daily peak-season admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Shoulder season (April 1 to the last Friday in June, and the day after Labour Day to November 30) is adult $5.00, senior $4.25, family or group $10.00. Winter trail use, until March 31: adult $12.00, senior $10.00, family or group $23.25. The fee page is dated December 2025 and does not label its amounts by year."
          },
          {
            "label": "Contact",
            "text": "186 Route 117, Kouchibouguac NB E4X 2P1. Phone 506-876-2443, toll free 1-888-773-8888, kouchibouguac@pc.gc.ca."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada’s 24-hour dispatch line is 1-877-852-3100. The pages read do not state a separate emergency number."
          }
        ],
        "link": {
          "label": "Parks Canada: stargazing",
          "url": "https://parks.canada.ca/pn-np/nb/kouchibouguac/activ/etoiles-stars"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Bog Trail',
      icon: '🌿',
      tag: 'Easy Walk',
      tagLevel: 'olive',
      meta: '1.9 km one way · 1–1.5 hours · Lookout tower and carnivorous plants',
      details: {
        "lead": "The self-guided Bog Trail leads through forest to the edge of a peat bog, where a six-metre spiral staircase climbs a tower for a view over the bog. Beyond it the trail crosses the bog among sphagnum moss.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Lookout tower",
                "text": "Climb a six-metre spiral staircase to the top for a view over the bog."
              },
              {
                "title": "Carnivorous plants",
                "text": "They grow among the sphagnum moss, and interpretive panels explain how bogs form."
              },
              {
                "title": "Possible moose",
                "text": "Parks Canada says you may see a moose in the early morning."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Easy walk",
                "text": "Rated easy, 1–1.5 hours, through forest, bog and fresh water."
              },
              {
                "title": "Dogs on leash",
                "text": "Dogs are allowed on the park’s trails on a leash, and may not be left unattended."
              },
              {
                "title": "Winter walking",
                "text": "Winter trail use fees apply until March 31. Check the trail condition report before you go."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The Bog page lists 1.9 km one way, while the hiking list gives 1.8 km with no loop label."
          },
          {
            "label": "Not found",
            "text": "The Bog page gives no surface description, no boardwalk length and no trailhead directions."
          },
          {
            "label": "Hours",
            "text": "The park is open year-round. The Visitor Information Centre is closed for the season, with no reopening date posted. The Pijeboogwek shelter is open Thursday to Monday, 8:30 a.m. to 4:30 p.m."
          },
          {
            "label": "Admission",
            "text": "Daily peak-season admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Shoulder season (April 1 to the last Friday in June, and the day after Labour Day to November 30) is adult $5.00, senior $4.25, family or group $10.00. Winter trail use, until March 31: adult $12.00, senior $10.00, family or group $23.25. The fee page is dated December 2025 and does not label its amounts by year."
          },
          {
            "label": "Contact",
            "text": "186 Route 117, Kouchibouguac NB E4X 2P1. Phone 506-876-2443, toll free 1-888-773-8888, kouchibouguac@pc.gc.ca."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada’s 24-hour dispatch line is 1-877-852-3100. The pages read do not state a separate emergency number."
          }
        ],
        "link": {
          "label": "Parks Canada: Bog Trail",
          "url": "https://parks.canada.ca/pn-np/nb/kouchibouguac/activ/randonnee-hiking/tourbiere-bog"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Paddling The Lagoons',
      icon: '🛶',
      tag: 'On The Water',
      tagLevel: 'danger',
      meta: 'Leaning Pine paddle · Ryans docks for your own boat · Canoe camping at Sipu and Pointe-à-Maxime',
      status: {label:'Rentals closed',level:'caution',until:'2027-05-15'},
      details: {
        "lead": "Parks Canada lists canoeing, kayaking and paddleboarding on the Kouchibouguac lagoon and river. Ryans Equipment Rental Centre is closed for the 2026 season, but docks are installed there for your own boat.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Leaning Pine",
                "text": "About a 20-minute paddle from Ryans, up the Kouchibouguac River – West."
              },
              {
                "title": "To Major Kollock Creek",
                "text": "Allow 2–3 hours return from Ryans, passing under the Kellys Beach boardwalk."
              },
              {
                "title": "Canoe camping",
                "text": "Two primitive campgrounds are available for canoe camping: Sipu and Pointe-à-Maxime."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Stay inside the barrier islands",
                "text": "Parks Canada warns of dangerous currents beyond the barrier islands in the lagoons and rivers."
              },
              {
                "title": "Life jacket",
                "text": "Always wear a life jacket. Ocean paddling needs knowledge of currents and weather."
              },
              {
                "title": "Bring your own",
                "text": "Docks and washrooms are available at Ryans for visitors with their own kayaks, canoes or paddleboards."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Rentals",
            "text": "The rentals page says Ryans stays closed for the 2026 season because no third-party operator was found. It does not say whether it reopens in 2027. The paddling page, dated 2023, still describes trips starting from Ryans."
          },
          {
            "label": "Notices",
            "text": "April 2026 notices cover restrictions on motorized boats and a required personal use permit. Their text was not read here, so check the park’s bulletins page."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no boat-launch details, no rental prices, no tour prices and no tide or wind limits."
          },
          {
            "label": "Backcountry fee",
            "text": "Backcountry camping is $15.00 per person per night, or $105.00 per person annually."
          },
          {
            "label": "Hours",
            "text": "The park is open year-round. The Visitor Information Centre is closed for the season, with no reopening date posted. The Pijeboogwek shelter is open Thursday to Monday, 8:30 a.m. to 4:30 p.m."
          },
          {
            "label": "Admission",
            "text": "Daily peak-season admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Shoulder season (April 1 to the last Friday in June, and the day after Labour Day to November 30) is adult $5.00, senior $4.25, family or group $10.00. Winter trail use, until March 31: adult $12.00, senior $10.00, family or group $23.25. The fee page is dated December 2025 and does not label its amounts by year."
          },
          {
            "label": "Contact",
            "text": "186 Route 117, Kouchibouguac NB E4X 2P1. Phone 506-876-2443, toll free 1-888-773-8888, kouchibouguac@pc.gc.ca."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada’s 24-hour dispatch line is 1-877-852-3100. The pages read do not state a separate emergency number."
          }
        ],
        "link": {
          "label": "Parks Canada: paddling",
          "url": "https://parks.canada.ca/pn-np/nb/kouchibouguac/activ/pagaie-paddling"
        },
        "checked": "December 2026"
      },
    },
  ],

  wildlifeWarning:
    'Piping plovers are endangered and nest on the beaches — respect closed areas and keep dogs leashed. Watch seals from a distance and never approach them on the sand. Stay on boardwalks to protect fragile dunes and marshes.',
  wildlife: [
    { name: 'Grey Seal', level: 'safe', chance: '★★★☆☆ Sandbars' },
    { name: 'Common Tern', level: 'safe', chance: '★★★★☆ Summer colony' },
    { name: 'Piping Plover', level: 'safe', chance: '★☆☆☆☆ Endangered' },
    { name: 'Harbour Seal', level: 'safe', chance: '★★☆☆☆ Lagoons' },
    { name: 'Fisher', level: 'safe', chance: '★☆☆☆☆ Rarely seen' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'June — August',
      level: 'safe',
      text: 'Beach season — swimming, cycling, and paddling. Reserve South Kouchibouguac campsites early.',
      rating: 5,
      note: 'Beach season',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September — October',
      level: 'danger',
      text: 'Quiet beaches, fall colours, and clear nights for stargazing. Visitor services run until October.',
      rating: 4,
      note: 'Quiet & starry',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'April — May',
      level: 'olive',
      text: 'A quiet time before the beach season. Endangered piping plovers begin nesting — respect any posted beach closures.',
      rating: 3,
      note: 'Quiet season',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'December — March',
      level: 'caution',
      text: 'The park is open year-round, with winter activities on offer. Check Parks Canada for current conditions.',
      rating: 2,
      note: 'Winter trails',
    },
  ],

  trailsNote: {
    title: 'Stay On The Boardwalks',
    text: 'Parks Canada does not rank its trails by popularity, so this list leads with the park’s best-known walk, the Kellys Beach Boardwalk. Dunes and salt marshes are fragile, and endangered piping plovers nest on the beaches, so stay on boardwalks and follow beach closures. Dogs are not allowed on the Kellys Beach boardwalk or the barrier islands.',
  },

  trailsUrl: 'https://parks.canada.ca/pn-np/nb/kouchibouguac/activ/randonnee-hiking',
  trailsLinkLabel: 'All Trails On Parks Canada',
  trails: [
    {
      "name": "Kellys Beach Boardwalk",
      "length": "1.2 km one way",
      "time": "30–45 min",
      "area": "Marsh, lagoon & dunes",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "The boardwalk crosses salt marsh and lagoon to the dunes and the park’s main groomed beach. Parks Canada rates it easy.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Marsh to dunes",
                "text": "One route through salt marsh, lagoon and dunes."
              },
              {
                "title": "Accessible",
                "text": "Captions say the boardwalk gives easier beach access for strollers and wheelchairs, and show Mobi Mat roll-out pathways on the sand."
              },
              {
                "title": "Pit toilet",
                "text": "A pit toilet is on the boardwalk, and the canteen is at its entrance in summer."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "No dogs, no bikes",
                "text": "Dogs are prohibited on the boardwalk and the barrier islands (notice of April 1, 2026, until further notice). Bicycles are not permitted on it."
              },
              {
                "title": "Stay off the dunes",
                "text": "Respect the fences that protect piping plover nests, and keep off the dunes and marram grass."
              },
              {
                "title": "Plover closures",
                "text": "Several nesting beaches are closed, normally from mid-April to the end of August."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The Kellys Beach page says the boardwalk is “approximately 500 m”, a photo caption says about 1 km, and the hiking list gives 1.2 km for the trail."
          },
          {
            "label": "Not found",
            "text": "Parks Canada does not publish a popularity ranking for its trails. This list leads with the park’s best-known walk."
          },
          {
            "label": "Conditions",
            "text": "On December 4, 2026 the trail conditions page listed the Kellys, Callanders and Ryans roads, the Parkway and both campgrounds as closed for the season, and winter trails as not yet maintained with no snow. Check it before you go."
          },
          {
            "label": "Admission",
            "text": "Daily peak-season admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Shoulder season (April 1 to the last Friday in June, and the day after Labour Day to November 30) is adult $5.00, senior $4.25, family or group $10.00. Winter trail use, until March 31: adult $12.00, senior $10.00, family or group $23.25. The fee page is dated December 2025 and does not label its amounts by year."
          },
          {
            "label": "Contact",
            "text": "186 Route 117, Kouchibouguac NB E4X 2P1. Phone 506-876-2443, toll free 1-888-773-8888, kouchibouguac@pc.gc.ca."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada’s 24-hour dispatch line is 1-877-852-3100. The pages read do not state a separate emergency number."
          }
        ],
        "link": {
          "label": "Parks Canada: Kellys Beach",
          "url": "https://parks.canada.ca/pn-np/nb/kouchibouguac/activ/plages-beaches/kellys"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Bog Trail",
      "length": "1.9 km one way",
      "time": "1–1.5 hours",
      "area": "Peat bog",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "A self-guided trail through forest to the edge of a bog, then across it, with a lookout tower on the way.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Spiral staircase tower",
                "text": "A six-metre spiral staircase climbs a tower for a view over the bog."
              },
              {
                "title": "Carnivorous plants",
                "text": "They grow among the sphagnum moss. Interpretive panels explain how bogs form."
              },
              {
                "title": "Early-morning moose",
                "text": "Parks Canada says you may see a moose."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Dogs on leash",
                "text": "Parks Canada says dogs must be on a leash and may use the park’s trails, but they are not allowed on the Kellys Beach boardwalk or the barrier islands."
              },
              {
                "title": "Winter use",
                "text": "Winter trail-use fees apply until March 31."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The Bog page lists 1.9 km one way, while the hiking list gives 1.8 km with no loop label."
          },
          {
            "label": "Not found",
            "text": "The page gives no surface description, boardwalk length or trailhead directions."
          },
          {
            "label": "Conditions",
            "text": "On December 4, 2026 the trail conditions page listed the Kellys, Callanders and Ryans roads, the Parkway and both campgrounds as closed for the season, and winter trails as not yet maintained with no snow. Check it before you go."
          },
          {
            "label": "Admission",
            "text": "Daily peak-season admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Shoulder season (April 1 to the last Friday in June, and the day after Labour Day to November 30) is adult $5.00, senior $4.25, family or group $10.00. Winter trail use, until March 31: adult $12.00, senior $10.00, family or group $23.25. The fee page is dated December 2025 and does not label its amounts by year."
          },
          {
            "label": "Contact",
            "text": "186 Route 117, Kouchibouguac NB E4X 2P1. Phone 506-876-2443, toll free 1-888-773-8888, kouchibouguac@pc.gc.ca."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada’s 24-hour dispatch line is 1-877-852-3100. The pages read do not state a separate emergency number."
          }
        ],
        "link": {
          "label": "Parks Canada: Bog Trail",
          "url": "https://parks.canada.ca/pn-np/nb/kouchibouguac/activ/randonnee-hiking/tourbiere-bog"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Mi’gmaq Cedar",
      "length": "0.9 km loop",
      "time": "30 min",
      "area": "Cedar swamp",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "A self-guided boardwalk loop through a cedar swamp, exploring how the Mi’gmaq value the physical, medicinal and spiritual properties of cedar.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Cedar swamp boardwalks",
                "text": "Long wooden boardwalks cross the swamp. Almost 20% of the park’s forest is cedar."
              },
              {
                "title": "Mi’gmaq interpretation",
                "text": "The trail explains how the Mi’gmaq use and respect the cedar tree."
              },
              {
                "title": "Lagoon and dune views",
                "text": "Near the coast the trail looks over the lagoon and dunes."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Where it starts",
                "text": "The loop begins and ends at the edge of the large field to the right of Callanders Beach."
              },
              {
                "title": "Winter wildlife",
                "text": "The cedar stands are a favourite wintering place for several mammal species."
              },
              {
                "title": "Dogs on leash",
                "text": "Parks Canada says dogs must be on a leash and may use the park’s trails, but they are not allowed on the Kellys Beach boardwalk or the barrier islands."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Road closed",
            "text": "On December 4, 2026 the conditions page listed the Callanders road as closed for the season. Whether the trailhead can be reached on foot is not stated."
          },
          {
            "label": "Conditions",
            "text": "On December 4, 2026 the trail conditions page listed the Kellys, Callanders and Ryans roads, the Parkway and both campgrounds as closed for the season, and winter trails as not yet maintained with no snow. Check it before you go."
          },
          {
            "label": "Admission",
            "text": "Daily peak-season admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Shoulder season (April 1 to the last Friday in June, and the day after Labour Day to November 30) is adult $5.00, senior $4.25, family or group $10.00. Winter trail use, until March 31: adult $12.00, senior $10.00, family or group $23.25. The fee page is dated December 2025 and does not label its amounts by year."
          },
          {
            "label": "Contact",
            "text": "186 Route 117, Kouchibouguac NB E4X 2P1. Phone 506-876-2443, toll free 1-888-773-8888, kouchibouguac@pc.gc.ca."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada’s 24-hour dispatch line is 1-877-852-3100. The pages read do not state a separate emergency number."
          }
        ],
        "link": {
          "label": "Parks Canada: Mi’gmaq Cedar",
          "url": "https://parks.canada.ca/pn-np/nb/kouchibouguac/activ/randonnee-hiking/cedres-cedar"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Salt Marsh",
      "length": "0.9 km loop",
      "time": "30 min",
      "area": "Salt marsh",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "A short boardwalk loop through a salt marsh typical of the Gulf of St. Lawrence, an area few visitors ever see.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Gulf of St. Lawrence marsh",
                "text": "Parks Canada calls it representative of salt marshes around the gulf."
              },
              {
                "title": "Boardwalk",
                "text": "The page promises a visit “from the comfort of a boardwalk”."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Insect repellent",
                "text": "Parks Canada warns the marsh is mosquito-infested and suggests repellent."
              },
              {
                "title": "Bike rack",
                "text": "Leave your bicycle in the rack at the trailhead."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "The page gives no wildlife list and no trailhead directions."
          },
          {
            "label": "Conditions",
            "text": "On December 4, 2026 the trail conditions page listed the Kellys, Callanders and Ryans roads, the Parkway and both campgrounds as closed for the season, and winter trails as not yet maintained with no snow. Check it before you go."
          },
          {
            "label": "Admission",
            "text": "Daily peak-season admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Shoulder season (April 1 to the last Friday in June, and the day after Labour Day to November 30) is adult $5.00, senior $4.25, family or group $10.00. Winter trail use, until March 31: adult $12.00, senior $10.00, family or group $23.25. The fee page is dated December 2025 and does not label its amounts by year."
          },
          {
            "label": "Contact",
            "text": "186 Route 117, Kouchibouguac NB E4X 2P1. Phone 506-876-2443, toll free 1-888-773-8888, kouchibouguac@pc.gc.ca."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada’s 24-hour dispatch line is 1-877-852-3100. The pages read do not state a separate emergency number."
          }
        ],
        "link": {
          "label": "Parks Canada: Salt Marsh",
          "url": "https://parks.canada.ca/pn-np/nb/kouchibouguac/activ/randonnee-hiking/marais-marsh"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Claire-Fontaine",
      "length": "3.3 km loop",
      "time": "1–1.5 hours",
      "area": "Rankin Brook & lagoon",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "A loop named after the village that stood here before the park was created. It follows Rankin Brook, the Black River and the Kouchibouguac Lagoon.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Aspen grove",
                "text": "The trail crosses various forest stands, including a mature aspen grove."
              },
              {
                "title": "Autumn waterfowl",
                "text": "In the fall, many ducks and other waterfowl feed in the rich water along the trail."
              },
              {
                "title": "Cool in summer",
                "text": "Parks Canada notes that the dark undergrowth is cool on hot days."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Parking",
                "text": "The lot is just before the Black River Bridge on Highway 117."
              },
              {
                "title": "Dogs on leash",
                "text": "Parks Canada says dogs must be on a leash and may use the park’s trails, but they are not allowed on the Kellys Beach boardwalk or the barrier islands."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "The page gives no bike rules, closures or surface description."
          },
          {
            "label": "Conditions",
            "text": "On December 4, 2026 the trail conditions page listed the Kellys, Callanders and Ryans roads, the Parkway and both campgrounds as closed for the season, and winter trails as not yet maintained with no snow. Check it before you go."
          },
          {
            "label": "Admission",
            "text": "Daily peak-season admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Shoulder season (April 1 to the last Friday in June, and the day after Labour Day to November 30) is adult $5.00, senior $4.25, family or group $10.00. Winter trail use, until March 31: adult $12.00, senior $10.00, family or group $23.25. The fee page is dated December 2025 and does not label its amounts by year."
          },
          {
            "label": "Contact",
            "text": "186 Route 117, Kouchibouguac NB E4X 2P1. Phone 506-876-2443, toll free 1-888-773-8888, kouchibouguac@pc.gc.ca."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada’s 24-hour dispatch line is 1-877-852-3100. The pages read do not state a separate emergency number."
          }
        ],
        "link": {
          "label": "Parks Canada: Claire-Fontaine",
          "url": "https://parks.canada.ca/pn-np/nb/kouchibouguac/activ/randonnee-hiking/claire-fontaine"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Osprey",
      "length": "5.1 km loop",
      "time": "1.5–2 hours",
      "area": "Black River Peninsula",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "A longer loop that runs beside the group campground, follows the meanders of Rankin Brook and reaches the end of the Black River Peninsula.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Peninsula view",
                "text": "Parks Canada calls the view at the end of the Black River Peninsula outstanding."
              },
              {
                "title": "Estuary shore",
                "text": "In places the trail runs along the shore with a view of the estuary."
              },
              {
                "title": "Ospreys and eagles",
                "text": "They can sometimes be seen diving for fish."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Quiet trail",
                "text": "Parks Canada says not many people hike it, but it is worth exploring."
              },
              {
                "title": "Trailhead",
                "text": "It starts near the group camping parking lot at the end of the Loggiecroft road."
              },
              {
                "title": "Winter",
                "text": "The trail is marked for snowshoeing. On December 4, 2026 the conditions page showed no snow."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The trail page says 5.1 km, the hiking list says 5.3 km. The snowshoe list rates the same trail moderate, while the hiking pages say easy."
          },
          {
            "label": "Conditions",
            "text": "On December 4, 2026 the trail conditions page listed the Kellys, Callanders and Ryans roads, the Parkway and both campgrounds as closed for the season, and winter trails as not yet maintained with no snow. Check it before you go."
          },
          {
            "label": "Admission",
            "text": "Daily peak-season admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Shoulder season (April 1 to the last Friday in June, and the day after Labour Day to November 30) is adult $5.00, senior $4.25, family or group $10.00. Winter trail use, until March 31: adult $12.00, senior $10.00, family or group $23.25. The fee page is dated December 2025 and does not label its amounts by year."
          },
          {
            "label": "Contact",
            "text": "186 Route 117, Kouchibouguac NB E4X 2P1. Phone 506-876-2443, toll free 1-888-773-8888, kouchibouguac@pc.gc.ca."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada’s 24-hour dispatch line is 1-877-852-3100. The pages read do not state a separate emergency number."
          }
        ],
        "link": {
          "label": "Parks Canada: Osprey",
          "url": "https://parks.canada.ca/pn-np/nb/kouchibouguac/activ/randonnee-hiking/balbuzard-osprey"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Kouchibouguac River",
      "length": "11.3 km one way",
      "time": "4.5–5 hours",
      "area": "Kouchibouguac River",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "The park’s longest trail hugs the south bank of the Kouchibouguac River, passing sandstone formations and the famous leaning pine.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Sandstone and leaning pine",
                "text": "Heading east from Patterson toward La Source you pass the sandstone formations and the pine leaning over the river."
              },
              {
                "title": "Benches with views",
                "text": "Benches offer panoramic views of the river, and small coves shelter ducks."
              },
              {
                "title": "Loops",
                "text": "At five points along the bike trail you can branch off for long or short loops."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Sipu campground",
                "text": "The Sipu primitive campground lies on the trail between Patterson and Middle Kouchibouguac."
              },
              {
                "title": "Winter",
                "text": "The route is marked for snowshoeing. Sections are rated easy to difficult, and on December 4, 2026 the conditions page showed no snow."
              },
              {
                "title": "Dogs on leash",
                "text": "Parks Canada says dogs must be on a leash and may use the park’s trails, but they are not allowed on the Kellys Beach boardwalk or the barrier islands."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "The page gives no trailhead directions, bike rules or return options."
          },
          {
            "label": "Conditions",
            "text": "On December 4, 2026 the trail conditions page listed the Kellys, Callanders and Ryans roads, the Parkway and both campgrounds as closed for the season, and winter trails as not yet maintained with no snow. Check it before you go."
          },
          {
            "label": "Admission",
            "text": "Daily peak-season admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Shoulder season (April 1 to the last Friday in June, and the day after Labour Day to November 30) is adult $5.00, senior $4.25, family or group $10.00. Winter trail use, until March 31: adult $12.00, senior $10.00, family or group $23.25. The fee page is dated December 2025 and does not label its amounts by year."
          },
          {
            "label": "Contact",
            "text": "186 Route 117, Kouchibouguac NB E4X 2P1. Phone 506-876-2443, toll free 1-888-773-8888, kouchibouguac@pc.gc.ca."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada’s 24-hour dispatch line is 1-877-852-3100. The pages read do not state a separate emergency number."
          }
        ],
        "link": {
          "label": "Parks Canada: Kouchibouguac River",
          "url": "https://parks.canada.ca/pn-np/nb/kouchibouguac/activ/randonnee-hiking/riviere-kouchibouguac-river"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Major Kollock Creek",
      "length": "6.3 km",
      "time": "45–90 min",
      "area": "Forest & river",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "A one-way bicycle trail, also marked for hiking, running west to east from the Petit-Large shelter and primitive campsite to the Major Kollock Creek parking lot.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Old beaver colony",
                "text": "The page mentions remains of an old beaver colony, and moose."
              },
              {
                "title": "Mountain bikes",
                "text": "Parks Canada recommends mountain bikes, and the trail is called popular with riders."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "One-way riding",
                "text": "Cyclists ride west to east and should be extra careful because of hikers and long boardwalks."
              },
              {
                "title": "Dogs on leash",
                "text": "Parks Canada says dogs must be on a leash and may use the park’s trails, but they are not allowed on the Kellys Beach boardwalk or the barrier islands."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The page says “6.3 km loop” but also calls it a one-way bicycle trail. It is not in the hiking list table."
          },
          {
            "label": "Conditions",
            "text": "On December 4, 2026 the trail conditions page listed the Kellys, Callanders and Ryans roads, the Parkway and both campgrounds as closed for the season, and winter trails as not yet maintained with no snow. Check it before you go."
          },
          {
            "label": "Admission",
            "text": "Daily peak-season admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Shoulder season (April 1 to the last Friday in June, and the day after Labour Day to November 30) is adult $5.00, senior $4.25, family or group $10.00. Winter trail use, until March 31: adult $12.00, senior $10.00, family or group $23.25. The fee page is dated December 2025 and does not label its amounts by year."
          },
          {
            "label": "Contact",
            "text": "186 Route 117, Kouchibouguac NB E4X 2P1. Phone 506-876-2443, toll free 1-888-773-8888, kouchibouguac@pc.gc.ca."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada’s 24-hour dispatch line is 1-877-852-3100. The pages read do not state a separate emergency number."
          }
        ],
        "link": {
          "label": "Parks Canada: Major Kollock Creek",
          "url": "https://parks.canada.ca/pn-np/nb/kouchibouguac/activ/randonnee-hiking/major-kollock"
        },
        "checked": "December 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '🚗',
      title: 'By Car',
      text: 'The park is on New Brunswick’s east coast, at 186 Route 117 in Kouchibouguac.',
      time: 'Route 117',
    },
    {
      icon: '✈️',
      title: 'By Plane',
      text: 'Fly into Moncton, then drive north along the coast. You will need a car or bike in the park.',
      time: 'Then continue by car',
    },
    {
      icon: '🚲',
      title: 'Around The Park',
      text: 'The 60 km bike network links campgrounds, beaches, and trails — many visitors explore by bike.',
      time: 'Bring your bike',
    },
  ],

  entryPass: {
    title: 'Entry Pass Required',
    text: 'Daily visitor fees apply, or use a Parks Canada Discovery Pass. Youth 17 and under enter free.',
    buyText: 'Reserve campsites and oTENTiks through Parks Canada reservations.',
    url: 'https://reservation.pc.gc.ca',
  },

  stay: [
    {
      icon: '🏕️',
      title: 'South Kouchibouguac',
      text: 'The main campground — 312 sites, about 2 km from Kellys Beach, with showers and access to the bike trails.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '⛺',
      title: 'Côte-à-Fabien',
      text: 'A smaller, quieter campground by the lagoon, near the Osprey trail.',
      links: [{ label: 'Parks Canada', url: 'https://parks.canada.ca/pn-np/nb/kouchibouguac/activ/camping/fabien', level: 'safe' }],
    },
    {
      icon: '🏘️',
      title: 'Nearby Towns',
      text: 'Inns and cottages in the villages along the coast near the park.',
      links: [
        { label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Kouchibouguac', level: 'blue' },
        { label: 'Airbnb', url: 'https://www.airbnb.ca/s/Kouchibouguac--New-Brunswick', level: 'danger' },
      ],
    },
  ],

  practical: [
    {
      icon: '📞',
      title: 'Emergency',
      lines: ['911', 'Park office:', '506-876-2443'],
    },
    {
      icon: 'ℹ️',
      title: 'Park Information',
      lines: ['506-876-2443', 'kouchibouguac@pc.gc.ca'],
    },
    {
      icon: '📍',
      title: 'Address',
      text: '186 Route 117, Kouchibouguac, NB E4X 2P1',
    },
    {
      icon: '🐦',
      title: 'Nesting Birds',
      text: 'Endangered piping plovers nest on the beaches. Follow any posted closures.',
    },
    {
      icon: '🌌',
      title: 'Night Sky',
      text: 'Bring a red light — the dark-sky preserve is best on clear, moonless nights.',
    },
    {
      icon: '🪶',
      title: 'Mi’gmaq Territory',
      text: 'The park is on unceded Mi’gmaq territory.',
    },
  ],

  gallery: [],
};

export default KOUCHIBOUGUAC;
