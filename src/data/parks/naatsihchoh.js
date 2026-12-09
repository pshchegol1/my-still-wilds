// Nááts'ihch'oh National Park Reserve — данные страницы /park/naatsihchoh
//
// Фото: по просьбе — закатный кадр: одинокий конический вулканический пик
// со снежными полосами, солнце «звездой» у вершины, тёмный сосновый лес и
// красноватая вулканическая почва (/nt/parks/naatsihchoh.jpg, 2800 px).
// ВНИМАНИЕ: по виду это пик Тейде (Тенерифе, Испания) — вулканический конус
// с канарскими соснами и красной почвой, а не горы Маккензи на севере
// Канады. Не подтверждено — сказано пользователю. Прежний снимок
// (/nt/parks/Naats'ihch'oh.png) нигде не используется. Галереи нет.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, Nááts'įhch'oh (главная): назван в честь горы Nááts'įhch'oh,
//   важного места для народа сахту; юго-запад Северо-Западных территорий у
//   границы Юкона, земли Shúhtaot'ine (горные дене); гризли, бараны Далла,
//   снежные козы, лесные карибу; большинство прилетает гидросамолётом из
//   посёлков NWT и Юкона; сплав — только для опытных, лишь несколько групп
//   в год, есть гиды; пакрафт, походы; река Pı̨́ı̨́p'enéh łéetǫ́ǫ́ Deé
//   (Broken Skull) — популярна; названия на диалекте горных дене; открыт
//   круглый год; офис: 38 Bear Rock Drive, Tulita NT X0E 0K0;
//   1-867-588-4884; tulitainfo-infotulita@pc.gc.ca; пн-пт; дроны запрещены
//   (до $25,000).
// - Parks Canada, Management Plan 2017 и новости (через поиск): 4,895 км²;
//   формально создан в декабре 2014 (на карточке было 2012 и 5,600 км² →
//   исправлено); юго-запад района Sahtu Settlement Area; охраняет верховья
//   South Nahanni River и священные земли.
// - Wikipedia (через поиск): сплав по «rock garden» South Nahanni можно
//   начинать от Nááts'įhch'oh Tué (Moose Ponds) — источник один, на
//   странице помечено осторожно.
// - НЕ использовано: число посетителей, цены, Howard's Pass.

const IMAGE = '/nt/parks/naatsihchoh.jpg';

