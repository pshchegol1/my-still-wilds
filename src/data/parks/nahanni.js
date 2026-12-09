// Nahanni National Park Reserve — данные страницы /park/nahanni
//
// Фото: снимок от пользователя (/nt/parks/nahanni.jpg) — широкий невысокий
// водопад с бирюзовой водой и наклонными слоями скал. ВНИМАНИЕ: очень похож на
// Bow Falls в Банфе (Альберта), а не на Virginia Falls (узкий отвесный водопад
// 90 м со скалой посередине). Не подтверждено — сказано пользователю.
// Галереи нет.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, Nahanni (главная): Cirque of the Unclimbables — гранитные
//   шпили над альпийским лугом; Virginia Falls (Náįlįcho) на South Nahanni
//   River — падение вдвое выше Ниагары; ~30,000 км²; объект ЮНЕСКО; дене и
//   их предки пользуются этими землями до 10,000 лет; Dehcho First Nations
//   приветствуют гостей в Nahʔą Dehé; ночёвки требуют бронирования поездки;
//   дневные полёты (Nahanni day flight); сплав — в топ-20 приключений
//   National Geographic; Little Nahanni и Flat River для опытных; походы в
//   Ragged Range; дроны запрещены (до $25,000); офис Fort Simpson
//   867-695-6558, 10005 100 Street, PO Box 348, Fort Simpson NT X0E 0N0;
//   офис Nahanni Butte 867-695-6748; nahanni.info@pc.gc.ca.
// - Wikipedia: регион Дехчо, ~500 км к западу от Йеллоунайфа; резерват с
//   1972 (на карточках было 1976 → исправлено на 1972); 30,050 км² после
//   расширения 2009; ЮНЕСКО в 1978 — среди первых природных объектов
//   мира; South Nahanni — Canadian Heritage River с 1987; четыре каньона со
//   стенами до ~1,000 м; Virginia Falls ~90 м, скала Mason's Rock в
//   центре; Rabbitkettle — крупнейшие туфовые холмы Канады (North Mound
//   27 м), только с сотрудником парка и босиком; гризли, лесные карибу,
//   бараны Далла, ~42 вида млекопитающих, ~180 птиц; легенды Headless
//   Valley; совместное управление — Naha Dehe Consensus Team (с 2000);
//   доступ только гидросамолётом или вертолётом, обычно из Fort Simpson;
//   1,104 посетителя в 2022-23.
// - НЕ использовано: «единственное место гнездования журавля» (ошибка в
//   Wikipedia — они гнездятся в Wood Buffalo), длина реки, цены.

const IMAGE = '/nt/parks/nahanni.jpg';

