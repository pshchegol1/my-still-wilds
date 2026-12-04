// Bruce Peninsula National Park — данные страницы /park/bruce-peninsula
//
// Фото: аэрофотоснимок пользователя (/on/parks/bruce-peninsula.jpg) — вид
// сверху на известняковый берег и бирюзовую воду. Достопримечательности
// с иконками, галереи нет.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, Bruce Peninsula (главная): скалы Niagara Escarpment
//   обрываются в воду Георгиан-Бей; орхидеи, папоротники, чёрные медведи;
//   Grotto и Halfway Log Dump требуют брони; зимний кемпинг и юрты (сезон
//   15 декабря 2026 — 30 апреля 2027, бронь с 17 ноября 2026); Visitor
//   Centre в Tobermory — 120 Chi sin tib dek Road; 519-596-2233,
//   1-888-773-8888, bruce-fathomfive@pc.gc.ca; угроза — 911; нарушения —
//   1-877-852-3100; осенью (1-23 ноября 2026) участки Bruce Trail закрыты
//   для охоты Saugeen Ojibway Nation; рядом — Fathom Five National Marine
//   Park (каменные "цветочные горшки", маяки, дайвинг).
// - Parks Canada, Parking reservations: Grotto — бронь с 1 мая по 31
//   октября, 4-часовые слоты (8-12, 9-13, 12-16, 13-17, 16-20, 17-21);
//   Halfway Log Dump — 19 июня — 7 сентября, 6-часовые слоты; Little Cove —
//   15 мая — 15 сентября (муниципальная система); если всё занято —
//   доступа нет; высаживать людей нельзя; по Cyprus Lake Road пешком
//   нельзя; путь к Grotto, Indian Head Cove и берегу ~1 ч туда-обратно;
//   из Little Cove до Grotto и обратно — больше 12 часов, сложный
//   технический рельеф.
// - Parks Canada, Places to visit: Grotto — природная пещера у Indian Head
//   Cove, ~1 км от парковки; Halfway Log Dump ~1 км, дорога Emmett Lake
//   Road ~8 км гравий, зимой не чистится; Singing Sands — на Lake Huron,
//   хрупкие дюны, редкие цветы, настил, 20 мая — 31 октября, открытые
//   костры запрещены; Cyprus Lake Campground — 232 места и 10 юрт, можно
//   дойти до Grotto пешком.
// - Parks Canada: смотровая вышка у Visitor Centre закрыта на проверку;
//   Burnt Point Loop — напротив Dunks Bay Lookout, для более опытных;
//   длина ~5.3 км — сторонний гид (на странице со "~").
// - Wikipedia: основан в 1987; 156 км² (в карточке так же); ядро
//   Niagara Escarpment World Biosphere Reserve (ЮНЕСКО); заповедник
//   тёмного неба с 2009; 34 вида орхидей; важное место обитания восточного
//   массасаги; соединён с Bruce Trail.
// - НЕ использовано: возраст кедров на скалах, цены парковки, число
//   посетителей.

const IMAGE = '/on/parks/bruce-peninsula.jpg';

