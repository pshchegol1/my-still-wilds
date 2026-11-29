// Kootenay National Park — данные страницы /park/kootenay
//
// Фото: по просьбе используется только снимок с карточки
// (/bc/parks/kootenay.jpg) — он же герой. Достопримечательности
// с иконками (как у Kluane), галереи нет.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, Kootenay (главная): открыт круглый год, услуги для
//   посетителей май — середина октября; Visitor Centre — 7556 Main Street
//   East, Radium Hot Springs; тел. 250-347-9505 (май — середина октября);
//   Dispatch (не срочно, 24/7) 403-762-1470; дроны запрещены (штраф до
//   $25,000); все водоёмы Yoho и Kootenay закрыты для лодок и рыбалки до
//   31 марта 2027 (инвазивные виды, whirling disease); Radium Hot Springs —
//   минеральные горячие источники + прохладный бассейн, историческое место;
//   экскурсии к окаменелостям Burgess Shale.
// - Parks Canada / Canada Post (2020): парк создан 21 апреля 1920 года
//   соглашением о строительстве Banff-Windermere Highway (Hwy 93 South).
// - Parks Canada, "History of Highway 93 South": 1858 — Джеймс Гектор
//   назвал Vermilion Pass лучшим путём; стройка началась в 1911; по
//   соглашению 1919 года федеральное правительство строит дорогу в обмен
//   на 5 миль (8 км) земли по обе стороны — под национальный парк; парк
//   основан за три года до окончания дороги (1923); Sinclair Canyon — самый
//   трудный участок.
// - Площадь 1,406 км², часть Canadian Rocky Mountain Parks World Heritage
//   Site (UNESCO, 1984) — Wikipedia / Britannica.
// - Parks Canada, Day hikes: таблица троп (длина в одну сторону, время
//   туда-обратно, набор высоты) — Marble Canyon 0.9 км/30 мин/65 м; Paint
//   Pots 1 км/40 мин/35 м; Stanley Glacier 4.9 км/3 ч/405 м; Floe Lake
//   10.8 км/7 ч или 2 дня/1,120 м; Kindersley Pass 10 км/8 ч/1,250 м и
//   Sinclair Creek — минимум группа из 4 человек (гризли); Olive Lake
//   0.3 км, весной возможны закрытия из-за медведей; Rockwall Trail
//   54.1 км, 3-5 дней, 3,405 м, верхние участки под снегом до начала-
//   середины июля, осенью снег с конца сентября; Numa Creek закрыт.
//   Расстояния от Radium: Olive Lake 12 км, Paint Pots 86 км, Marble
//   Canyon 89 км, Continental Divide 96 км.
//   Всего больше 200 км троп.
// - Parks Canada, Points of interest: Paint Pots — три железистых
//   минеральных источника, окрашивающих землю охрой; Olive Lake —
//   изумрудное озеро на перевале Sinclair Pass; Continental Divide —
//   водораздел Тихого и Атлантического океанов, Fireweed Loop — лес после
//   пожара 1968 года; Kootenay Valley viewpoint — хребты Mitchell и
//   Vermilion; Stanley Glacier — окаменелости старше 500 млн лет,
//   экскурсии с гидом по записи; Dolly Varden — экспозиция о заборах и
//   переходах для животных.
// - Охра Paint Pots и народы ктунакса / секвепемк — по туристическим
//   источникам (не Parks Canada); на странице сформулировано осторожно.
// - Radium Hot Springs: горячий бассейн 37-40 °C (Parks Canada);
//   прохладный — 27-29 °C (источники расходятся) → на странице без цифры.
//   Работа зимой официально НЕ подтверждена — "check hours".
// - Кемпинги: Redstreak (весь бронируется, oTENTik только здесь), McLeod
//   Meadows и Marble Canyon (половина мест бронируется, остальные — кто
//   первый); даты сезона меняются каждый год — на странице без дат.
// - Бараны у Radium и на Hwy 93 — из страницы Bighorn Sheep (Parks
//   Canada). Горные козы у Radium — страница Mountain Goat.
// - НЕ подтверждено и не используется: высота высочайшей вершины,
//   число посетителей, точные даты кемпингов, работа бассейна зимой,
//   Kootenay Park Lodge.

const IMAGE = '/bc/parks/kootenay.jpg';

