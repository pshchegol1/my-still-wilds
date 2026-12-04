// Wood Buffalo National Park — данные страницы /park/wood-buffalo
//
// Фото: по просьбе — присланный пользователем снимок стада бизонов на
// степи (/ab/parks/wood-buffalo.jpg); место съёмки не подтверждено.
// Достопримечательности с иконками, галереи нет.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, Wood Buffalo (главная): на границе Альберты и NWT;
//   крупнейший национальный парк Канады; бореальные равнины, крупнейшие в
//   мире стада лесных бизонов, важное место журавлей-кликунов, карст и
//   пещеры, дельта Peace-Athabasca; традиционная территория дене, кри и
//   метисов; крупнейший в мире заповедник тёмного неба (лучше всего с
//   осени до весны); открыт круглый год, услуги май — октябрь; Fort Smith
//   Visitor Centre 867-872-7960; Fort Chipewyan 780-697-3662; закрытия
//   после пожаров 2023 года; дроны запрещены (штраф до $25,000).
// - Wikipedia: основан в 1922; 44,741 км² (на карточке было 44,807 —
//   исправлено на цифру Wikipedia); второй по
//   величине нацпарк мира; ЮНЕСКО 1983; тёмное небо — 28 июня 2013 (RASC);
//   ~3,000 лесных бизонов (гибридизированы с равнинными); одно из двух
//   известных мест гнездования журавля-кликуна; самая длинная бобровая
//   плотина в мире ~850 м, найдена в 2007 по спутниковым снимкам; Neon Lake
//   Springs; Peace-Athabasca — одна из крупнейших пресноводных дельт мира;
//   Рамсарское угодье; дорога круглый год до Fort Smith (Mackenzie Hwy →
//   Hwy 5 у Hay River); рейсы из Edmonton в Fort Smith и Fort Chipewyan;
//   зимняя ледовая дорога из Fort McMurray через Fort Chipewyan.
// - Parks Canada, Hiking: Salt Plains Access 350 м в одну сторону, крутой
//   спуск; Salt River Meadows 2.2 км петля; Karstland — закрыт (обвал
//   карстовой воронки); Grosbeak, Salt Pan, Benchmark, Lane Lake —
//   закрыты; Lakeside — частично (до Kettle Point); Rainbow Lake 12 км т/о.
// - Parks Canada brochure: Salt Plains — 370 км².
// - Parks Canada, Camping: Pine Lake — 60 км к югу от Fort Smith, на
//   берегу карстового озера; с выходных Victoria Day до 30 сентября;
//   пляж, кухонный навес, площадка; вода не питьевая; есть домики
//   (число в источниках расходится → без числа).
// - Журавли-кликуны: ~540 птиц зимой 2025-26 (USFWS) — см. whooping-crane.js.
// - НЕ использовано: число посетителей как "факт" (2,399 в 2022-23 есть в
//   Wikipedia, но не указываю), фестиваль тёмного неба (не подтверждён).

const IMAGE = '/ab/parks/wood-buffalo.jpg';

