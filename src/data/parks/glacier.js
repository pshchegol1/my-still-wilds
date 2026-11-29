// Glacier National Park (British Columbia) — данные страницы /park/glacier
//
// Фото: по просьбе — только снимок с карточки
// (/bc/parks/glacier.jpg). Достопримечательности с иконками,
// галереи нет (как у Kootenay).
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, Glacier — Fast facts: 1,350 км² (на карточке 1,349 —
//   оставлено); основан в 1886, после завершения железной дороги в 1885;
//   ледников 129 (2018), было 337 меньше чем за 40 лет; наблюдения за
//   ледниками с 1887 (семья Во); ~10 м снега в год на Rogers Pass, на
//   окрестных вершинах до двух раз больше; январь ~-9 °C, июль ~13.5 °C;
//   внутренний дождевой лес до ~1,300 м; кедры и тсуги до 1,000 лет и до
//   4 м в диаметре; ~235 видов птиц летом; лавина в марте 1910 убила 58
//   железнодорожников; Connaught Tunnel открыт в 1916; контроль лавин
//   Parks Canada + Канадские вооружённые силы с 1961; три кемпинга;
//   на полпути между Калгари и Ванкувером.
// - Parks Canada, History: Glacier House (отель CPR, закрыт в 1925); в
//   1899 наняты швейцарские гиды — первый чисто рекреационный технический
//   альпинизм в Северной Америке; участок Trans-Canada через Rogers Pass
//   открыт в 1962.
// - Parks Canada, Avalanche control — facts: крупнейшая в мире мобильная
//   программа контроля лавин; 105-мм гаубицы C-3; 16 огневых позиций,
//   ~40 км шоссе, 135 лавинных путей; ~2,000 лавин в год у коридора;
//   скорость до 250 км/ч; ~100 часов закрытия шоссе в год; Rogers Pass
//   1,330 м — третья по высоте точка Trans-Canada; национальное
//   историческое место с 1971.
// - Parks Canada, Glacier — главная: Rogers Pass Centre (9520 Trans-
//   Canada Hwy), на сайте висит баннер о временном закрытии — на странице
//   "check if open"; справки 250-837-7500; экстренные вызовы в парке
//   1-877-852-3100; mrg.information@pc.gc.ca; ~14 м снега в среднем
//   (для бэккантри, официально).
// - Parks Canada, Hiking: собаки запрещены на Balu Pass и во всём
//   водосборе Connaught Creek; 100 м от медведей и других крупных
//   животных, 30 м — от оленей и т. п.; дроны запрещены; некоторые
//   тропы открываются только к концу июня; мосты на тропах снимают в
//   конце сентября — начале октября; выше 2,000 м лавинная опасность,
//   особенно с ноября по июнь; о встречах с медведями, пумами,
//   росомахами и карибу сообщать Parks Canada.
// - Parks Canada, Short hikes: Hemlock Grove (350 м, 15 мин), Loop Brook
//   (1.7 км, 40 мин, каменные опоры старого моста), Abandoned Rails
//   (2.4 км туда-обратно, 1 ч, место лавины 1910), Bear Creek Falls
//   (1 км туда-обратно, 95 м, 1 ч; с востока нет левого поворота).
// - Длинные тропы (Hermit, Asulkan Valley, Abbott Ridge): официальных
//   цифр Parks Canada не нашла; взяты ПРИМЕРНЫЕ значения, в которых
//   сходятся несколько сторонних гидов (hikebiketravel, trailheadtraveler,
//   pilotplans) — на странице со знаком "~". Avalanche Crest и Glacier
//   Crest — источники расходятся, не включены.
// - НЕ подтверждено и не используется: высочайшая вершина, число
//   посетителей, даты кемпингов, отели внутри парка, время в пути.

const IMAGE = '/bc/parks/glacier.jpg';

export const GLACIER = {
  slug: 'glacier',
  name: 'Glacier National Park',
  shortName: 'Glacier',
  province: 'British Columbia',
  tag: 'Rogers Pass · Est. 1886',
  heroImage: IMAGE,
  heroCaption: 'Glacier National Park · BC',
  description:
    'Steep, snowy, and wild — the Columbia Mountains at their most dramatic. Over a hundred glaciers, ancient cedar rainforest, and Rogers Pass, where the railway and the Trans-Canada Highway battle about 10 metres of snow every winter.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1886' },
    { label: 'Area', value: '1,349 km²' },
    { label: 'Rating', value: '4.7 ★' },
    { label: 'Glaciers', value: '129 (2018)' },
    { label: 'Snow / Year', value: '~10 m' },
    { label: 'Rogers Pass', value: '1,330 m' },
  ],

  badges: ['Avalanche Country', 'Old-Growth Rainforest', 'Railway History'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 3 },
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 3 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 2 },
  ],

  spotlight: {
    tag: 'The Snow War',
    emoji: '🏔️',
    title: 'The World’s Largest Mobile Avalanche Control Program',
    text: 'Rogers Pass gets about 10 metres of snow a year, and some 2,000 avalanches run along the highway corridor each winter. Since 1961 Parks Canada and the Canadian Armed Forces have fought back together: forecasters choose the targets, and soldiers fire 105 mm howitzers from roadside gun positions to bring slopes down safely before they hit the road. It is the largest mobile avalanche control program in the world.',
    stats: [
      { value: '135', label: 'Avalanche paths', level: 'blue' },
      { value: '16', label: 'Gun positions', level: 'danger' },
      { value: '~40 km', label: 'Highway protected', level: 'safe' },
      { value: '1961', label: 'Program began', level: 'gold' },
    ],
  },

  attractions: [
    {
      name: 'Rogers Pass',
      icon: '🛤️',
      tag: 'Historic',
      tagLevel: 'gold',
      meta: 'National Historic Site at 1,330 m · The Rogers Pass Centre is under major rehabilitation · Summit Station is the temporary hub',
      status: {label:'Centre closed for rehabilitation',level:'closed'},
      details: {
        "lead": "The pass where the Canadian Pacific Railway crossed the Selkirks, completed in 1885. Parks Canada made it a National Historic Site in 1971, and the Trans-Canada Highway now runs over it.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Summit Station",
                "text": "While the Rogers Pass Centre is being rehabilitated, this temporary hub offers park information, Park Pass sales, merchandise, washrooms, a picnic area, parking for cars and RVs, and an EV charger."
              },
              {
                "title": "The Centre",
                "text": "Parks Canada says the exhibits and theatre are closed during construction, with no end date given."
              },
              {
                "title": "Avalanche control",
                "text": "Parks Canada and the Canadian Armed Forces run the world’s largest mobile avalanche control program along the highway."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Hours",
                "text": "Summit Station is open year-round. November 13 to December 2: 7:30 am to 3:30 pm. December 3, 2026 to May 12, 2027: 7:30 am to 4:30 pm. Closed December 25. Hours are subject to change. Phone 250-837-7500 (Monday to Friday)."
              },
              {
                "title": "Highway closures",
                "text": "When conditions warrant, Highway 1 is closed for avalanche control. Closures can last 2 to 8 hours or longer. Check DriveBC at drivebc.ca."
              },
              {
                "title": "Winter driving",
                "text": "Tires with a mountain and snowflake or M+S rating are required from October 1 to April 30. Many visitor facilities are closed by snow from October to May."
              },
              {
                "title": "Winter permits",
                "text": "Backcountry access needs a Winter Permit, and the permit system runs from mid-November to late April. Most parking lots are restricted November to April."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Address",
            "text": "9520 Trans-Canada Highway, Rogers Pass, B.C."
          },
          {
            "label": "Emergency",
            "text": "1-877-852-3100 in the park."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free. A Mount Revelstoke and Glacier annual pass is $60.50 for an adult."
          }
        ],
        "link": {
          "label": "Parks Canada: Rogers Pass Centre",
          "url": "https://parks.canada.ca/pn-np/bc/glacier/visit/centre"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Hemlock Grove Boardwalk',
      icon: '🌲',
      tag: 'Rainforest',
      tagLevel: 'safe',
      meta: 'A 350 m barrier-free boardwalk through inland rainforest · Giant cedar and hemlock',
      status: {label:'Closed for the season',level:'closed',until:'2027-06-15'},
      details: {
        "lead": "A ramped boardwalk offering a barrier-free rainforest experience. Parks Canada says it was developed as a legacy of Rick Hansen’s 1987 Man in Motion World Tour.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "350 m, about 15 minutes, with minimal elevation change. The boardwalk is flat to gently rolling."
              },
              {
                "title": "Old giants",
                "text": "Parks Canada’s fast facts say the cedars and hemlocks grow up to 1,000 years old and 4 m across in this inland rainforest."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed now",
                "text": "On October 13, 2026 Parks Canada listed the trailhead as closed for the season. Day-use areas close after Canadian Thanksgiving."
              },
              {
                "title": "Getting in",
                "text": "The pavement to the trail is uneven because of root damage."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Hemlock Grove Day Use Area."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free. A Mount Revelstoke and Glacier annual pass is $60.50 for an adult."
          }
        ],
        "link": {
          "label": "Parks Canada: Glacier short hikes",
          "url": "https://parks.canada.ca/pn-np/bc/glacier/activ/randonee-hiking/courte-short"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Loop Brook',
      icon: '🪞',
      tag: 'Railway',
      tagLevel: 'blue',
      meta: '1.7 km loop on the old rail grade · Stone pillars of the 1880s railway · Parts closed after avalanche damage',
      status: {label:'Partly closed',level:'caution'},
      details: {
        "lead": "A loop on the old rail grade. Parks Canada says the stone pillars that once carried the railway track across the valley are among the oldest surviving man-made structures in western Canada.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "1.7 km, about 40 minutes, with minimal elevation change. Natural trail with some steep sections."
              },
              {
                "title": "History",
                "text": "The trail is part of Rogers Pass National Historic Site."
              },
              {
                "title": "Camp nearby",
                "text": "Loop Brook campground has 20 sites, reservations only. The 2027 season runs June 25 to September 19, and bookings open January 13, 2027 at 8 am PT."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closure",
                "text": "Parks Canada closed sections of the 1885 and Loop Brook trails on June 10, 2026 because of damage from large winter avalanches. No end date is given, so check the bulletin first."
              },
              {
                "title": "Trail conditions",
                "text": "Parks Canada’s report from October 29, 2026 lists the short hikes as snow covered, with wet, muddy and slippery sections. Frontcountry trails generally open by mid-June."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Loop Brook Viewpoint, just east of Loop Brook Campground."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free. A Mount Revelstoke and Glacier annual pass is $60.50 for an adult."
          }
        ],
        "link": {
          "label": "Parks Canada: Glacier short hikes",
          "url": "https://parks.canada.ca/pn-np/bc/glacier/activ/randonee-hiking/courte-short"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Abandoned Rails',
      icon: '⚠️',
      tag: 'History',
      tagLevel: 'danger',
      meta: 'Flat 2.4 km return walk on the old rail line · Site of the 1910 avalanche that killed 58',
      status: {label:'Snow covered',level:'caution',until:'2027-06-15'},
      details: {
        "lead": "A flat walk on the historic rail grade between the Rogers Pass Centre and the summit monument. It traces the original 1885 railroad route.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The walk",
                "text": "2.4 km return, about 1 hour, flat with minimal elevation change."
              },
              {
                "title": "1910 avalanche",
                "text": "The trail passes the site of the 1910 avalanche that claimed 58 lives."
              },
              {
                "title": "Longer option",
                "text": "The 1885 Trail is a flat 9.2 km return, about 2 hours."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Trail conditions",
                "text": "Parks Canada’s report from October 29, 2026 lists the short hikes as snow covered, with wet, muddy and slippery sections. Frontcountry trails generally open by mid-June."
              },
              {
                "title": "Avalanche terrain",
                "text": "Trails above the tree line (2,000 m) can be exposed to avalanches at any time of year, especially from November to June."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Rogers Pass summit and Discovery Centre areas."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free. A Mount Revelstoke and Glacier annual pass is $60.50 for an adult."
          }
        ],
        "link": {
          "label": "Parks Canada: Glacier short hikes",
          "url": "https://parks.canada.ca/pn-np/bc/glacier/activ/randonee-hiking/courte-short"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Bear Creek Falls',
      icon: '🪣',
      tag: 'Waterfall',
      tagLevel: 'blue',
      meta: 'Short, steep 1 km return trail · 95 m of climbing · 9 km east of the Discovery Centre',
      status: {label:'Closed for the season',level:'closed',until:'2027-06-15'},
      details: {
        "lead": "A short, steep trail to a waterfall. Parks Canada lists it at 1 km return with 95 m of elevation change.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The trail",
                "text": "1 km return, about 1 hour, 95 m of elevation change. Parks Canada calls it steep, and its trail table rates it moderate."
              },
              {
                "title": "Trailhead",
                "text": "9 km east of the Rogers Pass Discovery Centre."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "No left turn",
                "text": "If you are travelling from the east, there is no left turn. Turn around at the Hermit trailhead and approach from the west."
              },
              {
                "title": "Closed now",
                "text": "On October 13, 2026 Parks Canada listed the trailhead as closed for the season."
              },
              {
                "title": "Bears",
                "text": "Carry bear spray outside your pack where you can reach it. Keep 100 m from bears and other large animals, and 30 m from deer."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "9 km east of the Rogers Pass Discovery Centre."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free. A Mount Revelstoke and Glacier annual pass is $60.50 for an adult."
          }
        ],
        "link": {
          "label": "Parks Canada: Glacier short hikes",
          "url": "https://parks.canada.ca/pn-np/bc/glacier/activ/randonee-hiking/courte-short"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Illecillewaet Valley',
      icon: '🧊',
      tag: 'Glaciers',
      tagLevel: 'purple',
      meta: 'Where Glacier House once stood · Swiss guides from 1899 · Trails to the Illecillewaet Glacier',
      status: {label:'Snow covered',level:'caution',until:'2027-06-15'},
      details: {
        "lead": "The first visitor facilities in the park were built here by the railway. Glacier House offered meals, accommodation, sightseeing, mountaineering and bowling, and closed in 1925.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Swiss guides",
                "text": "In 1899 the Canadian Pacific Railway brought two Swiss guides to work at Glacier House. The trails around the Illecillewaet campground were laid out in that era."
              },
              {
                "title": "Great Glacier",
                "text": "8.4 km return, 320 m of elevation change, about 2.5 hours. Meeting of the Waters is a flat 3.3 km loop, about 30 minutes."
              },
              {
                "title": "A shrinking glacier",
                "text": "The Vaux family first visited in 1887. Since then the Illecillewaet Glacier has receded 1.5 km horizontally and 600 m vertically. In 2018 the park had 129 glaciers, down from 337 four decades earlier."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "From the campground",
                "text": "Parks Canada’s distances start from the valley trailhead. Subtract 2 km if you start at the Illecillewaet campground."
              },
              {
                "title": "Bridges and snow",
                "text": "Seasonal bridges on trails such as Asulkan are removed from late September. On October 29, 2026 Parks Canada listed Great Glacier and Asulkan Valley as snow covered."
              },
              {
                "title": "Avalanche terrain",
                "text": "Trails above 2,000 m can be exposed to avalanches at any time of year, especially from November to June. Winter permits are required for backcountry areas from November 15."
              },
              {
                "title": "Camping 2027",
                "text": "Illecillewaet campground has 60 sites and runs June 18 to October 11. Half the sites stay first-come, first-served."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Winter parking",
            "text": "The Illecillewaet Valley trailhead lot is open and unrestricted in winter."
          },
          {
            "label": "Dogs",
            "text": "Dogs are prohibited in all backcountry areas of the park, under a November 15, 2026 order."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free. A Mount Revelstoke and Glacier annual pass is $60.50 for an adult."
          }
        ],
        "link": {
          "label": "Parks Canada: Swiss guides at Glacier",
          "url": "https://parks.canada.ca/pn-np/bc/glacier/culture/histoire-history/suisse-swiss"
        },
        "checked": "November 2026"
      },
    },
  ],

  wildlifeWarning:
    'Carry bear spray where you can reach it. Keep at least 100 m from bears and other large animals, and 30 m from deer. Dogs are not allowed on the Balu Pass trail or anywhere in the Connaught Creek drainage.',
  wildlife: [
    { name: 'Black Bear', level: 'danger', chance: '★★★☆☆ Valleys and trails' },
    { name: 'Grizzly Bear', level: 'danger', chance: '★★☆☆☆ Backcountry' },
    { name: 'Mountain Caribou', level: 'caution', chance: '★☆☆☆☆ Rare — report sightings' },
    { name: 'Wolverine', level: 'caution', chance: '★☆☆☆☆ Rare — report sightings' },
    { name: 'Cougar', level: 'danger', chance: '★☆☆☆☆ Rare — report sightings' },
    { name: 'Birds', level: 'safe', chance: '★★★★☆ ~235 species in summer' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'Late June — August',
      level: 'safe',
      text: 'The short hiking season. Some trailheads don’t open until late June because of snow and avalanche hazard.',
      rating: 5,
      note: 'Best hiking',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September — October',
      level: 'danger',
      text: 'Cool and quiet. Trail bridges are usually removed in late September or early October, and snow returns early to the high country.',
      rating: 3,
      note: 'Short window',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'November — April',
      level: 'caution',
      text: 'World-class backcountry ski touring for experienced, avalanche-trained skiers only. The Trans-Canada can close for a few hours at a time during avalanche control — check DriveBC before you go.',
      rating: 3,
      note: 'Experts only',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'May — June',
      level: 'olive',
      text: 'Avalanche hazard continues above treeline until June. Low-elevation walks like Hemlock Grove are the safest choice.',
      rating: 2,
      note: 'Avalanche season',
    },
  ],

  trailsNote: {
    title: 'Snow And Avalanches Shape Every Hike',
    text: 'Trails above the tree line (2,000 m) can be exposed to avalanches at any time of year, especially from November to June, and snow can stay on higher trails well into summer. Some trailheads are not accessible until late June, and seasonal bridges come out from late September. From November 15, backcountry areas need a Winter Permit, and dogs are prohibited in all backcountry areas. Carry bear spray outside your pack. Check Parks Canada’s trail report before every hike.',
  },

  trailsUrl: 'https://parks.canada.ca/pn-np/bc/glacier/activ/randonee-hiking/journee-day',
  trailsLinkLabel: 'All Trails On Parks Canada',
  trails: [
    {
      "name": "Avalanche Crest",
      "status": {
        "label": "Avalanche season",
        "level": "caution",
        "until": "2027-05-31"
      },
      "length": "10.2 km return",
      "gain": "795 m gain",
      "time": "5 hours",
      "area": "Illecillewaet Valley",
      "difficulty": "Hard",
      "details": {
        "lead": "Parks Canada calls it one of the best scenic trails in the park. It is a steep climb on a crest that sends avalanches toward the highway in winter.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The climb",
                "text": "10.2 km return with 795 m of climbing, about 5 hours. Parks Canada describes it as steep, on natural trail."
              },
              {
                "title": "The crest",
                "text": "From November through May the crest generates numerous avalanches that threaten the Trans-Canada Highway."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Avalanche terrain",
                "text": "Trails above the tree line (2,000 m) can be exposed to avalanches at any time of year, especially from November to June. Winter permits are required for backcountry areas from November 15."
              },
              {
                "title": "Snow",
                "text": "Snow can stay on higher trails well into summer, and deep snow, hard snow and ice can be unsafe. Some trailheads may not be accessible until late June."
              },
              {
                "title": "Bears",
                "text": "Carry bear spray outside your pack where you can reach it. Keep 100 m from bears and other large animals, and 30 m from deer."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Illecillewaet Valley or Illecillewaet Campground."
          },
          {
            "label": "From the campground",
            "text": "Parks Canada’s distances start at the valley trailhead. If you start at the Illecillewaet campground, subtract 2 km."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: Glacier day hikes",
          "url": "https://parks.canada.ca/pn-np/bc/glacier/activ/randonee-hiking/journee-day"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Asulkan Valley",
      "status": {
        "label": "Bridges removed",
        "level": "caution",
        "until": "2027-06-15"
      },
      "length": "15.8 km return",
      "gain": "870 m gain",
      "time": "6 hours",
      "area": "Illecillewaet Valley",
      "difficulty": "Hard",
      "details": {
        "lead": "A glacier-carved landscape with lush forest, mountain views and waterfalls. It is gently rolling at first, then climbs a steep moraine ridge after 4 km.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The valley",
                "text": "15.8 km return with 870 m of climbing, about 6 hours, on natural trail."
              },
              {
                "title": "Asulkan Cabin",
                "text": "The trail ends at the Asulkan Cabin, which the Alpine Club of Canada makes available to the public by reservation."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Seasonal bridges",
                "text": "Seasonal bridges are removed from late September, and creek crossings may be necessary after that."
              },
              {
                "title": "Now",
                "text": "Parks Canada’s October 29, 2026 report listed the bridges as removed for winter and the trail as snow covered."
              },
              {
                "title": "Avalanche terrain",
                "text": "Trails above the tree line (2,000 m) can be exposed to avalanches at any time of year, especially from November to June. Winter permits are required for backcountry areas from November 15."
              },
              {
                "title": "Bears",
                "text": "Carry bear spray outside your pack where you can reach it. Keep 100 m from bears and other large animals, and 30 m from deer."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Illecillewaet Valley or Illecillewaet Campground."
          },
          {
            "label": "From the campground",
            "text": "Parks Canada’s distances start at the valley trailhead. If you start at the Illecillewaet campground, subtract 2 km."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: Glacier day hikes",
          "url": "https://parks.canada.ca/pn-np/bc/glacier/activ/randonee-hiking/journee-day"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Abbott Ridge",
      "status": {
        "label": "Snow covered",
        "level": "caution",
        "until": "2027-06-15"
      },
      "length": "15.6 km return",
      "gain": "1,030 m gain",
      "time": "6.5 hours",
      "area": "Illecillewaet Valley",
      "difficulty": "Hard",
      "details": {
        "lead": "A very steep climb up into true alpine tundra. The first leg passes Marion Lake.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The climb",
                "text": "15.6 km return with 1,030 m of climbing, about 6.5 hours, on natural trail. Parks Canada calls it very steep."
              },
              {
                "title": "Marion Lake",
                "text": "A steep forested hike to a small subalpine lake along the first leg of the trail: 6.4 km return, 425 m of climbing, about 2.5 hours."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Early season",
                "text": "Take the marked shortcut to avoid a steep snow slope."
              },
              {
                "title": "Avalanche terrain",
                "text": "Trails above the tree line (2,000 m) can be exposed to avalanches at any time of year, especially from November to June. Winter permits are required for backcountry areas from November 15."
              },
              {
                "title": "Snow",
                "text": "Snow can stay on higher trails well into summer, and deep snow, hard snow and ice can be unsafe. Some trailheads may not be accessible until late June."
              },
              {
                "title": "Bears",
                "text": "Carry bear spray outside your pack where you can reach it. Keep 100 m from bears and other large animals, and 30 m from deer."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Illecillewaet Valley or Illecillewaet Campground."
          },
          {
            "label": "From the campground",
            "text": "Parks Canada’s distances start at the valley trailhead. If you start at the Illecillewaet campground, subtract 2 km."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: Glacier day hikes",
          "url": "https://parks.canada.ca/pn-np/bc/glacier/activ/randonee-hiking/journee-day"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Great Glacier",
      "status": {
        "label": "Snow covered",
        "level": "caution",
        "until": "2027-06-15"
      },
      "length": "8.4 km return",
      "gain": "320 m gain",
      "time": "2.5 hours",
      "area": "Illecillewaet Valley",
      "difficulty": "Moderate",
      "details": {
        "lead": "Among the shortest trails of the Illecillewaet area. It gives an excellent panorama of the glacier.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The trail",
                "text": "8.4 km return with 320 m of climbing, about 2.5 hours. Parks Canada describes it as moderately steep, on natural trail and rock."
              },
              {
                "title": "The glacier",
                "text": "The Illecillewaet Glacier has receded 1.5 km horizontally and 600 m vertically since 1887."
              },
              {
                "title": "Shorter walk",
                "text": "Meeting of the Waters is a flat 3.3 km loop, about 30 minutes, from the same trailhead."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Now",
                "text": "Parks Canada’s October 29, 2026 report listed the trail as snow covered."
              },
              {
                "title": "Snow",
                "text": "Snow can stay on higher trails well into summer, and deep snow, hard snow and ice can be unsafe. Some trailheads may not be accessible until late June."
              },
              {
                "title": "Bears",
                "text": "Carry bear spray outside your pack where you can reach it. Keep 100 m from bears and other large animals, and 30 m from deer."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Illecillewaet Valley or Illecillewaet Campground."
          },
          {
            "label": "From the campground",
            "text": "Parks Canada’s distances start at the valley trailhead. If you start at the Illecillewaet campground, subtract 2 km."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: Glacier day hikes",
          "url": "https://parks.canada.ca/pn-np/bc/glacier/activ/randonee-hiking/journee-day"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Hermit Trail",
      "status": {
        "label": "Snow covered",
        "level": "caution",
        "until": "2027-06-15"
      },
      "length": "6.4 km return",
      "gain": "820 m gain",
      "time": "4 hours",
      "area": "1.5 km east of Rogers Pass Discovery Centre",
      "difficulty": "Hard",
      "details": {
        "lead": "Parks Canada calls it known for its epic steepness. It climbs many switchbacks, rock stairs and a rope-assisted scramble.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The climb",
                "text": "6.4 km return with 820 m of climbing, about 4 hours, on natural trail with rock stairs. Parks Canada calls it very steep."
              },
              {
                "title": "Overnight",
                "text": "There is a backcountry campground at an alpine meadow. A permit is required, and the campground is closed for the 2026 season."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Dogs",
                "text": "Dogs are prohibited in all backcountry areas of the park under a November 15, 2026 order."
              },
              {
                "title": "Avalanche terrain",
                "text": "Trails above the tree line (2,000 m) can be exposed to avalanches at any time of year, especially from November to June. Winter permits are required for backcountry areas from November 15."
              },
              {
                "title": "Snow",
                "text": "Snow can stay on higher trails well into summer, and deep snow, hard snow and ice can be unsafe. Some trailheads may not be accessible until late June."
              },
              {
                "title": "Bears",
                "text": "Carry bear spray outside your pack where you can reach it. Keep 100 m from bears and other large animals, and 30 m from deer."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "1.5 km east of the Rogers Pass Discovery Centre."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: Glacier day hikes",
          "url": "https://parks.canada.ca/pn-np/bc/glacier/activ/randonee-hiking/journee-day"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Balu Pass",
      "status": {
        "label": "Bridges removed",
        "level": "caution",
        "until": "2027-06-15"
      },
      "length": "12.8 km return",
      "gain": "780 m gain",
      "time": "4 hours",
      "area": "Rogers Pass Discovery Centre",
      "difficulty": "Moderate",
      "details": {
        "lead": "A trail through avalanche paths into alpine meadows with amazing views, in grizzly country. In summer it requires a group of at least four adults.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The pass",
                "text": "12.8 km return with 780 m of climbing, about 4 hours, on natural trail with rock stairs and steep sections."
              },
              {
                "title": "Access",
                "text": "Access beyond the summit of the pass is strictly regulated."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Group of four",
                "text": "You must hike in a group of 4 or more adults between July 15 and September 30. Grizzly bears are common here."
              },
              {
                "title": "No dogs",
                "text": "Dogs are not permitted on this trail or anywhere in the Connaught Creek drainage."
              },
              {
                "title": "Seasonal bridges",
                "text": "Seasonal bridges are removed from late September, and creek crossings may be necessary after that."
              },
              {
                "title": "Avalanche terrain",
                "text": "Trails above the tree line (2,000 m) can be exposed to avalanches at any time of year, especially from November to June. Winter permits are required for backcountry areas from November 15."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Rogers Pass Discovery Centre."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: Glacier day hikes",
          "url": "https://parks.canada.ca/pn-np/bc/glacier/activ/randonee-hiking/journee-day"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Loop Brook",
      "status": {
        "label": "Partly closed",
        "level": "caution"
      },
      "length": "1.7 km loop",
      "gain": "Minimal gain",
      "time": "40 min",
      "area": "Loop Brook Viewpoint",
      "difficulty": "Easy",
      "details": {
        "lead": "A loop on the old rail grade past stone pillars that once carried the railway across the valley, among the oldest surviving man-made structures in western Canada.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "1.7 km, about 40 minutes, with minimal elevation change. Natural trail with some steep sections."
              },
              {
                "title": "History",
                "text": "The trail is part of Rogers Pass National Historic Site."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closure",
                "text": "Sections of the 1885 and Loop Brook trails were closed on June 10, 2026 because of damage from large winter avalanches. No end date is given, so check the bulletin first."
              },
              {
                "title": "Now",
                "text": "Parks Canada’s October 29, 2026 report listed the trail as snow covered, with wet, muddy and slippery sections."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Loop Brook Viewpoint, just east of Loop Brook Campground."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: Glacier short hikes",
          "url": "https://parks.canada.ca/pn-np/bc/glacier/activ/randonee-hiking/courte-short"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Hemlock Grove Boardwalk",
      "status": {
        "label": "Closed for the season",
        "level": "closed",
        "until": "2027-06-15"
      },
      "length": "350 m loop",
      "gain": "Flat",
      "time": "15 min",
      "area": "Hemlock Grove Day Use",
      "difficulty": "Easy",
      "details": {
        "lead": "A ramped boardwalk offering a barrier-free rainforest experience.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "350 m, about 15 minutes, flat to gently rolling with minimal elevation change."
              },
              {
                "title": "History",
                "text": "Parks Canada says it was developed as a legacy of Rick Hansen’s 1987 Man in Motion World Tour."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed now",
                "text": "On October 13, 2026 Parks Canada listed the trailhead as closed for the season. Day-use areas close after Canadian Thanksgiving."
              },
              {
                "title": "Getting in",
                "text": "The pavement to the trail is uneven because of root damage."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Hemlock Grove Day Use Area."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: Glacier short hikes",
          "url": "https://parks.canada.ca/pn-np/bc/glacier/activ/randonee-hiking/courte-short"
        },
        "checked": "November 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '✈️',
      title: 'By Plane',
      text: 'The park sits about halfway between Calgary and Vancouver. Fly into Calgary (YYC) and drive west on the Trans-Canada, or into Kelowna (YLW) and drive north-east.',
      time: 'Then continue by car on Highway 1',
    },
    {
      icon: '🚗',
      title: 'By Car',
      text: 'The Trans-Canada Highway (Hwy 1) crosses the park over Rogers Pass, between the towns of Revelstoke and Golden. In winter, closures for avalanche control are common — check DriveBC.',
      time: 'Rogers Pass Centre: 9520 Trans-Canada Hwy',
    },
    {
      icon: '🚌',
      title: 'By Bus',
      text: 'Trailheads and day-use areas are spread along Highway 1, so a car is the practical way to explore the park.',
      time: 'Car recommended',
    },
  ],

  entryPass: {
    title: 'Entry Pass Required',
    text: 'A Parks Canada daily pass or Discovery Pass is required. Youth 17 and under enter free.',
    buyText: 'Winter backcountry users must follow Parks Canada’s winter access rules — areas close during avalanche control.',
    url: 'https://reservation.pc.gc.ca',
  },

  stay: [
    {
      icon: '🏕️',
      title: 'Illecillewaet Campground',
      text: 'Set in the old-growth forest of the Illecillewaet Valley, right at the start of the Asulkan, Abbott Ridge, and valley trails.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '🌲',
      title: 'Loop Brook & Mountain Creek',
      text: 'The park’s other two frontcountry campgrounds, along Highway 1. Loop Brook sits beside the historic railway loop.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '🏘️',
      title: 'Revelstoke & Golden',
      text: 'The nearest towns with hotels, restaurants, and services — Revelstoke to the west, Golden to the east.',
      links: [
        { label: 'Revelstoke', url: 'https://www.booking.com/searchresults.html?ss=Revelstoke+British+Columbia', level: 'blue' },
        { label: 'Golden', url: 'https://www.booking.com/searchresults.html?ss=Golden+British+Columbia', level: 'gold' },
      ],
    },
  ],

  practical: [
    {
      icon: '📞',
      title: 'Emergency',
      lines: ['911', 'Emergencies in the park:', '1-877-852-3100'],
    },
    {
      icon: 'ℹ️',
      title: 'Park Information',
      lines: ['250-837-7500', 'mrg.information@pc.gc.ca', 'Rogers Pass Centre'],
    },
    {
      icon: '🏔️',
      title: 'Avalanche Safety',
      text: 'Above treeline, avalanche hazard is real from November to June. Winter travel is for trained, equipped parties only.',
    },
    {
      icon: '🚗',
      title: 'Highway Closures',
      text: 'Avalanche control closes the Trans-Canada about 100 hours a year, usually for a few hours at a time. Check DriveBC.',
    },
    {
      icon: '🐕',
      title: 'Dogs',
      text: 'Not allowed on the Balu Pass trail or in the Connaught Creek drainage. Elsewhere, keep them leashed.',
    },
    {
      icon: '🚁',
      title: 'No Drones',
      text: 'Recreational drones are prohibited in all national parks.',
    },
  ],

  gallery: [],
};

export default GLACIER;
