// Gwaii Haanas — данные страницы /park/gwaii-haanas
//
// Фото: только снимок с карточки (/bc/parks/gwaii-haanas.jpg) — герой.
// Достопримечательности с иконками, галереи нет.
// Вместо раздела "тропы" — места Haida Gwaii Watchmen (сюда приплывают на
// лодке; троп в обычном смысле почти нет). Для этого в ParkPage добавлены
// необязательные trailsTag / trailsTitle / trailsLinkLabel и level у пунктов.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, Gwaii Haanas (главная): полное название — Gwaii Haanas
//   National Park Reserve, National Marine Conservation Area Reserve, and
//   Haida Heritage Site; охраняют Parks Canada, Fisheries and Oceans Canada
//   и хайда; дорог нет, только лодка или гидросамолёт; гид / лицензированный
//   оператор / самостоятельно; пик сезона июнь — сентябрь; телефон
//   250-559-8818, 1-877-559-8818, gwaiihaanas@pc.gc.ca; офис — Haida
//   Heritage Centre, Skidegate.
// - Parks Canada, Plan your visit: южная половина Haida Gwaii, ~100 км от
//   северного побережья BC; большинство едет с оператором (места
//   заканчиваются рано); самостоятельным нужна бронь и ориентация; лодки
//   идут от Moresby Camp; на каяке до северной границы ~2 дня.
// - Parks Canada, Visitor orientation: каждый от 17 лет проходит
//   самостоятельную ориентацию и тест (не меньше 80%); доступ — после
//   брони; с собой — квитанция брони и сертификат.
// - Gwaii Haanas Visitor Guide 2026 (Parks Canada, PDF): Watchmen —
//   граждане хайда, работают с мая по сентябрь; программа с 1981 (как
//   волонтёрская), Parks Canada помогает с 1990; 2-4 Watchmen на каждом
//   месте; вызывать по VHF канал 6 и просить разрешения высадиться; не
//   больше 12 человек на берегу; визиты до 18:00, последняя группа — до
//   16:00; места: SG̱ang Gwaay (Anthony Island) — ЮНЕСКО и национальное
//   историческое место с 1981, один из лучших примеров традиционной деревни
//   Северо-Западного побережья, важное место гнездования морских птиц (в
//   норах); Gandll K'in Gwaay.yaay (Hotspring Island) — горячие источники;
//   Hlk'yah GaawGa (Windy Bay) — место протеста против вырубки на Lyell
//   Island (1985), в августе 2013 поднят Legacy Pole — первый монументальный
//   столб за 130 лет, к 20-летию совместного управления; T'aanuu Llnagaay
//   (Tanu) — 25-40 длинных домов, остатки возвращаются в землю по решению
//   наследственных вождей; K'uuna Llnagaay (Skedans) — 26-30 длинных домов,
//   в конце 1800-х — больше 50 монументальных скульптур. Безопасность: нет
//   сотовой связи, нужна морская VHF-рация; Береговая охрана — VHF 16;
//   Parks Canada Emergency Dispatch 780-852-3100; приливы до 7.5 м; нельзя
//   собирать двустворчатых моллюсков; гипотермия; дроны запрещены; от
//   морских млекопитающих не ближе 100 м, от косаток — 200 м; морских птиц
//   не беспокоить (февраль — сентябрь), лодка без крыс; медведь Haida
//   Gwaii — с более крупными челюстями (питается лососем и обитателями
//   литорали).
// - Wikipedia: заповедник с 1988, 1,470 км² суши (как на карточке);
//   соглашение Gwaii Haanas 1993 между Council of the Haida Nation и
//   Канадой, Archipelago Management Board с равным представительством;
//   морская часть — соглашение 2010.
// - Паромы BC Ferries из Prince Rupert и аэропорты Sandspit / Masset —
//   общеизвестно, на странице без расписаний и времени в пути.
// - НЕ использовано: точная площадь моря, число посетителей, цены сборов.
//
// ФОТО КАРТОЧКИ: песчаный пляж с кекурами и лесом — похоже на побережье
// Haida Gwaii / севера острова Ванкувер; место съёмки не подтверждено.

const IMAGE = '/bc/parks/gwaii-haanas.jpg';