export const WOOD_BUFFALO = {
  slug: 'wood-buffalo',
  name: 'Wood Buffalo National Park',
  shortName: 'Wood Buffalo',
  province: 'Alberta · NWT',
  tag: 'UNESCO World Heritage · Est. 1922',
  heroImage: IMAGE,
  heroCaption: 'Wood Buffalo National Park · AB / NWT',
  description:
    'Canada’s largest national park — bigger than Switzerland. Created in 1922 to save the last wood bison, it protects the world’s largest wood bison herds, the nesting grounds of the last natural wild whooping crane flock, vast salt plains, and the world’s largest Dark Sky Preserve.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1922' },
    { label: 'Area', value: '44,741 km²' },
    { label: 'Rating', value: '4.6 ★' },
    { label: 'Wood Bison', value: '~3,000' },
    { label: 'UNESCO', value: '★ 1983' },
    { label: 'Dark Sky', value: 'World’s Largest' },
  ],

  badges: ['Largest In Canada', 'Wood Bison', 'Dark Sky Preserve'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 4 },
    { icon: '🌌', label: 'Winter', level: 'blue', rating: 3 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 3 },
  ],

  spotlight: {
    tag: 'A Park Of Records',
    emoji: '🦬',
    title: 'Bison, Cranes, And A World Of Dark Sky',
    text: 'Wood Buffalo is the second-largest national park in the world. It was created to protect the last wood bison and now holds about 3,000 of them. It is one of only two places on Earth where whooping cranes have been known to nest, and its Peace-Athabasca Delta is one of the largest freshwater deltas in the world. In 2013 it became the world’s largest Dark Sky Preserve — and in 2007, satellite images revealed the world’s longest beaver dam here, about 850 m long.',
    stats: [
      { value: '44,741 km²', label: 'Largest park in Canada', level: 'gold' },
      { value: '~3,000', label: 'Wood bison', level: 'danger' },
      { value: '~850 m', label: 'Longest beaver dam', level: 'blue' },
      { value: '2013', label: 'Dark Sky Preserve', level: 'safe' },
    ],
  },

  attractions: [
    {
      name: 'Salt Plains',
      icon: '🧂',
      tag: 'Iconic',
      tagLevel: 'gold',
      meta: 'A 370 km² salt plain · Steep 350 m trail down from the viewpoint · Salt River Meadows loop 2.2 km',
      status: {label:'Salt River trails closed',level:'caution'},
      details: {
        "lead": "A vast salt plain. From the Salt Plains Viewpoint a steep trail leads down onto the flats, and the Salt River Day Use Area is 24 km south of Fort Smith.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Salt Plains Access",
                "text": "Moderate, 350 m one way (700 m return), a steep descent from the viewpoint. Parks Canada lists it as open, with dogs on a leash."
              },
              {
                "title": "Salt River Meadows",
                "text": "A moderate 2.2 km loop that starts across Pine Lake Road from the Salt River Day Use Area parking lot. Parks Canada lists it as open, with stream crossings."
              },
              {
                "title": "Day-use area",
                "text": "Flushable outhouses, the Dëldël Kué Day Use Shelter with a wood stove, a community fire pit, picnic tables and firewood. Red-sided garter snakes emerge in late April and early May."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed trails",
                "text": "On August 28, 2026 Parks Canada closed the Karstland trail (except the snake pit area), Salt Pan Lake, Benchmark Creek including the Grosbeak route, Lane Lake and part of the Lakeside Trail because of 2023 wildfire hazards. No end date is given."
              },
              {
                "title": "Wildfire closures",
                "text": "Area closures from the 2023 fires remain in place because of hazards such as damaged trees and debris. Fire danger was low when Parks Canada ended its 2026 updates on September 18."
              },
              {
                "title": "Bison",
                "text": "Parks Canada’s fire page asks drivers to be alert for bison and other wildlife on or near the road. Give them plenty of room."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Location",
            "text": "Salt River Day Use Area, 24 km south of Fort Smith, N.W.T."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or 1-877-852-3100 or 867-872-0404 for wildlife, wildfire and rescue. Cell coverage is not reliable anywhere in the park, so carry a satellite messenger or phone."
          },
          {
            "label": "Visitor centres",
            "text": "Fort Smith (867-872-7960) is closed from October 1, 2026 and expected to reopen May 1, 2027. Fort Chipewyan (780-697-3662) is open Monday to Friday, 8 am to noon and 1 to 4:30 pm."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking in Wood Buffalo",
          "url": "https://parks.canada.ca/pn-np/nt/woodbuffalo/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Wood Bison',
      icon: '🦬',
      tag: 'Wildlife',
      tagLevel: 'danger',
      meta: 'About 3,000 wood bison · The largest free-roaming, self-regulating wood bison herd left in the world',
      details: {
        "lead": "Parks Canada says Wood Buffalo is home to around 3,000 wood bison, the largest free-roaming, self-regulating wood bison herd left in the world.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Genetic diversity",
                "text": "Parks Canada says the park’s herd is the most genetically diverse wood bison population in Canada."
              },
              {
                "title": "Threatened",
                "text": "Since 2018 wood bison have been classified as threatened under the Species at Risk Act."
              },
              {
                "title": "Counting",
                "text": "Aerial population estimates are done every five years in March, with classification counts in early summer."
              },
              {
                "title": "Why the park exists",
                "text": "The park was created in 1922 and expanded south of the Peace River in 1926 to protect bison transported from the south."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Where to look",
                "text": "Parks Canada suggests photographing bison herds wallowing in the dirt along Pine Lake Road."
              },
              {
                "title": "Bison",
                "text": "Parks Canada’s fire page asks drivers to be alert for bison and other wildlife on or near the road. Give them plenty of room."
              },
              {
                "title": "Bears",
                "text": "Keep at least 100 m from bears, and report wildlife concerns to 1-877-852-3100."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Gap",
            "text": "Parks Canada’s bison-safety page with exact distances was not available, so ask staff for the current rules."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or 1-877-852-3100 or 867-872-0404 for wildlife, wildfire and rescue. Cell coverage is not reliable anywhere in the park, so carry a satellite messenger or phone."
          },
          {
            "label": "Visitor centres",
            "text": "Fort Smith (867-872-7960) is closed from October 1, 2026 and expected to reopen May 1, 2027. Fort Chipewyan (780-697-3662) is open Monday to Friday, 8 am to noon and 1 to 4:30 pm."
          }
        ],
        "link": {
          "label": "Parks Canada: wood bison",
          "url": "https://parks.canada.ca/pn-np/nt/woodbuffalo/nature/science_nature/bison"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Pine Lake',
      icon: '🏝️',
      tag: 'Swim & Camp',
      tagLevel: 'blue',
      meta: 'Sinkhole lake 60 km south of Fort Smith · Unsupervised beach · Campground closed for bear activity',
      status: {label:'Campground closed',level:'closed'},
      details: {
        "lead": "A lake 60 km south of Fort Smith with a beach, change rooms, a cook shelter and a playground. The campground was closed on September 21, 2026 because of bear activity.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Swimming",
                "text": "Pine Lake becomes ice-free around mid to late June. Swimming temperatures are usually reached by July and last until early September."
              },
              {
                "title": "Campground",
                "text": "Open from the Victoria Day long weekend to September 30, with 18 non-electrical sites, flushable toilets, bear-proof food lockers and fire pits. Water is not potable."
              },
              {
                "title": "Group site",
                "text": "Kettle Point Group Campsite takes groups of 8 to 50 and is open to September 30."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed now",
                "text": "Parks Canada closed Pine Lake Campground on September 21, 2026 to protect the public and to let two bear family groups feed on the berry crop. No reopening date is given."
              },
              {
                "title": "Beach",
                "text": "The beach is unsupervised with no lifeguards, and the lake drops off quickly."
              },
              {
                "title": "Dark sky",
                "text": "The Dark Sky Circle at Pine Lake is one of Parks Canada’s suggested viewing spots."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Fees",
            "text": "Primitive camping is $19.50 per night. Parks Canada’s fee page does not state the year. Reservations: 1-877-737-3783."
          },
          {
            "label": "Location",
            "text": "60 km south of Fort Smith, N.W.T."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or 1-877-852-3100 or 867-872-0404 for wildlife, wildfire and rescue. Cell coverage is not reliable anywhere in the park, so carry a satellite messenger or phone."
          }
        ],
        "link": {
          "label": "Parks Canada: Pine Lake",
          "url": "https://parks.canada.ca/pn-np/nt/woodbuffalo/activ/lac-pine-lake"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Dark Sky',
      icon: '🌌',
      tag: 'Stargazing',
      tagLevel: 'purple',
      meta: 'Designated June 28, 2013 · The world’s largest Dark Sky Preserve · Best viewing on cold autumn and winter nights',
      details: {
        "lead": "On June 28, 2013 the Royal Astronomical Society of Canada designated Wood Buffalo the world’s largest Dark Sky Preserve.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Best time",
                "text": "Cold autumn and winter nights bring crystal clear skies. Summer has limited darkness from May to July, and warm nights in August and September also work."
              },
              {
                "title": "Where",
                "text": "Parks Canada suggests the Dark Sky Circle at Pine Lake and the Salt River Day Use Area, which it calls the most accessible dark sky viewing."
              },
              {
                "title": "Events",
                "text": "The park hosts its annual Dark in the Park weekend in August. Parks Canada’s pages give no dates."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Northern lights",
                "text": "Parks Canada says that if you are lucky the northern lights will light up the sky, but it gives no aurora season."
              },
              {
                "title": "Winter travel",
                "text": "Fort Smith’s visitor centre is closed from October 1 to May 1. Plan for cold, no cell coverage and few services."
              },
              {
                "title": "Pine Lake",
                "text": "The campground there is closed, so use the day-use areas."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Across Canada",
            "text": "Parks Canada lists 13 Dark Sky Preserves in its parks."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or 1-877-852-3100 or 867-872-0404 for wildlife, wildfire and rescue. Cell coverage is not reliable anywhere in the park, so carry a satellite messenger or phone."
          },
          {
            "label": "Visitor centres",
            "text": "Fort Smith (867-872-7960) is closed from October 1, 2026 and expected to reopen May 1, 2027. Fort Chipewyan (780-697-3662) is open Monday to Friday, 8 am to noon and 1 to 4:30 pm."
          }
        ],
        "link": {
          "label": "Parks Canada: stargazing",
          "url": "https://parks.canada.ca/pn-np/nt/woodbuffalo/activ/star"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Peace-Athabasca Delta',
      icon: '🦆',
      tag: 'Wetlands',
      tagLevel: 'safe',
      meta: 'About 3,900 km² · 214 bird species · A Ramsar Wetland of International Significance',
      details: {
        "lead": "Parks Canada describes a 3,900 km² delta with 45 species of mammals, 214 species of birds and 20 species of fish. Eighty percent of it lies within the World Heritage Site.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Ramsar site",
                "text": "The delta is designated a Ramsar site, a Wetland of International Significance."
              },
              {
                "title": "Whooping cranes",
                "text": "The park protects the nesting area of the last natural wild migratory flock of whooping cranes. The flock was estimated at 505 birds as of 2018 and migrates 4,000 km twice a year to Texas."
              },
              {
                "title": "People",
                "text": "This is the traditional territory of the Dene, Cree and Métis, and Indigenous people have lived in the region for more than 8,000 years."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Getting there",
                "text": "Parks Canada’s pages do not describe delta access. The Fort Chipewyan visitor centre is at 124 B Mackenzie Avenue, phone 780-697-3662."
              },
              {
                "title": "Winter road",
                "text": "A winter road to Fort Chipewyan and Fort McMurray operates when weather permits, and there are flights from Edmonton and Yellowknife."
              },
              {
                "title": "Respect",
                "text": "Never approach or disturb whooping cranes."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Rights",
            "text": "Parks Canada recognizes the Treaty 8 right to harvest in the park and the asserted rights of the Métis."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or 1-877-852-3100 or 867-872-0404 for wildlife, wildfire and rescue. Cell coverage is not reliable anywhere in the park, so carry a satellite messenger or phone."
          }
        ],
        "link": {
          "label": "Parks Canada: Peace-Athabasca Delta",
          "url": "https://parks.canada.ca/pn-np/nt/woodbuffalo/nature/delta"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Karst & Sinkholes',
      icon: '🕳️',
      tag: 'Geology',
      tagLevel: 'olive',
      meta: 'Karst and caves around the Salt River · Karstland loop closed after a sinkhole collapse · Only the snake pit area is open',
      status: {label:'Karstland trail closed',level:'closed'},
      details: {
        "lead": "Parks Canada’s home page highlights extraordinary examples of karst and caves. The 780 m Karstland loop is closed because of a collapsed sinkhole.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Karstland loop",
                "text": "An easy 780 m loop. Parks Canada says it is closed due to a collapsed sinkhole and that it is working on a new route."
              },
              {
                "title": "Snake pit",
                "text": "The snake pit area near the Salt River Day Use Area is the one part of the Karstland trail that stays open. Red-sided garter snakes emerge in late April and early May."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed trails",
                "text": "The August 28, 2026 closure also covers Salt Pan Lake, Benchmark Creek and the Grosbeak route, Lane Lake and part of the Lakeside Trail. No end date is given."
              },
              {
                "title": "Other options",
                "text": "Salt River Meadows loop (2.2 km) and Salt Plains Access (350 m one way) are listed as open. Rainbow Lake is a difficult 12 km return trail."
              },
              {
                "title": "Wildfire closures",
                "text": "Area closures from the 2023 fires remain in place because of hazards such as damaged trees and debris. Fire danger was low when Parks Canada ended its 2026 updates on September 18."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Gap",
            "text": "Parks Canada’s pages give no geology details such as cave names, so ask at the visitor centre."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or 1-877-852-3100 or 867-872-0404 for wildlife, wildfire and rescue. Cell coverage is not reliable anywhere in the park, so carry a satellite messenger or phone."
          },
          {
            "label": "Visitor centres",
            "text": "Fort Smith (867-872-7960) is closed from October 1, 2026 and expected to reopen May 1, 2027. Fort Chipewyan (780-697-3662) is open Monday to Friday, 8 am to noon and 1 to 4:30 pm."
          }
        ],
        "link": {
          "label": "Parks Canada: Wood Buffalo bulletins",
          "url": "https://parks.canada.ca/pn-np/nt/woodbuffalo/Securite_Safety/bulletins"
        },
        "checked": "December 2026"
      },
    },
  ],

  wildlifeWarning:
    'Bison are huge, fast, and unpredictable — stay in your vehicle or keep a large distance. Keep at least 100 m from bears. Never approach or disturb whooping cranes — access to their nesting area is controlled.',
  wildlife: [
    { name: 'Wood Bison', level: 'caution', chance: '★★★★☆ Roadsides and meadows' },
    { name: 'Black Bear', level: 'danger', chance: '★★★☆☆ Forests and roads' },
    { name: 'Gray Wolf', level: 'caution', chance: '★★☆☆☆ Forests and meadows' },
    { name: 'Whooping Crane', level: 'caution', chance: '★☆☆☆☆ Controlled nesting area' },
    { name: 'Moose', level: 'caution', chance: '★★☆☆☆ Wetlands' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'June — August',
      level: 'safe',
      text: 'Visitor services and Pine Lake Campground are open. Long days for bison watching and the Salt Plains. Some trails remain closed after the 2023 wildfires — check bulletins.',
      rating: 5,
      note: 'Main season',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September — October',
      level: 'danger',
      text: 'Dark skies return and the northern lights may appear. Pine Lake Campground closes September 30; visitor services end in October.',
      rating: 4,
      note: 'Dark skies',
    },
    {
      icon: '🌌',
      name: 'Winter',
      months: 'November — March',
      level: 'blue',
      text: 'The park stays open year-round. Long, cold nights under the world’s largest Dark Sky Preserve. A winter ice road reaches Fort Chipewyan.',
      rating: 3,
      note: 'Stargazing',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'April — May',
      level: 'olive',
      text: 'Whooping cranes fly back north to nest. Pine Lake Campground opens on the Victoria Day weekend in May.',
      rating: 3,
      note: 'Season opens',
    },
  ],

  trailsNote: {
    title: 'Many Trails Closed After The 2023 Fires',
    text: 'Most of Wood Buffalo’s trails are open only in part. Parks Canada closed Karstland, Salt Pan Lake, Benchmark Creek with the Grosbeak route, Lane Lake and part of the Lakeside Trail on August 28, 2026, and does not rank trails by popularity. Only Salt Plains Access, Salt River Meadows and Rainbow Lake are listed as open, so check the bulletins before you go. There is no reliable cell coverage in the park.',
  },

  trailsUrl: 'https://parks.canada.ca/pn-np/nt/woodbuffalo/activ/randonnee-hiking',
  trailsLinkLabel: 'All Trails On Parks Canada',
  trails: [
    {
      "name": "Salt Plains Access",
      "length": "350 m one way",
      "gain": "Steep descent",
      "time": "700 m return",
      "area": "Salt Plains Viewpoint",
      "difficulty": "Moderate",
      "details": {
        "lead": "A short, steep trail that leads down from the Salt Plains Viewpoint onto the salt flats. Parks Canada lists it as open.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The trail",
                "text": "Moderate, 350 m one way (700 m return), with a steep descent from the viewpoint."
              },
              {
                "title": "The plain",
                "text": "The Salt Plains cover about 370 km²."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Dogs",
                "text": "Dogs are permitted on a leash."
              },
              {
                "title": "Steep climb back",
                "text": "The descent is steep, so the way back is uphill."
              },
              {
                "title": "Bears and bison",
                "text": "Keep at least 100 m from bears, and give bison plenty of room. Report wildlife concerns to 1-877-852-3100."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Salt Plains Viewpoint."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or 1-877-852-3100 or 867-872-0404 for wildlife, wildfire and rescue. Cell coverage is not reliable anywhere in the park, so carry a satellite messenger or phone."
          },
          {
            "label": "Visitor centres",
            "text": "Fort Smith (867-872-7960) is closed from October 1, 2026 and expected to reopen May 1, 2027. Fort Chipewyan (780-697-3662) is open Monday to Friday."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking in Wood Buffalo",
          "url": "https://parks.canada.ca/pn-np/nt/woodbuffalo/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Salt River Meadows",
      "length": "2.2 km loop",
      "gain": "Stream crossings",
      "area": "Salt River Day Use Area",
      "difficulty": "Moderate",
      "details": {
        "lead": "A moderate loop that starts across Pine Lake Road from the Salt River Day Use Area parking lot. Parks Canada lists it as open.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "Moderate, 2.2 km, with stream crossings."
              },
              {
                "title": "Day-use area",
                "text": "Flushable outhouses, the Dëldël Kué Day Use Shelter with a wood stove, a community fire pit, picnic tables and firewood."
              },
              {
                "title": "Snakes",
                "text": "Red-sided garter snakes emerge in late April and early May."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Dark sky",
                "text": "The Salt River Day Use Area is the most accessible spot for dark sky viewing, according to Parks Canada."
              },
              {
                "title": "Wildfire closures",
                "text": "Area closures from the 2023 fires remain in place because of hazards such as damaged trees and debris."
              },
              {
                "title": "Bears and bison",
                "text": "Keep at least 100 m from bears, and give bison plenty of room. Report wildlife concerns to 1-877-852-3100."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Across Pine Lake Road from the Salt River Day Use Area lot, 24 km south of Fort Smith."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or 1-877-852-3100 or 867-872-0404 for wildlife, wildfire and rescue. Cell coverage is not reliable anywhere in the park, so carry a satellite messenger or phone."
          },
          {
            "label": "Visitor centres",
            "text": "Fort Smith (867-872-7960) is closed from October 1, 2026 and expected to reopen May 1, 2027. Fort Chipewyan (780-697-3662) is open Monday to Friday."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking in Wood Buffalo",
          "url": "https://parks.canada.ca/pn-np/nt/woodbuffalo/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Rainbow Lake",
      "length": "12 km return",
      "time": "6 km one way",
      "area": "Salt River Day Use Area",
      "difficulty": "Hard",
      "details": {
        "lead": "The longest open trail on Parks Canada’s list, rated difficult. It does not appear in the August 2026 closure.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The hike",
                "text": "Difficult, 6 km one way (12 km return)."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Plan",
                "text": "Parks Canada’s pages give no time or elevation, so allow a full day and tell someone your plan."
              },
              {
                "title": "Wildfire closures",
                "text": "Area closures from the 2023 fires remain in place because of hazards such as damaged trees and debris."
              },
              {
                "title": "Bears and bison",
                "text": "Keep at least 100 m from bears, and give bison plenty of room. Report wildlife concerns to 1-877-852-3100."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Salt River Day Use Area, 24 km south of Fort Smith."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or 1-877-852-3100 or 867-872-0404 for wildlife, wildfire and rescue. Cell coverage is not reliable anywhere in the park, so carry a satellite messenger or phone."
          },
          {
            "label": "Visitor centres",
            "text": "Fort Smith (867-872-7960) is closed from October 1, 2026 and expected to reopen May 1, 2027. Fort Chipewyan (780-697-3662) is open Monday to Friday."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking in Wood Buffalo",
          "url": "https://parks.canada.ca/pn-np/nt/woodbuffalo/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Lakeside Trail",
      "status": {
        "label": "Partly closed",
        "level": "caution"
      },
      "length": "3.1 km one way",
      "time": "6.2 km return",
      "area": "Pine Lake",
      "difficulty": "Moderate",
      "details": {
        "lead": "A moderate trail along Pine Lake. Parks Canada lists it as partly closed: the section from the Lane Lake connector to Kettle Point is shut.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The trail",
                "text": "Moderate, 3.1 km one way (6.2 km return)."
              },
              {
                "title": "Pine Lake",
                "text": "The lake is ice-free from mid to late June, and swimming temperatures are usually reached by July. The beach is unsupervised and the lake drops off quickly."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed section",
                "text": "The Lakeside Trail from the Lane Lake connector to Kettle Point was closed on August 28, 2026. No end date is given."
              },
              {
                "title": "Campground closed",
                "text": "Pine Lake Campground was closed on September 21, 2026 because of bear activity, with no reopening date."
              },
              {
                "title": "Bears and bison",
                "text": "Keep at least 100 m from bears, and give bison plenty of room. Report wildlife concerns to 1-877-852-3100."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Location",
            "text": "Pine Lake, 60 km south of Fort Smith."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or 1-877-852-3100 or 867-872-0404 for wildlife, wildfire and rescue. Cell coverage is not reliable anywhere in the park, so carry a satellite messenger or phone."
          },
          {
            "label": "Visitor centres",
            "text": "Fort Smith (867-872-7960) is closed from October 1, 2026 and expected to reopen May 1, 2027. Fort Chipewyan (780-697-3662) is open Monday to Friday."
          }
        ],
        "link": {
          "label": "Parks Canada: Wood Buffalo bulletins",
          "url": "https://parks.canada.ca/pn-np/nt/woodbuffalo/Securite_Safety/bulletins"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Karstland Loop",
      "status": {
        "label": "Closed",
        "level": "closed"
      },
      "length": "780 m loop",
      "area": "Salt River Day Use Area",
      "difficulty": "Easy",
      "details": {
        "lead": "A short, easy loop through karst country. Parks Canada says it is closed because of a collapsed sinkhole and that it is working on a new route.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "Easy, 780 m."
              },
              {
                "title": "Snake pit",
                "text": "Only the snake pit area near the Salt River Day Use Area stays open."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed",
                "text": "Parks Canada closed this trail on August 28, 2026 because of safety concerns, remaining debris and inaccessibility related to the 2023 wildfires. No end date is given."
              },
              {
                "title": "Stay out",
                "text": "Do not enter closed areas. A sinkhole collapse made the loop unsafe."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Near the Salt River Day Use Area, 24 km south of Fort Smith."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or 1-877-852-3100 or 867-872-0404 for wildlife, wildfire and rescue. Cell coverage is not reliable anywhere in the park, so carry a satellite messenger or phone."
          }
        ],
        "link": {
          "label": "Parks Canada: Wood Buffalo bulletins",
          "url": "https://parks.canada.ca/pn-np/nt/woodbuffalo/Securite_Safety/bulletins"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Salt Pan Lake",
      "status": {
        "label": "Closed",
        "level": "closed"
      },
      "length": "7 km one way",
      "time": "14 km return",
      "area": "Salt River Trail System",
      "difficulty": "Moderate",
      "details": {
        "lead": "A moderate trail in the Salt River trail system. Parks Canada lists it as closed.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The trail",
                "text": "Moderate, 7 km one way (14 km return)."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed",
                "text": "Parks Canada closed this trail on August 28, 2026 because of safety concerns, remaining debris and inaccessibility related to the 2023 wildfires. No end date is given."
              },
              {
                "title": "Wildfire closures",
                "text": "Area closures from the 2023 fires remain in place because of hazards such as damaged trees and debris."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Status",
            "text": "Parks Canada’s hiking page lists it as closed due to hazardous trees."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or 1-877-852-3100 or 867-872-0404 for wildlife, wildfire and rescue. Cell coverage is not reliable anywhere in the park, so carry a satellite messenger or phone."
          }
        ],
        "link": {
          "label": "Parks Canada: Wood Buffalo bulletins",
          "url": "https://parks.canada.ca/pn-np/nt/woodbuffalo/Securite_Safety/bulletins"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Benchmark Creek",
      "status": {
        "label": "Closed",
        "level": "closed"
      },
      "length": "8.5 km one way",
      "time": "17 km return",
      "area": "Salt River Trail System",
      "difficulty": "Moderate",
      "details": {
        "lead": "A long moderate trail that includes the Grosbeak Lake route (a 4 km loop). Parks Canada lists both as closed.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The trail",
                "text": "Moderate, 8.5 km one way (17 km return)."
              },
              {
                "title": "Grosbeak Lake",
                "text": "A moderate 4 km loop that is part of the same closure."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed",
                "text": "Parks Canada closed this trail on August 28, 2026 because of safety concerns, remaining debris and inaccessibility related to the 2023 wildfires. No end date is given."
              },
              {
                "title": "Wildfire closures",
                "text": "Area closures from the 2023 fires remain in place because of hazards such as damaged trees and debris."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Status",
            "text": "Parks Canada’s hiking page lists both as closed due to hazardous trees."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or 1-877-852-3100 or 867-872-0404 for wildlife, wildfire and rescue. Cell coverage is not reliable anywhere in the park, so carry a satellite messenger or phone."
          }
        ],
        "link": {
          "label": "Parks Canada: Wood Buffalo bulletins",
          "url": "https://parks.canada.ca/pn-np/nt/woodbuffalo/Securite_Safety/bulletins"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Lane Lake",
      "status": {
        "label": "Closed",
        "level": "closed"
      },
      "length": "6.5 km one way",
      "time": "13 km return",
      "area": "Pine Lake",
      "difficulty": "Moderate",
      "details": {
        "lead": "A moderate trail to Lane Lake. Parks Canada lists it as closed.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The trail",
                "text": "Moderate, 6.5 km one way (13 km return)."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed",
                "text": "Parks Canada closed this trail on August 28, 2026 because of safety concerns, remaining debris and inaccessibility related to the 2023 wildfires. No end date is given."
              },
              {
                "title": "Wildfire closures",
                "text": "Area closures from the 2023 fires remain in place because of hazards such as damaged trees and debris."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Status",
            "text": "Parks Canada lists the trail as closed."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or 1-877-852-3100 or 867-872-0404 for wildlife, wildfire and rescue. Cell coverage is not reliable anywhere in the park, so carry a satellite messenger or phone."
          }
        ],
        "link": {
          "label": "Parks Canada: Wood Buffalo bulletins",
          "url": "https://parks.canada.ca/pn-np/nt/woodbuffalo/Securite_Safety/bulletins"
        },
        "checked": "December 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '✈️',
      title: 'By Plane',
      text: 'Commercial flights connect Edmonton with Fort Smith and Fort Chipewyan, the two gateway communities.',
      time: 'Fort Smith — the main gateway',
    },
    {
      icon: '🚗',
      title: 'By Car',
      text: 'Year-round road access to Fort Smith via the Mackenzie Highway and Highway 5 near Hay River. Pine Lake is about 60 km south of Fort Smith.',
      time: 'A long northern road trip — plan fuel stops',
    },
    {
      icon: '❄️',
      title: 'Winter Road',
      text: 'In winter, an ice road runs from Fort McMurray through Fort Chipewyan. Conditions change — check road reports first.',
      time: 'Winter only',
    },
  ],

  entryPass: {
    title: 'Plan Ahead',
    text: 'Visitor services run May to October. Pine Lake campsites and cabins can be booked through Parks Canada. Youth 17 and under enter free.',
    buyText: 'Pine Lake water is not drinkable without filtering or treating.',
    url: 'https://reservation.pc.gc.ca',
  },

  stay: [
    {
      icon: '🏕️',
      title: 'Pine Lake Campground',
      text: 'On the shore of a sinkhole lake with a sandy beach, cook shelter, and playground. Rustic cabins are also available. Open Victoria Day weekend to September 30.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '🏘️',
      title: 'Fort Smith, NWT',
      text: 'The main gateway town with the park’s visitor centre, hotels, and services.',
      links: [{ label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Fort+Smith+Northwest+Territories', level: 'blue' }],
    },
    {
      icon: '🛶',
      title: 'Fort Chipewyan, AB',
      text: 'Gateway to the Peace-Athabasca Delta, with a Parks Canada office and visitor centre — reached by air, or by ice road in winter.',
      links: [{ label: 'Parks Canada', url: 'https://parks.canada.ca/pn-np/nt/woodbuffalo', level: 'safe' }],
    },
  ],

  practical: [
    {
      icon: '📞',
      title: 'Emergency',
      lines: ['911', 'Parks Canada Dispatch (24/7):', '1-877-852-3100'],
    },
    {
      icon: 'ℹ️',
      title: 'Visitor Centres',
      lines: ['Fort Smith: 867-872-7960', 'Fort Chipewyan: 780-697-3662'],
    },
    {
      icon: '🔥',
      title: 'Wildfire Closures',
      text: 'Some areas burned in 2023 remain closed because of hazards. Respect all closures.',
    },
    {
      icon: '💧',
      title: 'Water',
      text: 'Lake water must be filtered or treated before drinking. Bring enough water for trips.',
    },
    {
      icon: '📶',
      title: 'Remote Travel',
      text: 'This is a remote northern park — tell someone your plans and carry supplies.',
    },
    {
      icon: '🚁',
      title: 'No Drones',
      text: 'Recreational drones are prohibited — fines up to $25,000.',
    },
  ],

  gallery: [],
};

export default WOOD_BUFFALO;
