// Mount Revelstoke National Park — данные страницы /park/mount-revelstoke
//
// Фото: по просьбе — присланный пользователем снимок озера среди гор
// (/bc/parks/mount-revelstoke.jpg), 1568x672. Место съёмки не подтверждено.
// Достопримечательности с иконками, галереи нет.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, "Hiking in Mount Revelstoke National Park" (брошюра,
//   PDF): Giant Cedars 0.5 км петля, 28 м ступеней, 15 мин; Skunk Cabbage
//   1.2 км петля, 30 мин; Inspiration Woods 2.5 км, 133 м; Nels Nelsen Ski
//   Jump 1 км, 78 м, 30 мин ("world records were set"); Summit trail 10 км,
//   1,353 м, 4-5 ч вверх — первый путь к лугам; Lindmark 8 км, 982 м;
//   Fire Lookout 0.5 км — исторический пожарный наблюдательный пункт,
//   панорама 360°; Koo Koo Sint 0.7 км — о Дэвиде Томпсоне; First
//   Footsteps 1 км — искусство коренных народов; Heather Lake 0.4 км;
//   Miller Lake 5.5 км/183 м; Eva Lake 6 км/209 м, 2-3 ч (в одну сторону);
//   Jade Lakes 9 км/428 м до первого озера, 3-4 ч; на вершине 10 троп;
//   луга цветут в августе; виды на Selkirk и Monashee; "единственный в
//   мире внутриматериковый кедровый дождевой лес" (так в брошюре);
//   снег возможен и в августе; ночёвка — пропуск + разрешение на
//   бэккантри-кемпинг; костры запрещены; рыбалка — лицензия нацпарка;
//   экстренная служба 1-877-852-3100; офис 250-837-7500; 30-50 м от
//   большинства животных, 100 м от медведей; собаки на поводке.
// - Parks Canada, Hiking (страница): Meadows in the Sky Parkway открывается
//   по мере таяния снега и закрывается к началу октября; весной (май —
//   конец июня) высокие тропы под снегом и лавиноопасны; выше ~2,000 м
//   лавины возможны ноябрь — июнь; 100 м от медведей, 30 м от оленей;
//   сообщать о встречах с медведями, пумами, росомахами, карибу; клещи.
// - Parks Canada, главная: зимой — снегоступы, фэтбайк, лыжи на дороге;
//   вход бесплатный (Free admission — ссылка на сборы; на странице
//   осторожно "check current fees").
// - Wikipedia: основан в 1914; 260 км²; дорога 26 км, начата в 1911,
//   закончена в 1927; в 1915 на дороге работали интернированные; трамплин
//   с 1915, расширен до олимпийских норм в 1933, самый длинный
//   естественный трамплин в Канаде, последние соревнования в 1971; в
//   парке — часть одного из немногих внутренних умеренных дождевых лесов
//   мира, кедры у Giant Cedars старше 800 лет; небольшое стадо карибу
//   (под угрозой).
// - Шаттл к вершине от Balsam Lake: оператор и цены меняются (в одном
//   источнике — частный Revy Rides) → на странице "check current service".
// - НЕ использовано: высота вершины, даты открытия дороги по годам,
//   кемпинг Snowforest (не подтверждён).

const IMAGE = '/bc/parks/mount-revelstoke.jpg';

