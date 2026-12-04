// Cape Breton Highlands National Park — данные страницы
// /park/cape-breton-highlands
//
// Фото (/ns/parks/cape-breton-highlands.jpg): снимок от пользователя —
// озеро между холмами в осенних красках (подпись автора не нужна). Галереи нет.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, Cape Breton Highlands (главная): 37639 Cabot Trail,
//   Ingonish Beach NS B0C 1L0; 902-224-2306; cbinfo@pc.gc.ca; 911; дикие
//   животные — Jasper Dispatch 1-877-852-3100; открыт круглый год; услуги
//   15 мая — 25 окт. 2026; парковку у Skyline Trail нужно бронировать с
//   26 июня по 25 окт. 2026 (новое в 2026, платно); соглашение
//   Toqi'maliaptmu'k с мигмак; красные стулья; пляжи, велосипед.
// - Parks Canada, Hiking: Skyline 6.5 км т/о или 8 км петля, 2-3 ч, лёгкая;
//   Franey 4.5 км нижняя петля / 13 км полная, сложная, до 423 м; Middle
//   Head 5.3 км, 1.5 ч; Acadian 8.4 км петля, 3-4 ч; Fishing Cove 12 км,
//   5-6 ч, сложная; Lone Shieling 0.6 км; Le Chemin du Buttereau 4.6 км;
//   Mary Ann Falls 13.9 км. Советы: ходить с напарником и крепкой палкой,
//   мошка и комары всё лето, погода на плато меняется быстро.
// - Parks Canada, Camping (через поиск): Broad Cove 202 места (крупнейший),
//   Chéticamp 97, Ingonish Beach 60, Corney Brook 22; бронь — Chéticamp,
//   Mkwesaqtuk/Cap-Rouge, Ingonish Beach, Broad Cove, Fishing Cove;
//   Fishing Cove — 8 бэккантри-мест, нужен permit; в июле-августе
//   кемпинги заполняются.
// - Wikipedia: основан в 1936 — первый нацпарк в Атлантической Канаде;
//   948 км² в тексте / 949 в инфобоксе (взяли 949, как на карточке); около
//   трети Cabot Trail проходит по парку; 26 размеченных троп; плато в
//   стиле тундры; White Hill 533.5 м — высшая точка Новой Шотландии;
//   акадийский и бореальный лес; Chéticamp — акадийская деревня у западного
//   входа; 5 морских пляжей, сильные течения у Black Brook и Ingonish Beach;
//   Highlands Links (18 лунок, Stanley Thompson) у Keltic Lodge; лоси (18
//   завезены из Elk Island в 1947-48), рыси, чёрные медведи, койоты;
//   белоголовые орланы, олуши, Bicknell's thrush; горбачи, гринды; в 2009
//   койоты смертельно напали на туристку на Skyline Trail; 277,203
//   посетителей 2022-23.
// - НЕ использовано: имя погибшей (не нужно на странице), сроки сезона
//   кемпингов 2026 (источники расходятся).

const IMAGE = '/ns/parks/cape-breton-highlands.jpg';