export const KOOTENAY = {
  slug: 'kootenay',
  name: 'Kootenay National Park',
  shortName: 'Kootenay',
  province: 'British Columbia',
  tag: 'UNESCO World Heritage · Est. 1920',
  heroImage: IMAGE,
  heroCaption: 'Kootenay National Park · BC',
  description:
    'Born from a highway: Kootenay was created in 1920 so a road could cross the Rockies. Today Highway 93 South winds past painted ochre springs, a narrow marble canyon, 500-million-year-old fossils, and ends at the steaming pools of Radium Hot Springs.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1920' },
    { label: 'Area', value: '1,406 km²' },
    { label: 'Rating', value: '4.6 ★' },
    { label: 'Hot Pool', value: '37–40 °C' },
    { label: 'Trails', value: '200+ km' },
    { label: 'Rockwall Trail', value: '54 km' },
  ],

  badges: ['UNESCO', 'Hot Springs', 'Burgess Shale'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 4 },
    { icon: '♨️', label: 'Winter', level: 'caution', rating: 3 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 2 },
  ],

  spotlight: {
    tag: 'A Park Made By A Road',
    emoji: '🛣️',
    title: 'Kootenay Was Traded For A Highway',
    text: 'In 1919, British Columbia and Ottawa struck a deal: the federal government would finish the Banff-Windermere road across the Rockies, and in return receive 8 km of land on each side of it for a national park. Kootenay was born on April 21, 1920 — three years before the road was finished. Workers cut through Sinclair Canyon with pick axes, shovels, and dynamite. Today that road is Highway 93 South, and the park is part of the Canadian Rocky Mountain Parks World Heritage Site.',
    stats: [
      { value: '1920', label: 'Park established', level: 'gold' },
      { value: '1923', label: 'Road completed', level: 'blue' },
      { value: '8 km', label: 'Land on each side of the road', level: 'safe' },
      { value: '1984', label: 'UNESCO World Heritage', level: 'danger' },
    ],
  },

  attractions: [
    {
      name: 'Radium Hot Springs',
      icon: '♨️',
      tag: 'Iconic',
      tagLevel: 'gold',
      meta: 'Hot pool 37–40 °C plus a cool pool, in Sinclair Canyon · Open daily all year · Pay at reception',
      details: {
        "lead": "Hot mineral water in Sinclair Canyon, 3 km east of the village of Radium Hot Springs. The hot pool is a shallow soak pool kept between 37 °C and 40 °C, and the cool pool is deeper for swimming.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Two pools",
                "text": "A hot soak pool and a deep cool swimming pool with an entry lift. The hot pool has a ramp with handrails or 6 steps."
              },
              {
                "title": "Heritage",
                "text": "Parks Canada lists the site on the Canadian Register of Historic Places. The Aquacourt is a Classified Federal Heritage Building."
              },
              {
                "title": "Rentals",
                "text": "Swimsuit $9.00, towel $5.00, extra locker token $2.00. A locker token is included with entry."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Hours now",
                "text": "From October 13, 2026 to May 2027 the hot pool is open daily: 11:30 am to 9 pm Monday to Friday, 10:30 am to 9 pm on weekends, last entry 8:30 pm. The cool pool is closed Monday to Thursday, open Friday 6 to 9 pm and on weekends 10:30 am to 9 pm. In summer both pools open 8:30 am to 10 pm."
              },
              {
                "title": "Prices",
                "text": "Single entry: adult $19.75, senior or youth (3–17) $17.25, family $64.25, under 3 free. A day pass for an adult is $28.75. Admission is bought in person only; there are no online tickets."
              },
              {
                "title": "Closures",
                "text": "The pools may close unexpectedly because of thunder, lightning or mechanical issues. Hours are subject to change, so call 1-800-767-1611."
              },
              {
                "title": "Rules",
                "text": "The facility is smoke-free and alcohol-free. Pets are not permitted, except certified service dogs outside the pool. Children 5 and under must be within arm’s reach."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Open",
            "text": "Daily all year, including Canadian holidays."
          },
          {
            "label": "Sinclair Canyon",
            "text": "The sidewalk through Sinclair Canyon on Highway 93 South and the Redstreak Connector Trail were closed for roadworks from May 29 to November 30, 2026. Check whether the closure was extended."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free. The Discovery Pass is $83.50 for an adult."
          }
        ],
        "link": {
          "label": "Parks Canada: Radium Hot Springs",
          "url": "https://parks.canada.ca/pn-np/bc/kootenay/sources-radium-springs"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Marble Canyon',
      icon: '🌋',
      tag: 'Canyon',
      tagLevel: 'blue',
      meta: 'Short trail over bridges above the canyon · 0.9 km one way, about 30 minutes return · 89 km north of Radium',
      status: {label:'Winter conditions',level:'caution',until:'2027-05-15'},
      details: {
        "lead": "An easy trail with many bridges where you can look down into the canyon, with interpretive signs and red chairs at the end.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The walk",
                "text": "0.9 km one way, about 30 minutes return, 65 m of climbing. Rated easy."
              },
              {
                "title": "Facilities",
                "text": "A day-use area with picnic tables and a washroom."
              },
              {
                "title": "Different figures",
                "text": "Parks Canada’s points-of-interest page gives 1.6 km return and 20 m of climbing, so allow a little extra time."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Winter conditions",
                "text": "Parks Canada’s November 2, 2026 trail report lists this trail as not maintained, with ice, snow and slippery sections. Day-use areas are open seasonally from May to mid-October and may not be cleared of snow in winter."
              },
              {
                "title": "Rules",
                "text": "Dogs are permitted on a leash. Stay on designated trails and viewpoints."
              },
              {
                "title": "Fossil site closed",
                "text": "Entry to the marked area around the Marble Canyon Quarry is prohibited to protect Burgess Shale fossils, with penalties up to $100,000. This is a separate fossil site, not the canyon trail."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Marble Canyon parking lot, 89 km north of Radium Hot Springs."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free. The Discovery Pass is $83.50 for an adult."
          }
        ],
        "link": {
          "label": "Parks Canada: Kootenay hikes and walks",
          "url": "https://parks.canada.ca/pn-np/bc/kootenay/activ/randonnee-hike/jour-day"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Paint Pots',
      icon: '🎨',
      tag: 'Ochre Springs',
      tagLevel: 'danger',
      meta: 'Three iron-rich mineral springs that stain the earth ochre-red · 1 km one way · 86 km north of Radium',
      status: {label:'Winter conditions',level:'caution',until:'2027-05-15'},
      details: {
        "lead": "Three iron-rich mineral springs on an easy trail. Parks Canada describes them as staining the earth ochre-red.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The walk",
                "text": "1 km one way, about 40 minutes return, 35 m of climbing. Rated easy."
              },
              {
                "title": "Facilities",
                "text": "A day-use area with picnic tables and a washroom."
              },
              {
                "title": "Different figures",
                "text": "The points-of-interest page gives 2 km return and 25 m of climbing."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Winter conditions",
                "text": "Parks Canada’s November 2, 2026 trail report lists this trail as not maintained, with ice, snow and slippery sections. Day-use areas are open seasonally from May to mid-October and may not be cleared of snow in winter."
              },
              {
                "title": "Rules",
                "text": "Dogs are permitted on a leash."
              },
              {
                "title": "Bears",
                "text": "Carry bear spray where you can reach it and know how to use it. Report bear, cougar, wolf and coyote sightings to Parks Canada Dispatch on 403-762-1470."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Paint Pots parking lot, 86 km north of Radium Hot Springs."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free. The Discovery Pass is $83.50 for an adult."
          }
        ],
        "link": {
          "label": "Parks Canada: Kootenay hikes and walks",
          "url": "https://parks.canada.ca/pn-np/bc/kootenay/activ/randonnee-hike/jour-day"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Stanley Glacier',
      icon: '⛓',
      tag: 'Fossils',
      tagLevel: 'safe',
      meta: 'Moderate hike · 4.9 km one way, 405 m climb · Burgess Shale guided hikes in summer',
      status: {label:'Guided hikes closed for the season',level:'closed',until:'2027-06-01'},
      details: {
        "lead": "A moderate hike 91 km east of Radium Hot Springs. In summer Parks Canada also runs a guided Burgess Shale hike here.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The trail",
                "text": "4.9 km one way, about 3 hours return, 405 m of climbing. Rated moderate."
              },
              {
                "title": "Guided hike",
                "text": "Moderate, 10 km return, 365 m of climbing, 7:30 am to 2:30 pm, from the trailhead. The 2026 hikes ran from June to September, in English only."
              },
              {
                "title": "Different figures",
                "text": "Parks Canada’s pages give three distances (4.9 km one way, 8.4 km return and 10 km return), so check the trailhead sign."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Snow",
                "text": "Parks Canada’s November 2, 2026 report listed snow at high elevation and an unmaintained trail."
              },
              {
                "title": "Booking",
                "text": "Guided hikes are booked at reservation.pc.gc.ca or on 1-877-737-3783. Reservations for 2026 opened January 20; 2027 dates are not yet published. An adult hike cost $88.25 plus a reservation fee."
              },
              {
                "title": "Rules",
                "text": "A national park pass is required. Children 5 and under are not allowed on the guided hike, and pets are not permitted. Collecting fossils or rocks is illegal."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Stanley Glacier parking lot on Highway 93 South, 91 km east of Radium Hot Springs."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free. The Discovery Pass is $83.50 for an adult."
          }
        ],
        "link": {
          "label": "Parks Canada: Stanley Glacier guided hike",
          "url": "https://parks.canada.ca/pn-np/bc/kootenay/activ/burgess/stanley"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Olive Lake',
      icon: '💚',
      tag: 'Easy Stop',
      tagLevel: 'olive',
      meta: 'Day-use area at the summit of Sinclair Pass · 0.3 km one way · 12 km north of Radium',
      status: {label:'Closed for the season',level:'closed',until:'2027-05-15'},
      details: {
        "lead": "A forested picnic area at the summit of Sinclair Pass with a short boardwalk along the shore.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The walk",
                "text": "0.3 km one way, about 15 minutes return, minimal elevation change. Rated easy."
              },
              {
                "title": "Facilities",
                "text": "Picnic tables, a washroom and accessible access."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed now",
                "text": "Parks Canada’s October 22, 2026 report lists the parking lot as closed during the winter season."
              },
              {
                "title": "Spring bears",
                "text": "Check the trail report for closures because of bear activity in spring."
              },
              {
                "title": "Bears",
                "text": "Carry bear spray where you can reach it and know how to use it. Report bear, cougar, wolf and coyote sightings to Parks Canada Dispatch on 403-762-1470."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Location",
            "text": "Olive Lake Day-use Area, 12 km north of Radium Hot Springs."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free. The Discovery Pass is $83.50 for an adult."
          }
        ],
        "link": {
          "label": "Parks Canada: Kootenay hikes and walks",
          "url": "https://parks.canada.ca/pn-np/bc/kootenay/activ/randonnee-hike/jour-day"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Continental Divide',
      icon: '🪂',
      tag: 'Viewpoint',
      tagLevel: 'purple',
      meta: 'Pacific and Atlantic watersheds meet · Fireweed Loop through forest regrowing after the 1968 fire · 96 km north of Radium',
      status: {label:'Winter conditions',level:'caution',until:'2027-05-15'},
      details: {
        "lead": "A day-use area on the dividing line between the Pacific and Atlantic watersheds. The Fireweed Loop here passes through an area swept by the Vermilion Pass wildfire in 1968.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The divide",
                "text": "Picnic tables, a washroom, accessible access and an exhibit."
              },
              {
                "title": "Fireweed Loop",
                "text": "0.2 km loop, about 15 minutes, minimal climbing, with interpretive signs."
              },
              {
                "title": "Different figures",
                "text": "The points-of-interest page describes 0.5 and 2 km loops with 20 m of climbing."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Winter conditions",
                "text": "Parks Canada’s November 2, 2026 trail report lists this trail as not maintained, with ice, snow and slippery sections. Day-use areas are open seasonally from May to mid-October and may not be cleared of snow in winter."
              },
              {
                "title": "Rules",
                "text": "Dogs are permitted on a leash. Stay on designated trails."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Location",
            "text": "Continental Divide, 96 km north of Radium Hot Springs."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free. The Discovery Pass is $83.50 for an adult."
          }
        ],
        "link": {
          "label": "Parks Canada: Kootenay points of interest",
          "url": "https://parks.canada.ca/pn-np/bc/kootenay/activ/places"
        },
        "checked": "November 2026"
      },
    },
  ],

  wildlifeWarning:
    'Bighorn sheep often stand right on Highway 93 near Radium — slow down. Carry bear spray on every trail. Kindersley Pass and Sinclair Creek require a group of at least four because of grizzly bears. Keep 100 m from bears, 30 m from all other wildlife.',
  wildlife: [
    { name: 'Bighorn Sheep', level: 'safe', chance: '★★★★★ Radium & Hwy 93' },
    { name: 'Mountain Goat', level: 'safe', chance: '★★★☆☆ Cliffs near Radium' },
    { name: 'Elk / Wapiti', level: 'caution', chance: '★★★☆☆ Valley meadows' },
    { name: 'Black Bear', level: 'danger', chance: '★★★☆☆ Roadsides in spring' },
    { name: 'Grizzly Bear', level: 'danger', chance: '★★☆☆☆ Backcountry' },
    { name: 'Moose', level: 'caution', chance: '★★☆☆☆ Wetlands' },
    { name: 'Gray Wolf', level: 'caution', chance: '★☆☆☆☆ Rare' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'June — August',
      level: 'safe',
      text: 'All campgrounds and the Visitor Centre in Radium are open. Easy roadside walks are snow-free, and the high Rockwall Trail usually clears of snow by early to mid July.',
      rating: 5,
      note: 'Peak season',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September — October',
      level: 'danger',
      text: 'Quieter trails and crisp days. Snow can return to high passes from late September — check the trail report. Visitor services wind down by mid-October.',
      rating: 4,
      note: 'Fewer crowds',
    },
    {
      icon: '♨️',
      name: 'Winter',
      months: 'November — March',
      level: 'caution',
      text: 'The park stays open year-round, but visitor services close and the high country is deep in snow. A snowy soak in Radium Hot Springs is the highlight — check pool hours before you go.',
      rating: 3,
      note: 'Hot springs',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'April — May',
      level: 'olive',
      text: 'Bears are active along the valley bottoms, and some trails (like Olive Lake) can close for bear activity. Redstreak Campground opens first; higher trails stay snowy.',
      rating: 2,
      note: 'Bear season',
    },
  ],

  trailsNote: {
    title: 'Before You Hike',
    text: 'Always carry bear spray, keep 100 m from bears and 30 m from elk, deer and moose, and keep dogs on a leash. Prime hiking season is July to mid-September, and many passes stay snow-bound until late June. There is no reliable cell service: call 911 or use a satellite phone on 403-762-4506. Dog Lake Loop is closed because of a damaged suspension bridge, and Numa Creek is closed after a bridge washout. Check Parks Canada’s trail report before you go.',
  },

  trailsUrl: 'https://parks.canada.ca/pn-np/bc/kootenay/activ/randonnee-hike/jour-day',
  trailsLinkLabel: 'All Trails On Parks Canada',
  trails: [
    {
      "name": "Floe Lake",
      "status": {
        "label": "Snow season",
        "level": "caution",
        "until": "2027-06-15"
      },
      "length": "10.8 km one way",
      "gain": "1,120 m gain",
      "time": "7 hours or 2 days",
      "area": "Floe Lake trailhead, 72 km from Radium",
      "difficulty": "Hard",
      "details": {
        "lead": "Parks Canada calls it one of the most popular day hikes in the park. It is also the southernmost access to the Rockwall Trail.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The climb",
                "text": "10.8 km one way with 1,120 m of climbing and 295 m of descent, 7 hours return or 2 days. Rated difficult."
              },
              {
                "title": "Overnight",
                "text": "There is camping at the lake. Parks Canada does not book sites at the Floe Lake campground until July 10."
              },
              {
                "title": "Rockwall link",
                "text": "Floe Lake is one of four access points to the Rockwall Trail."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Snow season",
                "text": "Parks Canada does not recommend hiking snow-covered trails at and above treeline from mid-October to mid-June. Prime hiking season is July to mid-September."
              },
              {
                "title": "Overnight rules",
                "text": "A backcountry permit is required. Campfires are not permitted. A maximum of 4 people and 1 tent per site, up to 3 consecutive nights."
              },
              {
                "title": "No cell service",
                "text": "There is no reliable cell service in the park. In an emergency call 911 or use a satellite phone on 403-762-4506."
              },
              {
                "title": "Bears",
                "text": "Carry bear spray where you can reach it. Stay 100 m from bears and other carnivores, and 30 m from elk, deer and moose. Report sightings to Parks Canada Dispatch on 403-762-1470."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Floe Lake parking lot, 72 km east of Radium Hot Springs."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: Kootenay hikes and walks",
          "url": "https://parks.canada.ca/pn-np/bc/kootenay/activ/randonnee-hike/jour-day"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Stanley Glacier",
      "status": {
        "label": "Snow season",
        "level": "caution",
        "until": "2027-06-15"
      },
      "length": "4.9 km one way",
      "gain": "405 m gain",
      "time": "3 hours return",
      "area": "Stanley Glacier trailhead, 91 km from Radium",
      "difficulty": "Moderate",
      "details": {
        "lead": "Parks Canada calls this an extremely popular trail. The same trailhead is used for the summer Burgess Shale guided hike.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The trail",
                "text": "4.9 km one way with 405 m of climbing and 115 m of descent, about 3 hours return. Rated moderate."
              },
              {
                "title": "Guided hike",
                "text": "A guided Burgess Shale hike runs from this trailhead in summer. It ended for 2026, and 2027 dates are not yet published."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Now",
                "text": "Parks Canada’s November 2, 2026 report listed snow at higher elevations."
              },
              {
                "title": "Snow season",
                "text": "Parks Canada does not recommend hiking snow-covered trails at and above treeline from mid-October to mid-June. Prime hiking season is July to mid-September."
              },
              {
                "title": "Bears",
                "text": "Carry bear spray where you can reach it. Stay 100 m from bears and other carnivores, and 30 m from elk, deer and moose. Report sightings to Parks Canada Dispatch on 403-762-1470."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Stanley Glacier parking lot, 91 km east of Radium Hot Springs."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: Kootenay hikes and walks",
          "url": "https://parks.canada.ca/pn-np/bc/kootenay/activ/randonnee-hike/jour-day"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Marble Canyon",
      "status": {
        "label": "Winter conditions",
        "level": "caution",
        "until": "2027-05-15"
      },
      "length": "0.9 km one way",
      "gain": "65 m gain",
      "time": "30 min return",
      "area": "89 km north of Radium",
      "difficulty": "Easy",
      "details": {
        "lead": "A rim walk with bridges and interpretive signs. Parks Canada says you can relax in the Red Chairs at the end.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The walk",
                "text": "0.9 km one way, about 30 minutes return, 65 m of climbing. Rated easy."
              },
              {
                "title": "Paint Pots link",
                "text": "The 2.9 km Vermilion River trail, about 2 hours, joins Marble Canyon and Paint Pots through mixed mature and burnt forest."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Winter conditions",
                "text": "Parks Canada’s November 2, 2026 report lists the Marble Canyon and Vermilion trails as not maintained, with ice, snow and slippery sections."
              },
              {
                "title": "Fossil site closed",
                "text": "The marked area around the Marble Canyon Quarry is closed to protect Burgess Shale fossils. This is not the canyon trail."
              },
              {
                "title": "Dogs",
                "text": "Dogs on a leash are permitted."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Marble Canyon parking lot, 89 km north of Radium Hot Springs."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: Kootenay hikes and walks",
          "url": "https://parks.canada.ca/pn-np/bc/kootenay/activ/randonnee-hike/jour-day"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Paint Pots",
      "status": {
        "label": "Winter conditions",
        "level": "caution",
        "until": "2027-05-15"
      },
      "length": "1 km one way",
      "gain": "35 m gain",
      "time": "40 min return",
      "area": "86 km north of Radium",
      "difficulty": "Easy",
      "details": {
        "lead": "An easy walk to three iron-rich mineral springs. It is also the starting point for the Ochre Creek, Tumbling Creek and Helmet Creek trails into the Rockwall.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The walk",
                "text": "1 km one way, about 40 minutes return, 35 m of climbing. Rated easy."
              },
              {
                "title": "Onward",
                "text": "The 2.9 km Vermilion River trail links Paint Pots with Marble Canyon."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Winter conditions",
                "text": "The November 2, 2026 report lists nearby trails as not maintained, with ice, snow and slippery sections."
              },
              {
                "title": "Dogs",
                "text": "Dogs on a leash are permitted."
              },
              {
                "title": "Bears",
                "text": "Carry bear spray where you can reach it. Stay 100 m from bears and other carnivores, and 30 m from elk, deer and moose. Report sightings to Parks Canada Dispatch on 403-762-1470."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Paint Pots parking lot, 86 km north of Radium Hot Springs."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: Kootenay hikes and walks",
          "url": "https://parks.canada.ca/pn-np/bc/kootenay/activ/randonnee-hike/jour-day"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Rockwall Trail",
      "status": {
        "label": "Numa Creek access closed",
        "level": "caution"
      },
      "length": "54.1 km one way",
      "gain": "3,405 m gain",
      "time": "3–5 days",
      "area": "Backpacking route",
      "difficulty": "Hard",
      "details": {
        "lead": "Parks Canada calls it an iconic route that crosses three alpine passes. It runs along the Rockwall with up to five backcountry campgrounds, and you need a shuttle between trailheads.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The route",
                "text": "54.1 km one way, 3 to 5 days, with 3,405 m of climbing and 3,500 m of descent."
              },
              {
                "title": "Access points",
                "text": "Helmet Creek and Tumbling Creek (both from Paint Pots), Floe Lake, and Numa Creek. The Tumbling–Floe route is 37.7 km, 2 to 3 days."
              },
              {
                "title": "Helmet Falls",
                "text": "The Helmet Creek trail leads to Helmet Falls, which Parks Canada describes as 300 m high."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Season",
                "text": "The best time is mid-July to early October. The higher sections are snowbound until early to mid-July, and autumn snowfall can make hiking difficult in late September and October."
              },
              {
                "title": "Closed",
                "text": "The Numa Creek trail, from the Numa Falls bridge to Numa Creek Campground, is closed until further notice because of a bridge washout."
              },
              {
                "title": "Permits and fees",
                "text": "A backcountry permit is required. 2026 fees were $15.00 per person per night plus $12.75 per permit. Reservations opened January 26, 2026; 2027 dates are not yet published."
              },
              {
                "title": "Camp rules",
                "text": "Up to 4 people and 1 tent per site, 3 consecutive nights, 10 people and 5 tents per reservation. Random camping and campfires are not permitted."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Difficulty",
            "text": "Parks Canada rates it difficult."
          },
          {
            "label": "Reserve",
            "text": "reservation.pc.gc.ca or 1-877-737-3783."
          }
        ],
        "link": {
          "label": "Parks Canada: Kootenay backcountry",
          "url": "https://parks.canada.ca/pn-np/bc/kootenay/activ/arrierepays-backcountry"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Sinclair Canyon",
      "status": {
        "label": "Sidewalk closed",
        "level": "caution",
        "until": "2026-11-30"
      },
      "length": "2.8 km one way",
      "gain": "350 m gain",
      "time": "2 hours return",
      "area": "Radium Hot Springs",
      "difficulty": "Moderate",
      "details": {
        "lead": "A trail along the rim of Sinclair Canyon and down into its depths, with a detour to the Red Chairs.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The trail",
                "text": "2.8 km one way with 350 m of climbing and 260 m of descent, about 2 hours return. Rated moderate."
              },
              {
                "title": "Hot Springs link",
                "text": "The 2 km Hot Springs trail, rated easy, runs between Redstreak Campground and the Radium Hot Springs pools."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closure",
                "text": "Because of highway construction, the sidewalk through Sinclair Canyon and the Redstreak Connector Trail were closed from May 29 to November 30, 2026. Check whether it was extended."
              },
              {
                "title": "Parking",
                "text": "Start west of Sinclair Canyon, or above the main Radium Hot Springs pools parking lot."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "West of Sinclair Canyon, or above the Radium Hot Springs pools main parking lot."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: Kootenay hikes and walks",
          "url": "https://parks.canada.ca/pn-np/bc/kootenay/activ/randonnee-hike/jour-day"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Kindersley Pass",
      "status": {
        "label": "Group of 4 required",
        "level": "caution",
        "until": "2026-11-30"
      },
      "length": "10 km one way",
      "gain": "1,250 m gain",
      "time": "8 hours",
      "area": "Highway 93 South, 11 km from Radium",
      "difficulty": "Hard",
      "details": {
        "lead": "A steep, difficult hike with a mandatory minimum group size of four because of grizzly bears in the area.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The pass",
                "text": "10 km one way with 1,250 m of climbing and 240 m of descent, about 8 hours."
              },
              {
                "title": "Shorter return",
                "text": "Coming back down Sinclair Creek (6.2 km, 1,005 m of climbing, about 6 hours) needs a second vehicle at that trailhead."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Group of four",
                "text": "Parks Canada’s order required hiking parties of four or more, with no more than 3 m between people, from May 1 to November 30, 2026. Penalties are up to $25,000. Check whether it returns in 2027."
              },
              {
                "title": "Conditions",
                "text": "Parks Canada’s November 2, 2026 report lists snow at high elevation, ice and an unmaintained trail."
              },
              {
                "title": "Bears",
                "text": "Carry bear spray where you can reach it. Stay 100 m from bears and other carnivores, and 30 m from elk, deer and moose. Report sightings to Parks Canada Dispatch on 403-762-1470."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Parking lot 11 km east of Radium, on the south side of Highway 93 South. Cross the highway to the trail."
          },
          {
            "label": "Sinclair Creek",
            "text": "Trailhead 12 km east, on the north side of the highway. The same group rule applied."
          }
        ],
        "link": {
          "label": "Parks Canada: Kootenay hikes and walks",
          "url": "https://parks.canada.ca/pn-np/bc/kootenay/activ/randonnee-hike/jour-day"
        },
        "checked": "November 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '✈️',
      title: 'By Plane',
      text: 'Fly into Calgary International Airport (YYC). Drive west through Banff to Castle Junction, then turn south onto Highway 93 into Kootenay.',
      time: 'Calgary → Banff → Castle Junction → Hwy 93 South',
    },
    {
      icon: '🚗',
      title: 'By Car',
      text: 'Highway 93 South runs the length of the park, from the Continental Divide near Banff down to the village of Radium Hot Springs at the south entrance. Watch for sheep and other wildlife on the road.',
      time: 'Scenic drive end to end — allow a full day with stops',
    },
    {
      icon: '🚌',
      title: 'By Bus',
      text: 'There is no regular public transit through the park. A car is the practical way to reach trailheads and day-use areas along Highway 93.',
      time: 'Car essential',
    },
  ],

  entryPass: {
    title: 'Entry Pass Required',
    text: 'A Parks Canada daily pass or Discovery Pass is required. Youth 17 and under enter free.',
    buyText: 'Guided Burgess Shale fossil hikes to Stanley Glacier must be booked separately.',
    url: 'https://reservation.pc.gc.ca',
  },

  stay: [
    {
      icon: '🏕️',
      title: 'Redstreak Campground',
      text: 'Just above the village of Radium Hot Springs, with an evening interpretive show. It is the only campground with oTENTik tent-cabins. All sites can be reserved.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '🌲',
      title: 'McLeod Meadows & Marble Canyon',
      text: 'Quieter summer-only campgrounds in the valley. About half the sites can be reserved; the rest are first-come, first-served.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '🏘️',
      title: 'Radium Hot Springs Village',
      text: 'The village at the park’s south gate has motels, lodges, and restaurants — a few minutes from the hot pools.',
      links: [
        { label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Radium+Hot+Springs+British+Columbia', level: 'blue' },
        { label: 'Airbnb', url: 'https://www.airbnb.ca/s/Radium-Hot-Springs--British-Columbia', level: 'danger' },
      ],
    },
  ],

  practical: [
    {
      icon: '📞',
      title: 'Emergency',
      lines: ['Call 911', 'Parks Canada Dispatch (non-urgent, 24/7)', '403-762-1470'],
    },
    {
      icon: 'ℹ️',
      title: 'Visitor Centre',
      lines: ['7556 Main Street East, Radium Hot Springs', '250-347-9505', 'May — mid-October'],
    },
    {
      icon: '🐻',
      title: 'Bear Spray',
      text: 'Carry it on every trail. Groups of four are mandatory on Kindersley Pass and Sinclair Creek.',
    },
    {
      icon: '🚤',
      title: 'No Boats Or Fishing',
      text: 'All lakes and rivers in Kootenay and Yoho are closed to watercraft and angling until March 31, 2027, to stop invasive species.',
    },
    {
      icon: '🚁',
      title: 'No Drones',
      text: 'Recreational drones are prohibited in the park — fines can reach $25,000.',
    },
    {
      icon: '🪲',
      title: 'Fossils',
      text: 'Burgess Shale fossils are protected. See them only on a guided hike — never collect.',
    },
  ],

  gallery: [],
};

export default KOOTENAY;