export const MOUNT_REVELSTOKE = {
  slug: 'mount-revelstoke',
  name: 'Mount Revelstoke National Park',
  shortName: 'Mount Revelstoke',
  province: 'British Columbia',
  tag: 'Meadows In The Sky · Est. 1914',
  heroImage: IMAGE,
  heroCaption: 'Mount Revelstoke National Park · BC',
  description:
    'Drive to the top of a mountain. The Meadows in the Sky Parkway climbs 26 km from ancient cedar rainforest to subalpine meadows that burst into colour every August — with the Selkirk and Monashee ranges spread out all around you.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1914' },
    { label: 'Area', value: '260 km²' },
    { label: 'Rating', value: '4.6 ★' },
    { label: 'Summit Road', value: '26 km' },
    { label: 'Wildflowers', value: 'Peak In August' },
    { label: 'Old Cedars', value: '800+ Years' },
  ],

  badges: ['Wildflower Meadows', 'Inland Rainforest', 'Ski Jump History'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 3 },
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 3 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 2 },
  ],

  spotlight: {
    tag: 'Meadows In The Sky',
    emoji: '🌼',
    iconSrc: '/icons/attractions/road-mountain-thin.svg',
    title: 'A Road To The Top Of A Mountain',
    text: 'Local mountaineers and skiers built the first trail to the summit in 1910, and work on a road began in 1911. Finished in 1927, the 26 km Meadows in the Sky Parkway now carries visitors from the rainforest of the Columbia Valley to the subalpine meadows on top — for many people, the first time they stand on a mountain summit. Ten short and long trails start from the top.',
    stats: [
      { value: '1910', label: 'First summit trail', level: 'gold' },
      { value: '1927', label: 'Parkway completed', level: 'blue' },
      { value: '26 km', label: 'From valley to summit', level: 'safe' },
      { value: 'August', label: 'Wildflower peak', level: 'danger' },
    ],
  },

  attractions: [
    {
      name: 'Meadows in the Sky Parkway',
      icon: '🛣️',
      tag: 'Iconic',
      tagLevel: 'gold',
      meta: '26 km paved road to the subalpine meadows · Roadside viewpoints · Closed for the season, opens to the snowline on the May long weekend',
      status: {label:'Closed for the season',level:'closed',until:'2027-05-24'},
      details: {
        "lead": "A winding 26 km road that climbs from 470 m on the Trans-Canada Highway to 1,835 m at Balsam Lake, with roadside viewpoints on the way up.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Viewpoints",
                "text": "Revelstoke at 5 km, Rainforest at 6.5 km, Monashee at 8 km, Columbia at 12 km, Eagle Pass at 13 km and Panorama Point at 24 km."
              },
              {
                "title": "The summit",
                "text": "The summit is a 1 km walk by trail or paved road from the Balsam Lake parking area. Parks Canada says summit parking is limited, so arrive early."
              },
              {
                "title": "Winter",
                "text": "Parks Canada’s home page invites visitors to travel the parkway on Nordic skis in winter."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Seasons",
                "text": "The road opens as the snow melts, up to the snowline on the May long weekend, and the summit area is usually open from early July to the end of September. Parks Canada gives no fixed dates, and it closes by early October because of snow."
              },
              {
                "title": "Closed now",
                "text": "On November 2, 2026 Parks Canada listed the parkway as closed for the season, closed to motorized vehicles."
              },
              {
                "title": "Vehicle rules",
                "text": "Buses, RVs and other vehicles over 7.9 m (26 ft) are not permitted, nor are towed trailers or vehicles. You can leave them at the Nels Nelsen Historic Area, 0.5 km up the parkway."
              },
              {
                "title": "Dogs and shuttles",
                "text": "Dogs are not allowed above Columbia Viewpoint (12 km). Parks Canada lists Revy Rides and Mount Revelstoke Shuttle, with schedules and fares on the operators’ own pages."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Figures differ",
            "text": "Parks Canada’s parkway page says 26 km. Its hours page says a 25 km road with roughly 1,600 m of climb."
          },
          {
            "label": "Park office",
            "text": "301 W 3rd Street, Revelstoke. Open Monday to Friday, 8 am to 12 pm and 1 pm to 4 pm. Phone 250-837-7500."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free. A Mount Revelstoke and Glacier annual pass is $60.50 for an adult."
          }
        ],
        "link": {
          "label": "Parks Canada: Meadows in the Sky Parkway",
          "url": "https://parks.canada.ca/pn-np/bc/revelstoke/activ/promenade-parkway"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Summit Wildflower Meadows',
      icon: '🌼',
      tag: 'Wildflowers',
      tagLevel: 'danger',
      meta: 'Subalpine meadows reached from Balsam Lake · Prime hiking season early July to mid-September · Short loops past Heather Lake',
      status: {label:'Snow covered',level:'caution',until:'2027-06-30'},
      details: {
        "lead": "The subalpine wildflower meadows near the summit. Parks Canada’s prime hiking season is early July to mid-September, when the road gives access to them.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Short loops",
                "text": "Heather Lake is a 400 m loop, about 10 minutes, with at least three species of mountain heather. Balsam Lake is a 500 m loop, about 10 minutes."
              },
              {
                "title": "Eagle Knoll",
                "text": "1 km return, 27 m of climbing, about 30 minutes."
              },
              {
                "title": "Upper Summit Trail",
                "text": "2 km return, 91 m of climbing, about 40 minutes. Parks Canada says that if the flowers are at their peak, you will see some of the best displays along the road."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Protect the alpine",
                "text": "The alpine vegetation is fragile, so stay on the trail. Dogs are not permitted on the summit trails."
              },
              {
                "title": "Snow now",
                "text": "On November 2, 2026 Parks Canada listed the summit trails as snow covered. Trails above the tree line (2,000 m) can be exposed to avalanches, especially from November to June."
              },
              {
                "title": "Bears and ticks",
                "text": "Carry bear spray outside your pack and keep 100 m from bears and 30 m from deer. Ticks carrying Lyme disease may be present, so check yourself and your pet after hiking."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Getting there",
            "text": "Drive the parkway to Balsam Lake. The parkway is closed for the season."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free. A Mount Revelstoke and Glacier annual pass is $60.50 for an adult."
          }
        ],
        "link": {
          "label": "Parks Canada: summit short hikes",
          "url": "https://parks.canada.ca/pn-np/bc/revelstoke/activ/randonee-hiking/sommet-court-summit-short"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Giant Cedars Boardwalk',
      icon: '🌲',
      tag: 'Rainforest',
      tagLevel: 'safe',
      meta: 'A 500 m boardwalk through inland rainforest · Some cedars over 500 years old · 30 km east of Revelstoke',
      status: {label:'Closed for the season',level:'closed',until:'2027-05-24'},
      details: {
        "lead": "A boardwalk with stairs through inland rainforest. Parks Canada says some of the cedars here are over 500 years old.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The walk",
                "text": "500 m out and back, about 15 minutes, with 28 m of elevation change. Gently rolling boardwalk with stairs."
              },
              {
                "title": "Location",
                "text": "30 km east of Revelstoke on the Trans-Canada Highway."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed now",
                "text": "Parks Canada listed the trail as closed for the season, with repair work in progress on October 13, 2026."
              },
              {
                "title": "Bears and ticks",
                "text": "Carry bear spray outside your pack and keep 100 m from bears and 30 m from deer. Ticks carrying Lyme disease may be present, so check yourself and your pet after hiking."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "30 km east of Revelstoke on the Trans-Canada Highway."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free. A Mount Revelstoke and Glacier annual pass is $60.50 for an adult."
          }
        ],
        "link": {
          "label": "Parks Canada: roadside walks",
          "url": "https://parks.canada.ca/pn-np/bc/revelstoke/activ/randonee-hiking/autoroute-highway"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Skunk Cabbage Boardwalk',
      icon: '🌿',
      tag: 'Wetland',
      tagLevel: 'olive',
      meta: '1.2 km boardwalk through a Columbia Mountain wetland · Three viewing platforms · Rerouted and repaired after flood damage',
      status: {label:'Closed for the season',level:'closed',until:'2027-05-24'},
      details: {
        "lead": "A boardwalk through a wetland with three viewing platforms. Parks Canada says it has been rerouted and repaired after flood damage.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The walk",
                "text": "1.2 km out and back, about 30 minutes, with 10 m of elevation change on boardwalk."
              },
              {
                "title": "Picnic area",
                "text": "The picnic area is 28 km east of Revelstoke."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed now",
                "text": "Parks Canada listed the boardwalk as closed for the season on October 14, 2026."
              },
              {
                "title": "Bears and ticks",
                "text": "Carry bear spray outside your pack and keep 100 m from bears and 30 m from deer. Ticks carrying Lyme disease may be present, so check yourself and your pet after hiking."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Location",
            "text": "Picnic area 28 km east of Revelstoke on the Trans-Canada Highway."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free. A Mount Revelstoke and Glacier annual pass is $60.50 for an adult."
          }
        ],
        "link": {
          "label": "Parks Canada: roadside walks",
          "url": "https://parks.canada.ca/pn-np/bc/revelstoke/activ/randonee-hiking/autoroute-highway"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Summit Fire Lookout',
      icon: '🔭',
      tag: 'Viewpoint',
      tagLevel: 'blue',
      meta: 'Historic fire lookout built in 1927 · 500 m return from the Upper Summit Shelter · Closed for maintenance',
      status: {label:'Closed for maintenance',level:'closed'},
      details: {
        "lead": "A short, steep trail to the summit fire lookout. Parks Canada says it was built in 1927 and operated until 1988, and it is a Federal Heritage Building.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The trail",
                "text": "500 m return, about 10 minutes, with 11 m of climbing. Paved and natural trail, steep."
              },
              {
                "title": "History",
                "text": "The tower person would look for forest fires from the upper story."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed",
                "text": "The trail is closed for maintenance until further notice, per Parks Canada’s November 2, 2026 report. A bulletin, Area Closed – Fire Lookout (Fire Tower) Trail, was issued on July 9, 2026."
              },
              {
                "title": "Dogs",
                "text": "Dogs are not permitted on this trail."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Upper Summit Shelter."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free. A Mount Revelstoke and Glacier annual pass is $60.50 for an adult."
          }
        ],
        "link": {
          "label": "Parks Canada: summit short hikes",
          "url": "https://parks.canada.ca/pn-np/bc/revelstoke/activ/randonee-hiking/sommet-court-summit-short"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Nels Nelsen Ski Jump',
      icon: '⛷️',
      tag: 'History',
      tagLevel: 'purple',
      meta: 'The only ski jump in Canada where world records were set · Lower trails open year-round · 0.5 km up the parkway',
      details: {
        "lead": "Parks Canada calls it the historic site of the only ski jump in Canada where world records were set.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The trail",
                "text": "Parks Canada’s hiking brochure lists a 1 km trail with 78 m of climbing, about 30 minutes."
              },
              {
                "title": "Beaver Lodge",
                "text": "The Nels Nelsen Historic Area also has the Beaver Lodge bike park."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Open now",
                "text": "The lower trails are open year-round. In winter the road is plowed to the Nels Nelsen parking area."
              },
              {
                "title": "Trailers",
                "text": "Towed trailers and vehicles are not allowed up the parkway. You can leave them in the Nels Nelsen Historic Area."
              },
              {
                "title": "Bears",
                "text": "On November 2, 2026 Parks Canada reported black bears in the area, and a bear with cubs on the Nels’ Knickers trail."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Location",
            "text": "Nels Nelsen Historic Area, 0.5 km up the Meadows in the Sky Parkway."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free. A Mount Revelstoke and Glacier annual pass is $60.50 for an adult."
          }
        ],
        "link": {
          "label": "Parks Canada: things to do",
          "url": "https://parks.canada.ca/pn-np/bc/revelstoke/activ"
        },
        "checked": "November 2026"
      },
    },
  ],

  wildlifeWarning:
    'Carry bear spray where you can reach it. Keep at least 100 m from bears and 30 m from deer and other smaller animals. Leave earbuds out so you can hear what’s around you, and check yourself and your pets for ticks.',
  wildlife: [
    { name: 'Black Bear', level: 'danger', chance: '★★★☆☆ Valleys and parkway' },
    { name: 'Grizzly Bear', level: 'danger', chance: '★★☆☆☆ Backcountry' },
    { name: 'Mountain Caribou', level: 'caution', chance: '★☆☆☆☆ Rare — report sightings' },
    { name: 'Wolverine', level: 'caution', chance: '★☆☆☆☆ Rare — report sightings' },
    { name: 'Cougar', level: 'danger', chance: '★☆☆☆☆ Rare — report sightings' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'July — August',
      level: 'safe',
      text: 'The parkway opens up to the summit as the snow melts. Wildflowers peak in August. Even in summer, pack warm layers — snow is possible in August on the high trails.',
      rating: 5,
      note: 'Wildflowers',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September',
      level: 'danger',
      text: 'Quiet, crisp days on the summit trails. The Meadows in the Sky Parkway closes by early October.',
      rating: 3,
      note: 'Short season',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'November — April',
      level: 'caution',
      text: 'The parkway becomes a snowy playground for snowshoeing, fat biking, and Nordic skiing. Avalanche terrain above treeline is for trained backcountry users only.',
      rating: 3,
      note: 'Snowshoe & ski',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'May — June',
      level: 'olive',
      text: 'The valley boardwalks open first. High trails stay snow-bound and avalanche-prone until late June, and the parkway opens in stages as snow melts.',
      rating: 2,
      note: 'Valley trails only',
    },
  ],

  trailsNote: {
    title: 'Snow Can Linger Into Summer',
    text: 'Most trails start from the Meadows in the Sky Parkway, which opens as the snow melts and closes by early October. Parks Canada’s prime hiking season is early July to mid-September. Eva, Miller and Jade Lakes are backcountry hikes, and any overnight trip needs a backcountry permit. Dogs are not allowed above Columbia Viewpoint (12 km), and trails above the tree line (2,000 m) can be exposed to avalanches, especially from November to June.',
  },

  trailsUrl: 'https://parks.canada.ca/pn-np/bc/revelstoke/activ/randonee-hiking',
  trailsLinkLabel: 'All Trails On Parks Canada',
  trails: [
    {
      "name": "Eva Lake",
      "status": {
        "label": "Snow covered",
        "level": "caution",
        "until": "2027-06-30"
      },
      "length": "14.2 km return",
      "gain": "465 m gain",
      "time": "5–7 hours",
      "area": "Upper Summit shuttle stop · Backcountry",
      "difficulty": "Moderate",
      "details": {
        "lead": "A summit lake hike on natural trail that is gently rolling with short, steep sections. It starts at the Upper Summit shuttle bus stop.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The hike",
                "text": "14.2 km return with 465 m of climbing, 5 to 7 hours."
              },
              {
                "title": "The lake",
                "text": "Eva Lake is 12 m deep. Parks Canada also mentions a 1920s warden cabin."
              },
              {
                "title": "Continue",
                "text": "Miller Lake and Jade Lakes start from the same shuttle stop."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Parkway",
                "text": "The Meadows in the Sky Parkway was closed for the season to motorized vehicles on November 2, 2026. It usually opens to the summit area from early July to the end of September, and Parks Canada lists Revy Rides and Mount Revelstoke Shuttle for the upper stops."
              },
              {
                "title": "Now",
                "text": "Parks Canada listed the trail as snow covered on November 2, 2026."
              },
              {
                "title": "Overnight",
                "text": "The backcountry campground is designated, and a permit is required for overnight trips. Parks Canada listed it as closed for the season on October 12, 2026."
              },
              {
                "title": "Bears and ticks",
                "text": "Carry bear spray outside your pack. Keep 100 m from bears and 30 m from deer. Ticks carrying Lyme disease may be present, so check yourself and your pet after hiking."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Upper Summit shuttle bus stop."
          },
          {
            "label": "Popularity",
            "text": "Parks Canada does not rank its trails by popularity."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free. A Mount Revelstoke and Glacier annual pass is $60.50 for an adult."
          }
        ],
        "link": {
          "label": "Parks Canada: summit day hikes",
          "url": "https://parks.canada.ca/pn-np/bc/revelstoke/activ/randonee-hiking/sommet-journee-summit-day"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Jade Lakes",
      "status": {
        "label": "Snow covered",
        "level": "caution",
        "until": "2027-06-30"
      },
      "length": "18.8 km return",
      "gain": "714 m gain",
      "time": "6–8 hours",
      "area": "Upper Summit shuttle stop · Backcountry",
      "difficulty": "Hard",
      "details": {
        "lead": "The longest of the summit lake hikes, rolling with long, steep sections. Take the right fork at the second junction, at 5.4 km.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The hike",
                "text": "18.8 km return with 714 m of climbing, 6 to 8 hours."
              },
              {
                "title": "The lakes",
                "text": "Upper Jade is 14 m deep and Lower Jade is 23 m deep. They are ice-free from late July to mid-October."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Parkway",
                "text": "The Meadows in the Sky Parkway was closed for the season to motorized vehicles on November 2, 2026. It usually opens to the summit area from early July to the end of September, and Parks Canada lists Revy Rides and Mount Revelstoke Shuttle for the upper stops."
              },
              {
                "title": "Now",
                "text": "Parks Canada listed the trail as snow covered on November 2, 2026."
              },
              {
                "title": "Overnight",
                "text": "The backcountry campground is designated, and a permit is required for overnight trips. Parks Canada listed it as closed for the season on October 12, 2026."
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
            "text": "Upper Summit shuttle bus stop."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free. A Mount Revelstoke and Glacier annual pass is $60.50 for an adult."
          }
        ],
        "link": {
          "label": "Parks Canada: summit day hikes",
          "url": "https://parks.canada.ca/pn-np/bc/revelstoke/activ/randonee-hiking/sommet-journee-summit-day"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Miller Lake",
      "status": {
        "label": "Snow covered",
        "level": "caution",
        "until": "2027-06-30"
      },
      "length": "11.6 km return",
      "gain": "405 m gain",
      "time": "4–6 hours",
      "area": "Upper Summit shuttle stop · Backcountry",
      "difficulty": "Moderate",
      "details": {
        "lead": "A summit lake hike on natural trail, shorter than Eva Lake or Jade Lakes.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The hike",
                "text": "11.6 km return with 405 m of climbing, 4 to 6 hours."
              },
              {
                "title": "The lake",
                "text": "Miller Lake is 27 m deep and ice-free from mid-July to mid-October."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Parkway",
                "text": "The Meadows in the Sky Parkway was closed for the season to motorized vehicles on November 2, 2026. It usually opens to the summit area from early July to the end of September, and Parks Canada lists Revy Rides and Mount Revelstoke Shuttle for the upper stops."
              },
              {
                "title": "Now",
                "text": "Parks Canada listed the trail as snow covered on November 2, 2026."
              },
              {
                "title": "Avalanche terrain",
                "text": "Trails above the tree line (2,000 m) can be exposed to avalanches at any time of year, especially from November to June."
              },
              {
                "title": "Bears and ticks",
                "text": "Carry bear spray outside your pack. Keep 100 m from bears and 30 m from deer. Ticks carrying Lyme disease may be present, so check yourself and your pet after hiking."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Upper Summit shuttle bus stop."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free. A Mount Revelstoke and Glacier annual pass is $60.50 for an adult."
          }
        ],
        "link": {
          "label": "Parks Canada: summit day hikes",
          "url": "https://parks.canada.ca/pn-np/bc/revelstoke/activ/randonee-hiking/sommet-journee-summit-day"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Summit Trail",
      "status": {
        "label": "Snow at high elevation",
        "level": "caution",
        "until": "2027-06-30"
      },
      "length": "10 km one way",
      "gain": "1,353 m gain",
      "time": "4–5 hours uphill",
      "area": "Lower mountain · Nels Nelsen lot",
      "difficulty": "Hard",
      "details": {
        "lead": "Parks Canada’s trail conditions page lists the Summit Trail and the Lindmark Trail as difficult. Its hiking brochure calls the Summit Trail the first route to the meadows.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The climb",
                "text": "Parks Canada’s brochure lists 10 km with 1,353 m of climbing, 4 to 5 hours uphill."
              },
              {
                "title": "Lindmark",
                "text": "The Lindmark Trail is the other difficult route, listed at 8 km with 982 m of climbing."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Snow",
                "text": "On November 2, 2026 Parks Canada reported early winter conditions and snow at higher elevations."
              },
              {
                "title": "Avalanche terrain",
                "text": "Trails above the tree line (2,000 m) can be exposed to avalanches at any time of year, especially from November to June."
              },
              {
                "title": "Bears and ticks",
                "text": "Carry bear spray outside your pack. Keep 100 m from bears and 30 m from deer. Ticks carrying Lyme disease may be present, so check yourself and your pet after hiking."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Listed at the Nels Nelsen parking lot on the lower parkway. Check Parks Canada’s trail map before you go."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free. A Mount Revelstoke and Glacier annual pass is $60.50 for an adult."
          }
        ],
        "link": {
          "label": "Parks Canada: trail conditions",
          "url": "https://parks.canada.ca/pn-np/bc/revelstoke/activ/randonee-hiking/etat-sentiers-trail-conditions"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Giant Cedars Boardwalk",
      "status": {
        "label": "Closed for the season",
        "level": "closed",
        "until": "2027-05-24"
      },
      "length": "500 m out and back",
      "gain": "28 m (stairs)",
      "time": "15 min",
      "area": "30 km east of Revelstoke",
      "difficulty": "Easy",
      "details": {
        "lead": "A boardwalk with stairs through inland rainforest. Parks Canada says some of the cedars here are over 500 years old.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The walk",
                "text": "500 m out and back, about 15 minutes, with 28 m of elevation change. Gently rolling."
              },
              {
                "title": "Location",
                "text": "30 km east of Revelstoke on the Trans-Canada Highway."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed now",
                "text": "Parks Canada listed the trail as closed for the season, with repair work in progress on October 13, 2026."
              },
              {
                "title": "Bears and ticks",
                "text": "Carry bear spray outside your pack. Keep 100 m from bears and 30 m from deer. Ticks carrying Lyme disease may be present, so check yourself and your pet after hiking."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "30 km east of Revelstoke on the Trans-Canada Highway."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free. A Mount Revelstoke and Glacier annual pass is $60.50 for an adult."
          }
        ],
        "link": {
          "label": "Parks Canada: roadside walks",
          "url": "https://parks.canada.ca/pn-np/bc/revelstoke/activ/randonee-hiking/autoroute-highway"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Skunk Cabbage Boardwalk",
      "status": {
        "label": "Closed for the season",
        "level": "closed",
        "until": "2027-05-24"
      },
      "length": "1.2 km out and back",
      "gain": "10 m",
      "time": "30 min",
      "area": "28 km east of Revelstoke",
      "difficulty": "Easy",
      "details": {
        "lead": "A boardwalk through a wetland with three viewing platforms. Parks Canada says it has been rerouted and repaired after flood damage.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The walk",
                "text": "1.2 km out and back, about 30 minutes, with 10 m of elevation change."
              },
              {
                "title": "Picnic area",
                "text": "The picnic area is 28 km east of Revelstoke."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed now",
                "text": "Parks Canada listed the boardwalk as closed for the season on October 14, 2026."
              },
              {
                "title": "Bears and ticks",
                "text": "Carry bear spray outside your pack. Keep 100 m from bears and 30 m from deer. Ticks carrying Lyme disease may be present, so check yourself and your pet after hiking."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Location",
            "text": "Picnic area 28 km east of Revelstoke on the Trans-Canada Highway."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free. A Mount Revelstoke and Glacier annual pass is $60.50 for an adult."
          }
        ],
        "link": {
          "label": "Parks Canada: roadside walks",
          "url": "https://parks.canada.ca/pn-np/bc/revelstoke/activ/randonee-hiking/autoroute-highway"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Fire Lookout",
      "status": {
        "label": "Closed for maintenance",
        "level": "closed"
      },
      "length": "500 m return",
      "gain": "11 m",
      "time": "10 min",
      "area": "Upper Summit Shelter",
      "difficulty": "Easy",
      "details": {
        "lead": "A short, steep paved and natural trail to the summit fire lookout, built in 1927 and in operation until 1988. It is a Federal Heritage Building.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The trail",
                "text": "500 m return, about 10 minutes, with 11 m of climbing."
              },
              {
                "title": "History",
                "text": "The tower person would look for forest fires from the upper story."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed",
                "text": "The trail is closed for maintenance until further notice, per Parks Canada’s November 2, 2026 report. A closure bulletin was issued on July 9, 2026."
              },
              {
                "title": "Dogs",
                "text": "Dogs are not permitted on this trail."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Upper Summit Shelter."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free. A Mount Revelstoke and Glacier annual pass is $60.50 for an adult."
          }
        ],
        "link": {
          "label": "Parks Canada: summit short hikes",
          "url": "https://parks.canada.ca/pn-np/bc/revelstoke/activ/randonee-hiking/sommet-court-summit-short"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Koo Koo Sint",
      "status": {
        "label": "Snow covered",
        "level": "caution",
        "until": "2027-06-30"
      },
      "length": "1 km loop",
      "gain": "28 m",
      "time": "20 min",
      "area": "Summit area",
      "difficulty": "Easy",
      "details": {
        "lead": "A short summit loop about David Thompson, whom Parks Canada calls the man who looks at the stars.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "1 km, about 20 minutes, with 28 m of climbing on natural, gently rolling trail."
              },
              {
                "title": "History",
                "text": "The last reach canoed by Thompson’s team was in 1811."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Now",
                "text": "Parks Canada listed the summit trails as snow covered on November 2, 2026."
              },
              {
                "title": "Protect the alpine",
                "text": "The alpine vegetation is fragile, so stay on the trail. Dogs are not permitted."
              },
              {
                "title": "Parkway",
                "text": "The Meadows in the Sky Parkway was closed for the season to motorized vehicles on November 2, 2026. It usually opens to the summit area from early July to the end of September, and Parks Canada lists Revy Rides and Mount Revelstoke Shuttle for the upper stops."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Summit area, reached from the Balsam Lake parking area."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free. A Mount Revelstoke and Glacier annual pass is $60.50 for an adult."
          }
        ],
        "link": {
          "label": "Parks Canada: summit short hikes",
          "url": "https://parks.canada.ca/pn-np/bc/revelstoke/activ/randonee-hiking/sommet-court-summit-short"
        },
        "checked": "November 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '✈️',
      title: 'By Plane',
      text: 'Fly into Kelowna (YLW) or Calgary (YYC) and drive to the town of Revelstoke on the Trans-Canada Highway. The park sits right next to town.',
      time: 'Then a short drive from Revelstoke',
    },
    {
      icon: '🚗',
      title: 'By Car',
      text: 'The Meadows in the Sky Parkway starts just outside Revelstoke and climbs 26 km to the summit area. The rainforest boardwalks are right on the Trans-Canada Highway east of town.',
      time: 'Parkway: snow-free season only',
    },
    {
      icon: '🚐',
      title: 'Summit Shuttle',
      text: 'The last stretch from Balsam Lake to the summit has been served by a shuttle in summer. Service and operators change — check with Parks Canada before you go.',
      time: 'Check current service',
    },
  ],

  entryPass: {
    title: 'Park Pass Required',
    text: 'Check current Parks Canada fees before your visit. Youth 17 and under enter free.',
    buyText: 'Overnight trips to Eva or Jade Lakes need a backcountry camping permit.',
    url: 'https://reservation.pc.gc.ca',
  },

  stay: [
    {
      icon: '⛺',
      title: 'Backcountry Camping',
      text: 'Backcountry campsites near Eva and Jade Lakes. A park pass and backcountry permit are required; open fires are not allowed.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '🏘️',
      title: 'Revelstoke',
      text: 'The town of Revelstoke sits at the foot of the mountain, with hotels, restaurants, and services — the natural base for the park and nearby Glacier National Park.',
      links: [
        { label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Revelstoke+British+Columbia', level: 'blue' },
        { label: 'Airbnb', url: 'https://www.airbnb.ca/s/Revelstoke--British-Columbia', level: 'danger' },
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
      lines: ['250-837-7500', 'mrg.information@pc.gc.ca', 'Revelstoke office'],
    },
    {
      icon: '📶',
      title: 'Cell Service',
      text: 'Reception is unreliable on the mountain. Tell someone your plans before you hike.',
    },
    {
      icon: '🔥',
      title: 'No Open Fires',
      text: 'Open fires are not allowed in the backcountry.',
    },
    {
      icon: '🎣',
      title: 'Fishing',
      text: 'A National Park fishing licence is required.',
    },
    {
      icon: '🌸',
      title: 'Leave It Be',
      text: 'Wildflowers, berries, rocks, and antlers are protected — leave them for others to enjoy.',
    },
  ],

  gallery: [],
};

export default MOUNT_REVELSTOKE;