export const GWAII_HAANAS = {
  slug: 'gwaii-haanas',
  name: 'Gwaii Haanas',
  shortName: 'Gwaii Haanas',
  province: 'British Columbia',
  tag: 'Haida Heritage Site · Est. 1988',
  heroImage: IMAGE,
  heroCaption: 'Gwaii Haanas · Haida Gwaii · BC',
  description:
    'Islands of Beauty — a wild archipelago at the edge of the Pacific, cared for together by the Haida Nation and Canada. No roads lead here: you arrive by boat or floatplane to ancient village sites, standing memorial poles, hot springs, and rainforest that meets the sea.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'Watchmen Sites', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1988' },
    { label: 'Area', value: '1,470 km² land' },
    { label: 'Rating', value: '4.8 ★' },
    { label: 'Access', value: 'Boat Or Floatplane' },
    { label: 'SG̱ang Gwaay', value: 'UNESCO 1981' },
    { label: 'Peak Season', value: 'June — Sept' },
  ],

  badges: ['Haida Heritage', 'UNESCO', 'Marine Reserve'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 2 },
    { icon: '🌧️', label: 'Winter', level: 'caution', rating: 1 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 3 },
  ],

  spotlight: {
    tag: 'Cooperative Management',
    emoji: '🪶',
    title: 'Protected By The Haida Nation And Canada, Together',
    text: 'In 1985 Haida citizens stood on a logging road on Lyell Island to stop the clear-cutting of their ancestral lands. That stand led to Gwaii Haanas: a national park reserve in 1988, and in 1993 an agreement under which the Council of the Haida Nation and the Government of Canada manage it as equals through the Archipelago Management Board. In 2013, the Legacy Pole was raised at Windy Bay to mark 20 years of working together — the first monumental pole raised in Gwaii Haanas in 130 years.',
    stats: [
      { value: '1985', label: 'Lyell Island stand', level: 'danger' },
      { value: '1993', label: 'Gwaii Haanas Agreement', level: 'gold' },
      { value: '2013', label: 'Legacy Pole raised', level: 'safe' },
      { value: '130', label: 'Years since the last pole', level: 'blue' },
    ],
  },

  attractionsTag: 'Haida Heritage',
  attractions: [
    {
      name: 'SG̱ang Gwaay',
      icon: '🪵',
      tag: 'UNESCO',
      tagLevel: 'gold',
      meta: 'Anthony Island — a UNESCO World Heritage Site village in the exposed southwest corner of Gwaii Haanas · Closed to camping',
      status: {label:'Watchmen off-season',level:'caution',until:'2027-05-01'},
      details: {
        "lead": "SG̱ang Gwaay (Anthony Island) sits in the exposed southwest corner of Gwaii Haanas. It is a UNESCO World Heritage Site village with standing memorial and mortuary poles and longhouse remains.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The village",
                "text": "SG̱ang Gwaay Llnagaay, also called Nan Sdins, has been a National Historic Site and World Heritage Site since 1981."
              },
              {
                "title": "Walking among spirits",
                "text": "Stay on the paths. Parks Canada asks visitors to remember they are walking among these spirits."
              },
              {
                "title": "Exposed coast",
                "text": "The island is in the exposed southwest corner. Parks Canada warns boaters to avoid the west coast unless they are highly experienced."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Landing",
                "text": "Boats and kayaks are not permitted in the bay in front of the village. Check in with the Watchmen at the cabin before going on to the site."
              },
              {
                "title": "Camping",
                "text": "The island is closed to camping under the April 29, 2026 Activity Restrictions and Area Closures bulletin."
              },
              {
                "title": "Check in with the Watchmen",
                "text": "The Haida Gwaii Watchmen are on site from May to September. Call them on marine VHF channel 6 when you are within line of sight of the village, and wait for permission before you land. Parks Canada’s 2026 guide says no more than 12 people on shore at once, and visits end by 6 pm."
              },
              {
                "title": "Respect",
                "text": "Treat cultural features and remains with respect, do not remove or disturb artifacts, and ask before you photograph people, their homes or cultural sites."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Now",
            "text": "Late November is outside the Watchmen season of May to September. Parks Canada’s peak season is June to September."
          },
          {
            "label": "To visit",
            "text": "Every visitor 17 or older completes the self-guided orientation and scores at least 80% on the quiz. Carry your booking receipt and orientation certificate, saved digitally, since there is no cell service."
          },
          {
            "label": "Booking",
            "text": "Reservations for 2027 open February 15, 2027 at 9 am PST. Until then call 1-877-559-8818, at least 5 business days ahead. Daily fee: adult $29.00, senior $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: SG̱ang Gwaay",
          "url": "https://parks.canada.ca/pn-np/bc/gwaiihaanas/culture/cultural-sites-culturels/cultural-sites-culturels-5"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Hotspring Island',
      icon: '♨️',
      tag: 'Hot Springs',
      tagLevel: 'danger',
      meta: 'G̱andll K’in Gwaay.yaay — “Hotwater Island” · Springs from at least 26 vents, 32 to 77 °C · Visiting hours 8:30 am to 8:30 pm',
      status: {label:'Watchmen off-season',level:'caution',until:'2027-05-01'},
      details: {
        "lead": "G̱andll K’in Gwaay.yaay, “Hotwater Island”. Parks Canada says the springs seep from at least 26 small vents, at temperatures from 32 °C to 77 °C.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Hot pools",
                "text": "Parks Canada’s page says the hot pools experience is back. That page dates from 2023, so ask the Watchmen or Parks Canada whether the pools are open when you plan your trip."
              },
              {
                "title": "Bats",
                "text": "Visiting hours are 8:30 am to 8:30 pm to reduce disturbance to a colony of Keen’s long-eared bats."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Health",
                "text": "Long soaks can cause heat-related illness, which can be fatal. Parks Canada advises against use for pregnant women, toddlers and infants, and people with heart conditions. Older children should not stay in for more than five minutes at a time."
              },
              {
                "title": "Also avoid",
                "text": "Skip the pools with skin injuries or after alcohol or drugs, and remove contact lenses first."
              },
              {
                "title": "Camping",
                "text": "The island is closed to camping under the April 29, 2026 bulletin."
              },
              {
                "title": "Check in with the Watchmen",
                "text": "The Haida Gwaii Watchmen are on site from May to September. Call them on marine VHF channel 6 when you are within line of sight of the village, and wait for permission before you land. Parks Canada’s 2026 guide says no more than 12 people on shore at once, and visits end by 6 pm."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Now",
            "text": "Late November is outside the Watchmen season of May to September."
          },
          {
            "label": "To visit",
            "text": "Every visitor 17 or older completes the self-guided orientation and scores at least 80% on the quiz. Carry your booking receipt and orientation certificate, saved digitally, since there is no cell service."
          },
          {
            "label": "Booking",
            "text": "Reservations for 2027 open February 15, 2027 at 9 am PST. Until then call 1-877-559-8818, at least 5 business days ahead. Daily fee: adult $29.00, senior $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: Hotspring Island",
          "url": "https://parks.canada.ca/pn-np/bc/gwaiihaanas/culture/cultural-sites-culturels/cultural-sites-culturels-4"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Windy Bay',
      icon: '🪶',
      tag: 'Legacy Pole',
      tagLevel: 'safe',
      meta: 'Hlk’yah GaawGa — “Peregrine Falcon Bay” · Site of the 1985 logging protest · Legacy Pole raised in 2013',
      status: {label:'Watchmen off-season',level:'caution',until:'2027-05-01'},
      details: {
        "lead": "Hlk’yah GaawGa, “Peregrine Falcon Bay”, on Lyell Island. It was a site of the 1985 logging protest, and it is the home of the Legacy Pole.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Legacy Pole",
                "text": "The pole was raised in August 2013, the first monumental pole raised here in 130 years, for the 20th anniversary of the co-management of Gwaii Haanas, according to Parks Canada’s 2026 visitor guide."
              },
              {
                "title": "1985 protest",
                "text": "The site is remembered for the 1985 protest against logging on Lyell Island."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Check in with the Watchmen",
                "text": "The Haida Gwaii Watchmen are on site from May to September. Call them on marine VHF channel 6 when you are within line of sight of the village, and wait for permission before you land. Parks Canada’s 2026 guide says no more than 12 people on shore at once, and visits end by 6 pm."
              },
              {
                "title": "Respect",
                "text": "Treat cultural features and remains with respect, do not remove or disturb artifacts, and ask before you photograph people, their homes or cultural sites."
              },
              {
                "title": "Tides and cold",
                "text": "Tides vary by up to 24 feet (more than 7 m). Hypothermia is a real threat, and summer fog is common, so take a compass bearing of your destination."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Now",
            "text": "Late November is outside the Watchmen season of May to September."
          },
          {
            "label": "To visit",
            "text": "Every visitor 17 or older completes the self-guided orientation and scores at least 80% on the quiz. Carry your booking receipt and orientation certificate, saved digitally, since there is no cell service."
          },
          {
            "label": "Booking",
            "text": "Reservations for 2027 open February 15, 2027 at 9 am PST. Until then call 1-877-559-8818, at least 5 business days ahead. Daily fee: adult $29.00, senior $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: Hlk’yah GaawGa (Windy Bay)",
          "url": "https://parks.canada.ca/pn-np/bc/gwaiihaanas/culture/cultural-sites-culturels/cultural-sites-culturels-3"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'T’aanuu Llnagaay',
      icon: '🌿',
      tag: 'Ancestral Village',
      tagLevel: 'olive',
      meta: '“Eelgrass Town” on Tanu Island — once 25 to 40 longhouses · Remains left to return to the earth',
      status: {label:'Watchmen off-season',level:'caution',until:'2027-05-01'},
      details: {
        "lead": "T’aanuu Llnagaay, “Eelgrass Town”, on Tanu Island. Parks Canada’s 2026 guide lists 25 to 40 longhouses here, whose remains are left to return to the earth by decision of the hereditary chiefs.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Ancestral village",
                "text": "A Haida village where the remains of 25 to 40 longhouses can still be found."
              },
              {
                "title": "Left to the earth",
                "text": "The hereditary chiefs decided that what remains is left to return to the earth."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Check in with the Watchmen",
                "text": "The Haida Gwaii Watchmen are on site from May to September. Call them on marine VHF channel 6 when you are within line of sight of the village, and wait for permission before you land. Parks Canada’s 2026 guide says no more than 12 people on shore at once, and visits end by 6 pm."
              },
              {
                "title": "Respect",
                "text": "Treat cultural features and remains with respect, do not remove or disturb artifacts, and ask before you photograph people, their homes or cultural sites."
              },
              {
                "title": "Tides and cold",
                "text": "Tides vary by up to 24 feet (more than 7 m). Hypothermia is a real threat, and summer fog is common, so take a compass bearing of your destination."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Now",
            "text": "Late November is outside the Watchmen season of May to September."
          },
          {
            "label": "To visit",
            "text": "Every visitor 17 or older completes the self-guided orientation and scores at least 80% on the quiz. Carry your booking receipt and orientation certificate, saved digitally, since there is no cell service."
          },
          {
            "label": "Booking",
            "text": "Reservations for 2027 open February 15, 2027 at 9 am PST. Until then call 1-877-559-8818, at least 5 business days ahead. Daily fee: adult $29.00, senior $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: T’aanuu Llnagaay",
          "url": "https://parks.canada.ca/pn-np/bc/gwaiihaanas/culture/cultural-sites-culturels/cultural-sites-culturels-2"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'K’uuna Llnagaay',
      icon: '🏯',
      tag: 'Ancestral Village',
      tagLevel: 'blue',
      meta: '“On The Edge Town” (Skedans) on Louise Island — 26 to 30 longhouses · Over 50 monumental sculptures in the late 1800s',
      status: {label:'Watchmen off-season',level:'caution',until:'2027-05-01'},
      details: {
        "lead": "K’uuna Llnagaay, “On The Edge Town”, also known as Skedans, on Louise Island. Parks Canada’s 2026 guide lists 26 to 30 longhouses and says the village had more than 50 monumental sculptures in the late 1800s.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The village",
                "text": "The remains of 26 to 30 longhouses mark where this Haida village stood."
              },
              {
                "title": "Monumental poles",
                "text": "In the late 1800s the village had more than 50 monumental sculptures, according to Parks Canada’s 2026 guide."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Check in with the Watchmen",
                "text": "The Haida Gwaii Watchmen are on site from May to September. Call them on marine VHF channel 6 when you are within line of sight of the village, and wait for permission before you land. Parks Canada’s 2026 guide says no more than 12 people on shore at once, and visits end by 6 pm."
              },
              {
                "title": "Respect",
                "text": "Treat cultural features and remains with respect, do not remove or disturb artifacts, and ask before you photograph people, their homes or cultural sites."
              },
              {
                "title": "Tides and cold",
                "text": "Tides vary by up to 24 feet (more than 7 m). Hypothermia is a real threat, and summer fog is common, so take a compass bearing of your destination."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Now",
            "text": "Late November is outside the Watchmen season of May to September."
          },
          {
            "label": "To visit",
            "text": "Every visitor 17 or older completes the self-guided orientation and scores at least 80% on the quiz. Carry your booking receipt and orientation certificate, saved digitally, since there is no cell service."
          },
          {
            "label": "Booking",
            "text": "Reservations for 2027 open February 15, 2027 at 9 am PST. Until then call 1-877-559-8818, at least 5 business days ahead. Daily fee: adult $29.00, senior $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: K’uuna Llnagaay (Skedans)",
          "url": "https://parks.canada.ca/pn-np/bc/gwaiihaanas/culture/cultural-sites-culturels/cultural-sites-culturels-1"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Seabird Islands',
      icon: '🐦',
      tag: 'Wildlife',
      tagLevel: 'purple',
      meta: 'About half of the 1.5 million seabirds that breed around Haida Gwaii are in Gwaii Haanas · Breeding season mid-April to September',
      details: {
        "lead": "Parks Canada says about half of the 1.5 million seabirds that breed around Haida Gwaii are found in Gwaii Haanas.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Who nests here",
                "text": "Tufted puffins, common murres, auklets, murrelets, shearwaters, cormorants and gulls. Peregrine falcons nest here too, and they abandon nests if disturbed."
              },
              {
                "title": "Season",
                "text": "Seabird breeding runs from mid-April through September."
              },
              {
                "title": "Marine mammals",
                "text": "Orca, minke, grey and humpback whales, Steller sea lions and harbour seals live in the surrounding waters."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Keep away",
                "text": "Do not approach colonies. Avoid lights, campfires and noise near colonies, and do not anchor near them."
              },
              {
                "title": "Rodent-free boats",
                "text": "Keep your boat free of rodents so they do not reach the nesting islands."
              },
              {
                "title": "Whales and seals",
                "text": "Parks Canada says to stay at least 300 m from any whale, stop if you are within 100 m of one, and keep 100 m from seals and sea lions. Limit viewing to 30 minutes."
              },
              {
                "title": "No drones",
                "text": "Landing, taking off or flying a drone is prohibited at any location without written permission."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Haul-outs",
            "text": "Be quiet near sea lion and seal haul-outs, especially during breeding and pupping, generally May to July."
          },
          {
            "label": "Landing",
            "text": "Some islands are closed to access. Check the Activity Restrictions and Area Closures bulletin."
          }
        ],
        "link": {
          "label": "Parks Canada: birds of Gwaii Haanas",
          "url": "https://parks.canada.ca/pn-np/bc/gwaiihaanas/activ/oiseaux-birds"
        },
        "checked": "November 2026"
      },
    },
  ],

  wildlifeWarning:
    'Stay at least 100 m from all marine mammals and 200 m from killer whales. Don’t disturb seabirds, especially from February to September, and keep your boat free of rats. Haida Gwaii black bears live here — store food properly. Gwaii Haanas is a no-drone zone.',
  wildlife: [
    { name: 'Haida Gwaii Black Bear', level: 'danger', chance: '★★★☆☆ Shorelines and streams' },
    { name: 'Seabirds', level: 'safe', chance: '★★★★★ Colonies on outer islands' },
    { name: 'Orca', level: 'caution', chance: '★★☆☆☆ Keep 200 m away' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'June — August',
      level: 'safe',
      text: 'Peak season. Haida Gwaii Watchmen welcome visitors at the village sites, and tour operators run full trips — book early, they fill fast.',
      rating: 5,
      note: 'Best time',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September — October',
      level: 'danger',
      text: 'Watchmen stay at the sites until September. Storms build quickly over open water, and trips become weather-dependent.',
      rating: 2,
      note: 'Watch the weather',
    },
    {
      icon: '🌧️',
      name: 'Winter',
      months: 'November — March',
      level: 'caution',
      text: 'Stormy seas and short days. Watchmen are not at the sites, and travel is for very experienced mariners only.',
      rating: 1,
      note: 'Not recommended',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'April — May',
      level: 'olive',
      text: 'Watchmen return in May. Seabird breeding season is under way — keep well away from colonies.',
      rating: 3,
      note: 'Seabird season',
    },
  ],

  trailsTag: 'Watchmen Sites',
  trailsTitle: { lead: 'Visit The Haida', highlight: 'Watchmen Sites' },
  trailsNote: {
    title: 'No Formal Trails — Radio Ahead',
    text: 'Parks Canada says Gwaii Haanas has no established hiking trails: visits are walks on short paths at the Haida village sites, or unmarked travel. Haida Gwaii Watchmen live at these sites from May to September. Call them on marine VHF channel 6 before you arrive and ask permission to land. No more than 12 people ashore at a time; visits end by 6 pm, last arrival by 4 pm. No camping at Watchmen sites.',
  },
  trailsUrl: 'https://parks.canada.ca/pn-np/bc/gwaiihaanas/visit',
  trailsLinkLabel: 'Plan With Parks Canada',
  trails: [
    {
      "name": "SG̱ang Gwaay",
      "length": "Anthony Island",
      "time": "UNESCO World Heritage Site",
      "area": "Exposed southwest coast",
      "difficulty": "Boat Access",
      "level": "gold",
      "status": {
        "label": "Watchmen off-season",
        "level": "caution",
        "until": "2027-05-01"
      },
      "details": {
        "lead": "SG̱ang Gwaay (Anthony Island) is a UNESCO World Heritage Site village in the exposed southwest corner of Gwaii Haanas. You walk its paths among standing memorial and mortuary poles.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Village paths",
                "text": "Parks Canada points visitors to the site map for access and trail information. It asks you to stay on the paths, remembering you are walking among these spirits."
              },
              {
                "title": "Heritage",
                "text": "The village has been a National Historic Site and World Heritage Site since 1981."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Landing",
                "text": "Boats and kayaks are not permitted in the bay in front of the village. Check in with the Watchmen at the cabin before going on to the site."
              },
              {
                "title": "No camping",
                "text": "The island is closed to camping under the April 29, 2026 bulletin."
              },
              {
                "title": "Radio the Watchmen",
                "text": "The Watchmen are on site from May to September. Call them on marine VHF channel 6 when you are within line of sight, and ask permission before you land. Parks Canada’s 2026 guide says no more than 12 people ashore at once, and visits end by 6 pm."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Now",
            "text": "Late November is outside the Watchmen season of May to September."
          },
          {
            "label": "To visit",
            "text": "Every visitor 17 or older completes the self-guided orientation and scores at least 80% on the quiz. Carry your booking receipt and orientation certificate, saved digitally."
          },
          {
            "label": "Booking",
            "text": "Reservations for 2027 open February 15, 2027 at 9 am PST. Until then call 1-877-559-8818. Daily fee: adult $29.00, senior $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: SG̱ang Gwaay",
          "url": "https://parks.canada.ca/pn-np/bc/gwaiihaanas/culture/cultural-sites-culturels/cultural-sites-culturels-5"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Gandll K’in Gwaay.yaay",
      "length": "Hotspring Island",
      "time": "Thermal springs",
      "area": "Central Gwaii Haanas",
      "difficulty": "Boat Access",
      "level": "danger",
      "status": {
        "label": "Watchmen off-season",
        "level": "caution",
        "until": "2027-05-01"
      },
      "details": {
        "lead": "G̱andll K’in Gwaay.yaay, “Hotwater Island”, is for soaking rather than walking. Parks Canada lists no trails here.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The springs",
                "text": "The springs seep from at least 26 small vents, at temperatures from 32 °C to 77 °C."
              },
              {
                "title": "Hot pools",
                "text": "Parks Canada’s page says the hot pools experience is back, but it dates from 2023. Ask the Watchmen or Parks Canada whether the pools are open."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Hours",
                "text": "Visiting hours are 8:30 am to 8:30 pm, to reduce disturbance to a colony of Keen’s long-eared bats."
              },
              {
                "title": "Health",
                "text": "Long soaks can cause heat-related illness. Parks Canada advises against use for pregnant women, toddlers and infants, and people with heart conditions."
              },
              {
                "title": "No camping",
                "text": "The island is closed to camping under the April 29, 2026 bulletin."
              },
              {
                "title": "Radio the Watchmen",
                "text": "The Watchmen are on site from May to September. Call them on marine VHF channel 6 when you are within line of sight, and ask permission before you land. Parks Canada’s 2026 guide says no more than 12 people ashore at once, and visits end by 6 pm."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Now",
            "text": "Late November is outside the Watchmen season of May to September."
          },
          {
            "label": "To visit",
            "text": "Every visitor 17 or older completes the self-guided orientation and scores at least 80% on the quiz. Carry your booking receipt and orientation certificate, saved digitally."
          },
          {
            "label": "Booking",
            "text": "Reservations for 2027 open February 15, 2027 at 9 am PST. Until then call 1-877-559-8818. Daily fee: adult $29.00, senior $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: Hotspring Island",
          "url": "https://parks.canada.ca/pn-np/bc/gwaiihaanas/culture/cultural-sites-culturels/cultural-sites-culturels-4"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Hlk’yah GaawGa",
      "length": "Windy Bay",
      "time": "Legacy Pole",
      "area": "Lyell Island",
      "difficulty": "Boat Access",
      "level": "safe",
      "status": {
        "label": "Watchmen off-season",
        "level": "caution",
        "until": "2027-05-01"
      },
      "details": {
        "lead": "The one named trail in Gwaii Haanas. Parks Canada says a trail at Hlk’yah GaawGa runs along Windy Bay Creek and winds through old-growth western hemlock, red cedar and Sitka spruce.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Old growth",
                "text": "This is the last intact watershed on Lyell Island. Parks Canada gives no distance or time for the trail."
              },
              {
                "title": "With a Watchman",
                "text": "If requested, the Watchmen will accompany visitors to the giant Sitka spruce, estimated at 800 to 900 years old, and past several culturally modified trees."
              },
              {
                "title": "Legacy Pole",
                "text": "The pole raised in 2013 stands at this site."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Radio the Watchmen",
                "text": "The Watchmen are on site from May to September. Call them on marine VHF channel 6 when you are within line of sight, and ask permission before you land. Parks Canada’s 2026 guide says no more than 12 people ashore at once, and visits end by 6 pm."
              },
              {
                "title": "Respect",
                "text": "Treat cultural features with respect, and ask before you photograph people, their homes or cultural sites."
              },
              {
                "title": "Tides and cold",
                "text": "Tides vary by up to 24 feet (more than 7 m), and hypothermia is a real threat. Parks Canada names Windy Bay among the exposed kayak crossings."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Now",
            "text": "Late November is outside the Watchmen season of May to September."
          },
          {
            "label": "To visit",
            "text": "Every visitor 17 or older completes the self-guided orientation and scores at least 80% on the quiz. Carry your booking receipt and orientation certificate, saved digitally."
          },
          {
            "label": "Booking",
            "text": "Reservations for 2027 open February 15, 2027 at 9 am PST. Until then call 1-877-559-8818. Daily fee: adult $29.00, senior $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: Hlk’yah GaawGa (Windy Bay)",
          "url": "https://parks.canada.ca/pn-np/bc/gwaiihaanas/culture/cultural-sites-culturels/cultural-sites-culturels-3"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "T’aanuu Llnagaay",
      "length": "Tanu Island",
      "time": "Ancestral village",
      "area": "Eastern Tanu Island",
      "difficulty": "Boat Access",
      "level": "olive",
      "status": {
        "label": "Watchmen off-season",
        "level": "caution",
        "until": "2027-05-01"
      },
      "details": {
        "lead": "T’aanuu Llnagaay, “Eelgrass Town”, on Tanu Island. Parks Canada’s 2026 guide lists 25 to 40 longhouses here, and says the hereditary chiefs decided that what remains is left to return to the earth.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Walking the village",
                "text": "Parks Canada’s photos show trails and a house post at the site. The text describes house depressions and fallen posts, with no distances."
              },
              {
                "title": "Rules still apply",
                "text": "The site is outside the park reserve boundaries but within the Haida Heritage Site, so all fees, orientation requirements and restrictions apply."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Radio the Watchmen",
                "text": "The Watchmen are on site from May to September. Call them on marine VHF channel 6 when you are within line of sight, and ask permission before you land. Parks Canada’s 2026 guide says no more than 12 people ashore at once, and visits end by 6 pm."
              },
              {
                "title": "Respect",
                "text": "Do not remove or disturb artifacts or remains."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Now",
            "text": "Late November is outside the Watchmen season of May to September."
          },
          {
            "label": "To visit",
            "text": "Every visitor 17 or older completes the self-guided orientation and scores at least 80% on the quiz. Carry your booking receipt and orientation certificate, saved digitally."
          },
          {
            "label": "Booking",
            "text": "Reservations for 2027 open February 15, 2027 at 9 am PST. Until then call 1-877-559-8818. Daily fee: adult $29.00, senior $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: T’aanuu Llnagaay",
          "url": "https://parks.canada.ca/pn-np/bc/gwaiihaanas/culture/cultural-sites-culturels/cultural-sites-culturels-2"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "K’uuna Llnagaay",
      "length": "Skedans",
      "time": "Ancestral village",
      "area": "Northeast Louise Island",
      "difficulty": "Boat Access",
      "level": "blue",
      "status": {
        "label": "Watchmen off-season",
        "level": "caution",
        "until": "2027-05-01"
      },
      "details": {
        "lead": "K’uuna Llnagaay, “On The Edge Town”, also known as Skedans, on Louise Island. Parks Canada’s 2026 guide lists 26 to 30 longhouses and more than 50 monumental sculptures in the late 1800s.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The village",
                "text": "The remains of 26 to 30 longhouses mark where this Haida village stood."
              },
              {
                "title": "Rules still apply",
                "text": "The site is outside the park reserve boundaries but within the Haida Heritage Site, so all fees, orientation requirements and restrictions apply."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Radio the Watchmen",
                "text": "The Watchmen are on site from May to September. Call them on marine VHF channel 6 when you are within line of sight, and ask permission before you land. Parks Canada’s 2026 guide says no more than 12 people ashore at once, and visits end by 6 pm."
              },
              {
                "title": "Respect",
                "text": "Do not remove or disturb artifacts or remains."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Now",
            "text": "Late November is outside the Watchmen season of May to September."
          },
          {
            "label": "To visit",
            "text": "Every visitor 17 or older completes the self-guided orientation and scores at least 80% on the quiz. Carry your booking receipt and orientation certificate, saved digitally."
          },
          {
            "label": "Booking",
            "text": "Reservations for 2027 open February 15, 2027 at 9 am PST. Until then call 1-877-559-8818. Daily fee: adult $29.00, senior $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: K’uuna Llnagaay (Skedans)",
          "url": "https://parks.canada.ca/pn-np/bc/gwaiihaanas/culture/cultural-sites-culturels/cultural-sites-culturels-1"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Mount Yatza",
      "length": "719 m summit",
      "time": "No marked route",
      "area": "San Christoval Range, Moresby Island",
      "difficulty": "Unmarked",
      "level": "danger",
      "details": {
        "lead": "Parks Canada says Gwaii Haanas has no established hiking trails. Mount Yatza (719 m) is the highest point in the San Christoval Range, the mountains that run like a spine through Moresby Island.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The range",
                "text": "Parks Canada describes the San Christoval Range as the spine of Moresby Island, with Yatza at 719 m the highest point."
              },
              {
                "title": "Shorelines",
                "text": "Parks Canada also says that just wandering the rocky shorelines or sandy beaches can fill the day with wonder."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Be prepared",
                "text": "Bring a topographic map, compass, VHF marine radio or satellite phone, proper footwear, rain gear and a survival kit. Tell someone your schedule and destination."
              },
              {
                "title": "Alpine",
                "text": "Conditions in the alpine region are often rugged and slippery. Camp below the tree line to protect the alpine vegetation, and pack out all garbage."
              },
              {
                "title": "Camping rules",
                "text": "There are no formal campsites. The maximum group size is 12 people on shore at one time, campfires stay below the high tide line, and some areas are closed to camping."
              },
              {
                "title": "No phones",
                "text": "There is no cell service in Gwaii Haanas. Carry a marine VHF radio or satellite phone. Coast Guard is on VHF channel 16, and Parks Canada’s satellite line is 1-780-852-3100."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Route",
            "text": "There is no marked or maintained route, so this is for experienced backcountry travellers only."
          },
          {
            "label": "To visit",
            "text": "Every visitor 17 or older completes the self-guided orientation and scores at least 80% on the quiz. Carry your booking receipt and orientation certificate, saved digitally."
          },
          {
            "label": "Booking",
            "text": "Reservations for 2027 open February 15, 2027 at 9 am PST. Until then call 1-877-559-8818. Daily fee: adult $29.00, senior $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking in Gwaii Haanas",
          "url": "https://parks.canada.ca/pn-np/bc/gwaiihaanas/activ/randonnee-hiking"
        },
        "checked": "November 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '✈️',
      title: 'By Plane',
      text: 'Fly to Haida Gwaii (Sandspit or Masset airports). Gwaii Haanas lies on the southern half of the islands, about 100 km off BC’s north coast.',
      time: 'Then a boat or floatplane trip',
    },
    {
      icon: '⛴️',
      title: 'By Ferry',
      text: 'BC Ferries sails between Prince Rupert and Haida Gwaii. From there, most visitors join a licensed tour operator; independent boaters and kayakers launch from Moresby Camp.',
      time: 'Kayak to the northern border: ~2 days',
    },
    {
      icon: '🛶',
      title: 'Tour Or Self-Guided',
      text: 'There are no roads. Go with a licensed operator, or travel independently with your own boat or kayak — only with strong remote marine skills.',
      time: 'Reservation + orientation required',
    },
  ],

  entryPass: {
    title: 'Reservation & Orientation Required',
    text: 'Independent visitors must reserve and complete the Gwaii Haanas visitor orientation before entering. Everyone 17 and older must pass the orientation quiz (80%).',
    buyText: 'Carry your booking receipt and orientation certificate — there is no cell service in Gwaii Haanas.',
    url: 'https://reservation.pc.gc.ca',
  },

  stay: [
    {
      icon: '🛥️',
      title: 'Guided Tours',
      text: 'Most visitors go with a licensed tour operator — by boat, kayak, or sailing vessel. Trips fill early, so book well ahead.',
      links: [{ label: 'Parks Canada', url: 'https://parks.canada.ca/pn-np/bc/gwaiihaanas/visit', level: 'safe' }],
    },
    {
      icon: '🏕️',
      title: 'Wilderness Camping',
      text: 'Independent visitors camp in the wilderness. Groups stay small (no more than 12 ashore), out of sight and sound of others, and pack out everything. No camping at Watchmen sites.',
      links: [{ label: 'Reservations', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '🏘️',
      title: 'Haida Gwaii Communities',
      text: 'Stay in Skidegate, Daajing Giids, Sandspit, or Masset before and after your trip — and visit the Haida Heritage Centre in Skidegate.',
      links: [{ label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Haida+Gwaii', level: 'blue' }],
    },
  ],

  practical: [
    {
      icon: '📻',
      title: 'Emergency',
      lines: ['Coast Guard: VHF channel 16', 'Parks Canada Dispatch (sat phone):', '780-852-3100'],
    },
    {
      icon: 'ℹ️',
      title: 'Gwaii Haanas Office',
      lines: ['Haida Heritage Centre, Skidegate', '250-559-8818', '1-877-559-8818'],
    },
    {
      icon: '📶',
      title: 'No Cell Service',
      text: 'Carry a marine VHF radio — and ideally a satellite phone or personal locator beacon.',
    },
    {
      icon: '🌊',
      title: 'Tides Up To 7.5 m',
      text: 'Big tides and fast weather changes. Check the marine forecast several times a day.',
    },
    {
      icon: '🐚',
      title: 'No Shellfish Harvest',
      text: 'Collecting clams, scallops, cockles, and other bivalves is not allowed in Gwaii Haanas.',
    },
    {
      icon: '🚁',
      title: 'No Drones',
      text: 'Gwaii Haanas is a no-drone zone.',
    },
  ],

  gallery: [],
};

export default GWAII_HAANAS;