export const BRUCE_PENINSULA = {
  slug: 'bruce-peninsula',
  name: 'Bruce Peninsula National Park',
  shortName: 'Bruce Peninsula',
  province: 'Ontario',
  tag: 'Niagara Escarpment · Est. 1987',
  heroImage: IMAGE,
  heroCaption: 'Bruce Peninsula National Park · ON',
  description:
    'White limestone cliffs of the Niagara Escarpment plunge into the turquoise water of Georgian Bay. Explore the famous Grotto sea cave, wildflower-filled dunes on Lake Huron, and a designated Dark Sky Preserve.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1987' },
    { label: 'Area', value: '156 km²' },
    { label: 'Rating', value: '4.7 ★' },
    { label: 'Orchids', value: '34 Species' },
    { label: 'Dark Sky', value: 'Since 2009' },
    { label: 'Grotto Parking', value: 'Reserve Ahead' },
  ],

  badges: ['Biosphere Reserve', 'Dark Sky Preserve', 'Grotto'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 4 },
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 2 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 3 },
  ],

  spotlight: {
    tag: 'Plan Ahead',
    emoji: '🅿️',
    title: 'No Reservation, No Grotto',
    text: 'The Grotto is so popular that parking must be reserved from May 1 to October 31, in 4-hour time slots. When the lots are full, there is no other way in — dropping people off and walking along Cyprus Lake Road are not allowed. Halfway Log Dump needs a reservation in summer too. Camping at Cyprus Lake? You can walk to the Grotto straight from your site.',
    stats: [
      { value: '4 hrs', label: 'Grotto parking slot', level: 'blue' },
      { value: 'May — Oct', label: 'Reservations required', level: 'gold' },
      { value: '~1 km', label: 'Parking to the Grotto', level: 'safe' },
      { value: '232', label: 'Cyprus Lake campsites', level: 'danger' },
    ],
  },

  attractions: [
    {
      name: 'The Grotto',
      icon: '🌊',
      tag: 'Iconic',
      tagLevel: 'gold',
      meta: 'Natural sea cave by Indian Head Cove · About 1 km from the parking lot · Parking reservation needed May 1 to October 31',
      details: {
        "lead": "Parks Canada describes the Grotto as a natural cave near Indian Head Cove, a rocky bay. It is about a kilometre on foot from the Cyprus Lake parking lot.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The cave",
                "text": "At least two underwater entrances lead into the Grotto from the bay."
              },
              {
                "title": "The walk",
                "text": "A wide, crushed gravel trail of about a kilometre becomes rocky limestone cliff at the shore. Parks Canada says to allow roughly one hour return."
              },
              {
                "title": "Campers",
                "text": "Cyprus Lake Campground guests can walk to the Grotto from their site."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Parking",
                "text": "A confirmed reservation is required from May 1 to October 31. When Grotto parking is fully booked, there is no more Grotto access at that time. Drop-offs and pickups are not allowed."
              },
              {
                "title": "Trail times differ",
                "text": "Parks Canada’s trails page gives 3 km, 3 hours and moderate to difficult for the route via Marr Lake, while other pages say about 1 km. Plan on the longer route being rough across boulders."
              },
              {
                "title": "No services",
                "text": "There is no food at the Grotto. Pack out garbage. Open alcohol is not permitted, and charcoal barbecues are not allowed on the shoreline."
              },
              {
                "title": "Cliffs",
                "text": "Parks Canada warns that cliff jumping in the park is extremely dangerous and that cliffs have claimed lives."
              },
              {
                "title": "Swimming",
                "text": "There are no lifeguards anywhere in the park. Swim at your own risk. The water is very cold."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Accessibility",
            "text": "The path does not suit wheelchairs or strollers, according to Parks Canada."
          },
          {
            "label": "Reservations",
            "text": "Book at parks.canada.ca/reservations-parking-bruce or call 1-877-737-3783. Parking reservations cost $3.50 online or $5.50 by phone, plus parking at $17.50 per vehicle per day."
          },
          {
            "label": "Park fees",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth free. Parks Canada’s fee page is dated December 2025, so check the 2026 amounts."
          },
          {
            "label": "Visitor centre",
            "text": "120 Chi sin tib dek Road, Tobermory. Open daily 9:00 am to 5:00 pm from November 1, 2026 to April 30, 2027, except December 24, 25, 31 and January 1. The observation tower is closed with no reopening date. Phone 519-596-2233."
          },
          {
            "label": "Emergency",
            "text": "Call 911 or Parks Canada Dispatch on 519-596-2702. Cell coverage is unreliable. Report park violations to 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: parking reservations",
          "url": "https://parks.canada.ca/pn-np/on/bruce/activ/emplacements-locations/parking"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Indian Head Cove',
      icon: '🪨',
      tag: 'Shoreline',
      tagLevel: 'blue',
      meta: 'Rocky bay beside the Grotto · Favoured by swimmers and scuba divers · Unsupervised, very cold water',
      details: {
        "lead": "Indian Head Cove is the rocky bay next to the Grotto. Parks Canada says it is favoured by both swimmers and scuba divers.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Clear water",
                "text": "The cove sits at the end of the Grotto walk, with limestone ledges around the bay."
              },
              {
                "title": "Divers",
                "text": "The bay is also a scuba spot. Fathom Five requires divers to register and buy a dive pass before diving."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Cold water",
                "text": "Parks Canada says you will quickly find out how cold the water is."
              },
              {
                "title": "Swimming",
                "text": "There are no lifeguards anywhere in the park. Swim at your own risk. The water is very cold."
              },
              {
                "title": "Cliffs",
                "text": "Parks Canada warns that cliff jumping in the park is extremely dangerous and that cliffs have claimed lives."
              },
              {
                "title": "Same parking as the Grotto",
                "text": "Reach it through the Grotto parking lot. A reservation is required from May 1 to October 31."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Reservations",
            "text": "Book at parks.canada.ca/reservations-parking-bruce or call 1-877-737-3783. Parking reservations cost $3.50 online or $5.50 by phone, plus parking at $17.50 per vehicle per day."
          },
          {
            "label": "Park fees",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth free. Parks Canada’s fee page is dated December 2025, so check the 2026 amounts."
          },
          {
            "label": "Visitor centre",
            "text": "120 Chi sin tib dek Road, Tobermory. Open daily 9:00 am to 5:00 pm from November 1, 2026 to April 30, 2027, except December 24, 25, 31 and January 1. The observation tower is closed with no reopening date. Phone 519-596-2233."
          },
          {
            "label": "Emergency",
            "text": "Call 911 or Parks Canada Dispatch on 519-596-2702. Cell coverage is unreliable. Report park violations to 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: swimming in the park",
          "url": "https://parks.canada.ca/pn-np/on/bruce/activ/nata_swim"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Halfway Log Dump',
      icon: '🏞️',
      tag: 'Wild Shore',
      tagLevel: 'safe',
      meta: 'About 1 km on a flat former logging road · Cobblestone shore and limestone cliffs · 8 km gravel Emmett Lake Road',
      details: {
        "lead": "A rugged shoreline of cobblestone and limestone cliffs, reached by a hike of about a kilometre from the parking lot at the end of Emmett Lake Road.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The walk",
                "text": "About 1 km on a wide former logging road that is fairly flat and even, with a rugged, rocky stretch just before the shore. Parks Canada gives roughly 40 minutes return."
              },
              {
                "title": "Bruce Trail",
                "text": "The Bruce Trail crosses the route."
              },
              {
                "title": "Further along",
                "text": "Parks Canada says the route on to the Grotto is roughly 3 hours each way, and for fit, well-equipped hikers only."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Parking",
                "text": "Reservations are required from June 19 to September 7, in two six-hour slots (7:00 am to 1:00 pm and 2:00 pm to 8:00 pm). From September 8 to June 18 it is first-come, first-served with self-registration."
              },
              {
                "title": "Emmett Lake Road",
                "text": "The road is about 8 km of windy loose gravel with no winter maintenance. Do not drive it when it is snow-covered."
              },
              {
                "title": "Rough water",
                "text": "The water is very cold and waves are often rough. There are no lifeguards."
              },
              {
                "title": "Cliffs",
                "text": "Parks Canada warns that cliff jumping in the park is extremely dangerous and that cliffs have claimed lives."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Reservations",
            "text": "Book at parks.canada.ca/reservations-parking-bruce or call 1-877-737-3783. Parking reservations cost $3.50 online or $5.50 by phone, plus parking at $17.50 per vehicle per day."
          },
          {
            "label": "No drop-offs",
            "text": "Pickups and drop-offs are not allowed. Pedestrians cannot use Emmett Lake Road or Cyprus Lake Road."
          },
          {
            "label": "Park fees",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth free. Parks Canada’s fee page is dated December 2025, so check the 2026 amounts."
          },
          {
            "label": "Emergency",
            "text": "Call 911 or Parks Canada Dispatch on 519-596-2702. Cell coverage is unreliable. Report park violations to 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: parking reservations",
          "url": "https://parks.canada.ca/pn-np/on/bruce/activ/emplacements-locations/parking"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Singing Sands',
      icon: '🌸',
      tag: 'Dunes',
      tagLevel: 'danger',
      meta: 'Lake Huron beach · Fragile dunes, rare flowers and a boardwalk · Open May 20 to October 31',
      status: {label:'Closed for season',level:'closed',until:'2027-05-20'},
      details: {
        "lead": "Parks Canada describes a day-use area on Lake Huron with fragile sand dunes, rare flowers, a boardwalk and hiking trails.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Dunes",
                "text": "The dunes are fragile and home to rare flowers."
              },
              {
                "title": "Boardwalk",
                "text": "A boardwalk and hiking trails lead through the area."
              },
              {
                "title": "Picnics",
                "text": "Charcoal barbecues are allowed in the designated picnic area."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Season",
                "text": "Open May 20 to October 31, from sunrise to 10:00 pm. There is no winter maintenance."
              },
              {
                "title": "Parking",
                "text": "First-come, first-served, and the lot fills up early each morning."
              },
              {
                "title": "No open fires",
                "text": "Open fires are not allowed."
              },
              {
                "title": "Swimming",
                "text": "There are no lifeguards anywhere in the park. Swim at your own risk. The water is very cold."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages give no swimming or water-quality notice for Singing Sands."
          },
          {
            "label": "Park fees",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth free. Parks Canada’s fee page is dated December 2025, so check the 2026 amounts."
          },
          {
            "label": "Visitor centre",
            "text": "120 Chi sin tib dek Road, Tobermory. Open daily 9:00 am to 5:00 pm from November 1, 2026 to April 30, 2027, except December 24, 25, 31 and January 1. The observation tower is closed with no reopening date. Phone 519-596-2233."
          },
          {
            "label": "Emergency",
            "text": "Call 911 or Parks Canada Dispatch on 519-596-2702. Cell coverage is unreliable. Report park violations to 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: places to visit",
          "url": "https://parks.canada.ca/pn-np/on/bruce/activ/emplacements-locations"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Dark Sky Preserve',
      icon: '🌌',
      tag: 'Stargazing',
      tagLevel: 'purple',
      meta: 'Designated Dark Sky Preserve · Camp at Cyprus Lake · Winter camping from December 15, 2026',
      details: {
        "lead": "The park is a designated Dark Sky Preserve. Parks Canada’s Bruce pages show a stargazing icon but give no designation details or stargazing programs.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Cyprus Lake",
                "text": "The campground has 232 drive-in unserviced sites in three sections (Tamaracks, Birches and Poplars) and 10 yurts. Parks Canada says campers can revel in a stunning night sky."
              },
              {
                "title": "Winter camping",
                "text": "The winter season runs from December 15, 2026 to April 30, 2027, walk-in tent camping only. Yurts need a two-night minimum. Winter bookings opened November 17, 2026."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Winter",
                "text": "Parks Canada’s winter guidelines say never to walk on ice. Emergency response may take longer in winter."
              },
              {
                "title": "Fires",
                "text": "Fires must be out by midnight. Quiet hours are 10:00 pm to 7:00 am, with a maximum of 6 people per site."
              },
              {
                "title": "Programs",
                "text": "Parks Canada’s pages give no stargazing programs, so ask at the visitor centre."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Camping fees",
            "text": "Winter camping $26.75 per site per night, yurt $147.50, peak-season unserviced site $34.00. Book at reservation.pc.gc.ca or on 1-877-737-3783."
          },
          {
            "label": "Visitor centre",
            "text": "120 Chi sin tib dek Road, Tobermory. Open daily 9:00 am to 5:00 pm from November 1, 2026 to April 30, 2027, except December 24, 25, 31 and January 1. The observation tower is closed with no reopening date. Phone 519-596-2233."
          },
          {
            "label": "Emergency",
            "text": "Call 911 or Parks Canada Dispatch on 519-596-2702. Cell coverage is unreliable. Report park violations to 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: Cyprus Lake Campground",
          "url": "https://parks.canada.ca/pn-np/on/bruce/activ/camping/cyprus"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Fathom Five (nearby)',
      icon: '⚓',
      tag: 'Marine Park',
      tagLevel: 'olive',
      meta: 'National Marine Park off Tobermory · Flowerpot Island and lightstation · More than 20 shipwrecks · Boat tours mid-May to mid-October',
      status: {label:'Boat tours off-season',level:'caution',until:'2027-05-15'},
      details: {
        "lead": "Fathom Five is the neighbouring National Marine Park off Tobermory. Flowerpot Island can be reached only by water, on a trip with a private tour boat operator from Tobermory.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Flowerpot Island",
                "text": "The island has a historic lightstation run by the Friends of Bruce District Parks, and a lightstation lookout trail of 250 m one way (about 10 minutes)."
              },
              {
                "title": "Shipwrecks",
                "text": "Parks Canada lists more than 20 historical shipwrecks for divers. Registration is required, and snorkellers do not need to register."
              },
              {
                "title": "Camping",
                "text": "Six designated campsites are near Beachy Cove on Flowerpot Island."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Tours",
                "text": "Trips run from mid-May to mid-October, weather permitting. Parks Canada names Blue Heron Co. and Bruce Anchor Cruises. Admission is included in tour boat fees."
              },
              {
                "title": "Trail closed",
                "text": "The Marl Bed trail on Flowerpot Island is permanently closed for ecological protection and visitor safety."
              },
              {
                "title": "Divers",
                "text": "Register and buy a dive pass before diving, at the Visitor Centre or the dive shop in downtown Tobermory."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Fees",
            "text": "Admission is the same as the national park: adult $10.00, senior $8.75, family or group $19.50, youth free. Diver registration is $6.25 a day or $24.00 a year, and Flowerpot backcountry camping is $15.00 per person per night."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages give no tour boat fares. Check the operators."
          },
          {
            "label": "Visitor centre",
            "text": "120 Chi sin tib dek Road, Tobermory. Open daily 9:00 am to 5:00 pm from November 1, 2026 to April 30, 2027, except December 24, 25, 31 and January 1. The observation tower is closed with no reopening date. Phone 519-596-2233."
          },
          {
            "label": "Emergency",
            "text": "Call 911 or Parks Canada Dispatch on 519-596-2702. Cell coverage is unreliable. Report park violations to 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: Fathom Five National Marine Park",
          "url": "https://parks.canada.ca/amnc-nmca/on/fathomfive"
        },
        "checked": "December 2026"
      },
    },
  ],

  wildlifeWarning:
    'Black bears live in the park — store food securely and never feed wildlife. The park is important habitat for the threatened eastern massasauga rattlesnake: watch your step, stay on trails, and give snakes space.',
  wildlife: [
    { name: 'Black Bear', level: 'danger', chance: '★★★☆☆ Forests and campgrounds' },
    { name: 'Eastern Massasauga', level: 'danger', chance: '★★☆☆☆ Rocky, sunny areas' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'June — August',
      level: 'safe',
      text: 'Peak season — reserve Grotto parking or a Cyprus Lake campsite well ahead. Singing Sands is open for beach days.',
      rating: 5,
      note: 'Book ahead',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September — November',
      level: 'danger',
      text: 'Fewer crowds; Grotto reservations run until October 31. In November, some Bruce Trail sections close for Saugeen Ojibway Nation hunting — check bulletins.',
      rating: 4,
      note: 'Quieter',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'December — April',
      level: 'caution',
      text: 'Winter camping and yurts at Cyprus Lake. Gravel roads like Emmett Lake Road are not plowed — don’t drive them in snow.',
      rating: 2,
      note: 'Winter camping',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'May',
      level: 'olive',
      text: 'Grotto reservations start May 1, and Singing Sands opens May 20. A quieter time before the summer crowds.',
      rating: 3,
      note: 'Season opens',
    },
  ],

  trailsNote: {
    title: 'The Bruce Trail Is No Easy Walk',
    text: 'Parks Canada calls these a “selection of popular trails” and does not rank them. Its pages rate trails differently in places, so the card text names which page gives which rating. Along the clifftops the Bruce Trail crosses difficult, technical terrain, so stay back from cliff edges. Cellphone reception is not always reliable, so tell someone your plans.',
  },
  trailsUrl: 'https://parks.canada.ca/pn-np/on/bruce/activ/sentiers-trails',
  trailsLinkLabel: 'All Trails On Parks Canada',
  trails: [
    {
      "name": "Grotto & Indian Head Cove",
      "length": "3 km",
      "time": "3 hours",
      "area": "Cyprus Lake",
      "difficulty": "Reservation",
      "level": "gold",
      "details": {
        "lead": "Parks Canada calls it the quickest path to the park’s scenic cliffs and shore. The route meets the Bruce Trail at the shoreline and passes Halfway Rock Point, Indian Head Cove, the Natural Arch and the Grotto.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The route",
                "text": "The trails page gives 3 km, 3 hours and moderate to difficult. Other Parks Canada pages describe a gravel path of about 1 km to the shore and roughly an hour return."
              },
              {
                "title": "Return",
                "text": "The return via Marr Lake is marked by signs on the cobble beach west of Indian Head Cove."
              },
              {
                "title": "The Grotto",
                "text": "A natural cave with at least two underwater entrances from the bay."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Rough shore",
                "text": "The route is rough where it crosses boulders along the shore between the Grotto and Marr Lake."
              },
              {
                "title": "Cliffs and water",
                "text": "Cliff jumping is extremely dangerous, and there are no lifeguards anywhere in the park."
              },
              {
                "title": "Tell someone",
                "text": "Parks Canada asks hikers to let someone know their plans, as cellphone reception is not always reliable."
              },
              {
                "title": "Dogs",
                "text": "Keep dogs on a leash."
              },
              {
                "title": "Black bears",
                "text": "Parks Canada’s November trail conditions listed black bears in the area on several trails. Stay on designated trails and never feed wildlife."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Parking",
            "text": "The Grotto lot needs a confirmed reservation from May 1 to October 31. Halfway Log Dump needs one from June 19 to September 7. Book at parks.canada.ca/reservations-parking-bruce or call 1-877-737-3783."
          },
          {
            "label": "Conditions",
            "text": "Parks Canada rated the Marr Lake trail difficult in its November conditions report, with wet and muddy sections."
          },
          {
            "label": "Park fees",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth free. Parks Canada’s fee page is dated December 2025, so check 2026 amounts."
          },
          {
            "label": "Visitor centre",
            "text": "120 Chi sin tib dek Road, Tobermory. Open daily 9:00 am to 5:00 pm from November 1, 2026 to April 30, 2027, except December 24, 25, 31 and January 1. Phone 519-596-2233."
          },
          {
            "label": "Emergency",
            "text": "Call 911 or Parks Canada Dispatch on 519-596-2702. Cell coverage is unreliable and emergency response is much longer than in cities."
          }
        ],
        "link": {
          "label": "Parks Canada: parking reservations",
          "url": "https://parks.canada.ca/pn-np/on/bruce/activ/emplacements-locations/parking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Halfway Log Dump",
      "length": "1 km",
      "time": "30 min",
      "area": "Emmett Lake Road",
      "difficulty": "Reservation",
      "level": "gold",
      "details": {
        "lead": "A short trail from the parking lot to a rugged cobble beach along the Bruce Trail. Parks Canada rates it moderate, and says to be prepared for extremely rugged terrain.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The shore",
                "text": "A rugged cobble beach where the Bruce Trail runs along the Georgian Bay shore."
              },
              {
                "title": "The walk",
                "text": "1 km, about half an hour. Parks Canada’s trail conditions page rates it easy, while the trails page says moderate."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Further along",
                "text": "Walking on to the Grotto should only be attempted by experienced, well-prepared hikers and takes roughly 3 hours each way. There are no taxis or shuttles between park destinations."
              },
              {
                "title": "Road",
                "text": "Emmett Lake Road is about 8 km of loose gravel with no winter maintenance. Do not drive it when snow-covered."
              },
              {
                "title": "Footwear",
                "text": "Wear proper footwear and carry a map. Parks Canada notes the sun sets early in autumn, so carry a headlamp."
              },
              {
                "title": "Tell someone",
                "text": "Parks Canada asks hikers to let someone know their plans, as cellphone reception is not always reliable."
              },
              {
                "title": "Black bears",
                "text": "Parks Canada’s November trail conditions listed black bears in the area on several trails. Stay on designated trails and never feed wildlife."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Parking",
            "text": "Reservations are required from June 19 to September 7. From September 8 to June 18 it is first-come, first-served with self-registration. Pickups and drop-offs are not allowed."
          },
          {
            "label": "Park fees",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth free. Parks Canada’s fee page is dated December 2025, so check 2026 amounts."
          },
          {
            "label": "Visitor centre",
            "text": "120 Chi sin tib dek Road, Tobermory. Open daily 9:00 am to 5:00 pm from November 1, 2026 to April 30, 2027, except December 24, 25, 31 and January 1. Phone 519-596-2233."
          },
          {
            "label": "Emergency",
            "text": "Call 911 or Parks Canada Dispatch on 519-596-2702. Cell coverage is unreliable and emergency response is much longer than in cities."
          }
        ],
        "link": {
          "label": "Parks Canada: parking reservations",
          "url": "https://parks.canada.ca/pn-np/on/bruce/activ/emplacements-locations/parking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Cyprus Lake Trail",
      "length": "5 km",
      "time": "2.5 hours",
      "area": "Cyprus Lake Campground",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "A 5 km loop around Cyprus Lake with low difficulty, reached from the Cyprus campground. Parks Canada encourages campers to use it as their way to the Head-of-Trails.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "5 km in about 2.5 hours around the lake."
              },
              {
                "title": "Campers",
                "text": "It is the path campers are encouraged to use to reach the Head-of-Trails."
              },
              {
                "title": "Sections",
                "text": "Parks Canada’s conditions page lists a south section (easy) and a north section (moderate)."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Campground",
                "text": "Parks Canada’s November 21, 2026 conditions note says the campground was closed and asked visitors to respect posted notices. Check the current status."
              },
              {
                "title": "Black bears",
                "text": "Parks Canada’s November trail conditions listed black bears in the area on several trails. Stay on designated trails and never feed wildlife."
              },
              {
                "title": "Footwear",
                "text": "Wear proper footwear and carry a map. Parks Canada notes the sun sets early in autumn, so carry a headlamp."
              },
              {
                "title": "Tell someone",
                "text": "Parks Canada asks hikers to let someone know their plans, as cellphone reception is not always reliable."
              },
              {
                "title": "Dogs",
                "text": "Keep dogs on a leash."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Park fees",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth free. Parks Canada’s fee page is dated December 2025, so check 2026 amounts."
          },
          {
            "label": "Visitor centre",
            "text": "120 Chi sin tib dek Road, Tobermory. Open daily 9:00 am to 5:00 pm from November 1, 2026 to April 30, 2027, except December 24, 25, 31 and January 1. Phone 519-596-2233."
          },
          {
            "label": "Emergency",
            "text": "Call 911 or Parks Canada Dispatch on 519-596-2702. Cell coverage is unreliable and emergency response is much longer than in cities."
          }
        ],
        "link": {
          "label": "Parks Canada: trail conditions",
          "url": "https://parks.canada.ca/pn-np/on/bruce/activ/sentiers-trails/etat-sentiers-trail-conditions"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Horse Lake Trail",
      "length": "1 km",
      "time": "30 min",
      "area": "Cyprus Lake",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "A short trail along the east side of Horse Lake that ends at a boulder beach on Georgian Bay. From there you can continue along the shore in either direction on the Bruce Trail.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Boulder beach",
                "text": "The trail ends at a boulder beach on Georgian Bay."
              },
              {
                "title": "Bruce Trail",
                "text": "The Bruce Trail runs along the shore in both directions from the beach."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Mud",
                "text": "Parks Canada’s November 30, 2026 note listed wet and muddy sections at lower elevations."
              },
              {
                "title": "Footwear",
                "text": "Wear proper footwear and carry a map. Parks Canada notes the sun sets early in autumn, so carry a headlamp."
              },
              {
                "title": "Tell someone",
                "text": "Parks Canada asks hikers to let someone know their plans, as cellphone reception is not always reliable."
              },
              {
                "title": "Dogs",
                "text": "Keep dogs on a leash."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Park fees",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth free. Parks Canada’s fee page is dated December 2025, so check 2026 amounts."
          },
          {
            "label": "Visitor centre",
            "text": "120 Chi sin tib dek Road, Tobermory. Open daily 9:00 am to 5:00 pm from November 1, 2026 to April 30, 2027, except December 24, 25, 31 and January 1. Phone 519-596-2233."
          },
          {
            "label": "Emergency",
            "text": "Call 911 or Parks Canada Dispatch on 519-596-2702. Cell coverage is unreliable and emergency response is much longer than in cities."
          }
        ],
        "link": {
          "label": "Parks Canada: trail conditions",
          "url": "https://parks.canada.ca/pn-np/on/bruce/activ/sentiers-trails/etat-sentiers-trail-conditions"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Singing Sands Boardwalk",
      "status": {
        "label": "Closed for season",
        "level": "closed",
        "until": "2027-05-20"
      },
      "length": "200 m",
      "time": "5 min",
      "area": "Singing Sands, Lake Huron",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "A short, low-difficulty boardwalk across fen habitat, where Parks Canada says orchids and insect-eating plants grow. Singing Sands is open May 20 to October 31.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The fen",
                "text": "Orchids and insect-eating plants grow beside the boardwalk."
              },
              {
                "title": "Dunes",
                "text": "The day-use area has fragile sand dunes and rare flowers."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Season",
                "text": "The area is open May 20 to October 31, sunrise to 10:00 pm, with no winter maintenance."
              },
              {
                "title": "Parking",
                "text": "First-come, first-served, and the lot fills up early each morning."
              },
              {
                "title": "Rules",
                "text": "Stay on the trails. Open fires are not allowed."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Park fees",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth free. Parks Canada’s fee page is dated December 2025, so check 2026 amounts."
          },
          {
            "label": "Visitor centre",
            "text": "120 Chi sin tib dek Road, Tobermory. Open daily 9:00 am to 5:00 pm from November 1, 2026 to April 30, 2027, except December 24, 25, 31 and January 1. Phone 519-596-2233."
          },
          {
            "label": "Emergency",
            "text": "Call 911 or Parks Canada Dispatch on 519-596-2702. Cell coverage is unreliable and emergency response is much longer than in cities."
          }
        ],
        "link": {
          "label": "Parks Canada: places to visit",
          "url": "https://parks.canada.ca/pn-np/on/bruce/activ/emplacements-locations"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Wild Garden Trail",
      "status": {
        "label": "Closed for season",
        "level": "closed",
        "until": "2027-05-20"
      },
      "length": "3 km",
      "time": "1.5 hours",
      "area": "Singing Sands, Dorcas Bay",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "A 3 km trail through woods and dunes along Dorcas Bay toward alvar habitat, starting from the Singing Sands area.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Habitats",
                "text": "The trail runs through woods and dunes beside Dorcas Bay and toward alvar habitat."
              },
              {
                "title": "The trail",
                "text": "3 km in about 1.5 hours. Parks Canada’s conditions page rates it easy, while the trails page says moderate."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Season",
                "text": "Singing Sands is open May 20 to October 31 with no winter maintenance, so check access in winter."
              },
              {
                "title": "Dogs",
                "text": "Keep dogs on a leash."
              },
              {
                "title": "Tell someone",
                "text": "Parks Canada asks hikers to let someone know their plans, as cellphone reception is not always reliable."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Park fees",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth free. Parks Canada’s fee page is dated December 2025, so check 2026 amounts."
          },
          {
            "label": "Visitor centre",
            "text": "120 Chi sin tib dek Road, Tobermory. Open daily 9:00 am to 5:00 pm from November 1, 2026 to April 30, 2027, except December 24, 25, 31 and January 1. Phone 519-596-2233."
          },
          {
            "label": "Emergency",
            "text": "Call 911 or Parks Canada Dispatch on 519-596-2702. Cell coverage is unreliable and emergency response is much longer than in cities."
          }
        ],
        "link": {
          "label": "Parks Canada: trails in Bruce Peninsula",
          "url": "https://parks.canada.ca/pn-np/on/bruce/activ/sentiers-trails"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Little Dunks Lookout",
      "status": {
        "label": "Tower closed",
        "level": "caution"
      },
      "length": "800 m",
      "time": "25 min",
      "area": "Visitor Centre, Tobermory",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "An easy 800 m walk from the Visitor Centre to a lookout platform. Parks Canada’s trails page says it starts after climbing the Visitor Centre tower.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The lookout",
                "text": "A platform view at the end of the trail."
              },
              {
                "title": "Accessible",
                "text": "Parks Canada lists the Visitor Centre and the Little Dunks trail as wheelchair accessible."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Tower closed",
                "text": "The Visitor Centre observation tower is closed for structural assessments (bulletin issued October 26, 2026), with no reopening date. The Visitor Centre stays open."
              },
              {
                "title": "Black bears",
                "text": "Parks Canada’s November trail conditions listed black bears in the area on several trails. Stay on designated trails and never feed wildlife."
              },
              {
                "title": "Dogs",
                "text": "Keep dogs on a leash."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Park fees",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth free. Parks Canada’s fee page is dated December 2025, so check 2026 amounts."
          },
          {
            "label": "Visitor centre",
            "text": "120 Chi sin tib dek Road, Tobermory. Open daily 9:00 am to 5:00 pm from November 1, 2026 to April 30, 2027, except December 24, 25, 31 and January 1. Phone 519-596-2233."
          },
          {
            "label": "Emergency",
            "text": "Call 911 or Parks Canada Dispatch on 519-596-2702. Cell coverage is unreliable and emergency response is much longer than in cities."
          }
        ],
        "link": {
          "label": "Parks Canada: Visitor Centre",
          "url": "https://parks.canada.ca/pn-np/on/bruce/activ/centre"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Bruce Trail: Little Cove ↔ Grotto",
      "length": "Long clifftop route",
      "time": "8–12+ hours return",
      "area": "Georgian Bay shore",
      "difficulty": "Hard",
      "level": "danger",
      "details": {
        "lead": "The park’s section of the 782 km Bruce Trail, Canada’s oldest and longest footpath. Parks Canada’s trail conditions page rates it difficult and recommends it for experienced hikers only.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Little Cove to Grotto",
                "text": "Parks Canada gives 9.5 km on its safety page, with at least 8 hours return. Its parking page says the return trip takes more than 12 hours."
              },
              {
                "title": "Halfway to Grotto",
                "text": "Roughly 3 hours each way, and only for experienced, well-prepared hikers."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Technical terrain",
                "text": "The terrain is difficult and technical. Stay back from cliff edges."
              },
              {
                "title": "No shuttles",
                "text": "There are no taxi or shuttle services between park destinations."
              },
              {
                "title": "Autumn closures",
                "text": "Parks Canada closed sections of the Bruce Trail from November 1 to 23, 2026 for Saugeen Ojibway Nation harvesting. Wear high-visibility clothing in the autumn."
              },
              {
                "title": "Footwear",
                "text": "Wear proper footwear and carry a map. Parks Canada notes the sun sets early in autumn, so carry a headlamp."
              },
              {
                "title": "Tell someone",
                "text": "Parks Canada asks hikers to let someone know their plans, as cellphone reception is not always reliable."
              },
              {
                "title": "Winter",
                "text": "Parks Canada’s winter guidelines say never to walk on ice. Emergency response may take longer in winter."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Little Cove parking",
            "text": "Little Cove uses the municipal system (the Park Pass Project), from May 15 to September 15."
          },
          {
            "label": "Park fees",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth free. Parks Canada’s fee page is dated December 2025, so check 2026 amounts."
          },
          {
            "label": "Visitor centre",
            "text": "120 Chi sin tib dek Road, Tobermory. Open daily 9:00 am to 5:00 pm from November 1, 2026 to April 30, 2027, except December 24, 25, 31 and January 1. Phone 519-596-2233."
          },
          {
            "label": "Emergency",
            "text": "Call 911 or Parks Canada Dispatch on 519-596-2702. Cell coverage is unreliable and emergency response is much longer than in cities."
          }
        ],
        "link": {
          "label": "Parks Canada: trail conditions",
          "url": "https://parks.canada.ca/pn-np/on/bruce/activ/sentiers-trails/etat-sentiers-trail-conditions"
        },
        "checked": "December 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '🚗',
      title: 'By Car',
      text: 'Drive Highway 6 north up the Bruce Peninsula toward Tobermory. The Grotto is reached from Cyprus Lake Road; Singing Sands is west of Highway 6 on Dorcas Bay Road.',
      time: 'Grotto: parking reservation required',
    },
    {
      icon: 'ℹ️',
      title: 'Visitor Centre',
      text: 'The Parks Canada Visitor Centre in Tobermory has information and hiking trails and is open year-round. Its parking lot does not give access to the Grotto.',
      time: '120 Chi sin tib dek Road, Tobermory',
    },
    {
      icon: '🚫',
      title: 'No Drop-Offs',
      text: 'Driving in to drop off visitors is not allowed, and you can’t walk along Cyprus Lake Road. If parking is fully booked, there is no access at that time.',
      time: 'Reserve before you go',
    },
  ],

  entryPass: {
    title: 'Parking Reservations',
    text: 'Grotto (May 1 — Oct 31) and Halfway Log Dump (June 19 — Sept 7) require a parking reservation. You pay admission, parking, and a reservation fee.',
    buyText: 'Little Cove parking is booked through the municipality.',
    url: 'https://reservation.pc.gc.ca',
  },

  stay: [
    {
      icon: '🏕️',
      title: 'Cyprus Lake Campground',
      text: '232 campsites and 10 yurts with drinking water — and you can walk to the Grotto from your site. Some sites and the yurts are open year-round.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '🏘️',
      title: 'Tobermory',
      text: 'The village at the tip of the peninsula, with places to stay and eat — and the gateway to Fathom Five National Marine Park.',
      links: [
        { label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Tobermory+Ontario', level: 'blue' },
        { label: 'Airbnb', url: 'https://www.airbnb.ca/s/Tobermory--Ontario', level: 'danger' },
      ],
    },
  ],

  practical: [
    {
      icon: '📞',
      title: 'Emergency',
      lines: ['911', 'Park violations / safety:', '1-877-852-3100'],
    },
    {
      icon: 'ℹ️',
      title: 'Park Information',
      lines: ['519-596-2233', '1-888-773-8888', 'bruce-fathomfive@pc.gc.ca'],
    },
    {
      icon: '🧗',
      title: 'Cliff Edges',
      text: 'Limestone cliffs drop straight into the water. Stay back from edges and supervise children.',
    },
    {
      icon: '🔥',
      title: 'Fires',
      text: 'No open fires at Singing Sands — charcoal barbecues only in the designated area.',
    },
    {
      icon: '🐍',
      title: 'Rattlesnakes',
      text: 'Eastern massasaugas are threatened and protected. Give them space — never handle or harm them.',
    },
    {
      icon: '🗼',
      title: 'Lookout Tower',
      text: 'The Visitor Centre observation tower is closed for inspection and maintenance.',
    },
  ],

  gallery: [],
};

export default BRUCE_PENINSULA;
