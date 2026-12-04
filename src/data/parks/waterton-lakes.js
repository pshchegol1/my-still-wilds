// Waterton Lakes National Park — данные страницы /park/waterton-lakes
//
// Фото: по просьбе — присланный пользователем снимок красных скал и ручья
// с мостом (/ab/parks/waterton-lakes.jpg), 1568x672; похоже на Red Rock
// Canyon, место съёмки не подтверждено. Достопримечательности с иконками,
// галереи нет.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, Waterton (главная): здесь прерии Альберты встречаются с
//   вершинами Скалистых гор; открыт круглый год; 16 мест для пикника;
//   дроны запрещены (штраф до $25,000); 403-859-5133,
//   waterton.info@pc.gc.ca; экстренно — 911.
// - Parks Canada, Short walks: Red Rock Canyon loop 0.7 км/20 мин (верхний
//   мост закрыт); Blakiston Falls 2 км т/о/45 мин; Cameron Lakeshore 3 км
//   т/о/1 ч (виды на Glacier NP, США); Linnet Lake 1 км; Townsite loop
//   3.2 км (Cameron Falls, павильон International Peace Park); Prince of
//   Wales loop 2 км.
// - Parks Canada, Day hikes: Bertha 5.2 км т/о до водопада, 10.4 км до
//   озера, 460 м, 4.5 ч (тропа в лавинном пути); Crypt 17.2 км т/о, 675 м,
//   6 ч — 15 мин на лодке до Crypt Landing, узкий тоннель и карниз над
//   обрывом; Carthew-Alderson 20.1 км в одну сторону, 650 м, 8 ч;
//   Lakeshore — пересекает границу США (правила CBP), назад на лодке из
//   Goat Haunt. Bear's Hump — 2.8 км т/о, 225 м, 1 ч (Parks Canada, по
//   поиску).
// - Wikipedia: национальный парк с 1895; 505 км²; Waterton-Glacier
//   International Peace Park — 1932; биосферный заповедник — 1979 (второй
//   в Канаде); ЮНЕСКО — 1995 (в составе Peace Park); пожар сентября 2017
//   (Kenow) — ~200 км², эвакуация посёлка; Prince of Wales Hotel — 1927,
//   национальное историческое место с 1992; высоты 1,290 м (посёлок) —
//   2,910 м (Mount Blakiston); >1,000 видов сосудистых растений, >20
//   эндемиков… (на странице — "more than 1,000 plant species").
// - CTV / CBC (2021): шесть равнинных бизонов из Elk Island прибыли
//   19 февраля 2021; благословение старейшин Kainai, Piikani, Siksika;
//   прежнее стадо с 1952 до пожара 2017; летний загон 124 га.
// - Parks Canada, Aggressive deer: олени в посёлке привыкли к людям;
//   самки защищают оленят в июне — начале июля; осторожно с собаками;
//   сообщать 1-888-927-3367.
// - Parks Canada (бюллетень 2025): лодки без мотора извне парка
//   запрещено спускать на воду; моторные — 90-дневный карантин
//   (правила 2026 года не подтверждены → "check current rules").
// - НЕ использовано: глубина озера, названия кемпингов кроме Townsite,
//   число посетителей.

const IMAGE = '/ab/parks/waterton-lakes.jpg';

