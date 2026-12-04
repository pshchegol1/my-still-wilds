// Point Pelee National Park — данные страницы /park/point-pelee
//
// Фото: аэрофотоснимок пользователя (/on/parks/point-pelee.jpg) — болото с
// деревянным настилом на фоне озера. Достопримечательности с иконками,
// галереи нет.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, Point Pelee (главная): южная оконечность материковой
//   Канады; второй по величине самый маленький нацпарк (сайт) / самый
//   маленький (Wikipedia) → на странице без слова "smallest"; один из самых
//   экологически разнообразных; oTENTik (A-frame) в Camp Henry круглый год;
//   Dark Sky Nights; часы — с 7 утра до сумерек; межсезонье 1 ноября —
//   31 марта; парк закрыт для посетителей 12-23 ноября 2026; 1118 Point
//   Pelee Drive, Leamington; 519-322-2365; 1-877-852-3100;
//   pelee.info@pc.gc.ca.
// - Parks Canada, Shuttle to the Tip: бесплатный шаттл от Visitor Centre,
//   ~2 км (7 мин) до выставки и башни на Tip; сезон в источниках
//   расходится (с 1 апреля до Дня благодарения / апрель — октябрь) → на
//   странице "spring to fall, check schedule".
// - Parks Canada, Park regulations / Swimming: купаться и даже заходить в
//   воду на Tip (и на всех пляжах южнее выставки) запрещено — штраф до
//   $10,000; опасные течения и подводные потоки; спасателей нет ни на
//   одном пляже.
// - Wikipedia: основан 29 мая 1918 — первый нацпарк Канады, созданный ради
//   охраны природы; 1,564 га (~15 км²); широта как у Рима и Барселоны;
//   Рамсарское угодье с 1987; заповедник тёмного неба с 2006 — первый
//   такой нацпарк в Канаде; болото ~70% площади; каролинские виды (лисий
//   полоз, пятиполосый сцинк); >360 видов птиц, >100 гнездятся; Caldwell
//   First Nation — земля не уступлена по договору 1790 года.
// - Туристические гиды (hikebiketravel и др.): Marsh Boardwalk ~1 км петля,
//   смотровая вышка (была закрыта по безопасности в 2023 — на странице
//   "check if open"); Tilden Woods ~1.4 км; миграция птиц весной (май) и
//   осенью (август — октябрь); монархи — пик в начале — середине сентября.
// - НЕ использовано: Festival of Birds (даты не подтверждены), общая длина
//   троп (источники расходятся).

const IMAGE = '/on/parks/point-pelee.jpg';