export const NAHANNI = {
  slug: 'nahanni',
  name: 'Nahanni National Park Reserve',
  shortName: 'Nahanni',
  province: 'Northwest Territories',
  tag: 'UNESCO World Heritage · Est. 1972',
  heroImage: IMAGE,
  heroCaption: 'Nahanni National Park Reserve · NT',
  description:
    'The South Nahanni River cuts through deep canyons and plunges over Virginia Falls — twice the height of Niagara. Among the first natural sites on the UNESCO World Heritage List, this Dehcho wilderness is reached only by floatplane or helicopter.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1972' },
    { label: 'Area', value: '30,050 km²' },
    { label: 'Rating', value: '4.8 ★' },
    { label: 'Virginia Falls', value: '~90 m Drop' },
    { label: 'UNESCO', value: 'Since 1978' },
    { label: 'Access', value: 'Floatplane Only' },
  ],

  badges: ['Virginia Falls', 'River Canyons', 'UNESCO Site'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 2 },
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 1 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 1 },
  ],

  spotlight: {
    tag: 'Nahʔą Dehé',
    emoji: '🌊',
    title: 'A River Through Four Canyons',
    text: 'The South Nahanni River winds through four great canyons with walls up to about 1,000 m high. At Virginia Falls — Náįlįcho in Dene — the river drops about 90 m around a central rock spire. Dene people and their ancestors have used this land for up to 10,000 years, and the park is managed together with the Dehcho First Nations. In 1978 it became one of the first natural sites on the UNESCO World Heritage List.',
    stats: [
      { value: '~90 m', label: 'Virginia Falls drop', level: 'blue' },
      { value: '4', label: 'River canyons', level: 'danger' },
      { value: '1978', label: 'UNESCO World Heritage', level: 'gold' },
      { value: '~10,000', label: 'Years of Dene presence', level: 'purple' },
    ],
  },

  attractions: [
    {
      name: 'Virginia Falls (Náįlįcho)',
      icon: '💧',
      tag: 'Iconic',
      tagLevel: 'gold',
      meta: '92 m vertical drop, twice the height of Niagara · Day flights land here · Camping limited to two nights',
      details: {
        "lead": "Parks Canada says the South Nahanni River surges over a drop twice the height of Niagara Falls, a vertical drop of 92 m. The falls are divided by a central rock stack that has resisted erosion as they migrated upstream.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "92 m drop",
                "text": "The river picks up speed and plunges over a vertical drop of 92 m."
              },
              {
                "title": "Central rock stack",
                "text": "A rock stack divides the falls. Parks Canada gives no height for it and does not use the name “Mason’s Rock”."
              },
              {
                "title": "Day flights",
                "text": "Virginia Falls and Glacier Lake are the only day-use landing sites in the park, with chartered floatplanes from Fort Simpson."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Camping limit",
                "text": "A maximum of two nights at Náįlįcho (Virginia Falls), with limited space and park staff present through peak season."
              },
              {
                "title": "Daily cap",
                "text": "Only 24 people (12 private users and 12 commercial users) may arrive each day."
              },
              {
                "title": "Portage",
                "text": "The portage trail is in a confined location that is steep and narrow."
              },
              {
                "title": "Bear country",
                "text": "Use the food caches provided for all food and garbage, even if you are away for a few hours. Parks Canada closes areas, most often Rabbitkettle Lake, when grizzly bears are known to be present. It gives no safe distance in metres."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no flightseeing prices or durations, and no season dates for day flights. The page on the activities list links a “Nahanni day flight experience”, which was not read."
          },
          {
            "label": "Getting there",
            "text": "There are no public roads in the park. The vast majority of visitors fly by chartered floatplane from Fort Simpson, Yellowknife, Muncho Lake (BC) or Watson Lake (YT), and operators must hold a National Park business licence. Booking a flight does not replace the trip reservation. Day visitors can only land at Virginia Falls and Glacier Lake."
          },
          {
            "label": "Reservations",
            "text": "A trip reservation and registration are required for all overnight trips, with a maximum group of 12, and reservations are first come, first served. Peak visitation is July 1 to August 15. Register within 24 hours of entering by phone, email or in person. Cancel before March 31 and 50% is refundable."
          },
          {
            "label": "Rules",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000. Open fires for cooking or heat are not permitted, and fire boxes are mandatory. All garbage must be packed out, and you may not feed or touch wildlife or enter a cave."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion or camping: $37.00 daily or $259.00 annual per person (fee page dated June 2025, no effective date). Parks Canada also says every day-use, overnight and multi-day visitor pays a park-user fee, whose amount is not stated. One page says it is paid on arrival at Virginia Falls and another says it must be paid before a reservation is confirmed."
          },
          {
            "label": "Office hours",
            "text": "Fort Simpson in winter (September 1 to June 30): Monday to Friday, 8:30 am to 12 noon and 1 pm to 5 pm, closed December 21 to January 1. In summer (July 1 to August 31) it is open daily. The Nahanni Butte office is closed October 1 to June 30."
          },
          {
            "label": "Contact",
            "text": "Fort Simpson office 867-695-6558, 10005 100 Street, PO Box 348, Fort Simpson NT X0E 0N0; Nahanni Butte office 867-695-6603; nahanni.info@pc.gc.ca. Nahanni Duty Officer for wildfire or suspicious smoke: 867-695-6572."
          }
        ],
        "link": {
          "label": "Parks Canada: geology (Virginia Falls)",
          "url": "https://parks.canada.ca/pn-np/nt/nahanni/nature/geologie-geology"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'South Nahanni River',
      icon: '🛶',
      tag: 'Paddling',
      tagLevel: 'blue',
      meta: 'Class II–III rapids · June to September · National Geographic Top 20 Tourism Adventure · Heritage River since 1987',
      status: {label:'Paddling season over',level:'caution',until:'2027-06-01'},
      details: {
        "lead": "Parks Canada says National Geographic ranks the Nahʔą Dehé trip among its Top 20 Tourism Adventures in the World. The river enters a series of Class II and III rapids, depending on water levels.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Named rapids",
                "text": "Canyon Rapids, Figure Eight Rapid at Hell’s Gate, Wrigley Whirlpool, George’s Riffle and Lafferty’s Riffle."
              },
              {
                "title": "World Heritage",
                "text": "In 1978 the park became the first site in the world granted UNESCO World Heritage status. In 1987 its section of the South Nahanni was proclaimed a Canadian Heritage River."
              },
              {
                "title": "Trip lengths",
                "text": "From Virginia Falls about 7 to 10 days, from Rabbitkettle Lake 10 to 14, from Island Lakes 14 to 18, from The Mooseponds 21 and from Divide Lake 21 to 24."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Outfitters",
                "text": "Black Feather, Canoe North Adventures, Jackpine Paddle and Nahanni River Adventures / Canadian River Expeditions (1-800-297-6927) are licensed. Contact them directly for trip details."
              },
              {
                "title": "Flash floods",
                "text": "Never hike alone, carry a rope or throw bag and do not camp where flash floods are possible. Expect 8 to 12 flood events in the spring melt, and August is typically the most stable month."
              },
              {
                "title": "Cold water",
                "text": "Summer water is 5 to 10 °C, so hypothermia is a significant risk if you capsize."
              },
              {
                "title": "Little Nahanni and Flat River",
                "text": "These have Class IV and V rapids and are for expert paddlers only."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "Parks Canada gives June to September, and says to monitor the season’s water levels and weather forecast. The badge date of June 1, 2027 is an estimate based on that window."
          },
          {
            "label": "Not found",
            "text": "The pages read here give no river length. This site said “ranked among the world’s top adventures”, which matches the Top 20 wording."
          },
          {
            "label": "Flood warnings",
            "text": "Parks Canada names Clearwater Creek, about 11 km downstream of Virginia Falls, as an area of extreme flash flood potential. A dam failure in July 1997 raised the water in Deadmen Valley by more than 4 m overnight."
          },
          {
            "label": "Reservations",
            "text": "A trip reservation and registration are required for all overnight trips, with a maximum group of 12, and reservations are first come, first served. Peak visitation is July 1 to August 15. Register within 24 hours of entering by phone, email or in person. Cancel before March 31 and 50% is refundable."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion or camping: $37.00 daily or $259.00 annual per person (fee page dated June 2025, no effective date). Parks Canada also says every day-use, overnight and multi-day visitor pays a park-user fee, whose amount is not stated. One page says it is paid on arrival at Virginia Falls and another says it must be paid before a reservation is confirmed."
          },
          {
            "label": "Office hours",
            "text": "Fort Simpson in winter (September 1 to June 30): Monday to Friday, 8:30 am to 12 noon and 1 pm to 5 pm, closed December 21 to January 1. In summer (July 1 to August 31) it is open daily. The Nahanni Butte office is closed October 1 to June 30."
          },
          {
            "label": "Contact",
            "text": "Fort Simpson office 867-695-6558, 10005 100 Street, PO Box 348, Fort Simpson NT X0E 0N0; Nahanni Butte office 867-695-6603; nahanni.info@pc.gc.ca. Nahanni Duty Officer for wildfire or suspicious smoke: 867-695-6572."
          }
        ],
        "link": {
          "label": "Parks Canada: paddling",
          "url": "https://parks.canada.ca/pn-np/nt/nahanni/activ/pagayer-paddle"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Cirque Of The Unclimbables',
      icon: '🧗',
      tag: 'Alpine',
      tagLevel: 'danger',
      meta: 'Granite spires in the Ragged Range · Floatplane to Glacier Lake, then 6 km to Fairy Meadows · Extremely strenuous',
      details: {
        "lead": "Parks Canada: the Cirque of the Unclimbables’ granite spires rise out of the lush alpine meadow. Experienced climbers from across the world travel to the Ragged Range to ascend its granite routes.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Named towers",
                "text": "Lotus Flower Tower, Huey Spire, Bustle Tower and Terrace Tower, with eighteen pitches of world-class big wall trad climbing."
              },
              {
                "title": "Neighbours",
                "text": "The Vampire Peaks lie about 25 km northwest, and Mount Nirvana, the highest peak in the Northwest Territories, about 25 km south."
              },
              {
                "title": "Fairy Meadows",
                "text": "The base camp has a pit toilet and a stream for water filtering, and Glacier Lake has food caches."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Getting there",
                "text": "Fly a floatplane through a licensed operator to Glacier Lake, a designated landing spot, then walk a strenuous 6 km into Fairy Meadows. Helicopter access to the Cirque is discouraged."
              },
              {
                "title": "Route finding",
                "text": "The Cirque hike and climb is extremely strenuous and a route-finding trail not maintained by Parks Canada."
              },
              {
                "title": "Best months",
                "text": "Most climbers plan trips in July or August, and snow can fall any month of the year."
              },
              {
                "title": "Bear country",
                "text": "Use the food caches provided for all food and garbage, even if you are away for a few hours. Parks Canada closes areas, most often Rabbitkettle Lake, when grizzly bears are known to be present. It gives no safe distance in metres."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no grade ratings or return-trip times. Other landing sites need a landing permit requested at least 90 days before the trip."
          },
          {
            "label": "Getting there",
            "text": "There are no public roads in the park. The vast majority of visitors fly by chartered floatplane from Fort Simpson, Yellowknife, Muncho Lake (BC) or Watson Lake (YT), and operators must hold a National Park business licence. Booking a flight does not replace the trip reservation. Day visitors can only land at Virginia Falls and Glacier Lake."
          },
          {
            "label": "Reservations",
            "text": "A trip reservation and registration are required for all overnight trips, with a maximum group of 12, and reservations are first come, first served. Peak visitation is July 1 to August 15. Register within 24 hours of entering by phone, email or in person. Cancel before March 31 and 50% is refundable."
          },
          {
            "label": "Rules",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000. Open fires for cooking or heat are not permitted, and fire boxes are mandatory. All garbage must be packed out, and you may not feed or touch wildlife or enter a cave."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion or camping: $37.00 daily or $259.00 annual per person (fee page dated June 2025, no effective date). Parks Canada also says every day-use, overnight and multi-day visitor pays a park-user fee, whose amount is not stated. One page says it is paid on arrival at Virginia Falls and another says it must be paid before a reservation is confirmed."
          },
          {
            "label": "Office hours",
            "text": "Fort Simpson in winter (September 1 to June 30): Monday to Friday, 8:30 am to 12 noon and 1 pm to 5 pm, closed December 21 to January 1. In summer (July 1 to August 31) it is open daily. The Nahanni Butte office is closed October 1 to June 30."
          },
          {
            "label": "Contact",
            "text": "Fort Simpson office 867-695-6558, 10005 100 Street, PO Box 348, Fort Simpson NT X0E 0N0; Nahanni Butte office 867-695-6603; nahanni.info@pc.gc.ca. Nahanni Duty Officer for wildfire or suspicious smoke: 867-695-6572."
          }
        ],
        "link": {
          "label": "Parks Canada: climbing",
          "url": "https://parks.canada.ca/pn-np/nt/nahanni/activ/escalade-climbing"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Rabbitkettle Tufa Mounds',
      icon: '♨️',
      tag: 'Rare Geology',
      tagLevel: 'olive',
      meta: 'Canada’s largest tufa mound · 30 m high · Guided hikes with park staff only',
      details: {
        "lead": "Parks Canada: the Rabbitkettle tufa mound is the largest in Canada and a key point of interest in Nahanni. The tufa mounds are very fragile and are accessible only through guided hikes with park staff.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "North Mound",
                "text": "Believed to be 10,000 years old, 30 m high and 60 m wide."
              },
              {
                "title": "Warm spring",
                "text": "The water keeps a temperature of 20 °C year-round."
              },
              {
                "title": "The Kettle",
                "text": "Also known as Gahnįhthah, or “kettle”. It was said that as long as the kettle overflowed it was a sign of good luck, and an empty kettle meant bad luck."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Guided only",
                "text": "You can visit the mounds only on a guided hike with park staff."
              },
              {
                "title": "Bear closures",
                "text": "When grizzly bears are in the area, Rabbitkettle Lake closes and visitors may miss the interpretive hike to the mounds."
              },
              {
                "title": "Paddling start",
                "text": "Rabbitkettle Lake is a river trip start point, 10 to 14 days to the end."
              },
              {
                "title": "Bear country",
                "text": "Use the food caches provided for all food and garbage, even if you are away for a few hours. Parks Canada closes areas, most often Rabbitkettle Lake, when grizzly bears are known to be present. It gives no safe distance in metres."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "This site said the mound is 27 m high and that you visit barefoot. Parks Canada gives 30 m and says nothing about going barefoot, so the card follows its wording. A rules page lists the Rabbitkettle Hotsprings Tufa Mounds as a Zone 1 Special Preservation Area, closed to visitors unless permitted or accompanied by staff, but a second review of the nature pages could not find that wording."
          },
          {
            "label": "Not found",
            "text": "No guided-hike schedule, fee or group-size limit for the hike is stated."
          },
          {
            "label": "Getting there",
            "text": "There are no public roads in the park. The vast majority of visitors fly by chartered floatplane from Fort Simpson, Yellowknife, Muncho Lake (BC) or Watson Lake (YT), and operators must hold a National Park business licence. Booking a flight does not replace the trip reservation. Day visitors can only land at Virginia Falls and Glacier Lake."
          },
          {
            "label": "Reservations",
            "text": "A trip reservation and registration are required for all overnight trips, with a maximum group of 12, and reservations are first come, first served. Peak visitation is July 1 to August 15. Register within 24 hours of entering by phone, email or in person. Cancel before March 31 and 50% is refundable."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion or camping: $37.00 daily or $259.00 annual per person (fee page dated June 2025, no effective date). Parks Canada also says every day-use, overnight and multi-day visitor pays a park-user fee, whose amount is not stated. One page says it is paid on arrival at Virginia Falls and another says it must be paid before a reservation is confirmed."
          },
          {
            "label": "Office hours",
            "text": "Fort Simpson in winter (September 1 to June 30): Monday to Friday, 8:30 am to 12 noon and 1 pm to 5 pm, closed December 21 to January 1. In summer (July 1 to August 31) it is open daily. The Nahanni Butte office is closed October 1 to June 30."
          },
          {
            "label": "Contact",
            "text": "Fort Simpson office 867-695-6558, 10005 100 Street, PO Box 348, Fort Simpson NT X0E 0N0; Nahanni Butte office 867-695-6603; nahanni.info@pc.gc.ca. Nahanni Duty Officer for wildfire or suspicious smoke: 867-695-6572."
          }
        ],
        "link": {
          "label": "Parks Canada: geology (Rabbitkettle)",
          "url": "https://parks.canada.ca/pn-np/nt/nahanni/nature/geologie-geology"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'The Four Canyons',
      icon: '🏞️',
      tag: 'Canyons',
      tagLevel: 'purple',
      meta: 'Fourth, Third, Second and First Canyons below Virginia Falls · The Gate wall is 460 m',
      details: {
        "lead": "Below Virginia Falls the South Nahanni River cuts four canyons. Parks Canada calls the First Canyon the most spectacular, with the highest and most awe-inspiring vertical canyon walls in the park.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Fourth Canyon",
                "text": "Created by the gradual erosion of the falls."
              },
              {
                "title": "Third Canyon",
                "text": "A 40 km stretch through the Funeral Range. The Gate has a limestone wall 460 m high, and Pulpit Rock is another feature."
              },
              {
                "title": "Second Canyon",
                "text": "Only 15 km long, it cuts the Headless Range and leads into Deadmen Valley."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Deadmen Valley",
                "text": "Where the river calms between the Second and First Canyons, with a large alluvial fan that is an important nesting area for sandpipers and other shorebirds."
              },
              {
                "title": "Hazards",
                "text": "River hazards include water levels, cold water and flash floods."
              },
              {
                "title": "Bear country",
                "text": "Use the food caches provided for all food and garbage, even if you are away for a few hours. Parks Canada closes areas, most often Rabbitkettle Lake, when grizzly bears are known to be present. It gives no safe distance in metres."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "This site said “walls up to about 1,000 m”. Parks Canada gives only 460 m for The Gate and no height for the other canyons or the First Canyon, so the card uses 460 m."
          },
          {
            "label": "Not found",
            "text": "No canyon wall heights for the Fourth, Second and First Canyons are stated."
          },
          {
            "label": "Getting there",
            "text": "There are no public roads in the park. The vast majority of visitors fly by chartered floatplane from Fort Simpson, Yellowknife, Muncho Lake (BC) or Watson Lake (YT), and operators must hold a National Park business licence. Booking a flight does not replace the trip reservation. Day visitors can only land at Virginia Falls and Glacier Lake."
          },
          {
            "label": "Reservations",
            "text": "A trip reservation and registration are required for all overnight trips, with a maximum group of 12, and reservations are first come, first served. Peak visitation is July 1 to August 15. Register within 24 hours of entering by phone, email or in person. Cancel before March 31 and 50% is refundable."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion or camping: $37.00 daily or $259.00 annual per person (fee page dated June 2025, no effective date). Parks Canada also says every day-use, overnight and multi-day visitor pays a park-user fee, whose amount is not stated. One page says it is paid on arrival at Virginia Falls and another says it must be paid before a reservation is confirmed."
          },
          {
            "label": "Office hours",
            "text": "Fort Simpson in winter (September 1 to June 30): Monday to Friday, 8:30 am to 12 noon and 1 pm to 5 pm, closed December 21 to January 1. In summer (July 1 to August 31) it is open daily. The Nahanni Butte office is closed October 1 to June 30."
          },
          {
            "label": "Contact",
            "text": "Fort Simpson office 867-695-6558, 10005 100 Street, PO Box 348, Fort Simpson NT X0E 0N0; Nahanni Butte office 867-695-6603; nahanni.info@pc.gc.ca. Nahanni Duty Officer for wildfire or suspicious smoke: 867-695-6572."
          }
        ],
        "link": {
          "label": "Parks Canada: geology (the canyons)",
          "url": "https://parks.canada.ca/pn-np/nt/nahanni/nature/geologie-geology"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Headless Valley',
      icon: '👻',
      iconSrc: '/icons/attractions/ph_cloud-fog-thin.svg',
      tag: 'Legends',
      tagLevel: 'safe',
      meta: 'Deadmen Valley between the Second and First Canyons · Shorebird nesting fan · Mineral licks for Dall’s sheep',
      details: {
        "lead": "Parks Canada describes Deadmen Valley as a beautiful area where the river calms between the Second and First Canyons. It does not use the name “Headless Valley”, only the Headless Range that the Second Canyon cuts through.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Alluvial fan",
                "text": "A massive alluvial fan is an important nesting area for sandpipers and other shorebirds."
              },
              {
                "title": "Mineral licks",
                "text": "Mineral licks in the area attract Dall’s sheep and other ungulates."
              },
              {
                "title": "Tlogotsho Plateau",
                "text": "Parks Canada names the Tlogotsho Plateau among the valley’s features."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Flood risk",
                "text": "In July 1997 a dam failure raised the water in Deadmen Valley by more than 4 m overnight. Avoid camping and hiking on the Clearwater Creek delta."
              },
              {
                "title": "Camp high",
                "text": "Do not camp on low ground near tributary mouths in wet weather."
              },
              {
                "title": "Bear country",
                "text": "Use the food caches provided for all food and garbage, even if you are away for a few hours. Parks Canada closes areas, most often Rabbitkettle Lake, when grizzly bears are known to be present. It gives no safe distance in metres."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "This site said “unsolved deaths in the early 1900s gave this valley its eerie name and stories of a lost gold mine”. The pages read here give no legend, no trappers or history for the valley, so that wording was removed."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here do not say why the valley and range are called Deadmen and Headless. The Naha oral history on the culture page is an unrelated story. A Zone 1 listing of the Deadmen Valley Sheep Licks appears on one rules page but not on the nature pages."
          },
          {
            "label": "Getting there",
            "text": "There are no public roads in the park. The vast majority of visitors fly by chartered floatplane from Fort Simpson, Yellowknife, Muncho Lake (BC) or Watson Lake (YT), and operators must hold a National Park business licence. Booking a flight does not replace the trip reservation. Day visitors can only land at Virginia Falls and Glacier Lake."
          },
          {
            "label": "Reservations",
            "text": "A trip reservation and registration are required for all overnight trips, with a maximum group of 12, and reservations are first come, first served. Peak visitation is July 1 to August 15. Register within 24 hours of entering by phone, email or in person. Cancel before March 31 and 50% is refundable."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion or camping: $37.00 daily or $259.00 annual per person (fee page dated June 2025, no effective date). Parks Canada also says every day-use, overnight and multi-day visitor pays a park-user fee, whose amount is not stated. One page says it is paid on arrival at Virginia Falls and another says it must be paid before a reservation is confirmed."
          },
          {
            "label": "Office hours",
            "text": "Fort Simpson in winter (September 1 to June 30): Monday to Friday, 8:30 am to 12 noon and 1 pm to 5 pm, closed December 21 to January 1. In summer (July 1 to August 31) it is open daily. The Nahanni Butte office is closed October 1 to June 30."
          },
          {
            "label": "Contact",
            "text": "Fort Simpson office 867-695-6558, 10005 100 Street, PO Box 348, Fort Simpson NT X0E 0N0; Nahanni Butte office 867-695-6603; nahanni.info@pc.gc.ca. Nahanni Duty Officer for wildfire or suspicious smoke: 867-695-6572."
          }
        ],
        "link": {
          "label": "Parks Canada: geology (Deadmen Valley)",
          "url": "https://parks.canada.ca/pn-np/nt/nahanni/nature/geologie-geology"
        },
        "checked": "December 2026"
      },
    },
  ],

  wildlifeWarning:
    'Grizzly bears, black bears, and wolves live in Nahanni. This is remote wilderness with limited rescue capability — store food properly, carry bear spray, and know how to handle bear encounters before you go.',
  wildlife: [
    { name: 'Dall Sheep', level: 'safe', chance: '★★★☆☆ Canyon walls' },
    { name: 'Woodland Caribou', level: 'safe', chance: '★★☆☆☆ Uplands' },
    { name: 'Grizzly Bear', level: 'danger', chance: '★★☆☆☆ River valleys' },
    { name: 'Black Bear', level: 'danger', chance: '★★☆☆☆ Forest' },
    { name: 'Moose', level: 'caution', chance: '★★☆☆☆ River flats' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'June — August',
      level: 'safe',
      text: 'River trips, alpine hiking, and day flights to Virginia Falls. The Fort Simpson office is open daily in July and August.',
      rating: 5,
      note: 'Main season',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September',
      level: 'danger',
      text: 'The season winds down fast in the North. Check with the park office before planning a late trip.',
      rating: 2,
      note: 'Season ends',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'October — April',
      level: 'caution',
      text: 'Long, cold northern winter. The Fort Simpson office is open on weekdays.',
      rating: 1,
      note: 'Off season',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'May',
      level: 'olive',
      text: 'Breakup on the rivers. A good time to book trips, charters, and reservations.',
      rating: 1,
      note: 'Planning time',
    },
  ],

  trailsNote: {
    title: 'Reservations Required For Overnight Trips',
    text: 'Any overnight visit to Nahanni needs a trip reservation, and a group may have 12 people at most. Parks Canada does not rank these experiences by popularity, so this list starts with the day flight and the South Nahanni river trip, then the other river starts, the alpine experience and the community walks. Rivers here are serious: rescue capability is limited, and the Little Nahanni and Flat River (Class IV and V rapids) are for expert paddlers only.',
  },

  trailsUrl: 'https://parks.canada.ca/pn-np/nt/nahanni',
  trailsLinkLabel: 'Plan Your Trip On Parks Canada',
  trailsTag: 'Ways To Visit',
  trailsTitle: { lead: 'How To', highlight: 'Experience Nahanni' },
  trails: [
    {
      "name": "Day Flight",
      "status": {
        "label": "Season over",
        "level": "caution",
        "until": "2027-06-01"
      },
      "length": "Flightseeing",
      "time": "June – September",
      "area": "Virginia Falls & Glacier Lake",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "Parks Canada calls flightseeing one of the best ways to experience Nahanni’s diverse landscape. Tours stop at Náįlįcho (Virginia Falls), then fly upriver toward the Ragged Range and Glacier Lake.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Guided walk at the falls",
                "text": "Parks Canada Heritage Interpreters greet visitors and lead a guided walk to a viewpoint where the Sluicebox Rapids roil above Náįlįcho. A Dene ceremony is held above the falls."
              },
              {
                "title": "Ragged Range",
                "text": "The flight continues upriver toward the Ragged Range, and visitors land at Glacier Lake for photos."
              },
              {
                "title": "Day-use landings",
                "text": "Virginia Falls and Glacier Lake are the only day-use landing sites in the park."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Daily cap",
                "text": "Only 24 people (12 private and 12 commercial users) may arrive at Virginia Falls each day."
              },
              {
                "title": "Departure",
                "text": "Day visitors typically travel by chartered floatplane departing from Fort Simpson, and flights are also offered from B.C. and the Yukon."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "Parks Canada gives June to September for this experience. The badge date of June 1, 2027 is an estimate based on that window."
          },
          {
            "label": "Not found",
            "text": "The page gives no duration, price, aircraft type, group size or named operator. Parks Canada’s charter page lists 18 air operators, without saying which fly day tours."
          },
          {
            "label": "Getting there",
            "text": "There are no public roads in the park. Most visitors fly by chartered floatplane from Fort Simpson, Yellowknife, Muncho Lake (BC) or Watson Lake (YT), with a National Park business licence. Booking a flight does not replace the trip reservation."
          },
          {
            "label": "Reservations",
            "text": "A trip reservation and registration are required for all overnight trips, with a maximum group of 12, first come first served. Peak visitation is July 1 to August 15. Register within 24 hours of entering. Cancel before March 31 and 50% is refundable."
          },
          {
            "label": "Rules",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000. Open fires are not permitted and fire boxes are mandatory. Pack out all garbage and do not feed wildlife."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion or camping: $37.00 daily or $259.00 annual per person (fee page dated June 2025, no effective date). Parks Canada also says every day-use, overnight and multi-day visitor pays a park-user fee, whose amount is not stated."
          },
          {
            "label": "Office hours",
            "text": "Fort Simpson in winter (September 1 to June 30): Monday to Friday, 8:30 am to 12 noon and 1 pm to 5 pm, closed December 21 to January 1. In summer (July 1 to August 31) it is open daily. The Nahanni Butte office is closed October 1 to June 30."
          },
          {
            "label": "Contact",
            "text": "Fort Simpson office 867-695-6558, 10005 100 Street, PO Box 348, Fort Simpson NT X0E 0N0; Nahanni Butte office 867-695-6603; nahanni.info@pc.gc.ca. Nahanni Duty Officer for wildfire or suspicious smoke: 867-695-6572."
          }
        ],
        "link": {
          "label": "Parks Canada: Nahanni day flight experience",
          "url": "https://parks.canada.ca/pn-np/nt/nahanni/activ/vol-flight"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "South Nahanni River Trip",
      "status": {
        "label": "Season over",
        "level": "caution",
        "until": "2027-06-01"
      },
      "length": "7–10 days from Virginia Falls",
      "time": "June – September",
      "area": "Canyons & falls",
      "difficulty": "Expert",
      "level": "danger",
      "details": {
        "lead": "Parks Canada says National Geographic ranks the Nahʔą Dehé trip among its Top 20 Tourism Adventures in the World. The river runs Class II and III rapids, depending on water levels.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Rapids in order",
                "text": "Canyon Rapids, Figure Eight Rapid at Hell’s Gate, Wrigley Whirlpool, George’s Riffle and Lafferty’s Riffle, with a portage at Náįlįcho."
              },
              {
                "title": "Four canyons",
                "text": "The river cuts four canyons below Virginia Falls."
              },
              {
                "title": "Heritage River",
                "text": "Proclaimed a Canadian Heritage River in 1987."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Outfitters",
                "text": "Licensed outfitters: Black Feather, Canoe North Adventures, Jackpine Paddle and Nahanni River Adventures / Canadian River Expeditions (1-800-297-6927)."
              },
              {
                "title": "Flash floods",
                "text": "Never hike alone, carry a rope or throw bag and do not camp where flash floods can happen. August is typically the most stable month."
              },
              {
                "title": "Cold water",
                "text": "Summer water is 5 to 10 °C, so a capsize risks hypothermia."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "Parks Canada gives June to September for this experience. The badge date of June 1, 2027 is an estimate based on that window."
          },
          {
            "label": "Not found",
            "text": "The river length is not stated on the pages read here."
          },
          {
            "label": "Getting there",
            "text": "There are no public roads in the park. Most visitors fly by chartered floatplane from Fort Simpson, Yellowknife, Muncho Lake (BC) or Watson Lake (YT), with a National Park business licence. Booking a flight does not replace the trip reservation."
          },
          {
            "label": "Reservations",
            "text": "A trip reservation and registration are required for all overnight trips, with a maximum group of 12, first come first served. Peak visitation is July 1 to August 15. Register within 24 hours of entering. Cancel before March 31 and 50% is refundable."
          },
          {
            "label": "Rules",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000. Open fires are not permitted and fire boxes are mandatory. Pack out all garbage and do not feed wildlife."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion or camping: $37.00 daily or $259.00 annual per person (fee page dated June 2025, no effective date). Parks Canada also says every day-use, overnight and multi-day visitor pays a park-user fee, whose amount is not stated."
          },
          {
            "label": "Office hours",
            "text": "Fort Simpson in winter (September 1 to June 30): Monday to Friday, 8:30 am to 12 noon and 1 pm to 5 pm, closed December 21 to January 1. In summer (July 1 to August 31) it is open daily. The Nahanni Butte office is closed October 1 to June 30."
          },
          {
            "label": "Contact",
            "text": "Fort Simpson office 867-695-6558, 10005 100 Street, PO Box 348, Fort Simpson NT X0E 0N0; Nahanni Butte office 867-695-6603; nahanni.info@pc.gc.ca. Nahanni Duty Officer for wildfire or suspicious smoke: 867-695-6572."
          }
        ],
        "link": {
          "label": "Parks Canada: paddling",
          "url": "https://parks.canada.ca/pn-np/nt/nahanni/activ/pagayer-paddle"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Rabbitkettle Lake Start",
      "length": "10–14 days",
      "time": "June – September",
      "area": "Gahnįhthah Mįe",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "Parks Canada calls a start at Gahnįhthah Mįe (Rabbitkettle Lake) a popular trip option. The paddle to Virginia Falls takes 2 to 3 days from here, and the average trip is 10 to 14 days.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Popular start",
                "text": "The popular start for the South Nahanni, with a designated floatplane landing."
              },
              {
                "title": "Tufa mounds",
                "text": "The guided hike to the Rabbitkettle tufa mound, Canada’s largest, starts from the lake."
              },
              {
                "title": "Shorter than Mooseponds",
                "text": "Compared with the 21-day starts, this one covers the river’s upper reaches in under two weeks."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Bear closures",
                "text": "When grizzly bears are in the area, Rabbitkettle Lake closes and visitors may miss the interpretive hike to the mounds."
              },
              {
                "title": "Bear country",
                "text": "Use the food caches provided for all food and garbage. Parks Canada closes areas, most often Rabbitkettle Lake, when grizzly bears are known to be present. It gives no safe distance in metres."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "The pages read here give no per-day distances or difficulty rating for this start."
          },
          {
            "label": "Getting there",
            "text": "There are no public roads in the park. Most visitors fly by chartered floatplane from Fort Simpson, Yellowknife, Muncho Lake (BC) or Watson Lake (YT), with a National Park business licence. Booking a flight does not replace the trip reservation."
          },
          {
            "label": "Reservations",
            "text": "A trip reservation and registration are required for all overnight trips, with a maximum group of 12, first come first served. Peak visitation is July 1 to August 15. Register within 24 hours of entering. Cancel before March 31 and 50% is refundable."
          },
          {
            "label": "Rules",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000. Open fires are not permitted and fire boxes are mandatory. Pack out all garbage and do not feed wildlife."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion or camping: $37.00 daily or $259.00 annual per person (fee page dated June 2025, no effective date). Parks Canada also says every day-use, overnight and multi-day visitor pays a park-user fee, whose amount is not stated."
          },
          {
            "label": "Office hours",
            "text": "Fort Simpson in winter (September 1 to June 30): Monday to Friday, 8:30 am to 12 noon and 1 pm to 5 pm, closed December 21 to January 1. In summer (July 1 to August 31) it is open daily. The Nahanni Butte office is closed October 1 to June 30."
          },
          {
            "label": "Contact",
            "text": "Fort Simpson office 867-695-6558, 10005 100 Street, PO Box 348, Fort Simpson NT X0E 0N0; Nahanni Butte office 867-695-6603; nahanni.info@pc.gc.ca. Nahanni Duty Officer for wildfire or suspicious smoke: 867-695-6572."
          }
        ],
        "link": {
          "label": "Parks Canada: how to get there",
          "url": "https://parks.canada.ca/pn-np/nt/nahanni/visit/visit1"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Long River Trips",
      "length": "14–24 days",
      "time": "June – September",
      "area": "Island Lakes, Mooseponds, Divide Lake",
      "difficulty": "Expert",
      "level": "danger",
      "details": {
        "lead": "Longer trips start at Island Lakes or inside Nááts’įhch’oh National Park Reserve at the Mooseponds, the headwaters of the South Nahanni River.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Island Lakes",
                "text": "An average trip of 14 to 18 days, and 6 to 7 days of paddling to Virginia Falls."
              },
              {
                "title": "The Mooseponds",
                "text": "An average trip of 21 days, 10 days of paddling to Virginia Falls. Nááts’įhch’oh Tué can also be reached overland across the continental divide from the Yukon."
              },
              {
                "title": "Divide Lake",
                "text": "The longest start, 21 to 24 days, from Ǫtaa Tué Fehto."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Overland road",
                "text": "The road to Tungsten from Watson Lake is not maintained regularly and needs four-wheel drive when passable."
              },
              {
                "title": "Two park reserves",
                "text": "Trip reservation and registration cover both Nahanni and Nááts’įhch’oh."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "No dedicated pages were found for these starts, and the Nááts’įhch’oh office is listed at (867) 588-4884."
          },
          {
            "label": "Getting there",
            "text": "There are no public roads in the park. Most visitors fly by chartered floatplane from Fort Simpson, Yellowknife, Muncho Lake (BC) or Watson Lake (YT), with a National Park business licence. Booking a flight does not replace the trip reservation."
          },
          {
            "label": "Reservations",
            "text": "A trip reservation and registration are required for all overnight trips, with a maximum group of 12, first come first served. Peak visitation is July 1 to August 15. Register within 24 hours of entering. Cancel before March 31 and 50% is refundable."
          },
          {
            "label": "Rules",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000. Open fires are not permitted and fire boxes are mandatory. Pack out all garbage and do not feed wildlife."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion or camping: $37.00 daily or $259.00 annual per person (fee page dated June 2025, no effective date). Parks Canada also says every day-use, overnight and multi-day visitor pays a park-user fee, whose amount is not stated."
          },
          {
            "label": "Office hours",
            "text": "Fort Simpson in winter (September 1 to June 30): Monday to Friday, 8:30 am to 12 noon and 1 pm to 5 pm, closed December 21 to January 1. In summer (July 1 to August 31) it is open daily. The Nahanni Butte office is closed October 1 to June 30."
          },
          {
            "label": "Contact",
            "text": "Fort Simpson office 867-695-6558, 10005 100 Street, PO Box 348, Fort Simpson NT X0E 0N0; Nahanni Butte office 867-695-6603; nahanni.info@pc.gc.ca. Nahanni Duty Officer for wildfire or suspicious smoke: 867-695-6572."
          }
        ],
        "link": {
          "label": "Parks Canada: how to get there",
          "url": "https://parks.canada.ca/pn-np/nt/nahanni/visit/visit1"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Nahanni Alpine Experience",
      "length": "6 km hike in",
      "time": "2–3 weeks suggested",
      "area": "Cirque & Vampire Peaks",
      "difficulty": "Expert",
      "level": "danger",
      "details": {
        "lead": "Experienced climbers from across the world travel to the Ragged Range to ascend its granite routes in the Cirque of the Unclimbables and the Vampire Peaks.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Cirque towers",
                "text": "Lotus Flower Tower, Huey Spire, Bustle Tower and Terrace Tower, with eighteen pitches of world-class big wall trad climbing."
              },
              {
                "title": "Vampire Peaks",
                "text": "About 25 km northwest, less popular than the Cirque, with many tall granite columns for experienced and expert climbers."
              },
              {
                "title": "Mount Nirvana",
                "text": "About 25 km south of the Cirque, described as the highest peak in the Northwest Territories."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Route in",
                "text": "Book a floatplane through a licensed operator to Glacier Lake, a designated landing spot, then hike a strenuous 6 km to Fairy Meadows. Helicopter access to the Cirque is discouraged."
              },
              {
                "title": "Plan for weather",
                "text": "Most climbers go in July or August, but snow can fall any month, so many plan 2 to 3 weeks."
              },
              {
                "title": "Book early",
                "text": "Prime climbing dates fill up fast."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conditions",
            "text": "The Cirque hike and climb is extremely strenuous, with steep slopes, poor visibility, fallen trees and underbrush. It is a route-finding trail not maintained by Parks Canada. Other landing sites need a landing permit at least 90 days before the trip."
          },
          {
            "label": "Not found",
            "text": "No grade ratings, group-size limit or fees are stated. The page was last modified in March 2026."
          },
          {
            "label": "Getting there",
            "text": "There are no public roads in the park. Most visitors fly by chartered floatplane from Fort Simpson, Yellowknife, Muncho Lake (BC) or Watson Lake (YT), with a National Park business licence. Booking a flight does not replace the trip reservation."
          },
          {
            "label": "Reservations",
            "text": "A trip reservation and registration are required for all overnight trips, with a maximum group of 12, first come first served. Peak visitation is July 1 to August 15. Register within 24 hours of entering. Cancel before March 31 and 50% is refundable."
          },
          {
            "label": "Rules",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000. Open fires are not permitted and fire boxes are mandatory. Pack out all garbage and do not feed wildlife."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion or camping: $37.00 daily or $259.00 annual per person (fee page dated June 2025, no effective date). Parks Canada also says every day-use, overnight and multi-day visitor pays a park-user fee, whose amount is not stated."
          },
          {
            "label": "Office hours",
            "text": "Fort Simpson in winter (September 1 to June 30): Monday to Friday, 8:30 am to 12 noon and 1 pm to 5 pm, closed December 21 to January 1. In summer (July 1 to August 31) it is open daily. The Nahanni Butte office is closed October 1 to June 30."
          },
          {
            "label": "Contact",
            "text": "Fort Simpson office 867-695-6558, 10005 100 Street, PO Box 348, Fort Simpson NT X0E 0N0; Nahanni Butte office 867-695-6603; nahanni.info@pc.gc.ca. Nahanni Duty Officer for wildfire or suspicious smoke: 867-695-6572."
          }
        ],
        "link": {
          "label": "Parks Canada: climbing",
          "url": "https://parks.canada.ca/pn-np/nt/nahanni/activ/escalade-climbing"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Nahanni Butte Community",
      "status": {
        "label": "Season over",
        "level": "caution",
        "until": "2027-06-01"
      },
      "length": "Guided walks",
      "time": "June – September",
      "area": "Nahanni Butte",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "Parks Canada works with the residents of Nahanni Butte to offer insights into Dene culture and history. Dene guides lead interpretive walks through the community on the South Nahanni River, one mile upstream from the Liard River confluence.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Dene guides",
                "text": "Guides connect visitors to the village history and traditional life."
              },
              {
                "title": "On the river",
                "text": "The community lies on the banks of the South Nahanni River."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "River taxi",
                "text": "To reach the Blackstone Territorial Park area from Nahanni Butte, contact the Nahanni Butte Band Office, (867) 602-2900. The band office does not run the taxi itself."
              },
              {
                "title": "Office season",
                "text": "The Nahanni Butte Parks Canada office is open Monday to Friday from July 1 to September 30."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "Parks Canada gives June to September for this experience. The badge date of June 1, 2027 is an estimate based on that window."
          },
          {
            "label": "Not found",
            "text": "The page gives no duration, fee, group size, access method or named operator."
          },
          {
            "label": "Getting there",
            "text": "There are no public roads in the park. Most visitors fly by chartered floatplane from Fort Simpson, Yellowknife, Muncho Lake (BC) or Watson Lake (YT), with a National Park business licence. Booking a flight does not replace the trip reservation."
          },
          {
            "label": "Reservations",
            "text": "A trip reservation and registration are required for all overnight trips, with a maximum group of 12, first come first served. Peak visitation is July 1 to August 15. Register within 24 hours of entering. Cancel before March 31 and 50% is refundable."
          },
          {
            "label": "Rules",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000. Open fires are not permitted and fire boxes are mandatory. Pack out all garbage and do not feed wildlife."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion or camping: $37.00 daily or $259.00 annual per person (fee page dated June 2025, no effective date). Parks Canada also says every day-use, overnight and multi-day visitor pays a park-user fee, whose amount is not stated."
          },
          {
            "label": "Office hours",
            "text": "Fort Simpson in winter (September 1 to June 30): Monday to Friday, 8:30 am to 12 noon and 1 pm to 5 pm, closed December 21 to January 1. In summer (July 1 to August 31) it is open daily. The Nahanni Butte office is closed October 1 to June 30."
          },
          {
            "label": "Contact",
            "text": "Fort Simpson office 867-695-6558, 10005 100 Street, PO Box 348, Fort Simpson NT X0E 0N0; Nahanni Butte office 867-695-6603; nahanni.info@pc.gc.ca. Nahanni Duty Officer for wildfire or suspicious smoke: 867-695-6572."
          }
        ],
        "link": {
          "label": "Parks Canada: Nahanni Butte community experience",
          "url": "https://parks.canada.ca/pn-np/nt/nahanni/activ/butte-nahanni-butte"
        },
        "checked": "December 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '🛩️',
      title: 'By Floatplane',
      text: 'The park can only be reached by floatplane or helicopter, most often from Fort Simpson.',
      time: 'Gateway: Fort Simpson, NT',
    },
    {
      icon: '🏘️',
      title: 'Gateway Communities',
      text: 'Fort Simpson, Fort Liard, and Nahanni Butte are the nearest communities. Parks Canada has offices in Fort Simpson and Nahanni Butte.',
      time: '~500 km west of Yellowknife',
    },
    {
      icon: '📋',
      title: 'Reserve Your Trip',
      text: 'Overnight visits require a trip reservation. Book charters and outfitters well in advance.',
      time: 'Before you go',
    },
  ],

  entryPass: {
    title: 'Fees & Reservations',
    text: 'Park fees apply. All overnight trips need a reservation with Parks Canada.',
    buyText: 'Contact the Fort Simpson office for charters, outfitters, and trip planning.',
    url: 'https://parks.canada.ca/pn-np/nt/nahanni',
  },

  stay: [
    {
      icon: '🏕️',
      title: 'Backcountry Camping',
      text: 'River trips and treks camp in the wilderness — with a trip reservation.',
      links: [{ label: 'Parks Canada', url: 'https://parks.canada.ca/pn-np/nt/nahanni', level: 'safe' }],
    },
    {
      icon: '🏘️',
      title: 'Fort Simpson, NT',
      text: 'The main gateway community, with the Parks Canada office and floatplane bases.',
      links: [{ label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Fort+Simpson', level: 'blue' }],
    },
  ],

  practical: [
    {
      icon: '📞',
      title: 'Fort Simpson Office',
      lines: ['867-695-6558', 'nahanni.info@pc.gc.ca'],
    },
    {
      icon: 'ℹ️',
      title: 'Nahanni Butte Office',
      lines: ['867-695-6748', 'Summer weekdays only'],
    },
    {
      icon: '📍',
      title: 'Address',
      text: '10005 100 Street, PO Box 348, Fort Simpson, NT X0E 0N0',
    },
    {
      icon: '🚁',
      title: 'No Drones',
      text: 'Recreational drones are prohibited — fines up to $25,000.',
    },
    {
      icon: '🌊',
      title: 'River Hazards',
      text: 'Learn the river difficulty ratings and hazards before you paddle.',
    },
    {
      icon: '🪶',
      title: 'Dehcho Land',
      text: 'The park is managed together with the Dehcho First Nations.',
    },
  ],

  gallery: [],
};

export default NAHANNI;