export const CAPE_BRETON_HIGHLANDS = {
  slug: 'cape-breton-highlands',
  name: 'Cape Breton Highlands National Park',
  shortName: 'Cape Breton Highlands',
  province: 'Nova Scotia',
  tag: 'Along The Cabot Trail · Est. 1936',
  heroImage: IMAGE,
  heroCaption: 'Cape Breton Highlands National Park · NS',
  description:
    'Where the highlands of Cape Breton drop straight into the sea. The Cabot Trail winds along coastal cliffs and through deep river canyons, with moose on the plateau, whales offshore, and some of Canada’s most brilliant fall colours.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1936' },
    { label: 'Area', value: '949 km²' },
    { label: 'Rating', value: '4.8 ★' },
    { label: 'Cabot Trail', value: '~1/3 In Park' },
    { label: 'Marked Trails', value: '26' },
    { label: 'Highest Point', value: 'White Hill 533 m' },
  ],

  badges: ['Cabot Trail', 'Skyline Trail', 'Fall Colours'],

  bestSeasons: [
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 5 },
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 2 },
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 2 },
  ],

  spotlight: {
    tag: 'Mountains Meet The Sea',
    emoji: '🛣️',
    title: 'The Cabot Trail Through The Highlands',
    text: 'About a third of the famous Cabot Trail runs through the park, climbing from the Acadian village of Chéticamp onto a windswept, tundra-like plateau and down to the beaches of Ingonish. Created in 1936, this was the first national park in Atlantic Canada. Its plateau holds White Hill, the highest point in Nova Scotia, while its coast is home to moose, bald eagles, and whales offshore.',
    stats: [
      { value: '1936', label: 'First park in Atlantic Canada', level: 'gold' },
      { value: '~1/3', label: 'Of the Cabot Trail', level: 'blue' },
      { value: '533 m', label: 'White Hill — NS high point', level: 'olive' },
      { value: '26', label: 'Marked hiking trails', level: 'safe' },
    ],
  },

  attractions: [
    {
      name: 'Skyline Trail',
      icon: '🌅',
      tag: 'Iconic',
      tagLevel: 'gold',
      meta: 'Easy boardwalk · 6.5 km return or 8.2 km loop · Parking must be reserved in season',
      details: {
        "lead": "The park’s best-known walk: an easy boardwalk trail at the top of French Mountain on the Cabot Trail, 6.5 km return or an 8.2 km loop.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Two ways to walk it",
                "text": "Out and back is 6.5 km and takes about 2 hours. The loop is 8.2 km and takes about 2.5 to 3 hours. Parks Canada rates it easy."
              },
              {
                "title": "The headland",
                "text": "Boardwalk with steps leads out onto the headland. Elevation runs from 290 to 405 m. Stay on the boardwalk."
              },
              {
                "title": "Wildlife",
                "text": "Moose and bears live here. Give moose a wide berth."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Reserve parking",
                "text": "Parking reservations were required from June 26 to October 25, 2026, and are not required from November to May. The 2027 season has not been published. Book at parks.canada.ca/reservation-skyline or on 1-877-737-3783."
              },
              {
                "title": "Start times",
                "text": "Six start times a day: 8 am, 9 am, 12 pm, 1 pm, 4 pm and 5 pm. Arrive no more than 10 minutes early and no later than an hour after your start time."
              },
              {
                "title": "Cost",
                "text": "A reservation was $9.50 plus a $3.50 service fee online ($13.00), or $9.50 plus $5.50 by phone ($15.00). Admission is separate. Cancel by 11:59 pm Atlantic Time the day before; missed reservations are not refunded."
              },
              {
                "title": "Rules",
                "text": "Bring your reservation, photo ID and plate number. Dogs and bicycles are not permitted. Drop-offs and roadside parking are prohibited."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "On the Cabot Trail at the top of French Mountain, 19625 Cabot Trail, Chéticamp."
          },
          {
            "label": "Sunset hike",
            "text": "The guided Skyline Sunset Hike program is $32.75 per person and is an exception to the reservation rule."
          },
          {
            "label": "Mi’kmaw entry",
            "text": "Entry to the park is free for the Mi’kmaq of Nova Scotia, including parking at the Skyline Trail."
          }
        ],
        "link": {
          "label": "Parks Canada: Skyline Trail",
          "url": "https://parks.canada.ca/pn-np/ns/cbreton/activ/randonnee-hiking/skyline"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Cabot Trail Drive',
      icon: '🚗',
      tag: 'Scenic Drive',
      tagLevel: 'blue',
      meta: 'One-third of the Cabot Trail runs through the park · Look-offs, waterfalls and river canyons',
      details: {
        "lead": "One-third of the celebrated Cabot Trail runs through the national park, with look-offs along the way. A park pass is required to tour this section.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Stops named by Parks Canada",
                "text": "La Bloc, Cap Rouge, the Veteran’s Monument, the Fishing Cove look-off and Lakie’s Head."
              },
              {
                "title": "MacKenzie Mountain",
                "text": "Look-offs over the Highland Plateau, the Gulf of St. Lawrence and where whales are watched."
              },
              {
                "title": "North Mountain",
                "text": "Look-offs at the Aspy Fault and Beulach Ban Falls. Lone Shieling is also on the road."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Open year-round, with winter closures",
                "text": "The Cabot Trail is open all year, but Parks Canada closes sections of it in winter for safety. Check conditions on 511 or 511.gov.ns.ca and respect road closure signs."
              },
              {
                "title": "Winter driving",
                "text": "Adjust your speed and use winter tires. Report road safety problems to 1-877-852-3100."
              },
              {
                "title": "Moose",
                "text": "Drive within the posted speed limit and avoid driving after dusk."
              },
              {
                "title": "Cost",
                "text": "Daily admission: adults $10.00, seniors $8.75, family or group $19.50, youth 17 and under free. A seasonal adult pass is $48.25, or $24.50 if bought early (November 1 to June 30)."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Park pass",
            "text": "Required to tour this section of the Cabot Trail."
          },
          {
            "label": "Visitor services",
            "text": "Open from May 15 to October 25 in 2026; 2027 dates are not yet published."
          },
          {
            "label": "Emergency",
            "text": "911 in the park."
          }
        ],
        "link": {
          "label": "Parks Canada: sightseeing",
          "url": "https://parks.canada.ca/pn-np/ns/cbreton/activ/tourisme-sightseeing"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Franey Lookout',
      icon: '⛰️',
      tag: 'Viewpoint',
      tagLevel: 'danger',
      meta: 'Difficult climb near Ingonish · 360° views · 4.5 km lower loop or 13 km full loop',
      details: {
        "lead": "A difficult climb near Ingonish to a summit with 360° views. The trail has recently been realigned.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Lower loop",
                "text": "4.5 km, 1.5 to 2 hours, from 17 to 170 m."
              },
              {
                "title": "Full loop",
                "text": "13 km, 5 to 6 hours, from 17 to 423 m. This reaches the summit."
              },
              {
                "title": "Wildlife",
                "text": "Moose are often seen in this area."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Cliffs",
                "text": "Keep young children away from the steep cliffs."
              },
              {
                "title": "Closed section",
                "text": "Parks Canada’s trail map marks one Franey section as closed or under construction. Check before you go."
              },
              {
                "title": "Busy times",
                "text": "Trails are busiest between 11 am and 4 pm."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Turn off the Cabot Trail just north of the Clyburn River and follow the fire access road for about a kilometre to a small parking lot."
          },
          {
            "label": "Difficulty",
            "text": "Parks Canada rates it difficult."
          },
          {
            "label": "Season",
            "text": "Not stated by Parks Canada. Check conditions before you go."
          }
        ],
        "link": {
          "label": "Parks Canada: Franey",
          "url": "https://parks.canada.ca/pn-np/ns/cbreton/activ/randonnee-hiking/franey"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Ingonish Beach',
      icon: '🏖️',
      tag: 'Beaches',
      tagLevel: 'safe',
      meta: 'Ocean beach and a warm freshwater lake · Surf guards in July and August · Strong undertows',
      details: {
        "lead": "A day-use area where you can cross the barachois from the ocean beach to take a dip in warm Freshwater Lake.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Facilities",
                "text": "Public washrooms with accessible stalls, a picnic area, a playground, tennis courts and a 1.7 km trail."
              },
              {
                "title": "Next door",
                "text": "The Ingonish Visitor Centre is beside Freshwater Lake, and the Freshwater Lake look-off is nearby."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Undertows",
                "text": "Undertows at Black Brook, Broad Cove and Ingonish Beach can be particularly strong."
              },
              {
                "title": "Surf guards",
                "text": "Surf guards are on duty during July and August. Parks Canada gives no exact dates or hours."
              },
              {
                "title": "Dogs",
                "text": "Dogs are not permitted in the supervised area of the beach."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Park pass",
            "text": "Required for use of services and facilities in the park."
          },
          {
            "label": "Water",
            "text": "Salt water on the beach and fresh water in the lake."
          }
        ],
        "link": {
          "label": "Parks Canada: beaches and swimming",
          "url": "https://parks.canada.ca/pn-np/ns/cbreton/activ/baignade-swimming"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Lone Shieling',
      icon: '🌳',
      tag: 'Old Forest',
      tagLevel: 'olive',
      meta: '0.6 km loop · 350-year-old sugar maples · Replica Scottish crofter’s hut',
      details: {
        "lead": "A short loop through a forest dominated by 350-year-old sugar maples in the Grande Anse Valley, with a replica of a Scottish crofter’s hut at the start of the trail.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "0.6 km, about 15 to 20 minutes, with 70 m of elevation. Parks Canada rates it easy."
              },
              {
                "title": "The hut",
                "text": "A replica of a Scottish crofter’s hut stands at the beginning, with an exhibit explaining why it is there."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Stay on the trail",
                "text": "Access in this forest is restricted to the trail."
              },
              {
                "title": "Season",
                "text": "Not stated by Parks Canada. The Cabot Trail itself is open year-round, with winter closures of some sections."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "On the Cabot Trail at the base of North Mountain."
          },
          {
            "label": "Park pass",
            "text": "Required in the park."
          }
        ],
        "link": {
          "label": "Parks Canada: Lone Shieling",
          "url": "https://parks.canada.ca/pn-np/ns/cbreton/activ/randonnee-hiking/loneshieling"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Chéticamp',
      icon: '🎻',
      tag: 'Acadian Culture',
      tagLevel: 'purple',
      meta: 'Acadian village at the park’s western entrance · Visitor centre · Acadian Trail',
      status: {label:'Closed for the season',level:'closed',until:'2027-05-15'},
      details: {
        "lead": "The Acadian village on the park’s west side. The park’s Chéticamp Visitor Centre is a bright, refurbished space where you can buy the park pass.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Visitor centre",
                "text": "Buy the park pass, register for night hikes and use the washrooms."
              },
              {
                "title": "Acadian links",
                "text": "Parks Canada lists the Acadian Trail. Its page on La Bloc mentions over thirty French families and a wharf that reminds visitors of the Acadians."
              },
              {
                "title": "Camping",
                "text": "The Chéticamp campground is on Parks Canada’s fee list: $34.00 a night for the washroom-with-showers tier."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed now",
                "text": "The visitor centres were open from mid-May to October 25, 2026 (9 am to 5 pm in spring and fall, 8:30 am to 7 pm in summer). Parks Canada has not published 2027 dates."
              },
              {
                "title": "Hours change",
                "text": "Parks Canada notes that hours are subject to change."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Contact",
            "text": "902-224-2306 or cbinfo@pc.gc.ca. 911 for emergencies in the park."
          },
          {
            "label": "Together",
            "text": "In 2025 the Mi’kmaq of Nova Scotia and Parks Canada signed the Toqi’maliaptmu’k Arrangement, meaning “we will look after it together.”"
          }
        ],
        "link": {
          "label": "Parks Canada: hours of operation",
          "url": "https://parks.canada.ca/pn-np/ns/cbreton/visit/heures-hours"
        },
        "checked": "November 2026"
      },
    },
  ],

  wildlifeWarning:
    'Moose are common — keep your distance and slow down on the Cabot Trail. Coyotes live in the park; attacks are rare, but in 2009 a hiker was killed by coyotes on the Skyline Trail. Hike with a companion, carry a sturdy walking stick, and never feed wildlife.',
  wildlife: [
    { name: 'Moose', level: 'caution', chance: '★★★★☆ Plateau & roads' },
    { name: 'Pilot Whale', level: 'safe', chance: '★★☆☆☆ Offshore' },
    { name: 'Bald Eagle', level: 'safe', chance: '★★★☆☆ Coast' },
    { name: 'Coyote', level: 'danger', chance: '★★☆☆☆ Trails' },
    { name: 'Black Bear', level: 'danger', chance: '★☆☆☆☆ Forest' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'June — August',
      level: 'safe',
      text: 'Beaches, whale watching, and full services. Campgrounds can fill in July and August, and Skyline parking must be booked.',
      rating: 5,
      note: 'Main season',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September — October',
      level: 'danger',
      text: 'The highlands turn red and gold — one of Canada’s great fall-colour drives. Visitor services run until late October.',
      rating: 5,
      note: 'Fall colours',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'April — May',
      level: 'olive',
      text: 'Quiet trails and late snow on the plateau. Visitor services start in mid-May.',
      rating: 2,
      note: 'Season starts',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'November — March',
      level: 'caution',
      text: 'The park stays open year-round, but services are closed. Weather on the Cabot Trail can be severe.',
      rating: 2,
      note: 'No services',
    },
  ],

  trailsNote: {
    title: 'Before You Hike',
    text: 'Parks Canada advises hiking with friends and a solid walking stick, and telling someone your plan if you go alone. Weather changes rapidly on the plateau and along the coast, and black flies and mosquitoes are common all summer. Keep 30 m from moose, and stay on boardwalks to protect fragile plants. Skyline Trail parking needed a reservation from June 26 to October 25, 2026. Report wildlife problems on 1-877-852-3100; emergencies 911.',
  },

  trailsUrl: 'https://parks.canada.ca/pn-np/ns/cbreton/activ/randonnee-hiking',
  trailsLinkLabel: 'All Trails On Parks Canada',
  trails: [
    {
      "name": "Skyline Trail",
      "length": "6.5 km return / 8.2 km loop",
      "gain": "290–405 m",
      "time": "2–3 hours",
      "area": "Cabot Trail, top of French Mountain",
      "difficulty": "Easy",
      "details": {
        "lead": "The park’s best-known walk. Parks Canada says that from June to October most days the trail is full. A boardwalk leads to a headland cliff above the Gulf of St. Lawrence.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Two ways to walk it",
                "text": "Out and back is 6.5 km, about 2 hours. The loop is 8.2 km, about 2.5 to 3 hours. Elevation runs from 290 to 405 m."
              },
              {
                "title": "The headland",
                "text": "Viewing decks look over the rugged coast, where you can watch for whales in the Gulf of St. Lawrence."
              },
              {
                "title": "Wildlife",
                "text": "Moose and bears live here. Give moose a wide berth."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Reserve parking",
                "text": "Parking reservations were required June 26 to October 25, 2026, and not from November to May. The 2027 season has not been published. Book at parks.canada.ca/reservation-skyline or on 1-877-737-3783."
              },
              {
                "title": "Rules",
                "text": "Dogs are not permitted. Stay on the boardwalk, because the headland plants are fragile. Take care with children near the cliffs."
              },
              {
                "title": "Phones",
                "text": "Cell signal is not reliable in the park. Bring a printed or screenshot copy of your confirmation."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "On the Cabot Trail at the top of French Mountain, 19625 Cabot Trail, Chéticamp."
          },
          {
            "label": "Difficulty",
            "text": "Parks Canada rates it easy."
          }
        ],
        "link": {
          "label": "Parks Canada: Skyline",
          "url": "https://parks.canada.ca/pn-np/ns/cbreton/activ/randonnee-hiking/skyline"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Franey Trail",
      "length": "4.5 km lower loop / 13 km full loop",
      "gain": "17–423 m",
      "time": "1.5–6 hours",
      "area": "Near Ingonish",
      "difficulty": "Hard",
      "details": {
        "lead": "A steep, rugged climb above Clyburn Brook canyon. Parks Canada says the trail was recently realigned into two scenic loops.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Lower loop",
                "text": "4.5 km, 1.5 to 2 hours, from 17 to 170 m."
              },
              {
                "title": "Full loop",
                "text": "13 km, 5 to 6 hours, up to 423 m. Views run 360° over the canyon and the coast from Cape Smokey to Ingonish."
              },
              {
                "title": "Wildlife",
                "text": "Moose are often seen in this area."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Cliffs",
                "text": "Keep young children away from the steep cliffs."
              },
              {
                "title": "Closed section",
                "text": "Parks Canada’s trail map marks one Franey section as closed or under construction, with no dates given. Check before you go."
              },
              {
                "title": "Busy times",
                "text": "Trails are busiest between 11 am and 4 pm. Have a back-up plan in case the parking lot is full."
              },
              {
                "title": "Weather",
                "text": "Weather may change rapidly on the plateau and along the coast. Bring water, layers and insect repellent; black flies and mosquitoes are common all summer."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Turn off the Cabot Trail just north of the Clyburn River and follow the fire access road for about a kilometre to a small parking lot."
          },
          {
            "label": "Difficulty",
            "text": "Parks Canada rates it difficult."
          }
        ],
        "link": {
          "label": "Parks Canada: Franey",
          "url": "https://parks.canada.ca/pn-np/ns/cbreton/activ/randonnee-hiking/franey"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Acadian Trail",
      "length": "8.4 km loop",
      "gain": "20–365 m",
      "time": "3–4 hours",
      "area": "Chéticamp",
      "difficulty": "Moderate",
      "details": {
        "lead": "A climb of 365 m above the Chéticamp River for views of the Acadian coastline, the river valley and the highland interior.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "8.4 km, 3 to 4 hours, from 20 to 365 m. Benches along the way let you rest."
              },
              {
                "title": "Views",
                "text": "Ocean and mountain scenery over the Acadian coast and the Chéticamp River valley."
              },
              {
                "title": "Wildlife",
                "text": "Parks Canada asks you to look out for black bear and moose."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Terrain",
                "text": "Steep inclines, rugged sections and stream crossings."
              },
              {
                "title": "Moose and bears",
                "text": "Stay at least 30 m (three bus lengths) from moose, on foot or in a car. If a bear comes within 7 m, use bear spray; do not run."
              },
              {
                "title": "Weather",
                "text": "Weather may change rapidly on the plateau and along the coast. Bring water, layers and insect repellent; black flies and mosquitoes are common all summer."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Opposite the Chéticamp visitor centre. The centre is closed for the season; 2027 dates are not yet published."
          },
          {
            "label": "Difficulty",
            "text": "Parks Canada rates it moderate."
          }
        ],
        "link": {
          "label": "Parks Canada: Acadian",
          "url": "https://parks.canada.ca/pn-np/ns/cbreton/activ/randonnee-hiking/acadien_acadian"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Middle Head",
      "length": "5.3 km return",
      "gain": "10–55 m",
      "time": "1.5–2 hours",
      "area": "Ingonish, beyond Keltic Lodge",
      "difficulty": "Easy",
      "details": {
        "lead": "A mostly level coastal walk that ends on headland cliffs overlooking the Atlantic Ocean, Cape Smokey and Ingonish Island.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The walk",
                "text": "5.3 km return, 1.5 to 2 hours, from 10 to 55 m. Mostly level with short climbs."
              },
              {
                "title": "Wildlife",
                "text": "Parks Canada lists seabirds, seals, whales and eagles, and fishing boats in early summer."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Terrain",
                "text": "An interpretive loop with some rocky, rugged sections."
              },
              {
                "title": "Weather",
                "text": "Weather may change rapidly on the plateau and along the coast. Bring water, layers and insect repellent; black flies and mosquitoes are common all summer."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Just beyond the Keltic Lodge, 383 Keltic Inn Road, Ingonish."
          },
          {
            "label": "Difficulty",
            "text": "Parks Canada rates it easy."
          }
        ],
        "link": {
          "label": "Parks Canada: Middle Head",
          "url": "https://parks.canada.ca/pn-np/ns/cbreton/activ/randonnee-hiking/middlehead"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Mary Ann Falls",
      "length": "13.9 km",
      "gain": "8–166 m",
      "time": "5–6 hours",
      "area": "Warren Lake Road, Ingonish",
      "difficulty": "Moderate",
      "details": {
        "lead": "A revitalized hiking-only trail that follows part of the original Cabot Trail route from before the 1950s realignment to a waterfall Parks Canada calls one of the park’s most beloved swimming spots.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The falls",
                "text": "A sturdy staircase leads down to the base of the falls."
              },
              {
                "title": "Old road",
                "text": "Remnants of the historic iron bridge that once crossed Mary Ann Brook are on the route."
              },
              {
                "title": "Distance",
                "text": "13.9 km, 5 to 6 hours, from 8 to 166 m. Acadian forest along the way."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Terrain",
                "text": "Suitable for most skill levels, with uneven trail surface in some places."
              },
              {
                "title": "Rules",
                "text": "The trail is now exclusively for hiking."
              },
              {
                "title": "Weather",
                "text": "Weather may change rapidly on the plateau and along the coast. Bring water, layers and insect repellent; black flies and mosquitoes are common all summer."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Parking lot on Warren Lake Road."
          },
          {
            "label": "Difficulty",
            "text": "Parks Canada rates it moderate."
          }
        ],
        "link": {
          "label": "Parks Canada: Mary Ann Falls",
          "url": "https://parks.canada.ca/pn-np/ns/cbreton/activ/randonnee-hiking/maryann"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Fishing Cove",
      "length": "12 km return",
      "gain": "0–355 m",
      "time": "5–6 hours",
      "area": "Cabot Trail, top of MacKenzie Mountain",
      "difficulty": "Hard",
      "details": {
        "lead": "A descent of about six kilometres from the top of MacKenzie Mountain to a small ocean cove and grassy clearing, the only designated wilderness campsite in the park.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The cove",
                "text": "A former Scottish fishing community on the shore. The hike is 12 km return, 5 to 6 hours, from sea level to 355 m."
              },
              {
                "title": "Overnight",
                "text": "You must register at a park visitor centre before camping."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Steep climb back",
                "text": "The descent is steep, so the return is uphill. Some sections are muddy."
              },
              {
                "title": "Water",
                "text": "No potable water on site. Bring your own."
              },
              {
                "title": "Moose and bears",
                "text": "Stay at least 30 m (three bus lengths) from moose, on foot or in a car. If a bear comes within 7 m, use bear spray; do not run."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "On the Cabot Trail at the top of MacKenzie Mountain."
          },
          {
            "label": "Difficulty",
            "text": "Parks Canada rates it difficult."
          }
        ],
        "link": {
          "label": "Parks Canada: Fishing Cove",
          "url": "https://parks.canada.ca/pn-np/ns/cbreton/activ/randonnee-hiking/fishing"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Corney Brook",
      "status": {
        "label": "Partly closed",
        "level": "caution"
      },
      "length": "6.5 km return",
      "gain": "30–170 m",
      "time": "2 hours",
      "area": "Across from Corney Brook Campground",
      "difficulty": "Easy",
      "details": {
        "lead": "An easy walk along a brook through hardwood forest to a small waterfall at the end of the trail, inside a box river canyon.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The walk",
                "text": "6.5 km return, about 2 hours, from 30 to 170 m."
              },
              {
                "title": "Canyon",
                "text": "Parks Canada notes there is only one way out of the box canyon."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Bridge out",
                "text": "The last bridge on the trail is out of service. Do not try to cross the brook. Parks Canada gives no reopening date."
              },
              {
                "title": "Cliffs",
                "text": "There are cliffs along the river edge near the start."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Across from the Corney Brook Campground."
          },
          {
            "label": "Difficulty",
            "text": "Parks Canada rates it easy."
          }
        ],
        "link": {
          "label": "Parks Canada: Corney Brook",
          "url": "https://parks.canada.ca/pn-np/ns/cbreton/activ/randonnee-hiking/lazare_corney"
        },
        "checked": "November 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '🚗',
      title: 'By Car',
      text: 'Drive the Cabot Trail — enter at Chéticamp on the west side or Ingonish on the east side.',
      time: 'Park office: Ingonish Beach',
    },
    {
      icon: '✈️',
      title: 'By Plane',
      text: 'Fly into Halifax or Sydney, then drive to Cape Breton Island.',
      time: 'Then continue by car',
    },
    {
      icon: '🧭',
      title: 'Plan The Drive',
      text: 'About a third of the Cabot Trail loop runs through the park. Take your time — there are many lookouts and trailheads along the way.',
      time: 'Allow a full day or more',
    },
  ],

  entryPass: {
    title: 'Entry Pass Required',
    text: 'Daily visitor fees apply, or use a Parks Canada Discovery Pass. Youth 17 and under enter free. Seasonal and annual passes are available.',
    buyText: 'Reserve campsites and Skyline Trail parking through the Parks Canada Reservation Service.',
    url: 'https://reservation.pc.gc.ca',
  },

  stay: [
    {
      icon: '🏕️',
      title: 'Broad Cove',
      text: 'The park’s largest campground — 202 sites near Ingonish.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '⛺',
      title: 'Chéticamp & Ingonish Beach',
      text: 'Reservable campgrounds at the west and east ends of the park.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '🎒',
      iconSrc: '/icons/attractions/beach-thin.svg',
      title: 'Fishing Cove',
      text: 'Eight backcountry campsites in a remote cove — a permit is required.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '🏘️',
      title: 'Chéticamp & Ingonish',
      text: 'Inns, motels, and restaurants just outside the park entrances.',
      links: [
        { label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Cheticamp+Nova+Scotia', level: 'blue' },
        { label: 'Airbnb', url: 'https://www.airbnb.ca/s/Ingonish--Nova-Scotia', level: 'danger' },
      ],
    },
  ],

  practical: [
    {
      icon: '📞',
      title: 'Emergency',
      lines: ['911', 'Wildlife reports:', '1-877-852-3100'],
    },
    {
      icon: 'ℹ️',
      title: 'Park Information',
      lines: ['902-224-2306', 'cbinfo@pc.gc.ca'],
    },
    {
      icon: '📍',
      title: 'Address',
      text: '37639 Cabot Trail, Ingonish Beach, NS B0C 1L0',
    },
    {
      icon: '🏖️',
      title: 'Beaches',
      text: 'Strong currents at Black Brook and Ingonish Beach — swim with care.',
    },
    {
      icon: '🦟',
      title: 'Bugs',
      text: 'Black flies and mosquitoes are common all summer. Bring repellent.',
    },
    {
      icon: '🪶',
      title: 'Mi’kmaq Partnership',
      text: 'Parks Canada and the Mi’kmaq of Nova Scotia co-manage protected areas under the Toqi’maliaptmu’k Arrangement.',
    },
  ],

  gallery: [],
};

export default CAPE_BRETON_HIGHLANDS;