export const WATERTON_LAKES = {
  slug: 'waterton-lakes',
  name: 'Waterton Lakes National Park',
  shortName: 'Waterton',
  province: 'Alberta',
  tag: 'UNESCO World Heritage · Est. 1895',
  heroImage: IMAGE,
  heroCaption: 'Waterton Lakes National Park · AB',
  description:
    'Where the prairies meet the mountains. Rolling grasslands run straight into the peaks of the Rockies here, around a chain of deep blue lakes that reaches across the border into Montana. Part of the world’s first International Peace Park.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1895' },
    { label: 'Area', value: '505 km²' },
    { label: 'Rating', value: '4.7 ★' },
    { label: 'Peace Park', value: 'Since 1932' },
    { label: 'Highest Peak', value: 'Mt Blakiston 2,910m' },
    { label: 'Plant Species', value: '1,000+' },
  ],

  badges: ['UNESCO', 'Peace Park', 'Biosphere Reserve'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 4 },
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 2 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 3 },
  ],

  spotlight: {
    tag: 'Peace Across A Border',
    emoji: '🤝',
    title: 'The World’s First International Peace Park',
    text: 'In 1932 Waterton joined with Glacier National Park in Montana to form the Waterton-Glacier International Peace Park — a symbol of friendship between Canada and the United States. It became a biosphere reserve in 1979 and a UNESCO World Heritage Site in 1995. In 2017 the Kenow wildfire burned about 200 km² and forced the townsite to evacuate.',
    stats: [
      { value: '1932', label: 'International Peace Park', level: 'gold' },
      { value: '1979', label: 'Biosphere reserve', level: 'safe' },
      { value: '1995', label: 'UNESCO World Heritage', level: 'blue' },
      { value: '2017', label: 'Kenow wildfire', level: 'danger' },
    ],
  },

  attractions: [
    {
      name: 'Prince of Wales Hotel',
      image: '/ab/parks/prince-of-wales-hotel.jpg',
      icon: '🏨',
      tag: 'Iconic',
      tagLevel: 'gold',
      status: {label:'Closed for the season',level:'closed',until:'2027-05-01'},
      meta: 'National Historic Site above Upper Waterton Lake · Hosted a Rotarian goodwill meeting in 1931 · Starting point of the Prince of Wales Loop',
      details: {
        "lead": "A hotel on the bluff above Upper Waterton Lake. Parks Canada lists it on its National Historic Sites page and says the first Rotarian goodwill meeting of the Peace Park was held here on July 4 and 5, 1931.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Peace Park",
                "text": "Waterton-Glacier International Peace Park was designated in 1932. It became a UNESCO World Heritage Site on December 6, 1995."
              },
              {
                "title": "Prince of Wales Loop",
                "text": "A 2 km loop, about 45 minutes, rated easy. It can start at Linnet Lake, Emerald Bay or the hotel."
              },
              {
                "title": "Bear’s Hump",
                "text": "The trailhead is across the Entrance Road from the hotel access road."
              },
              {
                "title": "Staying here",
                "text": "The hotel’s own site says it has welcomed guests since 1927 and was built in 1926 and 1927 by the Great Northern Railway. The bell team hosts evening history talks in the lobby every night."
              },
              {
                "title": "Dining",
                "text": "The Royal Stewart Dining Room serves breakfast, afternoon tea and dinner. The Windsor Lounge serves cocktails and pub-style dishes, and Royal Afternoon Tea is served beside the lake-view windows in the lobby lounge."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Booking",
                "text": "Rooms are booked online through the operator, Pursuit, at pursuit.com, and tables in the Royal Stewart Dining Room on OpenTable. Phone 1-844-868-7474."
              },
              {
                "title": "Season",
                "text": "The hotel is open May to October, so it is closed now. Its site gives no exact 2026 or 2027 dates and says the 2027 menu is coming soon."
              },
              {
                "title": "Know before you go",
                "text": "Check-in is 4 pm and check-out 11 am. There is no air conditioning, pets are not allowed, and the historic elevator does not reach the fifth or sixth floors. Day-visitor parking is $10 per day."
              },
              {
                "title": "Off-season",
                "text": "The park is open year-round, but from November to April most townsite facilities are closed. Heated washrooms and running water are at the Marina and inside the visitor centre."
              },
              {
                "title": "Deer in town",
                "text": "Parks Canada’s guidance says the deer in the townsite are used to people and can be aggressive, especially does with fawns in June and early July, and toward dogs."
              },
              {
                "title": "Closure nearby",
                "text": "On November 2, 2026 Parks Canada closed the area along the Entrance Road and the adjacent Kootenai Brown Trail because of wildlife activity. No end date is given."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Designation",
            "text": "Parks Canada’s heritage page says the hotel was designated in 1993. Some other sources give 1992."
          },
          {
            "label": "Operator",
            "text": "Pursuit (formerly Glacier Park Collection), AB-5, Waterton Park. Parks Canada’s pages give no rates, so check the booking site."
          },
          {
            "label": "Visitor centre",
            "text": "404 Cameron Falls Drive, daily 9 am to 4:30 pm, closed December 25. Phone 403-859-5133."
          }
        ],
        "link": {
          "label": "Parks Canada: National Historic Sites",
          "url": "https://parks.canada.ca/pn-np/ab/waterton/culture/lhn-nhs"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Red Rock Canyon',
      image: '/ab/parks/waterton-lakes.jpg',
      icon: '🪨',
      tag: 'Canyon',
      tagLevel: 'danger',
      meta: '0.7 km paved interpretive loop · Blakiston Falls 2 km return · Parks Canada lists the upper bridge as closed',
      status: {label:'Upper bridge closed',level:'caution'},
      details: {
        "lead": "A short paved interpretive loop around a canyon of red rock. The trail listing notes the upper bridge is closed.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "0.7 km, about 20 minutes, rated easy, paved and interpretive."
              },
              {
                "title": "Blakiston Falls",
                "text": "2 km return, about 45 minutes, easy. It starts at the lower parking lot."
              },
              {
                "title": "Crandell Lake",
                "text": "From the Red Rock Parkway it is a 4 km return walk (about 1.25 hours, 125 m of climbing, easy) on a gated gravel road."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Bridge",
                "text": "The upper bridge is closed, so the full loop may not be possible. Check the trail listing before you go."
              },
              {
                "title": "Road status",
                "text": "Parks Canada’s trail pages do not confirm the parkway’s winter status. Check 511 Alberta before driving."
              },
              {
                "title": "Bears and wildlife",
                "text": "Carry bear spray, never feed or approach wildlife, and keep dogs on a leash. Report wildlife to Parks Canada Dispatch on 1-888-927-3367. In an emergency call 911."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Camping",
            "text": "Crandell Mountain Campground is closed. Parks Canada lists the Townsite and Belly River campgrounds instead."
          },
          {
            "label": "Park pass",
            "text": "Travel in the park needs a park pass, except for passing through on Highway 5 or 6 without stopping. Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: Waterton short walks",
          "url": "https://parks.canada.ca/pn-np/ab/waterton/activ/experiences/randonee-hiking/promenades-walks"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Cameron Lake',
      image: '/ab/parks/cameron-lake.jpg',
      icon: '🏞️',
      tag: 'Lake',
      tagLevel: 'blue',
      meta: 'End of the Akamina Parkway · Cameron Lakeshore walk 3 km return · Start of the Carthew-Alderson trail',
      details: {
        "lead": "A lake at the end of the Akamina Parkway. The Cameron Lakeshore trail is an easy 3 km return walk, and the Carthew-Alderson trail starts at the lake.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Cameron Lakeshore",
                "text": "3 km return, about 1 hour, rated easy, with views toward Glacier National Park in the U.S."
              },
              {
                "title": "Akamina Lake",
                "text": "1 km return, about 30 minutes, easy."
              },
              {
                "title": "Akamina Pass",
                "text": "3 km return, about 1 hour, moderate, with 123 m of climbing. The trailhead is 14 km along the parkway."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Carthew-Alderson",
                "text": "A difficult one-way hike of about 20 km that takes 8 hours. Parks Canada’s pages give different elevation gains (650 m and 1,023 m)."
              },
              {
                "title": "Seasons",
                "text": "Until late June many trails are still snow bound. Prime hiking is July to mid-September. Parks Canada’s pages do not confirm the parkway’s winter status or the boat rental season."
              },
              {
                "title": "Bears and wildlife",
                "text": "Carry bear spray, never feed or approach wildlife, and keep dogs on a leash. Report wildlife to Parks Canada Dispatch on 1-888-927-3367. In an emergency call 911."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Cameron Lake, at the end of the Akamina Parkway. Trails start along the parkway at about 7, 9, 10.5 and 14 km."
          },
          {
            "label": "Park pass",
            "text": "Travel in the park needs a park pass, except for passing through on Highway 5 or 6 without stopping. Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: Waterton short walks",
          "url": "https://parks.canada.ca/pn-np/ab/waterton/activ/experiences/randonee-hiking/promenades-walks"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Crypt Lake',
      image: '/ab/parks/crypt-lake.jpg',
      icon: '⛵',
      tag: 'Adventure',
      tagLevel: 'purple',
      meta: 'Boat shuttle then 17.2 km return · Difficult, about 6 hours · 675 m of climbing',
      status: {label:'Boat shuttle ended for 2026',level:'closed',until:'2027-05-30'},
      details: {
        "lead": "A difficult hike that starts with a boat ride. A fifteen-minute boat ride across Upper Waterton Lake brings you to the trailhead at Crypt Landing.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The hike",
                "text": "17.2 km return, about 6 hours, with 675 m (2,214 ft) of climbing. Parks Canada rates it difficult."
              },
              {
                "title": "The route",
                "text": "Parks Canada’s day-hike page describes a tight tunnel and a narrow ledge above a drop on the way to the lake."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Boat shuttle",
                "text": "The hike needs a boat shuttle from Waterton Marina to Crypt Landing, run by Waterton Shoreline Cruise Co (watertoncruise.com). Its site says tickets are first come, first served and in person only, with no online booking."
              },
              {
                "title": "Tickets",
                "text": "The Crypt shuttle costs $35.00 for ages 3 and up, plus GST. Infants 0 to 2 ride free. Buy tickets up to three days ahead or on the day, by Visa, Mastercard or debit only; cash is not accepted. In summer (June 20 to September 7) the ticket office is open 8:00 am to 6:30 pm."
              },
              {
                "title": "2026 season",
                "text": "The Crypt Hike Shuttle ran May 30 to October 12, 2026, and the last week was weather dependent. Pick-ups from Crypt Landing were at 9:00 am and 5:30 pm, with an extra 3:30 pm run from June 20 to September 7. The last boat left at 5:30 pm, and seating on pick-ups is first come, first served. The 2027 schedule has not been published."
              },
              {
                "title": "Snow",
                "text": "Until late June many trails are still snow bound. Prime hiking is July to mid-September."
              },
              {
                "title": "Bears and wildlife",
                "text": "Carry bear spray, never feed or approach wildlife, and keep dogs on a leash. Report wildlife to Parks Canada Dispatch on 1-888-927-3367. In an emergency call 911."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Crypt Landing, across Upper Waterton Lake from the townsite."
          },
          {
            "label": "Boat operator",
            "text": "Waterton Shoreline Cruise Co, Waterton Marina. Phone 403-859-2362. Schedule and rates are subject to change."
          },
          {
            "label": "Park pass",
            "text": "Travel in the park needs a park pass, except for passing through on Highway 5 or 6 without stopping. Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: Waterton day hikes",
          "url": "https://parks.canada.ca/pn-np/ab/waterton/activ/experiences/randonee-hiking/journee-day"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Bear’s Hump',
      image: '/ab/parks/bears-hump.jpg',
      icon: '⛰️',
      tag: 'Viewpoint',
      tagLevel: 'safe',
      meta: 'Short, very steep climb from town · 2.8 km return · 225 m of climbing · About 1 hour',
      details: {
        "lead": "Parks Canada calls it a short but very steep trail, with views of the townsite and Upper Waterton Lake from the top.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The climb",
                "text": "2.8 km return, about 1 hour, with 225 m (738 ft) of climbing. Rated moderate."
              },
              {
                "title": "Trailhead",
                "text": "Across the Entrance Road from the Prince of Wales Hotel access road."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closure",
                "text": "Parks Canada closed the area bounded by the Entrance Road and the adjacent Kootenai Brown Trail on November 2, 2026. Check the bulletin to see whether your route is affected."
              },
              {
                "title": "Deer in town",
                "text": "Parks Canada’s guidance says the deer in the townsite are used to people and can be aggressive, especially does with fawns in June and early July, and toward dogs."
              },
              {
                "title": "Bears and wildlife",
                "text": "Carry bear spray, never feed or approach wildlife, and keep dogs on a leash. Report wildlife to Parks Canada Dispatch on 1-888-927-3367. In an emergency call 911."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Seasons",
            "text": "Until late June many trails are still snow bound, and Kenow Wildfire areas may have extra hazards."
          },
          {
            "label": "Park pass",
            "text": "Travel in the park needs a park pass, except for passing through on Highway 5 or 6 without stopping. Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: Waterton short walks",
          "url": "https://parks.canada.ca/pn-np/ab/waterton/activ/experiences/randonee-hiking/promenades-walks"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Bison Paddock',
      image: '/ab/parks/bison-paddock.jpg',
      icon: '🦬',
      tag: 'Wildlife',
      tagLevel: 'olive',
      meta: 'Plains bison returned from Elk Island in February 2021 · Blessed by Blackfoot Elders · Paddock loop road closed for the season',
      status: {label:'Closed for the season',level:'closed',until:'2027-05-15'},
      details: {
        "lead": "Six plains bison from Elk Island National Park arrived on February 19, 2021. Blackfoot Elders from Kainai, Piikani and Siksika welcomed them.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Return of the herd",
                "text": "Parks Canada says the herd had been kept since 1952, with five to 20 animals. It was relocated in September 2017 because of the Kenow Wildfire."
              },
              {
                "title": "The Kenow fire",
                "text": "The wildfire began on September 11, 2017 and burned about 35,000 ha, of which 19,303 ha were inside the park."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed now",
                "text": "Parks Canada’s bison page, updated November 9, 2026, lists the Bison Paddock Loop Road as closed for the season."
              },
              {
                "title": "Distance",
                "text": "You may not entice, pet, harass or feed wild animals in national parks. Watch bison from a safe distance."
              },
              {
                "title": "Bears and wildlife",
                "text": "Carry bear spray, never feed or approach wildlife, and keep dogs on a leash. Report wildlife to Parks Canada Dispatch on 1-888-927-3367. In an emergency call 911."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Reports",
            "text": "Report wildlife to Parks Canada Dispatch on 1-888-927-3367."
          },
          {
            "label": "Park pass",
            "text": "Travel in the park needs a park pass, except for passing through on Highway 5 or 6 without stopping. Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: plains bison",
          "url": "https://parks.canada.ca/pn-np/ab/waterton/nature/faune-wildlife/bison"
        },
        "checked": "December 2026"
      },
    },
  ],

  wildlifeWarning:
    'Deer in the townsite are used to people and can be aggressive — especially does with fawns in June and early July, and especially toward dogs. Keep dogs leashed, never feed wildlife, and carry bear spray on every trail.',
  wildlife: [
    { name: 'Mule Deer', level: 'caution', chance: '★★★★★ Townsite — can be aggressive' },
    { name: 'Bighorn Sheep', level: 'safe', chance: '★★★☆☆ Open slopes' },
    { name: 'Black Bear', level: 'danger', chance: '★★★☆☆ Valleys and trails' },
    { name: 'Grizzly Bear', level: 'danger', chance: '★★☆☆☆ Backcountry' },
    { name: 'Plains Bison', level: 'caution', chance: '★★★★☆ Bison paddock' },
    { name: 'Elk / Wapiti', level: 'caution', chance: '★★★☆☆ Grasslands' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'June — August',
      level: 'safe',
      text: 'The busiest season. Prime time for Crypt Lake and the high trails. Watch for protective mother deer in town in June and early July.',
      rating: 5,
      note: 'Peak season',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September — October',
      level: 'danger',
      text: 'Fewer crowds on the trails. Boat shuttles run less often — check the Crypt Lake schedule.',
      rating: 4,
      note: 'Fewer crowds',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'November — March',
      level: 'caution',
      text: 'The park is open year-round, but services are limited. Some trailheads, like Bertha, sit in avalanche paths — check the avalanche advisory.',
      rating: 2,
      note: 'Quiet season',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'April — May',
      level: 'olive',
      text: 'Bears are active in the valleys. High trails are still snowy, and boat shuttles start up later in the season.',
      rating: 3,
      note: 'Valley trails',
    },
  ],

  trailsNote: {
    title: 'Some Trails Cross Into The USA',
    text: 'The Lakeshore and Boundary Creek trails cross the Canada–U.S. border, and U.S. Customs and Border Protection rules apply. Crypt Lake needs a boat shuttle, and Parks Canada does not rank trails by popularity. Prime hiking is July to mid-September, and many trails are still snow bound until late June. Keep dogs on a leash, carry bear spray, and check Parks Canada’s bulletins before you go.',
  },

  trailsUrl: 'https://parks.canada.ca/pn-np/ab/waterton/activ/experiences/randonee-hiking',
  trailsLinkLabel: 'All Trails On Parks Canada',
  trails: [
    {
      "name": "Crypt Lake",
      "status": {
        "label": "Boat shuttle ended for 2026",
        "level": "closed",
        "until": "2027-05-30"
      },
      "length": "17.2 km return",
      "gain": "675 m gain",
      "time": "6 hours",
      "area": "Boat to Crypt Landing",
      "difficulty": "Hard",
      "details": {
        "lead": "A difficult hike that starts with a fifteen-minute boat ride across Upper Waterton Lake to the trailhead at Crypt Landing.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The hike",
                "text": "17.2 km return, about 6 hours, with 675 m (2,214 ft) of climbing. Parks Canada rates it difficult."
              },
              {
                "title": "The route",
                "text": "Parks Canada’s day-hike page describes a tight tunnel and a narrow ledge above a drop on the way to the lake."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Boat shuttle",
                "text": "Waterton Shoreline Cruise Co (watertoncruise.com) runs the Crypt Hike Shuttle from Waterton Marina. Tickets are first come, first served and in person only, with no online booking."
              },
              {
                "title": "Tickets",
                "text": "$35.00 for ages 3 and up plus GST, infants 0 to 2 free, by Visa, Mastercard or debit only. The 2026 shuttle ran May 30 to October 12, and the last boat left Crypt Landing at 5:30 pm. The 2027 schedule is not yet published."
              },
              {
                "title": "Snow and fire damage",
                "text": "Until late June many trails are still snow bound. Prime hiking is July to mid-September, and Kenow Wildfire areas may have increased hazards."
              },
              {
                "title": "Bears and wildlife",
                "text": "Carry bear spray, never feed or approach wildlife, and keep dogs on a leash. Report wildlife to Parks Canada Dispatch on 1-888-927-3367. In an emergency call 911."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Crypt Landing, across Upper Waterton Lake from the townsite."
          },
          {
            "label": "Boat operator",
            "text": "Phone 403-859-2362. Schedule and rates are subject to change."
          },
          {
            "label": "Park pass",
            "text": "Travel in the park needs a park pass, except for passing through on Highway 5 or 6 without stopping. Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: Waterton day hikes",
          "url": "https://parks.canada.ca/pn-np/ab/waterton/activ/experiences/randonee-hiking/journee-day"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Carthew-Alderson",
      "status": {
        "label": "Snow season",
        "level": "caution",
        "until": "2027-06-30"
      },
      "length": "19–20 km one way",
      "gain": "650 m gain",
      "time": "8 hours",
      "area": "Cameron Lake → Townsite",
      "difficulty": "Hard",
      "details": {
        "lead": "The longest of the classic day hikes: a difficult one-way route that starts at Cameron Lake on the Akamina Parkway.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The route",
                "text": "About 8 hours one way. Parks Canada’s pages give 19.2 km or 20.1 km and different gains (650 m on one page, 1,023 m on another)."
              },
              {
                "title": "Trailhead",
                "text": "At Cameron Lake, on the left side facing the lake."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "One way",
                "text": "Plan how you will get back, since the hike ends away from the trailhead."
              },
              {
                "title": "Snow and fire damage",
                "text": "Until late June many trails are still snow bound. Prime hiking is July to mid-September, and Kenow Wildfire areas may have increased hazards."
              },
              {
                "title": "Bears and wildlife",
                "text": "Carry bear spray, never feed or approach wildlife, and keep dogs on a leash. Report wildlife to Parks Canada Dispatch on 1-888-927-3367. In an emergency call 911."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Rating",
            "text": "Parks Canada rates it difficult: long steep sections and major elevation gain."
          },
          {
            "label": "Park pass",
            "text": "Travel in the park needs a park pass, except for passing through on Highway 5 or 6 without stopping. Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: Waterton day hikes",
          "url": "https://parks.canada.ca/pn-np/ab/waterton/activ/experiences/randonee-hiking/journee-day"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Bear’s Hump",
      "length": "2.8 km return",
      "gain": "225 m gain",
      "time": "1 hour",
      "area": "Townsite",
      "difficulty": "Moderate",
      "details": {
        "lead": "Parks Canada calls it a short but very steep trail, with views of the townsite and Upper Waterton Lake from the top.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The climb",
                "text": "2.8 km return, about 1 hour, with 225 m (738 ft) of climbing."
              },
              {
                "title": "Trailhead",
                "text": "Across the Entrance Road from the Prince of Wales Hotel access road."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closure nearby",
                "text": "On November 2, 2026 Parks Canada closed the area bounded by the Entrance Road and the adjacent section of the Kootenai Brown Trail because of wildlife activity. No end date is given, so check the bulletin first."
              },
              {
                "title": "Snow and fire damage",
                "text": "Until late June many trails are still snow bound. Prime hiking is July to mid-September, and Kenow Wildfire areas may have increased hazards."
              },
              {
                "title": "Bears and wildlife",
                "text": "Carry bear spray, never feed or approach wildlife, and keep dogs on a leash. Report wildlife to Parks Canada Dispatch on 1-888-927-3367. In an emergency call 911."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Deer",
            "text": "Deer in the townsite are used to people and can be aggressive, especially does with fawns in June and early July."
          },
          {
            "label": "Park pass",
            "text": "Travel in the park needs a park pass, except for passing through on Highway 5 or 6 without stopping. Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: Waterton short walks",
          "url": "https://parks.canada.ca/pn-np/ab/waterton/activ/experiences/randonee-hiking/promenades-walks"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Bertha Falls and Lake",
      "length": "5.2 km / 10.4 km return",
      "gain": "175–460 m gain",
      "time": "1.5–4.5 hours",
      "area": "Townsite",
      "difficulty": "Moderate",
      "details": {
        "lead": "A moderate trail from the townsite to Lower Bertha Falls, with a longer option on to Bertha Lake.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Lower Bertha Falls",
                "text": "5.2 km return, about 1.5 hours, with 175 m (574 ft) of climbing. Rated moderate."
              },
              {
                "title": "Bertha Lake",
                "text": "Parks Canada’s hiking list gives 10.4 km return, about 4.5 hours and 460 m of climbing to the lake."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Avalanche path",
                "text": "The Bertha trailhead is in an avalanche path, and Parks Canada refers to a Bertha-Townsite avalanche advisory. Check it before you go."
              },
              {
                "title": "Snow and fire damage",
                "text": "Until late June many trails are still snow bound. Prime hiking is July to mid-September, and Kenow Wildfire areas may have increased hazards."
              },
              {
                "title": "Bears and wildlife",
                "text": "Carry bear spray, never feed or approach wildlife, and keep dogs on a leash. Report wildlife to Parks Canada Dispatch on 1-888-927-3367. In an emergency call 911."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Waterton townsite."
          },
          {
            "label": "Park pass",
            "text": "Travel in the park needs a park pass, except for passing through on Highway 5 or 6 without stopping. Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: Waterton day hikes",
          "url": "https://parks.canada.ca/pn-np/ab/waterton/activ/experiences/randonee-hiking/journee-day"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Blakiston Falls",
      "length": "2 km return",
      "gain": "Minimal",
      "time": "45 min",
      "area": "Red Rock Parkway",
      "difficulty": "Easy",
      "details": {
        "lead": "An easy walk to a waterfall that starts at the lower parking lot on the Red Rock Parkway.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The walk",
                "text": "2 km return, about 45 minutes, rated easy."
              },
              {
                "title": "Combine it",
                "text": "The Red Rock Canyon loop (0.7 km, 20 minutes) is on the same parkway."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Road status",
                "text": "Parks Canada’s trail pages do not confirm the parkway’s winter status. Check 511 Alberta before driving."
              },
              {
                "title": "Bears and wildlife",
                "text": "Carry bear spray, never feed or approach wildlife, and keep dogs on a leash. Report wildlife to Parks Canada Dispatch on 1-888-927-3367. In an emergency call 911."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Lower parking lot, Red Rock Parkway."
          },
          {
            "label": "Park pass",
            "text": "Travel in the park needs a park pass, except for passing through on Highway 5 or 6 without stopping. Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: Waterton short walks",
          "url": "https://parks.canada.ca/pn-np/ab/waterton/activ/experiences/randonee-hiking/promenades-walks"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Red Rock Canyon Loop",
      "status": {
        "label": "Upper bridge closed",
        "level": "caution"
      },
      "length": "0.7 km loop",
      "gain": "Minimal",
      "time": "20 min",
      "area": "Red Rock Parkway",
      "difficulty": "Easy",
      "details": {
        "lead": "A short paved interpretive loop around a canyon of red rock. Parks Canada’s listing notes that the upper bridge is closed.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "0.7 km, about 20 minutes, easy, paved and interpretive."
              },
              {
                "title": "Crandell Lake",
                "text": "From the Red Rock Parkway it is a 4 km return walk, about 1.25 hours, with 125 m of climbing, on a gated gravel road."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Bridge",
                "text": "The upper bridge is closed, so check the listing before you plan the full loop."
              },
              {
                "title": "Bears and wildlife",
                "text": "Carry bear spray, never feed or approach wildlife, and keep dogs on a leash. Report wildlife to Parks Canada Dispatch on 1-888-927-3367. In an emergency call 911."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Red Rock Canyon, Red Rock Parkway."
          },
          {
            "label": "Park pass",
            "text": "Travel in the park needs a park pass, except for passing through on Highway 5 or 6 without stopping. Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: Waterton short walks",
          "url": "https://parks.canada.ca/pn-np/ab/waterton/activ/experiences/randonee-hiking/promenades-walks"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Cameron Lakeshore",
      "length": "3 km return",
      "gain": "Minimal",
      "time": "1 hour",
      "area": "Cameron Lake",
      "difficulty": "Easy",
      "details": {
        "lead": "An easy lakeshore walk at the end of the Akamina Parkway, with views toward Glacier National Park in the U.S.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The walk",
                "text": "3 km return, about 1 hour, rated easy."
              },
              {
                "title": "More from here",
                "text": "Akamina Lake is a 1 km return walk, about 30 minutes. Akamina Pass is 3 km return with 123 m of climbing."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Road status",
                "text": "Parks Canada’s trail pages do not confirm the Akamina Parkway’s winter status. Check 511 Alberta before driving."
              },
              {
                "title": "Snow and fire damage",
                "text": "Until late June many trails are still snow bound. Prime hiking is July to mid-September, and Kenow Wildfire areas may have increased hazards."
              },
              {
                "title": "Bears and wildlife",
                "text": "Carry bear spray, never feed or approach wildlife, and keep dogs on a leash. Report wildlife to Parks Canada Dispatch on 1-888-927-3367. In an emergency call 911."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Cameron Lake, at the end of the Akamina Parkway."
          },
          {
            "label": "Park pass",
            "text": "Travel in the park needs a park pass, except for passing through on Highway 5 or 6 without stopping. Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: Waterton short walks",
          "url": "https://parks.canada.ca/pn-np/ab/waterton/activ/experiences/randonee-hiking/promenades-walks"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Prince of Wales Loop",
      "length": "2 km loop",
      "gain": "Minimal",
      "time": "45 min",
      "area": "Townsite",
      "difficulty": "Easy",
      "details": {
        "lead": "An easy loop that can start at Linnet Lake, Emerald Bay or the Prince of Wales Hotel.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "2 km, about 45 minutes, rated easy."
              },
              {
                "title": "Other townsite walks",
                "text": "The Linnet Lake loop is 1 km, about 20 minutes. The Townsite Loop is 3.2 km, about 1 hour."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closure nearby",
                "text": "On November 2, 2026 Parks Canada closed the area bounded by the Entrance Road and the adjacent section of the Kootenai Brown Trail because of wildlife activity. No end date is given, so check the bulletin first."
              },
              {
                "title": "Deer in town",
                "text": "Parks Canada’s guidance says the deer in the townsite are used to people and can be aggressive, especially toward dogs."
              },
              {
                "title": "Sharing the trail",
                "text": "Trails are shared. Yield to horseback riders, and cyclists yield to hikers and riders."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Off-season",
            "text": "From November to April most townsite facilities are closed. Heated washrooms and running water are at the Marina and inside the visitor centre."
          },
          {
            "label": "Park pass",
            "text": "Travel in the park needs a park pass, except for passing through on Highway 5 or 6 without stopping. Daily admission: adult $12.25, senior $10.75, family or group $24.50, youth 17 and under free."
          }
        ],
        "link": {
          "label": "Parks Canada: Waterton short walks",
          "url": "https://parks.canada.ca/pn-np/ab/waterton/activ/experiences/randonee-hiking/promenades-walks"
        },
        "checked": "December 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '✈️',
      title: 'By Plane',
      text: 'Fly into Calgary (YYC) and drive south through the foothills, or into Lethbridge (YQL) to the east.',
      time: 'Then continue by car',
    },
    {
      icon: '🚗',
      title: 'By Car',
      text: 'Waterton sits in Alberta’s southwest corner, on the border with Montana. Two scenic roads lead from town into the mountains: the Akamina Parkway to Cameron Lake and the Red Rock Parkway to Red Rock Canyon.',
      time: 'Southwest corner of Alberta',
    },
    {
      icon: '⛵',
      title: 'By Boat',
      text: 'A boat shuttle crosses Upper Waterton Lake to the Crypt Lake trailhead (about 15 minutes) and to Goat Haunt at the south end of the lake.',
      time: 'Check seasonal schedules',
    },
  ],

  entryPass: {
    title: 'Entry Pass Required',
    text: 'A Parks Canada daily pass or Discovery Pass is required. Youth 17 and under enter free.',
    buyText: 'Backcountry campsites on the Carthew-Alderson and other routes need a reservation.',
    url: 'https://reservation.pc.gc.ca',
  },

  stay: [
    {
      icon: '🏨',
      title: 'Prince of Wales Hotel',
      text: 'The historic 1927 hotel on the bluff above Upper Waterton Lake — an icon of the park.',
      links: [{ label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Prince+of+Wales+Hotel+Waterton', level: 'blue' }],
    },
    {
      icon: '🏕️',
      title: 'Townsite Campground',
      text: 'Camp right in the village of Waterton Park, a short walk from the lake, shops, and trailheads.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '🏘️',
      title: 'Waterton Park Village',
      text: 'The small townsite inside the park has lodges, motels, and restaurants.',
      links: [
        { label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Waterton+Park+Alberta', level: 'blue' },
        { label: 'Airbnb', url: 'https://www.airbnb.ca/s/Waterton-Park--Alberta', level: 'danger' },
      ],
    },
  ],

  practical: [
    {
      icon: '📞',
      title: 'Emergency',
      lines: ['911', 'Aggressive deer reports:', '1-888-927-3367'],
    },
    {
      icon: 'ℹ️',
      title: 'Park Information',
      lines: ['403-859-5133', 'waterton.info@pc.gc.ca'],
    },
    {
      icon: '🛶',
      title: 'Boats & Paddleboards',
      text: 'Non-motorized watercraft from outside the park have been banned from park waters to stop invasive species. Check current rules before you bring a kayak or SUP.',
    },
    {
      icon: '🛂',
      title: 'Border Trails',
      text: 'Trails that cross into the USA follow U.S. Customs and Border Protection rules. Carry proper ID.',
    },
    {
      icon: '🦌',
      title: 'Deer In Town',
      text: 'Keep a good distance and keep dogs leashed, especially in fawning season (June — early July).',
    },
    {
      icon: '🚁',
      title: 'No Drones',
      text: 'Recreational drones are prohibited — fines up to $25,000.',
    },
  ],

  gallery: [],
};

export default WATERTON_LAKES;