export const NAATSIHCHOH = {
  slug: 'naatsihchoh',
  name: 'Nááts’įhch’oh National Park Reserve',
  shortName: 'Nááts’įhch’oh',
  province: 'Northwest Territories',
  tag: 'Mountain Dene Homeland · Est. 2014',
  heroImage: IMAGE,
  heroCaption: 'Nááts’įhch’oh National Park Reserve · NT',
  description:
    'Named for a mountain sacred to the Sahtu people, this remote reserve near the Yukon border protects the headwaters of the South Nahanni River — wild rivers, grizzly bears, Dall’s sheep, mountain goats, and woodland caribou on the land of the Shúhtaot’ine (Mountain Dene).',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '2014' },
    { label: 'Area', value: '4,895 km²' },
    { label: 'Rating', value: '4.7 ★' },
    { label: 'Protects', value: 'Nahanni Headwaters' },
    { label: 'Access', value: 'Floatplane' },
    { label: 'Office', value: 'Tulita, NT' },
  ],

  badges: ['Wild Rivers', 'Mountain Dene', 'Remote'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 1 },
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 1 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 1 },
  ],

  spotlight: {
    tag: 'Shúhtaot’ine Land',
    emoji: '⛰️',
    title: 'Where The South Nahanni Begins',
    text: 'Nááts’įhch’oh protects the headwaters of the South Nahanni River in the Sahtu Settlement Area, just upstream of Nahanni National Park Reserve. The park takes its name from a mountain of special importance to the Sahtu people, and its place names come from the Shúhtaot’ine (Mountain Dene) dialect. Formally created in December 2014, it is one of Canada’s newest and wildest parks.',
    stats: [
      { value: '4,895 km²', label: 'Of mountain wilderness', level: 'blue' },
      { value: '2014', label: 'Park reserve created', level: 'gold' },
      { value: 'Few', label: 'Paddling groups per year', level: 'danger' },
      { value: '4', label: 'Iconic large mammals', level: 'olive' },
    ],
  },

  attractions: [
    {
      name: 'South Nahanni Headwaters',
      icon: '🛶',
      tag: 'Iconic',
      tagLevel: 'gold',
      meta: 'Tehjeh Deé headwaters · Upper South Nahanni rated III+ · Late June to August · Only a handful of groups each year',
      status: {label:'Paddling season over',level:'caution',until:'2027-06-15'},
      details: {
        "lead": "Parks Canada says Nááts’įhch’oh is home to the wild headwater rivers of Tehjeh Deé, the South Nahanni River. It lists the Upper Tehjeh Deé (South Nahanni) as class III+, with a paddling season of late June to August, and says only a handful of groups tackle the runs each year.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Rock Gardens",
                "text": "The 2018 route page describes 50 kilometres of class II–IV rapids known as the Rock Gardens, and the stewardship page says to pick your line through numerous rock gardens."
              },
              {
                "title": "Moose Ponds start",
                "text": "The route begins with a two-hour floatplane ride through the Mackenzie Mountains to Nááts’įhch’oh Tué (Moose Ponds)."
              },
              {
                "title": "Whole river",
                "text": "The 2018 page describes a 21-day, 600 km expedition down the entire South Nahanni to Nahanni Butte, with most paddlers taking 18 to 23 days."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Earlier take-outs",
                "text": "Take-outs are possible at Island Lakes, Gahnįhthah Mįe (Rabbitkettle Lake) and Náįlįcho (Virginia Falls)."
              },
              {
                "title": "Low water",
                "text": "The 2018 page says the best time is mid-June through July, and after August 1 you may need to line or portage sections of the Rock Gardens because of low water."
              },
              {
                "title": "Expert skills",
                "text": "Expert paddling and backcountry skills are required."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "The badge date of June 15, 2027 is an estimate: the 2026 activities page says late June to August, and the 2018 route page says mid-June through July. No 2027 dates are stated."
          },
          {
            "label": "Conflict",
            "text": "The Upper South Nahanni is rated III+ on the activities page, but the Rock Gardens are given as II–IV on the 2018 page. The 2018 page describes the whole river to Nahanni Butte, while this park protects the headwaters. Parks Canada says paddlers register through the Nahanni National Park Reserve office, while other pages send you to the Tulita office."
          },
          {
            "label": "Not found",
            "text": "Distances for the upper section inside the park, and current conditions, are not stated."
          },
          {
            "label": "Reservation",
            "text": "Trip Reservation and Registration are required for all overnight trips in Nahanni and Nááts’įhch’oh National Park Reserves. A backcountry excursion permit is issued when your reservation is confirmed. Registration is also required if you land or camp at Túoch’ee Tué (O’Grady Lake). The reservation fee amount is not stated."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion/camping: $37.00 per person per night, or $259.00 annual (fee page modified February 2026). Free admission for youth 17 and under does not cover backcountry overnight use."
          },
          {
            "label": "Out of date",
            "text": "Several Parks Canada pages are old: the South Nahanni and Little Nahanni route pages are dated 2018, the bear page 2019, the Broken Skull page 2024, and the trip planners 2017 and 2018. The Important Bulletins page returned an error when read."
          },
          {
            "label": "Bears",
            "text": "Parks Canada recommends carrying bear spray at all times, at camp, on foot and on the river, and keeping at least 100 metres from a bear. Bear spray cannot be flown on commercial flights, so tell the charter company in advance."
          },
          {
            "label": "Duty officer",
            "text": "The packrafting page gives 1-867-695-3732 (landline) or 1-867-695-6572 (cell), 24 hours a day from June 1 to September 30, and says rescuers are dispatched from Jasper, Alberta. The 2019 bear page prints the cell number as 867-679-6572 and also lists 867-675-3732, so confirm the number with the Tulita office. A satellite phone is recommended."
          },
          {
            "label": "Getting there",
            "text": "The park is reached by air: Parks Canada says to charter an aircraft into the park, and its get-here page lists airlines serving the region (Air Canada, WestJet, First Air, North Wright Airways). Charter prices are not stated. Packrafters can also reach some routes via Flat Lakes near the Nahanni Range Road or on foot from MacMillan Pass."
          },
          {
            "label": "Contact",
            "text": "Tulita office 1-867-588-4884, tulitainfo-infotulita@pc.gc.ca (another page prints pc.tulitainfo-infotulita.pc@canada.ca). Open year round, visitor services Monday to Friday 9 to 12 and 1 to 5, closed on statutory holidays. The main page gives 38 Bear Rock Drive, Tulita NT X0E 0K0, while the visit pages give PO Box 157, Tulita NT X0E 0K0."
          }
        ],
        "link": {
          "label": "Parks Canada: paddling",
          "url": "https://parks.canada.ca/pn-np/nt/naatsihchoh/activ/15act1"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Broken Skull River',
      icon: '🌊',
      tag: 'Paddling',
      tagLevel: 'blue',
      meta: 'Pı̨́ı̨́p’enéh łéetǫ́ǫ́ Deé · 150 km in 6–10 days · Mostly class I–II · Divide Lake to Rabbitkettle Lake',
      status: {label:'Paddling season over',level:'caution',until:'2027-06-15'},
      details: {
        "lead": "Parks Canada says rapids on the Broken Skull range from class I to III, mostly I–II with some long class II+ sections. It advises 6 to 10 days to paddle the 150 km from Ǫtaa Tué Fehto (Divide Lake) to Gahnįhthah Mįe (Rabbitkettle Lake).",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "First northern river",
                "text": "Parks Canada calls it full of bouncy whitewater and epic scenery, perfect for skilled paddlers going on their first northern river trip."
              },
              {
                "title": "150 km",
                "text": "The trip runs from Divide Lake to Rabbitkettle Lake."
              },
              {
                "title": "Hike option",
                "text": "Parks Canada also lists a hiking start for Tu Ɂulah Shúh."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Plan 6–10 days",
                "text": "Allow 6 to 10 days for the full river."
              },
              {
                "title": "Trip planner",
                "text": "Parks Canada links a 2018 Broken Skull River Trip Planner (PDF, June 2018) and a German 2017 planner, both out of date."
              },
              {
                "title": "Camp rules",
                "text": "No firewood at any lake, fires only in a firebox or on a firepan, and human waste in catholes 15 to 20 cm deep, at least 60 m from water and trails."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "The Broken Skull page says mid-June to mid-August. The badge date of June 15, 2027 is an estimate, and no 2027 dates are stated."
          },
          {
            "label": "Conflict",
            "text": "The activities page lists the Broken Skull season as late June to August, while the river page says mid-June to mid-August. The activities page also gives the river a different grade (II+) from the river page (class I to III)."
          },
          {
            "label": "Not found",
            "text": "Campsites, portages, current water levels and the 2026 or 2027 trip planner are not stated. The river page was last modified May 2024."
          },
          {
            "label": "Reservation",
            "text": "Trip Reservation and Registration are required for all overnight trips in Nahanni and Nááts’įhch’oh National Park Reserves. A backcountry excursion permit is issued when your reservation is confirmed. Registration is also required if you land or camp at Túoch’ee Tué (O’Grady Lake). The reservation fee amount is not stated."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion/camping: $37.00 per person per night, or $259.00 annual (fee page modified February 2026). Free admission for youth 17 and under does not cover backcountry overnight use."
          },
          {
            "label": "Out of date",
            "text": "Several Parks Canada pages are old: the South Nahanni and Little Nahanni route pages are dated 2018, the bear page 2019, the Broken Skull page 2024, and the trip planners 2017 and 2018. The Important Bulletins page returned an error when read."
          },
          {
            "label": "Bears",
            "text": "Parks Canada recommends carrying bear spray at all times, at camp, on foot and on the river, and keeping at least 100 metres from a bear. Bear spray cannot be flown on commercial flights, so tell the charter company in advance."
          },
          {
            "label": "Duty officer",
            "text": "The packrafting page gives 1-867-695-3732 (landline) or 1-867-695-6572 (cell), 24 hours a day from June 1 to September 30, and says rescuers are dispatched from Jasper, Alberta. The 2019 bear page prints the cell number as 867-679-6572 and also lists 867-675-3732, so confirm the number with the Tulita office. A satellite phone is recommended."
          },
          {
            "label": "Getting there",
            "text": "The park is reached by air: Parks Canada says to charter an aircraft into the park, and its get-here page lists airlines serving the region (Air Canada, WestJet, First Air, North Wright Airways). Charter prices are not stated. Packrafters can also reach some routes via Flat Lakes near the Nahanni Range Road or on foot from MacMillan Pass."
          },
          {
            "label": "Contact",
            "text": "Tulita office 1-867-588-4884, tulitainfo-infotulita@pc.gc.ca (another page prints pc.tulitainfo-infotulita.pc@canada.ca). Open year round, visitor services Monday to Friday 9 to 12 and 1 to 5, closed on statutory holidays. The main page gives 38 Bear Rock Drive, Tulita NT X0E 0K0, while the visit pages give PO Box 157, Tulita NT X0E 0K0."
          }
        ],
        "link": {
          "label": "Parks Canada: Broken Skull River",
          "url": "https://parks.canada.ca/pn-np/nt/naatsihchoh/activ/15act1/pad3"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Nááts’įhch’oh Mountain',
      icon: '🏔️',
      tag: 'Sacred Place',
      tagLevel: 'purple',
      meta: 'Named for the mountain · A powerful place for the people of the Sahtu · Pointed like a porcupine quill',
      details: {
        "lead": "Parks Canada says the park is named after Nááts’įhch’oh the mountain, a powerful place for the people of the Sahtu. Its name page says the Shúhtagot’ine description refers to the mountain’s unique shape, sharp and pointed on top like a porcupine quill.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Spiritual power",
                "text": "The Shúhtagot’ine believe it is a place of strong spiritual power, which can be bestowed on newborn children."
              },
              {
                "title": "Díígóɂo",
                "text": "Parks Canada calls it a mountain with díígóɂo, prehistoric power."
              },
              {
                "title": "Moose skin boats",
                "text": "Ancestors camped there while travelling with moose skin boats to see Nááteho, the Nahanni prophet."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Look, do not touch",
                "text": "Examine, but do not touch cultural or historic structures or artifacts."
              },
              {
                "title": "Dene place names",
                "text": "Place names in the park come from the Shúhtaot’ine (Mountain Dene) dialect."
              },
              {
                "title": "Plan with the office",
                "text": "Ask the Tulita office how to plan a trip near the mountain, since Parks Canada gives no access guidance on the pages read."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "The mountain’s elevation, its location within the park, and whether visitors may climb or approach it are not stated on the pages read."
          },
          {
            "label": "Conflict",
            "text": "The dialect is spelled Shúhtaot’ine on the main page and Shúhtagot’ine on the name page. The earlier text’s phrase “place of spirits” is not on these pages."
          },
          {
            "label": "Sources",
            "text": "The name page was modified in May 2026. The culture and science pages were not read."
          },
          {
            "label": "Contact",
            "text": "Tulita office 1-867-588-4884, tulitainfo-infotulita@pc.gc.ca (another page prints pc.tulitainfo-infotulita.pc@canada.ca). Open year round, visitor services Monday to Friday 9 to 12 and 1 to 5, closed on statutory holidays. The main page gives 38 Bear Rock Drive, Tulita NT X0E 0K0, while the visit pages give PO Box 157, Tulita NT X0E 0K0."
          }
        ],
        "link": {
          "label": "Parks Canada: the name Nááts’įhch’oh",
          "url": "https://parks.canada.ca/pn-np/nt/naatsihchoh/info/nom"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Packrafting',
      icon: '🎒',
      tag: 'Adventure',
      tagLevel: 'danger',
      meta: 'Hike and packraft · Black Wolf Creek for advanced paddlers only · Duty officer June 1 to September 30 · Fishing not allowed',
      status: {label:'Off season',level:'caution',until:'2027-06-01'},
      details: {
        "lead": "Parks Canada says packrafting is inherently more dangerous than a backpacking adventure. Its packrafting page names routes on Dı́ga Dezene Deé (Black Wolf Creek), Upper Pı̨́ı̨́p’enéh łéetǫ́ǫ́ Deé, Łáhtanįlį Deé, Tu Naka Dé, Tehjeh Deé and Pı̨́ı̨́p’enéh łéetǫ́ǫ́ Deé.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Black Wolf Creek",
                "text": "Dı́ga Dezene Deé (Black Wolf Creek) is only for advanced paddlers."
              },
              {
                "title": "Hazards named",
                "text": "The page names Crooked Canyon and The Step as hazards."
              },
              {
                "title": "Ways in",
                "text": "Licensed air charters, Flat Lakes near the Nahanni Range Road, or on foot from MacMillan Pass."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Bear spray",
                "text": "Always keep bear spray within reach on the water and on land."
              },
              {
                "title": "No fishing",
                "text": "Fishing is not allowed in Nááts’įhch’oh."
              },
              {
                "title": "Communication",
                "text": "A communication device such as a satellite phone is recommended."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "The packrafting page gives no season. The badge date of June 1, 2027 is an estimate based on the duty officer’s staffed period, June 1 to September 30."
          },
          {
            "label": "Moose Ponds",
            "text": "Nááts’įhch’oh Tué (Moose Ponds) can be reached overland via the Ross River, a route used on occasion."
          },
          {
            "label": "Camping",
            "text": "Limited campsites exist at Náįlįcho (Virginia Falls), Gahnįhthah Mįe and Fairy Meadows, and stays at Náįlįcho and Gahnįhthah Mįe are limited to two nights."
          },
          {
            "label": "Not found",
            "text": "Distances, durations and grades for the named routes are not stated on the packrafting page."
          },
          {
            "label": "Reservation",
            "text": "Trip Reservation and Registration are required for all overnight trips in Nahanni and Nááts’įhch’oh National Park Reserves. A backcountry excursion permit is issued when your reservation is confirmed. Registration is also required if you land or camp at Túoch’ee Tué (O’Grady Lake). The reservation fee amount is not stated."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion/camping: $37.00 per person per night, or $259.00 annual (fee page modified February 2026). Free admission for youth 17 and under does not cover backcountry overnight use."
          },
          {
            "label": "Out of date",
            "text": "Several Parks Canada pages are old: the South Nahanni and Little Nahanni route pages are dated 2018, the bear page 2019, the Broken Skull page 2024, and the trip planners 2017 and 2018. The Important Bulletins page returned an error when read."
          },
          {
            "label": "Bears",
            "text": "Parks Canada recommends carrying bear spray at all times, at camp, on foot and on the river, and keeping at least 100 metres from a bear. Bear spray cannot be flown on commercial flights, so tell the charter company in advance."
          },
          {
            "label": "Duty officer",
            "text": "The packrafting page gives 1-867-695-3732 (landline) or 1-867-695-6572 (cell), 24 hours a day from June 1 to September 30, and says rescuers are dispatched from Jasper, Alberta. The 2019 bear page prints the cell number as 867-679-6572 and also lists 867-675-3732, so confirm the number with the Tulita office. A satellite phone is recommended."
          },
          {
            "label": "Contact",
            "text": "Tulita office 1-867-588-4884, tulitainfo-infotulita@pc.gc.ca (another page prints pc.tulitainfo-infotulita.pc@canada.ca). Open year round, visitor services Monday to Friday 9 to 12 and 1 to 5, closed on statutory holidays. The main page gives 38 Bear Rock Drive, Tulita NT X0E 0K0, while the visit pages give PO Box 157, Tulita NT X0E 0K0."
          }
        ],
        "link": {
          "label": "Parks Canada: packrafting",
          "url": "https://parks.canada.ca/pn-np/nt/naatsihchoh/activ/raft"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Mountain Wildlife',
      icon: '🐐',
      iconSrc: '/icons/attractions/ph_paw-print-thin.svg',
      tag: 'Wildlife',
      tagLevel: 'safe',
      meta: 'Grizzly bears · Dall’s sheep · Mountain goats · Woodland caribou · Bear spray and 100 m distance',
      details: {
        "lead": "Parks Canada lists grizzly bear, Dall’s sheep, mountain goats and woodland caribou as the park’s wildlife. Its stewardship page also mentions wolf and moose.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Four named species",
                "text": "Grizzly bear, Dall’s sheep, mountain goats and woodland caribou."
              },
              {
                "title": "Wolf and moose",
                "text": "The stewardship page also mentions wolf and moose."
              },
              {
                "title": "Berry season",
                "text": "The bear page names July to August as berry season."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Distance",
                "text": "Always keep at least 100 metres from a bear."
              },
              {
                "title": "Camp layout",
                "text": "Set up cooking, eating and food storage areas at least 100 metres from your tent. Hang food at least 4 metres above the ground and 1.3 metres from supports, or use mouse and bear-proof containers."
              },
              {
                "title": "If a bear approaches",
                "text": "Get your bear spray ready, back away slowly, never run, and keep your pack and lifejacket on. For a defensive attack, use bear spray and play dead. For a predatory attack, do not play dead; use bear spray and fight back."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Population numbers, the best places or times to see each species, and any wildlife closures are not stated on the pages read."
          },
          {
            "label": "Out of date",
            "text": "The bear page is dated June 2019, and the bear-spray flight rule and distances may have changed."
          },
          {
            "label": "Flying",
            "text": "Bear spray cannot be flown on commercial flights, so tell your charter company in advance when it travels by floatplane or helicopter."
          },
          {
            "label": "Duty officer",
            "text": "The packrafting page gives 1-867-695-3732 (landline) or 1-867-695-6572 (cell), 24 hours a day from June 1 to September 30, and says rescuers are dispatched from Jasper, Alberta. The 2019 bear page prints the cell number as 867-679-6572 and also lists 867-675-3732, so confirm the number with the Tulita office. A satellite phone is recommended."
          },
          {
            "label": "Contact",
            "text": "Tulita office 1-867-588-4884, tulitainfo-infotulita@pc.gc.ca (another page prints pc.tulitainfo-infotulita.pc@canada.ca). Open year round, visitor services Monday to Friday 9 to 12 and 1 to 5, closed on statutory holidays. The main page gives 38 Bear Rock Drive, Tulita NT X0E 0K0, while the visit pages give PO Box 157, Tulita NT X0E 0K0."
          }
        ],
        "link": {
          "label": "Parks Canada: bear safety",
          "url": "https://parks.canada.ca/pn-np/nt/naatsihchoh/visit/bear_ours"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Guided Trips',
      icon: '🧭',
      tag: 'Outfitters',
      tagLevel: 'olive',
      meta: 'Licensed outfitters listed by Parks Canada · Little Nahanni guided trips from $5,250 (2018 page) · Floatplane and helicopter charters',
      details: {
        "lead": "Parks Canada says guided tours are available from multiple outfitters, and its charters and outfitters page lists licensed businesses. Three canoe outfitters appear: Black Feather, Nahanni River Adventures and Canoe North Adventures.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Outfitters",
                "text": "Black Feather (info@blackfeather.com, 888 849 7668), Nahanni River Adventures (info@nahanni.com, 867 668 3180) and Canoe North Adventures (info@canoenorthadventures.com, 519 941 6654 or 867 587 4440)."
              },
              {
                "title": "Little Nahanni",
                "text": "The Łáhtanįlį Deé page describes 85 km of class II–IV+ whitewater, 8 to 12 days from Flat Lakes to Rabbitkettle Lake, with guided trips starting at $5,250."
              },
              {
                "title": "Air charters",
                "text": "North Wright Airways 867 587 2288, Simpson Air 867 695 2505, South Nahanni Airways 867 695 2007 ext. 2263 and Goose Flying Corporation 867 695 1644 are among the licensed carriers."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Licensed only",
                "text": "Businesses operating in a national park must hold a Parks Canada business licence."
              },
              {
                "title": "Ask each company",
                "text": "Ask which rivers each company guides, since the page does not say."
              },
              {
                "title": "Reserve first",
                "text": "Reservation and registration are required for all overnight trips."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Price date",
            "text": "The $5,250 figure comes from a page modified in March 2018, so current prices will differ."
          },
          {
            "label": "Not found",
            "text": "Which outfitter runs which river, trip dates, group sizes and current prices are not stated. The page lists more air operators than shown here, including helicopter companies."
          },
          {
            "label": "Conflict",
            "text": "Two listed air companies, Northern Rockies Air Charters and Alkan Air, show the same phone number, 431 777 0140, so confirm it before calling."
          },
          {
            "label": "Reservation",
            "text": "Trip Reservation and Registration are required for all overnight trips in Nahanni and Nááts’įhch’oh National Park Reserves. A backcountry excursion permit is issued when your reservation is confirmed. Registration is also required if you land or camp at Túoch’ee Tué (O’Grady Lake). The reservation fee amount is not stated."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion/camping: $37.00 per person per night, or $259.00 annual (fee page modified February 2026). Free admission for youth 17 and under does not cover backcountry overnight use."
          },
          {
            "label": "Out of date",
            "text": "Several Parks Canada pages are old: the South Nahanni and Little Nahanni route pages are dated 2018, the bear page 2019, the Broken Skull page 2024, and the trip planners 2017 and 2018. The Important Bulletins page returned an error when read."
          },
          {
            "label": "Contact",
            "text": "Tulita office 1-867-588-4884, tulitainfo-infotulita@pc.gc.ca (another page prints pc.tulitainfo-infotulita.pc@canada.ca). Open year round, visitor services Monday to Friday 9 to 12 and 1 to 5, closed on statutory holidays. The main page gives 38 Bear Rock Drive, Tulita NT X0E 0K0, while the visit pages give PO Box 157, Tulita NT X0E 0K0."
          }
        ],
        "link": {
          "label": "Parks Canada: charters and outfitters",
          "url": "https://parks.canada.ca/pn-np/nt/naatsihchoh/visit/transporteurs-outfitters"
        },
        "checked": "December 2026"
      },
    },
  ],

  wildlifeWarning:
    'Grizzly bears live throughout the park. Carry bear spray, store food properly, and keep a clean camp. This is remote mountain wilderness — rescue can take a long time, so be prepared and self-reliant.',
  wildlife: [
    { name: 'Grizzly Bear', level: 'danger', chance: '★★☆☆☆ Valleys' },
    { name: 'Dall’s Sheep', level: 'safe', chance: '★★★☆☆ Mountains' },
    { name: 'Mountain Goat', level: 'safe', chance: '★★☆☆☆ Cliffs' },
    { name: 'Woodland Caribou', level: 'safe', chance: '★★☆☆☆ Uplands' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'June — August',
      level: 'safe',
      text: 'The paddling and hiking season. Only a few groups make canoe trips each year.',
      rating: 5,
      note: 'Paddling season',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September',
      level: 'danger',
      text: 'The northern season ends quickly.',
      rating: 1,
      note: 'Season ends',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'October — April',
      level: 'caution',
      text: 'The park is open year-round, but winter here is long and severe.',
      rating: 1,
      note: 'Off season',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'May',
      level: 'olive',
      text: 'Time to reserve, register, and arrange floatplane charters.',
      rating: 1,
      note: 'Planning time',
    },
  ],

  trailsNote: {
    title: 'Rivers For Experienced Paddlers',
    text: 'Parks Canada calls the Broken Skull popular, but it does not rank these experiences, so this list starts with the three paddling routes it describes, then packrafting, guided trips and charters. Rescue is far away, overnight trips need a reservation, and several route pages date from 2018.',
  },

  trailsUrl: 'https://parks.canada.ca/pn-np/nt/naatsihchoh',
  trailsLinkLabel: 'Plan Your Trip On Parks Canada',
  trailsTag: 'Ways To Visit',
  trailsTitle: { lead: 'How To', highlight: 'Explore The Park' },
  trails: [
    {
      "name": "Broken Skull River Paddle",
      "status": {
        "label": "Paddling season over",
        "level": "caution",
        "until": "2027-06-15"
      },
      "length": "150 km",
      "time": "6–10 days",
      "area": "Divide Lake to Rabbitkettle Lake",
      "difficulty": "Skilled",
      "level": "caution",
      "details": {
        "lead": "The river Parks Canada’s main page calls popular. Rapids range from class I to III, mostly I–II with some long class II+ sections, over 150 km from Ǫtaa Tué Fehto (Divide Lake) to Gahnįhthah Mįe (Rabbitkettle Lake).",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "First northern river",
                "text": "Parks Canada calls it full of bouncy whitewater and epic scenery, perfect for skilled paddlers going on their first northern river trip."
              },
              {
                "title": "Plan 6–10 days",
                "text": "Parks Canada advises 6 to 10 days for the full river."
              },
              {
                "title": "Rabbitkettle finish",
                "text": "The route ends at Gahnįhthah Mįe, where campsites are limited and stays are capped at two nights."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Trip planner",
                "text": "Parks Canada links a 2018 trip planner and a 2017 German one, both out of date."
              },
              {
                "title": "Camp rules",
                "text": "No firewood at any lake, fires only in a firebox or on a firepan, and catholes 15 to 20 cm deep, at least 60 m from water and trails."
              },
              {
                "title": "No fishing",
                "text": "Fishing is not allowed in Nááts’įhch’oh."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "The badge date of June 15, 2027 is an estimate: Parks Canada gives late June to August on the activities page, and mid-June to mid-August or mid-June through July on route pages. No 2027 dates are stated."
          },
          {
            "label": "Conflict",
            "text": "The river page says mid-June to mid-August, while the activities page says late June to August. The grade also differs: II+ on the activities page and class I to III on the river page."
          },
          {
            "label": "Not found",
            "text": "Daily stages, portages and current water levels are not stated. The river page was modified in May 2024."
          },
          {
            "label": "Reservation",
            "text": "Trip Reservation and Registration are required for all overnight trips in Nahanni and Nááts’įhch’oh National Park Reserves. A backcountry excursion permit is issued when your reservation is confirmed. Registration is also required if you land or camp at Túoch’ee Tué (O’Grady Lake). The reservation fee amount is not stated."
          },
          {
            "label": "Bears",
            "text": "Parks Canada recommends carrying bear spray at all times, at camp, on foot and on the river, and keeping at least 100 metres from a bear. Bear spray cannot be flown on commercial flights, so tell the charter company in advance."
          },
          {
            "label": "Duty officer",
            "text": "The packrafting page gives 1-867-695-3732 (landline) or 1-867-695-6572 (cell), 24 hours a day from June 1 to September 30, and says rescuers are dispatched from Jasper, Alberta. The 2019 bear page prints the cell number as 867-679-6572 and also lists 867-675-3732, so confirm the number with the Tulita office. A satellite phone is recommended."
          },
          {
            "label": "Out of date",
            "text": "Several Parks Canada pages are old: the South Nahanni and Little Nahanni route pages are dated 2018, the bear page 2019, the Broken Skull page 2024, and the trip planners 2017 and 2018. The Important Bulletins page returned an error when read."
          },
          {
            "label": "Getting there",
            "text": "The park is reached by air: Parks Canada says to charter an aircraft into the park, and its get-here page lists airlines serving the region (Air Canada, WestJet, First Air, North Wright Airways). Charter prices are not stated. Packrafters can also reach some routes via Flat Lakes near the Nahanni Range Road or on foot from MacMillan Pass."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion/camping: $37.00 per person per night, or $259.00 annual (fee page modified February 2026). Free admission for youth 17 and under does not cover backcountry overnight use."
          },
          {
            "label": "Contact",
            "text": "Tulita office 1-867-588-4884, tulitainfo-infotulita@pc.gc.ca (another page prints pc.tulitainfo-infotulita.pc@canada.ca). Open year round, visitor services Monday to Friday 9 to 12 and 1 to 5, closed on statutory holidays. The main page gives 38 Bear Rock Drive, Tulita NT X0E 0K0, while the visit pages give PO Box 157, Tulita NT X0E 0K0."
          }
        ],
        "link": {
          "label": "Parks Canada: Broken Skull River",
          "url": "https://parks.canada.ca/pn-np/nt/naatsihchoh/activ/15act1/pad3"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "South Nahanni From Moose Ponds",
      "status": {
        "label": "Paddling season over",
        "level": "caution",
        "until": "2027-06-15"
      },
      "length": "600 km",
      "time": "18–23 days",
      "area": "Moose Ponds to Nahanni Butte",
      "difficulty": "Expert",
      "level": "danger",
      "details": {
        "lead": "A 2018 Parks Canada page describes a 21-day, 600 km expedition down the entire South Nahanni, starting with a two-hour floatplane ride to Nááts’įhch’oh Tué (Moose Ponds). It includes 50 km of class II–IV rapids called the Rock Gardens, and says expert paddling and backcountry skills are required.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Rock Gardens",
                "text": "Fifty kilometres of class II–IV rapids, which the stewardship page says need you to pick your line through numerous rock gardens."
              },
              {
                "title": "Headwater start",
                "text": "Floatplane through the Mackenzie Mountains to Moose Ponds, then the headwater section, which the activities page rates III+."
              },
              {
                "title": "Handful of groups",
                "text": "Parks Canada says only a handful of groups tackle the headwater runs each year."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Earlier take-outs",
                "text": "You can finish early at Island Lakes, Rabbitkettle Lake or Virginia Falls."
              },
              {
                "title": "Low water",
                "text": "After August 1 you may need to line or portage sections of the Rock Gardens because of low water."
              },
              {
                "title": "Best window",
                "text": "The 2018 page names mid-June through July as the best time."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "The badge date of June 15, 2027 is an estimate: Parks Canada gives late June to August on the activities page, and mid-June to mid-August or mid-June through July on route pages. No 2027 dates are stated."
          },
          {
            "label": "Conflict",
            "text": "Parks Canada says paddlers register through the Nahanni National Park Reserve office, while the other pages send you to the Tulita office. The headwater rating (III+) and the Rock Gardens rating (II–IV) are also given on different pages."
          },
          {
            "label": "Not found",
            "text": "Length inside this park and daily stages are not stated. The route page is dated March 2018."
          },
          {
            "label": "Reservation",
            "text": "Trip Reservation and Registration are required for all overnight trips in Nahanni and Nááts’įhch’oh National Park Reserves. A backcountry excursion permit is issued when your reservation is confirmed. Registration is also required if you land or camp at Túoch’ee Tué (O’Grady Lake). The reservation fee amount is not stated."
          },
          {
            "label": "Bears",
            "text": "Parks Canada recommends carrying bear spray at all times, at camp, on foot and on the river, and keeping at least 100 metres from a bear. Bear spray cannot be flown on commercial flights, so tell the charter company in advance."
          },
          {
            "label": "Duty officer",
            "text": "The packrafting page gives 1-867-695-3732 (landline) or 1-867-695-6572 (cell), 24 hours a day from June 1 to September 30, and says rescuers are dispatched from Jasper, Alberta. The 2019 bear page prints the cell number as 867-679-6572 and also lists 867-675-3732, so confirm the number with the Tulita office. A satellite phone is recommended."
          },
          {
            "label": "Out of date",
            "text": "Several Parks Canada pages are old: the South Nahanni and Little Nahanni route pages are dated 2018, the bear page 2019, the Broken Skull page 2024, and the trip planners 2017 and 2018. The Important Bulletins page returned an error when read."
          },
          {
            "label": "Getting there",
            "text": "The park is reached by air: Parks Canada says to charter an aircraft into the park, and its get-here page lists airlines serving the region (Air Canada, WestJet, First Air, North Wright Airways). Charter prices are not stated. Packrafters can also reach some routes via Flat Lakes near the Nahanni Range Road or on foot from MacMillan Pass."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion/camping: $37.00 per person per night, or $259.00 annual (fee page modified February 2026). Free admission for youth 17 and under does not cover backcountry overnight use."
          },
          {
            "label": "Contact",
            "text": "Tulita office 1-867-588-4884, tulitainfo-infotulita@pc.gc.ca (another page prints pc.tulitainfo-infotulita.pc@canada.ca). Open year round, visitor services Monday to Friday 9 to 12 and 1 to 5, closed on statutory holidays. The main page gives 38 Bear Rock Drive, Tulita NT X0E 0K0, while the visit pages give PO Box 157, Tulita NT X0E 0K0."
          }
        ],
        "link": {
          "label": "Parks Canada: Moose Ponds route",
          "url": "https://parks.canada.ca/pn-np/nt/naatsihchoh/activ/15act1/pad1"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Little Nahanni (Łáhtanįlį Deé)",
      "status": {
        "label": "Paddling season over",
        "level": "caution",
        "until": "2027-06-15"
      },
      "length": "85 km",
      "time": "8–12 days",
      "area": "Flat Lakes to Rabbitkettle Lake",
      "difficulty": "Expert",
      "level": "danger",
      "details": {
        "lead": "Parks Canada describes 85 km of intense class II–IV+ whitewater, planned as 8 to 12 days of canoeing from Flat Lakes to Gahnįhthah Mįe (Rabbitkettle Lake) via Tehjeh Deé.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Intense whitewater",
                "text": "The page calls it 85 km of intense class II–IV+ whitewater."
              },
              {
                "title": "Flat Lakes start",
                "text": "The start at Flat Lakes is near the Nahanni Range Road, which packrafters also use for access."
              },
              {
                "title": "Guided option",
                "text": "Guided trips start at $5,250 according to the 2018 page."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Season",
                "text": "The page says mid-June to mid-August."
              },
              {
                "title": "Trip planner",
                "text": "A 2018 trip planner is linked and is out of date."
              },
              {
                "title": "Go guided",
                "text": "Parks Canada says guided tours are available from multiple outfitters."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "The badge date of June 15, 2027 is an estimate: Parks Canada gives late June to August on the activities page, and mid-June to mid-August or mid-June through July on route pages. No 2027 dates are stated."
          },
          {
            "label": "Price date",
            "text": "The $5,250 figure comes from a page modified in March 2018, so current prices will differ."
          },
          {
            "label": "Not found",
            "text": "Stage distances, portages and which outfitter runs this river are not stated."
          },
          {
            "label": "Reservation",
            "text": "Trip Reservation and Registration are required for all overnight trips in Nahanni and Nááts’įhch’oh National Park Reserves. A backcountry excursion permit is issued when your reservation is confirmed. Registration is also required if you land or camp at Túoch’ee Tué (O’Grady Lake). The reservation fee amount is not stated."
          },
          {
            "label": "Bears",
            "text": "Parks Canada recommends carrying bear spray at all times, at camp, on foot and on the river, and keeping at least 100 metres from a bear. Bear spray cannot be flown on commercial flights, so tell the charter company in advance."
          },
          {
            "label": "Duty officer",
            "text": "The packrafting page gives 1-867-695-3732 (landline) or 1-867-695-6572 (cell), 24 hours a day from June 1 to September 30, and says rescuers are dispatched from Jasper, Alberta. The 2019 bear page prints the cell number as 867-679-6572 and also lists 867-675-3732, so confirm the number with the Tulita office. A satellite phone is recommended."
          },
          {
            "label": "Out of date",
            "text": "Several Parks Canada pages are old: the South Nahanni and Little Nahanni route pages are dated 2018, the bear page 2019, the Broken Skull page 2024, and the trip planners 2017 and 2018. The Important Bulletins page returned an error when read."
          },
          {
            "label": "Getting there",
            "text": "The park is reached by air: Parks Canada says to charter an aircraft into the park, and its get-here page lists airlines serving the region (Air Canada, WestJet, First Air, North Wright Airways). Charter prices are not stated. Packrafters can also reach some routes via Flat Lakes near the Nahanni Range Road or on foot from MacMillan Pass."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion/camping: $37.00 per person per night, or $259.00 annual (fee page modified February 2026). Free admission for youth 17 and under does not cover backcountry overnight use."
          },
          {
            "label": "Contact",
            "text": "Tulita office 1-867-588-4884, tulitainfo-infotulita@pc.gc.ca (another page prints pc.tulitainfo-infotulita.pc@canada.ca). Open year round, visitor services Monday to Friday 9 to 12 and 1 to 5, closed on statutory holidays. The main page gives 38 Bear Rock Drive, Tulita NT X0E 0K0, while the visit pages give PO Box 157, Tulita NT X0E 0K0."
          }
        ],
        "link": {
          "label": "Parks Canada: Little Nahanni",
          "url": "https://parks.canada.ca/pn-np/nt/naatsihchoh/activ/15act1/pad2"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Hike & Packraft Routes",
      "status": {
        "label": "Off season",
        "level": "caution",
        "until": "2027-06-01"
      },
      "length": "Off-trail",
      "time": "Multi-day",
      "area": "Mountain valleys & creeks",
      "difficulty": "Advanced",
      "level": "danger",
      "details": {
        "lead": "Parks Canada says packrafting is inherently more dangerous than a backpacking adventure. It names six routes, from Dı́ga Dezene Deé (Black Wolf Creek), only for advanced paddlers, to the Broken Skull itself.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Named routes",
                "text": "Dı́ga Dezene Deé, Upper Pı̨́ı̨́p’enéh łéetǫ́ǫ́ Deé, Łáhtanįlį Deé, Tu Naka Dé, Tehjeh Deé and Pı̨́ı̨́p’enéh łéetǫ́ǫ́ Deé."
              },
              {
                "title": "Hazards named",
                "text": "The page names Crooked Canyon and The Step as hazards."
              },
              {
                "title": "Ways in",
                "text": "Licensed air charters, Flat Lakes near the Nahanni Range Road, or on foot from MacMillan Pass."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Bear spray",
                "text": "Keep bear spray within reach on the water and on land."
              },
              {
                "title": "Camping",
                "text": "Limited campsites exist at Virginia Falls, Rabbitkettle Lake and Fairy Meadows, and stays at the first two are limited to two nights."
              },
              {
                "title": "Moose Ponds overland",
                "text": "Moose Ponds can be reached overland via the Ross River, a route used on occasion."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "The packrafting page gives no season. The badge date of June 1, 2027 is an estimate based on the duty officer’s staffed period, June 1 to September 30."
          },
          {
            "label": "Not found",
            "text": "Distances, durations and grades for the named routes are not stated."
          },
          {
            "label": "Reservation",
            "text": "Trip Reservation and Registration are required for all overnight trips in Nahanni and Nááts’įhch’oh National Park Reserves. A backcountry excursion permit is issued when your reservation is confirmed. Registration is also required if you land or camp at Túoch’ee Tué (O’Grady Lake). The reservation fee amount is not stated."
          },
          {
            "label": "Bears",
            "text": "Parks Canada recommends carrying bear spray at all times, at camp, on foot and on the river, and keeping at least 100 metres from a bear. Bear spray cannot be flown on commercial flights, so tell the charter company in advance."
          },
          {
            "label": "Duty officer",
            "text": "The packrafting page gives 1-867-695-3732 (landline) or 1-867-695-6572 (cell), 24 hours a day from June 1 to September 30, and says rescuers are dispatched from Jasper, Alberta. The 2019 bear page prints the cell number as 867-679-6572 and also lists 867-675-3732, so confirm the number with the Tulita office. A satellite phone is recommended."
          },
          {
            "label": "Out of date",
            "text": "Several Parks Canada pages are old: the South Nahanni and Little Nahanni route pages are dated 2018, the bear page 2019, the Broken Skull page 2024, and the trip planners 2017 and 2018. The Important Bulletins page returned an error when read."
          },
          {
            "label": "Getting there",
            "text": "The park is reached by air: Parks Canada says to charter an aircraft into the park, and its get-here page lists airlines serving the region (Air Canada, WestJet, First Air, North Wright Airways). Charter prices are not stated. Packrafters can also reach some routes via Flat Lakes near the Nahanni Range Road or on foot from MacMillan Pass."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion/camping: $37.00 per person per night, or $259.00 annual (fee page modified February 2026). Free admission for youth 17 and under does not cover backcountry overnight use."
          },
          {
            "label": "Contact",
            "text": "Tulita office 1-867-588-4884, tulitainfo-infotulita@pc.gc.ca (another page prints pc.tulitainfo-infotulita.pc@canada.ca). Open year round, visitor services Monday to Friday 9 to 12 and 1 to 5, closed on statutory holidays. The main page gives 38 Bear Rock Drive, Tulita NT X0E 0K0, while the visit pages give PO Box 157, Tulita NT X0E 0K0."
          }
        ],
        "link": {
          "label": "Parks Canada: packrafting",
          "url": "https://parks.canada.ca/pn-np/nt/naatsihchoh/activ/raft"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Guided River Trips",
      "status": {
        "label": "Paddling season over",
        "level": "caution",
        "until": "2027-06-15"
      },
      "length": "Multi-day",
      "time": "Guided",
      "area": "Rivers in the park",
      "difficulty": "Guided",
      "level": "blue",
      "details": {
        "lead": "Parks Canada says guided tours are available from multiple outfitters. Its charters and outfitters page lists Black Feather, Nahanni River Adventures and Canoe North Adventures, all licensed to operate in national parks.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Black Feather",
                "text": "info@blackfeather.com, 888 849 7668."
              },
              {
                "title": "Nahanni River Adventures",
                "text": "info@nahanni.com, 867 668 3180."
              },
              {
                "title": "Canoe North Adventures",
                "text": "info@canoenorthadventures.com, 519 941 6654 or 867 587 4440."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Licensed only",
                "text": "Businesses operating in a national park must hold a Parks Canada business licence."
              },
              {
                "title": "Ask which river",
                "text": "Ask each company which rivers it guides in this park, since the page does not say."
              },
              {
                "title": "Price example",
                "text": "The 2018 Little Nahanni page says guided trips start at $5,250."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "The badge date of June 15, 2027 is an estimate: Parks Canada gives late June to August on the activities page, and mid-June to mid-August or mid-June through July on route pages. No 2027 dates are stated."
          },
          {
            "label": "Not found",
            "text": "Which outfitter runs which river, trip dates, group sizes and current prices are not stated. The outfitters page was modified in November 2025."
          },
          {
            "label": "Reservation",
            "text": "Trip Reservation and Registration are required for all overnight trips in Nahanni and Nááts’įhch’oh National Park Reserves. A backcountry excursion permit is issued when your reservation is confirmed. Registration is also required if you land or camp at Túoch’ee Tué (O’Grady Lake). The reservation fee amount is not stated."
          },
          {
            "label": "Out of date",
            "text": "Several Parks Canada pages are old: the South Nahanni and Little Nahanni route pages are dated 2018, the bear page 2019, the Broken Skull page 2024, and the trip planners 2017 and 2018. The Important Bulletins page returned an error when read."
          },
          {
            "label": "Getting there",
            "text": "The park is reached by air: Parks Canada says to charter an aircraft into the park, and its get-here page lists airlines serving the region (Air Canada, WestJet, First Air, North Wright Airways). Charter prices are not stated. Packrafters can also reach some routes via Flat Lakes near the Nahanni Range Road or on foot from MacMillan Pass."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion/camping: $37.00 per person per night, or $259.00 annual (fee page modified February 2026). Free admission for youth 17 and under does not cover backcountry overnight use."
          },
          {
            "label": "Contact",
            "text": "Tulita office 1-867-588-4884, tulitainfo-infotulita@pc.gc.ca (another page prints pc.tulitainfo-infotulita.pc@canada.ca). Open year round, visitor services Monday to Friday 9 to 12 and 1 to 5, closed on statutory holidays. The main page gives 38 Bear Rock Drive, Tulita NT X0E 0K0, while the visit pages give PO Box 157, Tulita NT X0E 0K0."
          }
        ],
        "link": {
          "label": "Parks Canada: charters and outfitters",
          "url": "https://parks.canada.ca/pn-np/nt/naatsihchoh/visit/transporteurs-outfitters"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Floatplane & Helicopter Charters",
      "length": "Fly-in",
      "time": "2 hr to Moose Ponds",
      "area": "Licensed charter operators",
      "difficulty": "Charter",
      "level": "blue",
      "details": {
        "lead": "The park is reached by air. Parks Canada says to charter an aircraft into the park, and lists licensed carriers including North Wright Airways, Simpson Air, South Nahanni Airways and Goose Flying Corporation.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Fixed-wing",
                "text": "North Wright Airways 867 587 2288, Simpson Air 867 695 2505, South Nahanni Airways 867 695 2007 ext. 2263, Goose Flying Corporation 867 695 1644."
              },
              {
                "title": "Helicopters",
                "text": "Sahtu Helicopters (Great Slave Helicopters), Tundra Helicopters and Discovery Helicopters are also licensed."
              },
              {
                "title": "Two hours to Moose Ponds",
                "text": "The 2018 route page describes a two-hour floatplane ride through the Mackenzie Mountains to Nááts’įhch’oh Tué."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Tell the pilot",
                "text": "Bear spray cannot be flown on commercial flights. Tell a charter company in advance when it travels by floatplane or helicopter."
              },
              {
                "title": "By road and foot",
                "text": "Packrafters can reach some routes via Flat Lakes near the Nahanni Range Road or on foot from MacMillan Pass."
              },
              {
                "title": "Get the full list",
                "text": "The page lists more operators than shown here, including Alpine Aviation, Kluane Airways and Alkan Air."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "Northern Rockies Air Charters and Alkan Air list the same phone number, 431 777 0140, so confirm it before calling."
          },
          {
            "label": "Not found",
            "text": "Charter prices, aircraft capacity and which pilot flies to which lake are not stated. The charters page was modified in November 2025."
          },
          {
            "label": "Reservation",
            "text": "Trip Reservation and Registration are required for all overnight trips in Nahanni and Nááts’įhch’oh National Park Reserves. A backcountry excursion permit is issued when your reservation is confirmed. Registration is also required if you land or camp at Túoch’ee Tué (O’Grady Lake). The reservation fee amount is not stated."
          },
          {
            "label": "Getting there",
            "text": "The park is reached by air: Parks Canada says to charter an aircraft into the park, and its get-here page lists airlines serving the region (Air Canada, WestJet, First Air, North Wright Airways). Charter prices are not stated. Packrafters can also reach some routes via Flat Lakes near the Nahanni Range Road or on foot from MacMillan Pass."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion/camping: $37.00 per person per night, or $259.00 annual (fee page modified February 2026). Free admission for youth 17 and under does not cover backcountry overnight use."
          },
          {
            "label": "Contact",
            "text": "Tulita office 1-867-588-4884, tulitainfo-infotulita@pc.gc.ca (another page prints pc.tulitainfo-infotulita.pc@canada.ca). Open year round, visitor services Monday to Friday 9 to 12 and 1 to 5, closed on statutory holidays. The main page gives 38 Bear Rock Drive, Tulita NT X0E 0K0, while the visit pages give PO Box 157, Tulita NT X0E 0K0."
          }
        ],
        "link": {
          "label": "Parks Canada: charters and outfitters",
          "url": "https://parks.canada.ca/pn-np/nt/naatsihchoh/visit/transporteurs-outfitters"
        },
        "checked": "December 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '🛩️',
      title: 'By Floatplane',
      text: 'Most visitors arrive by floatplane from nearby communities in the Northwest Territories and Yukon.',
      time: 'Fly-in only',
    },
    {
      icon: '🏘️',
      title: 'Tulita Office',
      text: 'The Parks Canada office for the park is in Tulita, NT.',
      time: '38 Bear Rock Drive',
    },
    {
      icon: '📋',
      title: 'Reserve & Register',
      text: 'Check Parks Canada’s reservation and registration requirements before your trip.',
      time: 'Before you go',
    },
  ],

  entryPass: {
    title: 'Plan With Parks Canada',
    text: 'Contact the Tulita office about reservations, registration, and fees.',
    buyText: 'Call 1-867-588-4884 or email the park office.',
    url: 'https://parks.canada.ca/pn-np/nt/naatsihchoh',
  },

  stay: [
    {
      icon: '🏕️',
      title: 'Wilderness Camping',
      text: 'Camp along the rivers on your paddling or hiking trip.',
      links: [{ label: 'Parks Canada', url: 'https://parks.canada.ca/pn-np/nt/naatsihchoh', level: 'safe' }],
    },
  ],

  practical: [
    {
      icon: '📞',
      title: 'Park Office',
      lines: ['1-867-588-4884', 'Mon–Fri, 9–12 and 1–5', 'tulitainfo-infotulita@pc.gc.ca'],
    },
    {
      icon: '📍',
      title: 'Address',
      text: '38 Bear Rock Drive, Tulita, NT X0E 0K0',
    },
    {
      icon: '🚁',
      title: 'No Drones',
      text: 'Recreational drones are prohibited — fines up to $25,000.',
    },
    {
      icon: '🐻',
      title: 'Grizzly Country',
      text: 'Carry bear spray and store food properly.',
    },
    {
      icon: '🗺️',
      title: 'Dene Place Names',
      text: 'Place names in the park come from the Shúhtaot’ine (Mountain Dene) dialect.',
    },
    {
      icon: '🪶',
      title: 'Sahtu Land',
      text: 'The park lies within the Sahtu Settlement Area.',
    },
  ],

  gallery: [],
};

export default NAATSIHCHOH;