export const POINT_PELEE = {
  slug: 'point-pelee',
  name: 'Point Pelee National Park',
  shortName: 'Point Pelee',
  province: 'Ontario',
  tag: 'Southernmost Mainland Canada · Est. 1918',
  heroImage: IMAGE,
  heroCaption: 'Point Pelee National Park · ON',
  description:
    'Stand at the southern tip of mainland Canada — on the same latitude as Rome. This tiny sand spit in Lake Erie is a funnel for migrating birds and monarch butterflies, wrapped in marsh, beaches, and rare Carolinian forest.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1918' },
    { label: 'Area', value: '15 km²' },
    { label: 'Rating', value: '4.5 ★' },
    { label: 'Bird Species', value: '360+' },
    { label: 'Marsh', value: '~70% Of Park' },
    { label: 'Dark Sky', value: 'Since 2006' },
  ],

  badges: ['Bird Migration', 'Monarchs', 'Dark Sky Preserve'],

  bestSeasons: [
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 5 },
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 4 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 5 },
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 2 },
  ],

  spotlight: {
    tag: 'Migration Highway',
    emoji: '🦋',
    title: 'Where Birds And Butterflies Cross Lake Erie',
    text: 'Point Pelee pokes deep into Lake Erie, so migrating birds and butterflies funnel through it on their way across the lake. More than 360 bird species have been recorded here. In spring (May) and fall (August–October) waves of songbirds pass through, and each September thousands of monarch butterflies pass through on their journey to Mexico.',
    stats: [
      { value: '360+', label: 'Bird species recorded', level: 'safe' },
      { value: 'May', label: 'Spring bird migration', level: 'olive' },
      { value: 'Sept', label: 'Monarch peak', level: 'danger' },
      { value: '1918', label: 'Protected for nature', level: 'gold' },
    ],
  },

  attractions: [
    {
      name: 'The Tip',
      icon: '📍',
      tag: 'Iconic',
      tagLevel: 'gold',
      meta: 'Southernmost point of mainland Canada · Free shuttle from the Visitor Centre, April to October · No swimming or wading',
      status: {label:'Shuttle closed for season',level:'caution',until:'2027-03-31'},
      details: {
        "lead": "The Tip is the park’s southern point, with an outdoor exhibit and the Tip tower. The free shuttle from the Visitor Centre covers 2 km in about 7 minutes.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Tip Trail",
                "text": "A 1 km loop, roughly 20 to 40 minutes."
              },
              {
                "title": "Tip tower",
                "text": "Parks Canada says the tower could be safely reopened to the public in February 2025."
              },
              {
                "title": "Winter access",
                "text": "From November to March the Tip area is open to private vehicles. The shuttle runs April to October and is included in admission."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "No swimming or wading",
                "text": "Swimming or wading at the Tip, including all beaches south of the exhibit area, is not permitted. It is a fineable offence of up to $10,000. Strong currents make the water very dangerous."
              },
              {
                "title": "Stay on dry sand",
                "text": "Stay on dry sand or the forest edge. Boaters may not come within 100 metres of the Tip."
              },
              {
                "title": "Shuttle season",
                "text": "The shuttle is closed from November 2, 2026 to March 31, 2027. In 2026 it started on April 3. It is wheelchair and walker accessible, and dogs may ride it."
              },
              {
                "title": "By bike",
                "text": "You can bike to the Tip on the road when the shuttle is not running."
              },
              {
                "title": "Winter hiking",
                "text": "Parks Canada says winter hiking can be hazardous. Trails are not maintained and are used at your own risk."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Hours",
            "text": "Open daily 7 a.m. to dusk. The Visitor Centre is closed for the season from November 2, 2026 to March 31, 2027. Washrooms and a refillable water station stay open from the south entrance."
          },
          {
            "label": "Admission",
            "text": "November to March: adult $7.75, senior $6.75, family or group $15.00. April to October: adult $10.00, senior $8.75, family or group $19.50. Youth 17 and under are free. Parks Canada’s fee page does not state the year."
          },
          {
            "label": "Contact",
            "text": "1118 Point Pelee Drive, Leamington. Park office 519-322-2365, pelee.info@pc.gc.ca. Parks Canada’s pages show more than one phone number, so confirm before you call."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada dispatch on 1-877-852-3100. Cell coverage varies by provider."
          }
        ],
        "link": {
          "label": "Parks Canada: Shuttle to the Tip",
          "url": "https://parks.canada.ca/pn-np/on/pelee/activ/navette-shuttle"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Marsh Boardwalk',
      icon: '🌾',
      tag: 'Wetland',
      tagLevel: 'safe',
      meta: '1 km loop · About 45 minutes · Observation tower and telescopes · Stroller and wheelchair accessible',
      details: {
        "lead": "A 1 km boardwalk loop through the marsh, with an observation tower and telescopes. Parks Canada says it takes about 45 minutes.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The marsh",
                "text": "Marsh covers about 70% of the park, and the boardwalk crosses it."
              },
              {
                "title": "Telescopes",
                "text": "The boardwalk has an observation tower and telescopes."
              },
              {
                "title": "Facilities",
                "text": "The Marsh Boardwalk area has accessible parking, picnic tables, barbecues and washrooms, which are open year round."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Accessibility",
                "text": "Park trails are 1.5 m wide, crushed gravel and boardwalk, suitable for strollers and wheelchairs. Parks Canada notes the tower is not accessible."
              },
              {
                "title": "Winter",
                "text": "Parking and washrooms at the Marsh Boardwalk stay open in winter. Trails are not maintained."
              },
              {
                "title": "Fishing",
                "text": "Recreational fishing in the marsh is prohibited."
              },
              {
                "title": "Dogs",
                "text": "Dogs are welcome on trails and the shuttle, but must be on a leash at all times. There is no off-leash area."
              },
              {
                "title": "Ticks and poison ivy",
                "text": "Black-legged ticks can carry Lyme disease, and the park has three varieties of poison ivy. Carry tweezers or a tick key."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Hours",
            "text": "Open daily 7 a.m. to dusk. The Visitor Centre is closed for the season from November 2, 2026 to March 31, 2027. Washrooms and a refillable water station stay open from the south entrance."
          },
          {
            "label": "Admission",
            "text": "November to March: adult $7.75, senior $6.75, family or group $15.00. April to October: adult $10.00, senior $8.75, family or group $19.50. Youth 17 and under are free. Parks Canada’s fee page does not state the year."
          },
          {
            "label": "Contact",
            "text": "1118 Point Pelee Drive, Leamington. Park office 519-322-2365, pelee.info@pc.gc.ca. Parks Canada’s pages show more than one phone number, so confirm before you call."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada dispatch on 1-877-852-3100. Cell coverage varies by provider."
          }
        ],
        "link": {
          "label": "Parks Canada: trails and hiking",
          "url": "https://parks.canada.ca/pn-np/on/pelee/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Spring Bird Migration',
      icon: '🐦',
      tag: 'Birding',
      tagLevel: 'blue',
      meta: 'More than 390 species recorded · Peak migration in May · Festival of Birds, May 1 to 18 in 2026',
      details: {
        "lead": "Parks Canada says more than 390 species of birds have been recorded in the Point Pelee Birding Area, and that the park is renowned as the best location in inland North America to watch the northward migration of songbirds.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Peak",
                "text": "The peak of spring migration is in May. Parks Canada gives no exact dates."
              },
              {
                "title": "Festival of Birds",
                "text": "In 2026 it ran May 1 to 18, run by the Friends of Point Pelee and the park. Birding hikes cost $35.00 per person and needed pre-registration."
              },
              {
                "title": "Hikes",
                "text": "Morning hikes left from the Visitor Centre for songbirds, afternoon hikes from the Northwest Beach lot, and twilight hikes on the DeLaurier Trail included the American woodcock display."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Sparrows",
                "text": "The Sparrow Field Footpath is described as great for sparrow viewing during migration."
              },
              {
                "title": "Cycling closures",
                "text": "The Anders and Chinquapin loops are closed to cycling during spring birding season, mid April through May."
              },
              {
                "title": "Birding ethics",
                "text": "Parks Canada asks visitors to follow its birding code of ethics."
              },
              {
                "title": "Wildlife",
                "text": "Do not pull over outside designated pullouts to watch wildlife. Drones and metal detectors are not permitted."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "2027 dates",
            "text": "Parks Canada’s pages give no 2027 Festival of Birds dates yet."
          },
          {
            "label": "Admission",
            "text": "November to March: adult $7.75, senior $6.75, family or group $15.00. April to October: adult $10.00, senior $8.75, family or group $19.50. Youth 17 and under are free. Parks Canada’s fee page does not state the year."
          },
          {
            "label": "Contact",
            "text": "1118 Point Pelee Drive, Leamington. Park office 519-322-2365, pelee.info@pc.gc.ca. Parks Canada’s pages show more than one phone number, so confirm before you call."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada dispatch on 1-877-852-3100. Cell coverage varies by provider."
          }
        ],
        "link": {
          "label": "Parks Canada: bird watching",
          "url": "https://parks.canada.ca/pn-np/on/pelee/activ/oiseaux-birds"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Monarch Migration',
      icon: '🦋',
      tag: 'Butterflies',
      tagLevel: 'danger',
      meta: 'Thousands of monarchs stop over each autumn · A well-known migration stopover · No dates on Parks Canada’s pages',
      details: {
        "lead": "Parks Canada calls Point Pelee a well-known migration stopover for monarch butterflies and birds. For a few special days each autumn it is a temporary home to thousands of migrating monarchs.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The stopover",
                "text": "Thousands of migrating monarchs stop here for a few special days each autumn."
              },
              {
                "title": "Birds too",
                "text": "The same page calls the park a well-known stopover for migrating birds as well."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Timing",
                "text": "Parks Canada gives no dates or peak week, only “a few special days each autumn”. Ask at the Visitor Centre or call the park office."
              },
              {
                "title": "Look, don’t handle",
                "text": "Do not pick up or harass wildlife."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages give no monarch viewing dates, tagging program or viewing rules."
          },
          {
            "label": "Hours",
            "text": "Open daily 7 a.m. to dusk. The Visitor Centre is closed for the season from November 2, 2026 to March 31, 2027. Washrooms and a refillable water station stay open from the south entrance."
          },
          {
            "label": "Contact",
            "text": "1118 Point Pelee Drive, Leamington. Park office 519-322-2365, pelee.info@pc.gc.ca. Parks Canada’s pages show more than one phone number, so confirm before you call."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada dispatch on 1-877-852-3100. Cell coverage varies by provider."
          }
        ],
        "link": {
          "label": "Parks Canada: wildlife",
          "url": "https://parks.canada.ca/pn-np/on/pelee/nature/faune-wildlife"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Carolinian Forest',
      icon: '🌳',
      tag: 'Rare Habitat',
      tagLevel: 'olive',
      meta: 'Tilden Woods Trail: 1 km loop, 45 minutes · Swamp forest and savannah · Six of Ontario’s eight native turtle species',
      details: {
        "lead": "Point Pelee lies in the Carolinian zone at the most southern point of mainland Canada. Parks Canada’s Tilden Woods Trail leads through mature swamp forest and savannah.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Tilden Woods",
                "text": "A 1 km loop, about 45 minutes."
              },
              {
                "title": "Woodland Nature Trail",
                "text": "A 2.75 km loop, about an hour, with a self-guided booklet from the Visitor Centre."
              },
              {
                "title": "Turtles",
                "text": "Six of the eight turtle species native to Ontario can be found in the park."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Not found",
                "text": "Parks Canada’s pages read give no details on the eastern fox snake or five-lined skink."
              },
              {
                "title": "Wildlife",
                "text": "Do not pull over outside designated pullouts to watch wildlife. Drones and metal detectors are not permitted."
              },
              {
                "title": "Ticks and poison ivy",
                "text": "Black-legged ticks can carry Lyme disease, and the park has three varieties of poison ivy. Carry tweezers or a tick key."
              },
              {
                "title": "Dogs",
                "text": "Dogs are welcome on trails and the shuttle, but must be on a leash at all times. There is no off-leash area."
              },
              {
                "title": "Winter hiking",
                "text": "Parks Canada says winter hiking can be hazardous. Trails are not maintained and are used at your own risk."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Hours",
            "text": "Open daily 7 a.m. to dusk. The Visitor Centre is closed for the season from November 2, 2026 to March 31, 2027. Washrooms and a refillable water station stay open from the south entrance."
          },
          {
            "label": "Admission",
            "text": "November to March: adult $7.75, senior $6.75, family or group $15.00. April to October: adult $10.00, senior $8.75, family or group $19.50. Youth 17 and under are free. Parks Canada’s fee page does not state the year."
          },
          {
            "label": "Contact",
            "text": "1118 Point Pelee Drive, Leamington. Park office 519-322-2365, pelee.info@pc.gc.ca. Parks Canada’s pages show more than one phone number, so confirm before you call."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada dispatch on 1-877-852-3100. Cell coverage varies by provider."
          }
        ],
        "link": {
          "label": "Parks Canada: trails and hiking",
          "url": "https://parks.canada.ca/pn-np/on/pelee/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Dark Sky Nights',
      icon: '🌌',
      tag: 'Stargazing',
      tagLevel: 'purple',
      meta: 'Dark Sky Preserve since 2006 · Park open until midnight on Dark Sky Nights · Next night: December 12, 2026',
      details: {
        "lead": "The Windsor Centre of the Royal Astronomical Society of Canada designated the park a Dark Sky Preserve in 2006. The park is open until midnight on Dark Sky Nights, unless otherwise stated.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "2026 dates",
                "text": "January 24, February 21, March 14, April 18, May 23, June 13, July 18, August 12 and 13, September 12, October 10 and December 12. RASC telescopes were onsite on some dates, weather permitting."
              },
              {
                "title": "Best spots",
                "text": "West Beach and the Visitor Centre parking lots are the best car-accessible stargazing locations."
              },
              {
                "title": "Camp Henry",
                "text": "There are 24 heated oTENTik sites, open year round, walk-in only, sleeping up to 6. Tent and RV camping is not allowed in the park."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "December 12",
                "text": "The next Dark Sky Night is December 12, 2026. Parks Canada’s list shows no telescopes marked for that date."
              },
              {
                "title": "Winter",
                "text": "The park is open daily 7 a.m. to dusk in winter. Trails are not maintained, so bring a headlamp."
              },
              {
                "title": "oTENTik rules",
                "text": "Check-in is from 3 pm and check-out by 11 am. Quiet hours are 10 pm to 7 am. Generators are not permitted. Campfire wood must be bought in the park."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Reservations",
            "text": "Book oTENTiks at reservation.pc.gc.ca or 1-877-737-3783. Bookings for April 1, 2027 to March 31, 2028 open February 3, 2027. Admission is charged on top of camping fees."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages give no fee for Dark Sky Nights and do not list oTENTik prices."
          },
          {
            "label": "Contact",
            "text": "1118 Point Pelee Drive, Leamington. Park office 519-322-2365, pelee.info@pc.gc.ca. Parks Canada’s pages show more than one phone number, so confirm before you call."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada dispatch on 1-877-852-3100. Cell coverage varies by provider."
          }
        ],
        "link": {
          "label": "Parks Canada: Dark Sky Nights",
          "url": "https://parks.canada.ca/pn-np/on/pelee/activ/sky-ciel"
        },
        "checked": "December 2026"
      },
    },
  ],

  wildlifeWarning:
    'Many rare Carolinian species live here, including the eastern fox snake and five-lined skink — watch where you step and never handle wildlife. Stay on trails and boardwalks to protect fragile habitat, and keep dogs on a leash.',
  wildlife: [
    { name: 'Warblers', level: 'safe', chance: '★★★★★ May migration' },
    { name: 'Monarch Butterfly', level: 'safe', chance: '★★★★☆ September' },
    { name: 'Waterfowl & Shorebirds', level: 'safe', chance: '★★★★☆ Marsh and beaches' },
    { name: 'Eastern Fox Snake', level: 'safe', chance: '★★☆☆☆ Open habitats' },
    { name: 'Five-lined Skink', level: 'safe', chance: '★☆☆☆☆ Rare' },
  ],

  seasons: [
    {
      icon: '🌸',
      name: 'Spring',
      months: 'April — May',
      level: 'olive',
      text: 'The famous spring bird migration peaks in May. Come early in the day — the park opens at 7 a.m. The Tip shuttle starts running in spring.',
      rating: 5,
      note: 'Bird migration',
    },
    {
      icon: '☀️',
      name: 'Summer',
      months: 'June — August',
      level: 'safe',
      text: 'Beach days on Lake Erie and paddling in the marsh. Swim only at permitted beaches — there are no lifeguards, and swimming or wading at the Tip is prohibited.',
      rating: 4,
      note: 'Beaches & marsh',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'August — October',
      level: 'danger',
      text: 'Fall bird migration and the monarch butterfly gathering in September. Quieter trails as the season winds down.',
      rating: 5,
      note: 'Monarchs',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'November — March',
      level: 'caution',
      text: 'Off-peak operations from November 1 to March 31. The oTENTiks at Camp Henry are open year-round. The park is closed to visitors November 12–23, 2026.',
      rating: 2,
      note: 'Quiet season',
    },
  ],

  trailsNote: {
    title: 'No Swimming Or Wading At The Tip',
    text: 'Swimming or wading at the Tip, or at any beach south of the Tip exhibit area, is prohibited, with fines up to $10,000, and there are no lifeguards at any beach. Parks Canada does not rank its trails by popularity, so this list starts with the marsh, Tip and forest walks it features. It gives no difficulty ratings, and winter hiking can be hazardous.',
  },
  trailsUrl: 'https://parks.canada.ca/pn-np/on/pelee/activ/randonnee-hiking',
  trailsLinkLabel: 'All Trails On Parks Canada',
  trails: [
    {
      "name": "Marsh Boardwalk",
      "length": "1 km loop",
      "time": "45 min",
      "area": "Marsh",
      "difficulty": "Accessible",
      "level": "safe",
      "details": {
        "lead": "A boardwalk loop through the marsh with an observation tower and telescopes, with accessible parking and washrooms.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The marsh",
                "text": "The boardwalk crosses the wetland that covers most of the park."
              },
              {
                "title": "Tower and telescopes",
                "text": "An observation tower and telescopes sit on the boardwalk. Parks Canada notes that the tower is not accessible."
              },
              {
                "title": "Facilities",
                "text": "Accessible parking, picnic tables, barbecues and washrooms, which are open year round."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Surface",
                "text": "Park trails are 1.5 m wide, crushed gravel and boardwalk, suitable for strollers and wheelchairs."
              },
              {
                "title": "Winter",
                "text": "Winter parking and washrooms stay open at the Marsh Boardwalk."
              },
              {
                "title": "Winter hiking",
                "text": "Parks Canada warns that hiking in winter can be hazardous. Trails are not maintained, may be snow-covered and icy, and are used at your own risk."
              },
              {
                "title": "Stay off the ice",
                "text": "Parks Canada says no ice is safe ice. Marsh ice may be thin, and you should not walk on the ice piles at the Tip."
              },
              {
                "title": "Dogs",
                "text": "Keep dogs on a leash on designated trails."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trail map",
            "text": "Parks Canada offers a park map PDF and a bike trail map on its maps page, plus an offline map in the Parks Canada app."
          },
          {
            "label": "Hours",
            "text": "Open daily 7 a.m. to dusk. The Visitor Centre is closed for the season from November 2, 2026 to March 31, 2027, but washrooms and a refillable water station stay open from the south entrance."
          },
          {
            "label": "Admission",
            "text": "November to March: adult $7.75, senior $6.75, family or group $15.00. April to October: adult $10.00, senior $8.75, family or group $19.50. Youth 17 and under are free. The fee page does not state the year."
          },
          {
            "label": "Contact",
            "text": "1118 Point Pelee Drive, Leamington. Park office 519-322-2365. Parks Canada’s pages show more than one phone number, so confirm before you call."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada dispatch on 1-877-852-3100. Cell reception is not reliable, so do not count on your phone in winter."
          }
        ],
        "link": {
          "label": "Parks Canada: trails and hiking",
          "url": "https://parks.canada.ca/pn-np/on/pelee/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Tip Trail",
      "status": {
        "label": "Shuttle closed for season",
        "level": "caution",
        "until": "2027-03-31"
      },
      "length": "1 km loop",
      "time": "20–40 min",
      "area": "The Tip",
      "difficulty": "Shuttle",
      "level": "blue",
      "details": {
        "lead": "A loop at the most southern point of mainland Canada, reached by the free shuttle from the Visitor Centre, which covers 2 km in about 7 minutes.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The Tip",
                "text": "A walk to the most southern point of mainland Canada, with an outdoor exhibit and the Tip tower."
              },
              {
                "title": "Shuttle",
                "text": "Free with admission, April to October. It is wheelchair and walker accessible."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "No swimming or wading",
                "text": "Swimming or wading at the Tip, including all beaches south of the exhibit area, is not permitted. Fines can reach $10,000, and strong currents make it dangerous."
              },
              {
                "title": "Winter access",
                "text": "The shuttle is closed from November 2, 2026 to March 31, 2027, but the Tip area stays open to private vehicles, with limited parking."
              },
              {
                "title": "Stay off the ice",
                "text": "Parks Canada says no ice is safe ice. Marsh ice may be thin, and you should not walk on the ice piles at the Tip."
              },
              {
                "title": "By bike",
                "text": "You can bike the road to the Tip when the shuttle is not running. From the exhibit area it is 1 km on foot only."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trail map",
            "text": "Parks Canada offers a park map PDF and a bike trail map on its maps page, plus an offline map in the Parks Canada app."
          },
          {
            "label": "Hours",
            "text": "Open daily 7 a.m. to dusk. The Visitor Centre is closed for the season from November 2, 2026 to March 31, 2027, but washrooms and a refillable water station stay open from the south entrance."
          },
          {
            "label": "Admission",
            "text": "November to March: adult $7.75, senior $6.75, family or group $15.00. April to October: adult $10.00, senior $8.75, family or group $19.50. Youth 17 and under are free. The fee page does not state the year."
          },
          {
            "label": "Contact",
            "text": "1118 Point Pelee Drive, Leamington. Park office 519-322-2365. Parks Canada’s pages show more than one phone number, so confirm before you call."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada dispatch on 1-877-852-3100. Cell reception is not reliable, so do not count on your phone in winter."
          }
        ],
        "link": {
          "label": "Parks Canada: Shuttle to the Tip",
          "url": "https://parks.canada.ca/pn-np/on/pelee/activ/navette-shuttle"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Tilden Woods Trail",
      "length": "1 km loop",
      "time": "45 min",
      "area": "Forest",
      "difficulty": "Swamp Forest",
      "level": "safe",
      "details": {
        "lead": "A loop through mature swamp forest and savannah, with boardwalks in spring.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Habitats",
                "text": "Mature swamp forest and savannah."
              },
              {
                "title": "Spring boardwalks",
                "text": "Parks Canada says boardwalks are used in spring."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Surface",
                "text": "Park trails are 1.5 m wide, crushed gravel and boardwalk, suitable for strollers and wheelchairs."
              },
              {
                "title": "Ticks and poison ivy",
                "text": "Black-legged ticks are active at temperatures as low as 4 °C, and poison ivy grows along trail edges. Stay on designated trails."
              },
              {
                "title": "Dogs",
                "text": "Keep dogs on a leash on designated trails."
              },
              {
                "title": "Winter hiking",
                "text": "Parks Canada warns that hiking in winter can be hazardous. Trails are not maintained, may be snow-covered and icy, and are used at your own risk."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trail map",
            "text": "Parks Canada offers a park map PDF and a bike trail map on its maps page, plus an offline map in the Parks Canada app."
          },
          {
            "label": "Hours",
            "text": "Open daily 7 a.m. to dusk. The Visitor Centre is closed for the season from November 2, 2026 to March 31, 2027, but washrooms and a refillable water station stay open from the south entrance."
          },
          {
            "label": "Admission",
            "text": "November to March: adult $7.75, senior $6.75, family or group $15.00. April to October: adult $10.00, senior $8.75, family or group $19.50. Youth 17 and under are free. The fee page does not state the year."
          },
          {
            "label": "Contact",
            "text": "1118 Point Pelee Drive, Leamington. Park office 519-322-2365. Parks Canada’s pages show more than one phone number, so confirm before you call."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada dispatch on 1-877-852-3100. Cell reception is not reliable, so do not count on your phone in winter."
          }
        ],
        "link": {
          "label": "Parks Canada: trails and hiking",
          "url": "https://parks.canada.ca/pn-np/on/pelee/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Woodland Nature Trail",
      "length": "2.75 km loop",
      "time": "1 hour",
      "area": "Forest",
      "difficulty": "Old Forest",
      "level": "safe",
      "details": {
        "lead": "A stroll through the oldest forest habitat in the park, with a self-guided booklet.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Old forest",
                "text": "Parks Canada calls it the oldest forest habitat in the park."
              },
              {
                "title": "Redbud Footpath",
                "text": "A narrow footpath in the middle of the loop, where redbud flowers near the end of May."
              },
              {
                "title": "Booklet",
                "text": "A self-guided booklet is available at the Visitor Centre during operating hours."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Booklet in winter",
                "text": "The Visitor Centre is closed for the season until March 31, 2027, so the booklet is not available over winter."
              },
              {
                "title": "Surface",
                "text": "Park trails are 1.5 m wide, crushed gravel and boardwalk, suitable for strollers and wheelchairs."
              },
              {
                "title": "Ticks and poison ivy",
                "text": "Black-legged ticks are active at temperatures as low as 4 °C, and poison ivy grows along trail edges. Stay on designated trails."
              },
              {
                "title": "Dogs",
                "text": "Keep dogs on a leash on designated trails."
              },
              {
                "title": "Winter hiking",
                "text": "Parks Canada warns that hiking in winter can be hazardous. Trails are not maintained, may be snow-covered and icy, and are used at your own risk."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trail map",
            "text": "Parks Canada offers a park map PDF and a bike trail map on its maps page, plus an offline map in the Parks Canada app."
          },
          {
            "label": "Hours",
            "text": "Open daily 7 a.m. to dusk. The Visitor Centre is closed for the season from November 2, 2026 to March 31, 2027, but washrooms and a refillable water station stay open from the south entrance."
          },
          {
            "label": "Admission",
            "text": "November to March: adult $7.75, senior $6.75, family or group $15.00. April to October: adult $10.00, senior $8.75, family or group $19.50. Youth 17 and under are free. The fee page does not state the year."
          },
          {
            "label": "Contact",
            "text": "1118 Point Pelee Drive, Leamington. Park office 519-322-2365. Parks Canada’s pages show more than one phone number, so confirm before you call."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada dispatch on 1-877-852-3100. Cell reception is not reliable, so do not count on your phone in winter."
          }
        ],
        "link": {
          "label": "Parks Canada: trails and hiking",
          "url": "https://parks.canada.ca/pn-np/on/pelee/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "DeLaurier Homestead & Trail",
      "length": "1.2 km loop",
      "time": "50 min",
      "area": "DeLaurier Homestead",
      "difficulty": "Homestead",
      "level": "safe",
      "details": {
        "lead": "A loop that passes the DeLaurier Homestead. It is also the start of the Anders Loop, which is 4.5 km.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The homestead",
                "text": "The loop includes the DeLaurier Homestead."
              },
              {
                "title": "Twilight hikes",
                "text": "The Festival of Birds ran twilight hikes here in 2026, including the American woodcock display."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Winter access",
                "text": "Vehicle access to the DeLaurier Homestead and Trail is closed from the first snowfall. Additional closures may happen at any time."
              },
              {
                "title": "Surface",
                "text": "Park trails are 1.5 m wide, crushed gravel and boardwalk, suitable for strollers and wheelchairs."
              },
              {
                "title": "Dogs",
                "text": "Keep dogs on a leash on designated trails."
              },
              {
                "title": "Winter hiking",
                "text": "Parks Canada warns that hiking in winter can be hazardous. Trails are not maintained, may be snow-covered and icy, and are used at your own risk."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trail map",
            "text": "Parks Canada offers a park map PDF and a bike trail map on its maps page, plus an offline map in the Parks Canada app."
          },
          {
            "label": "Hours",
            "text": "Open daily 7 a.m. to dusk. The Visitor Centre is closed for the season from November 2, 2026 to March 31, 2027, but washrooms and a refillable water station stay open from the south entrance."
          },
          {
            "label": "Admission",
            "text": "November to March: adult $7.75, senior $6.75, family or group $15.00. April to October: adult $10.00, senior $8.75, family or group $19.50. Youth 17 and under are free. The fee page does not state the year."
          },
          {
            "label": "Contact",
            "text": "1118 Point Pelee Drive, Leamington. Park office 519-322-2365. Parks Canada’s pages show more than one phone number, so confirm before you call."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada dispatch on 1-877-852-3100. Cell reception is not reliable, so do not count on your phone in winter."
          }
        ],
        "link": {
          "label": "Parks Canada: trails and hiking",
          "url": "https://parks.canada.ca/pn-np/on/pelee/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Chinquapin Oak Trail",
      "length": "4 km loop",
      "time": "2 hours",
      "area": "Visitor Centre / White Pine",
      "difficulty": "Longest Loop",
      "level": "blue",
      "details": {
        "lead": "The longest hiking loop, through mixed dry forest with chinquapin oak. Access is from the Visitor Centre parking lot or the White Pine picnic area.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Forest",
                "text": "Mixed dry forest and chinquapin oak."
              },
              {
                "title": "Cactus Field Footpath",
                "text": "A narrow footpath reached from this trail, with eastern cottonwood, restored savannah and prickly pear cactus."
              },
              {
                "title": "Cycling",
                "text": "Parks Canada lists a seasonal bike route from the DeLaurier Homestead to the Visitor Centre. It is pedestrian only from April 15 to May 31."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Footpaths are rougher",
                "text": "Parks Canada describes its footpaths as narrow and unsurfaced, with uneven and wet sections, for the more adventurous."
              },
              {
                "title": "Winter hiking",
                "text": "Parks Canada warns that hiking in winter can be hazardous. Trails are not maintained, may be snow-covered and icy, and are used at your own risk."
              },
              {
                "title": "Ticks and poison ivy",
                "text": "Black-legged ticks are active at temperatures as low as 4 °C, and poison ivy grows along trail edges. Stay on designated trails."
              },
              {
                "title": "Dogs",
                "text": "Keep dogs on a leash on designated trails."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Rating",
            "text": "Parks Canada gives no difficulty rating for this loop."
          },
          {
            "label": "Trail map",
            "text": "Parks Canada offers a park map PDF and a bike trail map on its maps page, plus an offline map in the Parks Canada app."
          },
          {
            "label": "Hours",
            "text": "Open daily 7 a.m. to dusk. The Visitor Centre is closed for the season from November 2, 2026 to March 31, 2027, but washrooms and a refillable water station stay open from the south entrance."
          },
          {
            "label": "Admission",
            "text": "November to March: adult $7.75, senior $6.75, family or group $15.00. April to October: adult $10.00, senior $8.75, family or group $19.50. Youth 17 and under are free. The fee page does not state the year."
          },
          {
            "label": "Contact",
            "text": "1118 Point Pelee Drive, Leamington. Park office 519-322-2365. Parks Canada’s pages show more than one phone number, so confirm before you call."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada dispatch on 1-877-852-3100. Cell reception is not reliable, so do not count on your phone in winter."
          }
        ],
        "link": {
          "label": "Parks Canada: trails and hiking",
          "url": "https://parks.canada.ca/pn-np/on/pelee/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Shuster Trail",
      "length": "0.5 km",
      "time": "15 min",
      "area": "East Barrier Beach",
      "difficulty": "Beach",
      "level": "safe",
      "details": {
        "lead": "A short trail to the East Barrier Beach. Parks Canada notes there are no visitor amenities.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The beach",
                "text": "The trail leads to the East Barrier Beach."
              },
              {
                "title": "No amenities",
                "text": "There are no visitor amenities at the beach."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Swimming",
                "text": "There are no lifeguards at any beach in the park."
              },
              {
                "title": "Cycling closed in spring",
                "text": "The seasonal bike route that includes Shuster is pedestrian only from April 15 to May 31."
              },
              {
                "title": "Winter hiking",
                "text": "Parks Canada warns that hiking in winter can be hazardous. Trails are not maintained, may be snow-covered and icy, and are used at your own risk."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trail map",
            "text": "Parks Canada offers a park map PDF and a bike trail map on its maps page, plus an offline map in the Parks Canada app."
          },
          {
            "label": "Hours",
            "text": "Open daily 7 a.m. to dusk. The Visitor Centre is closed for the season from November 2, 2026 to March 31, 2027, but washrooms and a refillable water station stay open from the south entrance."
          },
          {
            "label": "Admission",
            "text": "November to March: adult $7.75, senior $6.75, family or group $15.00. April to October: adult $10.00, senior $8.75, family or group $19.50. Youth 17 and under are free. The fee page does not state the year."
          },
          {
            "label": "Contact",
            "text": "1118 Point Pelee Drive, Leamington. Park office 519-322-2365. Parks Canada’s pages show more than one phone number, so confirm before you call."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada dispatch on 1-877-852-3100. Cell reception is not reliable, so do not count on your phone in winter."
          }
        ],
        "link": {
          "label": "Parks Canada: trails and hiking",
          "url": "https://parks.canada.ca/pn-np/on/pelee/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Birding Footpaths",
      "length": "Footpaths",
      "area": "Sparrow Field · West Beach",
      "difficulty": "Adventurous",
      "level": "caution",
      "details": {
        "lead": "Parks Canada lists several narrow, unsurfaced footpaths, including the Sparrow Field Footpath for sparrow viewing during migration and the West Beach Footpath along the western shoreline.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Sparrow Field",
                "text": "Great for sparrow viewing during migration, with restored savannah."
              },
              {
                "title": "West Beach",
                "text": "A footpath through savannah and beach habitat along the western shoreline."
              },
              {
                "title": "More footpaths",
                "text": "The Cactus Field and Redbud footpaths are described on the Chinquapin Oak and Woodland Nature trails."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Rougher ground",
                "text": "The footpaths are narrow and unsurfaced with uneven and wet sections."
              },
              {
                "title": "Cycling",
                "text": "The Anders and Chinquapin loops are closed to cycling during spring birding season, from mid April through May."
              },
              {
                "title": "Northwest Beach",
                "text": "Northwest Beach is closed from November 1 to March 31 every year."
              },
              {
                "title": "Winter hiking",
                "text": "Parks Canada warns that hiking in winter can be hazardous. Trails are not maintained, may be snow-covered and icy, and are used at your own risk."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages give no lengths or times for the footpaths."
          },
          {
            "label": "Trail map",
            "text": "Parks Canada offers a park map PDF and a bike trail map on its maps page, plus an offline map in the Parks Canada app."
          },
          {
            "label": "Hours",
            "text": "Open daily 7 a.m. to dusk. The Visitor Centre is closed for the season from November 2, 2026 to March 31, 2027, but washrooms and a refillable water station stay open from the south entrance."
          },
          {
            "label": "Admission",
            "text": "November to March: adult $7.75, senior $6.75, family or group $15.00. April to October: adult $10.00, senior $8.75, family or group $19.50. Youth 17 and under are free. The fee page does not state the year."
          },
          {
            "label": "Contact",
            "text": "1118 Point Pelee Drive, Leamington. Park office 519-322-2365. Parks Canada’s pages show more than one phone number, so confirm before you call."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada dispatch on 1-877-852-3100. Cell reception is not reliable, so do not count on your phone in winter."
          }
        ],
        "link": {
          "label": "Parks Canada: trails and hiking",
          "url": "https://parks.canada.ca/pn-np/on/pelee/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Centennial Hike & Bike Trail",
      "length": "6 km",
      "area": "Park-wide",
      "difficulty": "Bikes OK",
      "level": "blue",
      "details": {
        "lead": "A 6 km trail from marsh to dry forest, past savannah, swamp forest and beach, open to both hikers and cyclists.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The route",
                "text": "It runs from marsh to dry forest and past savannah, swamp forest and beach."
              },
              {
                "title": "Access",
                "text": "Reach it from south of the main gates, the Orientation Area, Northwest Beach, the south side of the Marsh Boardwalk and most picnic areas."
              },
              {
                "title": "Park cycling",
                "text": "Parks Canada lists 12 km of bike trails and the 9 km park road."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Season",
                "text": "Seasonal bike trails are open from June to October."
              },
              {
                "title": "Rules",
                "text": "Helmets are the law for riders 18 and under in Ontario. Electric-assisted bikes are not permitted on trails. Slow down and use a bell near hikers."
              },
              {
                "title": "Northwest Beach",
                "text": "Northwest Beach is closed from November 1 to March 31."
              },
              {
                "title": "Winter hiking",
                "text": "Parks Canada warns that hiking in winter can be hazardous. Trails are not maintained, may be snow-covered and icy, and are used at your own risk."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trail map",
            "text": "Parks Canada offers a park map PDF and a bike trail map on its maps page, plus an offline map in the Parks Canada app."
          },
          {
            "label": "Hours",
            "text": "Open daily 7 a.m. to dusk. The Visitor Centre is closed for the season from November 2, 2026 to March 31, 2027, but washrooms and a refillable water station stay open from the south entrance."
          },
          {
            "label": "Admission",
            "text": "November to March: adult $7.75, senior $6.75, family or group $15.00. April to October: adult $10.00, senior $8.75, family or group $19.50. Youth 17 and under are free. The fee page does not state the year."
          },
          {
            "label": "Contact",
            "text": "1118 Point Pelee Drive, Leamington. Park office 519-322-2365. Parks Canada’s pages show more than one phone number, so confirm before you call."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada dispatch on 1-877-852-3100. Cell reception is not reliable, so do not count on your phone in winter."
          }
        ],
        "link": {
          "label": "Parks Canada: cycling",
          "url": "https://parks.canada.ca/pn-np/on/pelee/activ/velo-bicycling"
        },
        "checked": "December 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '🚗',
      title: 'By Car',
      text: 'The park is near Leamington in southwestern Ontario, on Lake Erie. The entrance is at 1118 Point Pelee Drive.',
      time: 'Open 7 a.m. to dusk',
    },
    {
      icon: '🚌',
      title: 'Shuttle To The Tip',
      text: 'A free shuttle runs about 2 km (7 minutes) from the Visitor Centre to the Tip exhibit and tower, from spring to fall.',
      time: 'Check the current schedule',
    },
    {
      icon: '🚲',
      title: 'By Bike',
      text: 'Cycling is one of the park’s listed activities — a fun way to get between beaches and trailheads.',
      time: 'Bring your own bike',
    },
  ],

  entryPass: {
    title: 'Entry Pass Required',
    text: 'A Parks Canada daily pass or Discovery Pass is required. Youth 17 and under enter free.',
    buyText: 'Book oTENTiks at Camp Henry through Parks Canada reservations.',
    url: 'https://reservation.pc.gc.ca',
  },

  stay: [
    {
      icon: '⛺',
      title: 'Camp Henry oTENTiks',
      text: 'A-frame oTENTik cabins inside the park, available year-round — wake up close to the migration.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '🏘️',
      title: 'Leamington & Kingsville',
      text: 'Nearby towns on Lake Erie with hotels, B&Bs, and restaurants.',
      links: [
        { label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Leamington+Ontario', level: 'blue' },
        { label: 'Airbnb', url: 'https://www.airbnb.ca/s/Leamington--Ontario', level: 'danger' },
      ],
    },
  ],

  practical: [
    {
      icon: '📞',
      title: 'Emergency',
      lines: ['911', 'Parks Canada Emergency:', '1-877-852-3100'],
    },
    {
      icon: 'ℹ️',
      title: 'Park Information',
      lines: ['519-322-2365', 'pelee.info@pc.gc.ca'],
    },
    {
      icon: '🌊',
      title: 'Swimming',
      text: 'No lifeguards at any beach. Swimming and wading at the Tip are prohibited.',
    },
    {
      icon: '🕖',
      title: 'Hours',
      text: 'The park is open from 7 a.m. to dusk daily.',
    },
    {
      icon: '🗼',
      title: 'Towers',
      text: 'Observation towers may be closed for safety — check before you go.',
    },
    {
      icon: '📱',
      title: 'Park Map',
      text: 'An interactive map is available in the Parks Canada app.',
    },
  ],

  gallery: [],
};

export default POINT_PELEE;
