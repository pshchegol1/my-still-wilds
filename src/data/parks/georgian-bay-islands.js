// Georgian Bay Islands National Park — данные страницы /park/georgian-bay-islands
//
// Фото: по просьбе — присланный пользователем снимок с дрона: скалы и сосны у
// бирюзовой воды (/on/parks/georgian-bay-islands.jpg); место съёмки не
// подтверждено. Достопримечательности с иконками, галереи нет.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, Georgian Bay Islands (главная): в крупнейшем в мире
//   пресноводном архипелаге; добраться только на лодке; тысячелетняя
//   история коренных народов, программа Nokomis (Grandmother) in Residence
//   — культура и учения анишинаабе; Beausoleil Island National Historic
//   Site; кемпинг, домики, oTENTik; Cedar Spring Visitor Centre закрыт до
//   мая 2027; телефоны 705-526-8907, 1-888-773-8888,
//   info.gbi-ibg@pc.gc.ca; экстренно 911 или Parks Canada Dispatch
//   1-877-852-3100; адрес 2611 Honey Harbour Road.
// - Parks Canada, Plan your visit / Boat shuttle: лодку нужно бронировать
//   заранее — Landmark Cruises (дневной визит, из Port of Honey Harbour)
//   или лицензированное водное такси (ночёвка); брони домиков и oTENTik
//   включают трансфер от 2611 Honey Harbour Road.
// - Parks Canada, Hiking: северные тропы — Rockview 1.5 км, Dossyonshing
//   2.5 км (сложная), Portage 0.3 км (самое узкое место острова, водно-
//   болотные угодья), Massassauga 2 км (названа в честь гремучника), Fairy
//   2.5 км петля ("must-hike"), Cambrian 2 км; южные — Huron 6.9 км
//   (буково-кленовый лес, друмлин; велосипеды), Georgian 7.1 км (велосипед
//   — только опытным), Christian 1.5 км, Heritage Loop 0.6 км, Lookout
//   1.5 км (платформа над кронами), Treasure 3.8 км (до Tonch Point);
//   север Beausoleil — важное место размножения амфибий, черепах и змей;
//   крепкая обувь, вода, репеллент.
// - Wikipedia: основан в 1929; ~13.5 км² (на карточке 14 — оставлено);
//   63 острова или части островов; часть Georgian Bay Littoral Biosphere
//   Reserve; Канадский щит (скалы, сосны) встречается с лиственными
//   лесами юга; 33 вида рептилий и амфибий, включая пятиполосого сцинка,
//   восточного свиноносого ужа, лисьего полоза и угрожаемого восточного
//   массасагу (гремучник); олени, лось, чёрный медведь, койот, восточный
//   волк, рысь; Beausoleil — крупнейший остров; Cedar Spring — кемпинг.
// - НЕ использовано: цены водного такси, расписание Landmark Cruises,
//   число мест в кемпинге.

const IMAGE = '/on/parks/georgian-bay-islands.jpg';

export const GEORGIAN_BAY_ISLANDS = {
  slug: 'georgian-bay-islands',
  name: 'Georgian Bay Islands National Park',
  shortName: 'Georgian Bay Islands',
  province: 'Ontario',
  tag: 'Boat Access Only · Est. 1929',
  heroImage: IMAGE,
  heroCaption: 'Georgian Bay Islands National Park · ON',
  description:
    'Rocky shores, pines, and open blue water in the world’s largest freshwater archipelago. You can only arrive by boat — to Beausoleil Island, where Canadian Shield rock meets southern hardwood forest and thousands of years of Anishinaabe history.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1929' },
    { label: 'Area', value: '14 km²' },
    { label: 'Rating', value: '4.5 ★' },
    { label: 'Islands', value: '63' },
    { label: 'Reptiles & Amphibians', value: '33 Species' },
    { label: 'Access', value: 'Boat Only' },
  ],

  badges: ['Boat Access', 'Biosphere Reserve', 'Anishinaabe Heritage'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 4 },
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 1 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 3 },
  ],

  spotlight: {
    tag: 'Where Two Worlds Meet',
    emoji: '🐍',
    title: 'Canadian Shield Meets The South',
    text: 'On Beausoleil Island, the bare rock and pines of the Canadian Shield meet the beech and maple forests of the south. This mix of habitats supports 33 species of reptiles and amphibians — including the five-lined skink, the eastern hognose snake, and the threatened eastern massasauga rattlesnake. The park is part of a UNESCO biosphere region along Georgian Bay’s shore.',
    stats: [
      { value: '33', label: 'Reptile & amphibian species', level: 'safe' },
      { value: '63', label: 'Islands and island parts', level: 'blue' },
      { value: '1929', label: 'Park established', level: 'gold' },
      { value: '0', label: 'Roads — boat access only', level: 'danger' },
    ],
  },

  attractions: [
    {
      name: 'Beausoleil Island',
      icon: '🏝️',
      tag: 'Iconic',
      tagLevel: 'gold',
      meta: 'Bimadinaagogi · Boat access only · Trails, camping, cabins and oTENTiks · National Historic Site',
      status: {label:'Visitor centre closed',level:'caution',until:'2027-05-31'},
      details: {
        "lead": "Beausoleil Island, called Bimadinaagogi by the Anishinaabeg, is where the park’s trails, campground, cabins and oTENTiks are. Parks Canada’s day and overnight visits are all by boat.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Trails",
                "text": "Six trails run through the north end and six through the south end, from the 0.3 km Portage to the 7.1 km Georgian Trail."
              },
              {
                "title": "Stay overnight",
                "text": "Cedar Spring Campground has 45 sites. There are also 6 cabins and 4 oTENTiks at Cedar Spring, and 4 couples’ cabins at Christian Beach."
              },
              {
                "title": "History",
                "text": "Parks Canada says Anishinaabeg used the island for thousands of years. In 1838 Chief John Assance and his community moved here, and by 1855 most had left for Christian Island."
              },
              {
                "title": "Landscape",
                "text": "The islands sit on the edge of the Canadian Shield. The north has bare, glacier-scraped rock, and the south has thicker soils and hardwood forest."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Day visit",
                "text": "Landmark Cruises, the official shuttle, runs half-day visits from the Port of Honey Harbour, 1 Delawana Rd. Reservations are required and admission is added at booking. Pets, bikes and canoes are not allowed on board."
              },
              {
                "title": "Overnight",
                "text": "Cabin and oTENTik bookings include the transfer to the island. Campers must arrange their own boat or a water taxi."
              },
              {
                "title": "Visitor centre",
                "text": "The Cedar Spring Visitor Centre is temporarily closed and reopens in May 2027."
              },
              {
                "title": "Boat access",
                "text": "Park islands are reachable only by boat. Weather on Georgian Bay can change rapidly, and there are no lifeguards at the park’s beaches."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Camping fees",
            "text": "Cedar Spring unserviced site $31.75 a night, primitive sites $19.50, oTENTik $206.92, rustic cabin $225.17 to $265.84. Reservations cost $11.50 online or $13.50 by phone."
          },
          {
            "label": "Shuttle prices",
            "text": "Parks Canada’s pages give no shuttle rates, season dates or departure times. Check landmarkcruises.com."
          },
          {
            "label": "Park fees",
            "text": "Daily admission: adult $7.25, senior $6.25, youth free, family or group $15.00. Regular fees apply from September 8, 2026."
          },
          {
            "label": "Contact",
            "text": "Park office 705-526-8907 or 1-888-773-8888, info.gbi-ibg@pc.gc.ca. The Cedar Spring Visitor Centre is temporarily closed and reopens in May 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada dispatch on 1-877-852-3100. The park is on islands reachable only by boat."
          }
        ],
        "link": {
          "label": "Parks Canada: Beausoleil Island National Historic Site",
          "url": "https://parks.canada.ca/pn-np/on/georg/info/beausoleil"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Fairy Lake Trail',
      icon: '🌲',
      tag: 'Must-Hike',
      tagLevel: 'safe',
      meta: '2.5 km loop · Parks Canada calls it a must-hike · Around Fairy Lake',
      details: {
        "lead": "A 2.5 km trail on the north end of Beausoleil Island that Parks Canada lists as a must-hike. The park’s audio tour also guides walkers around the “serene waters of Fairy Lake”.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The trail",
                "text": "Parks Canada gives 2.5 km and no time or difficulty rating for Fairy."
              },
              {
                "title": "Audio tour",
                "text": "A self-guided audio tour in the Parks Canada app narrates the stroll around Fairy Lake."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Slippery rock",
                "text": "Parks Canada says the Chimney Bay trails, including those around Fairy Lake, are more challenging and can be slippery when wet."
              },
              {
                "title": "Getting there",
                "text": "You need a boat to reach the island. Book the Landmark Cruises shuttle ahead, as spots fill up."
              },
              {
                "title": "Rattlesnakes",
                "text": "The eastern massasauga rattlesnake is a threatened species and Ontario’s only venomous snake. Never pick up a snake, and keep pets on a leash."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trail map",
            "text": "Parks Canada offers a Beausoleil Island trail map as a 5 MB PDF on its hiking page."
          },
          {
            "label": "Park fees",
            "text": "Daily admission: adult $7.25, senior $6.25, youth free, family or group $15.00. Regular fees apply from September 8, 2026."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada dispatch on 1-877-852-3100. The park is on islands reachable only by boat."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking on Beausoleil Island",
          "url": "https://parks.canada.ca/pn-np/on/georg/activ/hike-randonne"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Lookout Trail',
      icon: '🔭',
      tag: 'Viewpoint',
      tagLevel: 'blue',
      meta: '1.5 km · South end of the island · Platform above the forest canopy',
      details: {
        "lead": "A 1.5 km trail in the south end of Beausoleil Island that leads to a platform above the forest canopy.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The trail",
                "text": "Parks Canada gives 1.5 km and no time or difficulty rating for Lookout."
              },
              {
                "title": "South end",
                "text": "The south has thicker soils and hardwood forests, unlike the bare rock of the north."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Plan",
                "text": "Parks Canada’s pages give no time for this trail, so allow extra time and check the park map."
              },
              {
                "title": "Getting there",
                "text": "You need a boat to reach the island. Book the Landmark Cruises shuttle ahead, as spots fill up."
              },
              {
                "title": "Rattlesnakes",
                "text": "The eastern massasauga rattlesnake is a threatened species and Ontario’s only venomous snake. Never pick up a snake, and keep pets on a leash."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trail map",
            "text": "Parks Canada offers a Beausoleil Island trail map as a 5 MB PDF on its hiking page."
          },
          {
            "label": "Park fees",
            "text": "Daily admission: adult $7.25, senior $6.25, youth free, family or group $15.00. Regular fees apply from September 8, 2026."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada dispatch on 1-877-852-3100. The park is on islands reachable only by boat."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking on Beausoleil Island",
          "url": "https://parks.canada.ca/pn-np/on/georg/activ/hike-randonne"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Massassauga Trail',
      icon: '🐍',
      tag: 'Wildlife',
      tagLevel: 'danger',
      meta: '2.0 km · North end of the island · Home to the threatened massasauga rattlesnake',
      details: {
        "lead": "A 2.0 km trail in the north end of Beausoleil Island. The massasauga is a threatened species in the park and Ontario’s only venomous snake.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The trail",
                "text": "Parks Canada gives 2.0 km and no time or difficulty rating for Massasauga."
              },
              {
                "title": "The snake",
                "text": "The massasauga measures 47 to 76 cm and has a thick body. Parks Canada lists it as threatened."
              },
              {
                "title": "Other species at risk",
                "text": "Blanding’s turtle is listed as threatened and the eastern foxsnake as endangered."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Never handle snakes",
                "text": "Do not pick up snakes or any wild animal. This is the most frequent cause of bites."
              },
              {
                "title": "If bitten",
                "text": "Stay calm and call 911 or tell Parks Canada staff. Do not apply a tourniquet or ice, and do not cut the wound or suck on it. Try to identify the snake, but do not try to catch it."
              },
              {
                "title": "Pets",
                "text": "Keep pets on a leash. If a pet is bitten, take it to a veterinarian immediately."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "When",
            "text": "Parks Canada’s pages do not say which months the snakes are active."
          },
          {
            "label": "Park fees",
            "text": "Daily admission: adult $7.25, senior $6.25, youth free, family or group $15.00. Regular fees apply from September 8, 2026."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada dispatch on 1-877-852-3100. The park is on islands reachable only by boat."
          }
        ],
        "link": {
          "label": "Parks Canada: massasauga rattlesnake",
          "url": "https://parks.canada.ca/pn-np/on/georg/nature/massasauga"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Nokomis In Residence',
      icon: '🪶',
      tag: 'Culture',
      tagLevel: 'purple',
      meta: 'Led by an Anishinaabe Elder · Cedar Spring, Beausoleil Island · No additional cost',
      details: {
        "lead": "The Nokomis (Grandmother) in Residence program lets visitors, staff and community members learn about Anishinaabe culture, traditions and ways of understanding the world.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "What it offers",
                "text": "An Anishinaabe Elder leads ceremonies, teachings, sharing circles and cultural activities."
              },
              {
                "title": "Where",
                "text": "Programs take place at Cedar Spring on Beausoleil Island at no additional cost."
              },
              {
                "title": "Presenters",
                "text": "Parks Canada names Nokomis Mskokii (Red Earth Woman) and Nokomis Trish Giizgondekwe (Cedar Woman)."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Dates",
                "text": "The 2026 sessions listed were July 18 and 25 and August 1, 8 and 15, all at 1 pm. Parks Canada says programs run through summer and fall but gives no end date and no 2027 dates."
              },
              {
                "title": "Getting there",
                "text": "You need a boat to reach the island. Book the Landmark Cruises shuttle ahead, as spots fill up."
              },
              {
                "title": "Visitor centre",
                "text": "The Cedar Spring Visitor Centre is temporarily closed and reopens in May 2027."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Context",
            "text": "Beausoleil Island is called Bimadinaagogi by the Anishinaabeg. The National Historic Site office is at 901 Wye Valley Rd., Midland, 705-527-7200."
          },
          {
            "label": "Park fees",
            "text": "Daily admission: adult $7.25, senior $6.25, youth free, family or group $15.00. Regular fees apply from September 8, 2026."
          },
          {
            "label": "Contact",
            "text": "Park office 705-526-8907 or 1-888-773-8888, info.gbi-ibg@pc.gc.ca. The Cedar Spring Visitor Centre is temporarily closed and reopens in May 2027."
          }
        ],
        "link": {
          "label": "Parks Canada: Indigenous cultural programs",
          "url": "https://parks.canada.ca/pn-np/on/georg/activ/nokomis"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Portage Trail',
      icon: '🌿',
      tag: 'Wetland',
      tagLevel: 'olive',
      meta: '0.3 km · North end of the island · The shortest trail on the park’s list',
      details: {
        "lead": "A 0.3 km trail in the north end of Beausoleil Island, the shortest on Parks Canada’s list of trails.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The trail",
                "text": "Parks Canada gives 0.3 km and no time or difficulty rating for Portage."
              },
              {
                "title": "North end",
                "text": "Rockview (1.5 km), Dossyonshing (2.5 km), Massassauga (2.0 km), Fairy (2.5 km) and Cambrian (2.0 km) are also in the north."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Pair it",
                "text": "At 0.3 km it is easy to combine with another north-end trail. Dossyonshing is the one Parks Canada calls more challenging."
              },
              {
                "title": "Getting there",
                "text": "You need a boat to reach the island. Book the Landmark Cruises shuttle ahead, as spots fill up."
              },
              {
                "title": "Rattlesnakes",
                "text": "The eastern massasauga rattlesnake is a threatened species and Ontario’s only venomous snake. Never pick up a snake, and keep pets on a leash."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trail map",
            "text": "Parks Canada offers a Beausoleil Island trail map as a 5 MB PDF on its hiking page."
          },
          {
            "label": "Park fees",
            "text": "Daily admission: adult $7.25, senior $6.25, youth free, family or group $15.00. Regular fees apply from September 8, 2026."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada dispatch on 1-877-852-3100. The park is on islands reachable only by boat."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking on Beausoleil Island",
          "url": "https://parks.canada.ca/pn-np/on/georg/activ/hike-randonne"
        },
        "checked": "December 2026"
      },
    },
  ],

  wildlifeWarning:
    'The eastern massasauga rattlesnake lives here and is threatened. Watch your step, wear sturdy footwear, stay on trails, and give snakes space — never handle or harm them. If bitten, stay calm and call 911. Black bears also live on Beausoleil Island — store food properly.',
  wildlife: [
    { name: 'Eastern Massasauga', level: 'danger', chance: '★★☆☆☆ Rocky shorelines' },
    { name: 'Five-lined Skink', level: 'safe', chance: '★★☆☆☆ Sunny rocks' },
    { name: 'Turtles', level: 'safe', chance: '★★★☆☆ Wetlands' },
    { name: 'White-tailed Deer', level: 'safe', chance: '★★★☆☆ Inner-island trails' },
    { name: 'Black Bear', level: 'danger', chance: '★★☆☆☆ Forests' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'June — August',
      level: 'safe',
      text: 'The best time to visit. Book the boat shuttle or a water taxi in advance, and reserve campsites, cabins, or oTENTiks early.',
      rating: 5,
      note: 'Peak season',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September — October',
      level: 'danger',
      text: 'Fewer people on the trails. Check whether boat services are still running before you plan a trip.',
      rating: 4,
      note: 'Quieter',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'November — March',
      level: 'caution',
      text: 'Access is very limited outside the boating season. Not a practical time for most visitors.',
      rating: 1,
      note: 'Limited access',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'April — May',
      level: 'olive',
      text: 'Amphibians and snakes become active, and the Cedar Spring Visitor Centre is scheduled to reopen in May 2027.',
      rating: 3,
      note: 'Wildlife wakes up',
    },
  ],

  trailsNote: {
    title: 'All Trails Are On Beausoleil Island',
    text: 'Parks Canada does not rank trails by popularity, so these cover all 12 trails on its list, starting with the ones it highlights: Fairy (“must-hike”), Lookout and Massasauga. Its pages give lengths only, with no times, elevation or difficulty ratings. Bikes are allowed on the Huron and Christian trails, and the Georgian Trail is for advanced cyclists only.',
  },

  trailsUrl: 'https://parks.canada.ca/pn-np/on/georg/activ/hike-randonne',
  trailsLinkLabel: 'All Trails On Parks Canada',
  trails: [
    {
      "name": "Fairy Trail",
      "length": "2.5 km loop",
      "area": "Northern Beausoleil",
      "difficulty": "Must-Hike",
      "level": "safe",
      "details": {
        "lead": "Parks Canada calls it the must-hike loop trail of the island, with the story of Fairy Lake and a chance to rest beside the water.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "2.5 km. Parks Canada gives no time or difficulty rating."
              },
              {
                "title": "Fairy Lake",
                "text": "The Parks Canada app’s audio tour narrates the walk around the lake."
              },
              {
                "title": "Extend it",
                "text": "The 2.0 km Cambrian Trail is described as an excellent extension, running down Little Dog Channel and through pine forest."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "North end",
                "text": "Parks Canada says north-end trails are more challenging, with exposed bedrock that can become slippery when wet."
              },
              {
                "title": "Pack",
                "text": "Parks Canada asks hikers to bring sturdy footwear, drinking water and bug spray."
              },
              {
                "title": "Getting there",
                "text": "You need a boat to reach the island. The Landmark Cruises shuttle runs half-day visits from the Port of Honey Harbour, requires reservations, and does not allow bikes or pets."
              },
              {
                "title": "Rattlesnakes",
                "text": "The eastern massasauga rattlesnake is threatened and Ontario’s only venomous snake. Never pick up a snake, and keep pets on a leash."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trail map",
            "text": "Parks Canada has a Beausoleil Island map as a 5 MB PDF on its hiking page."
          },
          {
            "label": "Park fees",
            "text": "Daily admission: adult $7.25, senior $6.25, youth free, family or group $15.00. Regular fees apply from September 8, 2026."
          },
          {
            "label": "Visitor centre",
            "text": "The Cedar Spring Visitor Centre is temporarily closed and reopens in May 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada dispatch on 1-877-852-3100. The park is on islands reachable only by boat."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking on Beausoleil Island",
          "url": "https://parks.canada.ca/pn-np/on/georg/activ/hike-randonne"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Lookout Trail",
      "length": "1.5 km",
      "area": "Southern Beausoleil",
      "difficulty": "Viewpoint",
      "level": "blue",
      "details": {
        "lead": "Parks Canada describes views of Georgian Bay along this trail and a unique platform from which you look into the forest canopy.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Canopy platform",
                "text": "A viewing platform lets you peer into the forest canopy."
              },
              {
                "title": "The trail",
                "text": "1.5 km in the south end of the island."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Time",
                "text": "Parks Canada’s pages give no time or elevation for this trail, so allow extra time."
              },
              {
                "title": "Pack",
                "text": "Parks Canada asks hikers to bring sturdy footwear, drinking water and bug spray."
              },
              {
                "title": "Getting there",
                "text": "You need a boat to reach the island. The Landmark Cruises shuttle runs half-day visits from the Port of Honey Harbour, requires reservations, and does not allow bikes or pets."
              },
              {
                "title": "Rattlesnakes",
                "text": "The eastern massasauga rattlesnake is threatened and Ontario’s only venomous snake. Never pick up a snake, and keep pets on a leash."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trail map",
            "text": "Parks Canada has a Beausoleil Island map as a 5 MB PDF on its hiking page."
          },
          {
            "label": "Park fees",
            "text": "Daily admission: adult $7.25, senior $6.25, youth free, family or group $15.00. Regular fees apply from September 8, 2026."
          },
          {
            "label": "Visitor centre",
            "text": "The Cedar Spring Visitor Centre is temporarily closed and reopens in May 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada dispatch on 1-877-852-3100. The park is on islands reachable only by boat."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking on Beausoleil Island",
          "url": "https://parks.canada.ca/pn-np/on/georg/activ/hike-randonne"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Massassauga Trail",
      "length": "2.0 km",
      "area": "Northern Beausoleil",
      "difficulty": "Rocky",
      "level": "caution",
      "details": {
        "lead": "A rocky trail named for the island’s resident rattlesnake. Parks Canada says it offers great views of the eastern shoreline, and the occasional snake.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Shoreline views",
                "text": "Great views of the eastern shoreline from a rocky trail."
              },
              {
                "title": "The snake",
                "text": "The massasauga measures 47 to 76 cm and has a thick body. It is listed as threatened."
              },
              {
                "title": "By bike to the start",
                "text": "The cycling page suggests riding from Cedar Spring to the start of the Massasauga or Rockview trail."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Never handle snakes",
                "text": "Do not pick up snakes or any wild animal. If bitten, stay calm and call 911 or tell Parks Canada staff. No tourniquet, ice, cutting or suction."
              },
              {
                "title": "North end",
                "text": "Parks Canada says north-end trails are more challenging, with exposed bedrock that can become slippery when wet."
              },
              {
                "title": "Getting there",
                "text": "You need a boat to reach the island. The Landmark Cruises shuttle runs half-day visits from the Port of Honey Harbour, requires reservations, and does not allow bikes or pets."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trail map",
            "text": "Parks Canada has a Beausoleil Island map as a 5 MB PDF on its hiking page."
          },
          {
            "label": "Park fees",
            "text": "Daily admission: adult $7.25, senior $6.25, youth free, family or group $15.00. Regular fees apply from September 8, 2026."
          },
          {
            "label": "Visitor centre",
            "text": "The Cedar Spring Visitor Centre is temporarily closed and reopens in May 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada dispatch on 1-877-852-3100. The park is on islands reachable only by boat."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking on Beausoleil Island",
          "url": "https://parks.canada.ca/pn-np/on/georg/activ/hike-randonne"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Portage Trail",
      "length": "0.3 km",
      "area": "Northern Beausoleil",
      "difficulty": "Wetland",
      "level": "olive",
      "details": {
        "lead": "A historic passage across the narrowest point of the island, which Parks Canada says highlights one of the most pristine wetlands in the Great Lakes.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The wetland",
                "text": "Parks Canada calls it one of the most pristine wetlands in the Great Lakes."
              },
              {
                "title": "Shortest trail",
                "text": "At 0.3 km it is the shortest trail on the list."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Combine",
                "text": "It is short enough to pair with another north-end trail."
              },
              {
                "title": "Pack",
                "text": "Parks Canada asks hikers to bring sturdy footwear, drinking water and bug spray."
              },
              {
                "title": "Getting there",
                "text": "You need a boat to reach the island. The Landmark Cruises shuttle runs half-day visits from the Port of Honey Harbour, requires reservations, and does not allow bikes or pets."
              },
              {
                "title": "Rattlesnakes",
                "text": "The eastern massasauga rattlesnake is threatened and Ontario’s only venomous snake. Never pick up a snake, and keep pets on a leash."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trail map",
            "text": "Parks Canada has a Beausoleil Island map as a 5 MB PDF on its hiking page."
          },
          {
            "label": "Park fees",
            "text": "Daily admission: adult $7.25, senior $6.25, youth free, family or group $15.00. Regular fees apply from September 8, 2026."
          },
          {
            "label": "Visitor centre",
            "text": "The Cedar Spring Visitor Centre is temporarily closed and reopens in May 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada dispatch on 1-877-852-3100. The park is on islands reachable only by boat."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking on Beausoleil Island",
          "url": "https://parks.canada.ca/pn-np/on/georg/activ/hike-randonne"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Dossyonshing Trail",
      "length": "2.5 km",
      "area": "Northern Beausoleil",
      "difficulty": "Challenging",
      "level": "danger",
      "details": {
        "lead": "A mossy trail that Parks Canada calls one of its more challenging hikes, but worth the view of Long Bay.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Long Bay",
                "text": "The reward is a view of Long Bay."
              },
              {
                "title": "The trail",
                "text": "2.5 km, with moss underfoot."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Slippery",
                "text": "Parks Canada says north-end trails are more challenging and more restrictive for visitors with limited mobility or small children."
              },
              {
                "title": "Time",
                "text": "Parks Canada’s pages give no time or elevation for this trail, so allow extra time."
              },
              {
                "title": "Pack",
                "text": "Parks Canada asks hikers to bring sturdy footwear, drinking water and bug spray."
              },
              {
                "title": "Getting there",
                "text": "You need a boat to reach the island. The Landmark Cruises shuttle runs half-day visits from the Port of Honey Harbour, requires reservations, and does not allow bikes or pets."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trail map",
            "text": "Parks Canada has a Beausoleil Island map as a 5 MB PDF on its hiking page."
          },
          {
            "label": "Park fees",
            "text": "Daily admission: adult $7.25, senior $6.25, youth free, family or group $15.00. Regular fees apply from September 8, 2026."
          },
          {
            "label": "Visitor centre",
            "text": "The Cedar Spring Visitor Centre is temporarily closed and reopens in May 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada dispatch on 1-877-852-3100. The park is on islands reachable only by boat."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking on Beausoleil Island",
          "url": "https://parks.canada.ca/pn-np/on/georg/activ/hike-randonne"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Treasure Trail",
      "length": "3.8 km",
      "area": "Cedar Spring → Tonch Point",
      "difficulty": "Challenging",
      "level": "danger",
      "details": {
        "lead": "A narrow trail from Cedar Spring up to Tonch Point, which Parks Canada describes as a more challenging hike.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The route",
                "text": "3.8 km from Cedar Spring to Tonch Point."
              },
              {
                "title": "Cedar Spring",
                "text": "The trail starts at Cedar Spring, in the south end of the island, where the campground and cabins are."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Narrow path",
                "text": "Parks Canada calls the trail narrow and more challenging."
              },
              {
                "title": "Time",
                "text": "Parks Canada’s pages give no time or elevation for this trail, so allow extra time."
              },
              {
                "title": "Pack",
                "text": "Parks Canada asks hikers to bring sturdy footwear, drinking water and bug spray."
              },
              {
                "title": "Getting there",
                "text": "You need a boat to reach the island. The Landmark Cruises shuttle runs half-day visits from the Port of Honey Harbour, requires reservations, and does not allow bikes or pets."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trail map",
            "text": "Parks Canada has a Beausoleil Island map as a 5 MB PDF on its hiking page."
          },
          {
            "label": "Park fees",
            "text": "Daily admission: adult $7.25, senior $6.25, youth free, family or group $15.00. Regular fees apply from September 8, 2026."
          },
          {
            "label": "Visitor centre",
            "text": "The Cedar Spring Visitor Centre is temporarily closed and reopens in May 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada dispatch on 1-877-852-3100. The park is on islands reachable only by boat."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking on Beausoleil Island",
          "url": "https://parks.canada.ca/pn-np/on/georg/activ/hike-randonne"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Huron Trail",
      "length": "6.9 km",
      "area": "Southern Beausoleil",
      "difficulty": "Long · Bikes OK",
      "level": "gold",
      "details": {
        "lead": "The second-longest trail on the list: beech-maple forest in the south, a glacial drumlin, and a hemlock stand at the north end. Bicycles are permitted.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Forest",
                "text": "The trail passes through beech-maple forest, alongside a glacial drumlin and through a hemlock stand."
              },
              {
                "title": "Cycling",
                "text": "Parks Canada says the Huron and Christian trails give a very pleasant ride through mature forest."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Bike rental",
                "text": "Parks Canada says adult-size bikes can be rented at the Cedar Spring Visitor Centre, which is closed until May 2027. Bikes cannot travel on the Landmark shuttle."
              },
              {
                "title": "Time",
                "text": "Parks Canada’s pages give no time or elevation for this trail, so allow extra time."
              },
              {
                "title": "Pack",
                "text": "Parks Canada asks hikers to bring sturdy footwear, drinking water and bug spray."
              },
              {
                "title": "Getting there",
                "text": "You need a boat to reach the island. The Landmark Cruises shuttle runs half-day visits from the Port of Honey Harbour, requires reservations, and does not allow bikes or pets."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trail map",
            "text": "Parks Canada has a Beausoleil Island map as a 5 MB PDF on its hiking page."
          },
          {
            "label": "Park fees",
            "text": "Daily admission: adult $7.25, senior $6.25, youth free, family or group $15.00. Regular fees apply from September 8, 2026."
          },
          {
            "label": "Visitor centre",
            "text": "The Cedar Spring Visitor Centre is temporarily closed and reopens in May 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada dispatch on 1-877-852-3100. The park is on islands reachable only by boat."
          }
        ],
        "link": {
          "label": "Parks Canada: cycling on Beausoleil Island",
          "url": "https://parks.canada.ca/pn-np/on/georg/activ/bike-velo"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Georgian Trail",
      "length": "7.1 km",
      "area": "Southern Beausoleil",
      "difficulty": "Advanced cyclists",
      "level": "danger",
      "details": {
        "lead": "The island’s “other side”, with west winds. Bicycles are permitted, but only for advanced cyclists, as the cycling page notes technical, rocky sections.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "West side",
                "text": "Parks Canada invites you to feel the west wind as you explore the island’s other side."
              },
              {
                "title": "Lighthouse link",
                "text": "The Rockview Trail connects to the northern part of the Georgian Trail for the historic Brebeuf Lighthouse."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Cyclists",
                "text": "The Georgian Trail has technical, rocky sections. It is open to advanced cyclists only."
              },
              {
                "title": "Time",
                "text": "Parks Canada’s pages give no time or elevation for this trail, so allow extra time."
              },
              {
                "title": "Pack",
                "text": "Parks Canada asks hikers to bring sturdy footwear, drinking water and bug spray."
              },
              {
                "title": "Getting there",
                "text": "You need a boat to reach the island. The Landmark Cruises shuttle runs half-day visits from the Port of Honey Harbour, requires reservations, and does not allow bikes or pets."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trail map",
            "text": "Parks Canada has a Beausoleil Island map as a 5 MB PDF on its hiking page."
          },
          {
            "label": "Park fees",
            "text": "Daily admission: adult $7.25, senior $6.25, youth free, family or group $15.00. Regular fees apply from September 8, 2026."
          },
          {
            "label": "Visitor centre",
            "text": "The Cedar Spring Visitor Centre is temporarily closed and reopens in May 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada dispatch on 1-877-852-3100. The park is on islands reachable only by boat."
          }
        ],
        "link": {
          "label": "Parks Canada: cycling on Beausoleil Island",
          "url": "https://parks.canada.ca/pn-np/on/georg/activ/bike-velo"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Christian Trail",
      "length": "1.5 km",
      "area": "Southern Beausoleil",
      "difficulty": "Bikes OK",
      "level": "safe",
      "details": {
        "lead": "An inner-island trail where Parks Canada says to watch for signs of deer and bears. Bicycles are permitted.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Wildlife signs",
                "text": "Watch for signs of deer and bears on this inner-island trail."
              },
              {
                "title": "Cycling",
                "text": "The Huron and Christian trails give a very pleasant ride through mature forest."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Bears",
                "text": "Black bears live on the island, so store food properly and never feed wildlife."
              },
              {
                "title": "Time",
                "text": "Parks Canada’s pages give no time or elevation for this trail, so allow extra time."
              },
              {
                "title": "Getting there",
                "text": "You need a boat to reach the island. The Landmark Cruises shuttle runs half-day visits from the Port of Honey Harbour, requires reservations, and does not allow bikes or pets."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trail map",
            "text": "Parks Canada has a Beausoleil Island map as a 5 MB PDF on its hiking page."
          },
          {
            "label": "Park fees",
            "text": "Daily admission: adult $7.25, senior $6.25, youth free, family or group $15.00. Regular fees apply from September 8, 2026."
          },
          {
            "label": "Visitor centre",
            "text": "The Cedar Spring Visitor Centre is temporarily closed and reopens in May 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada dispatch on 1-877-852-3100. The park is on islands reachable only by boat."
          }
        ],
        "link": {
          "label": "Parks Canada: cycling on Beausoleil Island",
          "url": "https://parks.canada.ca/pn-np/on/georg/activ/bike-velo"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Heritage Loop",
      "length": "0.6 km loop",
      "area": "Southern Beausoleil",
      "difficulty": "Interpretive",
      "level": "blue",
      "details": {
        "lead": "A short interpretive trail that shows the park’s history and passes the Cemetery of the Oak.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "History",
                "text": "Interpretive stops cover the park’s history."
              },
              {
                "title": "Cemetery of the Oak",
                "text": "The loop passes the cemetery."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Pair it",
                "text": "At 0.6 km it is easy to combine with a longer southern trail such as Lookout (1.5 km)."
              },
              {
                "title": "Time",
                "text": "Parks Canada’s pages give no time or elevation for this trail, so allow extra time."
              },
              {
                "title": "Getting there",
                "text": "You need a boat to reach the island. The Landmark Cruises shuttle runs half-day visits from the Port of Honey Harbour, requires reservations, and does not allow bikes or pets."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trail map",
            "text": "Parks Canada has a Beausoleil Island map as a 5 MB PDF on its hiking page."
          },
          {
            "label": "Park fees",
            "text": "Daily admission: adult $7.25, senior $6.25, youth free, family or group $15.00. Regular fees apply from September 8, 2026."
          },
          {
            "label": "Visitor centre",
            "text": "The Cedar Spring Visitor Centre is temporarily closed and reopens in May 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada dispatch on 1-877-852-3100. The park is on islands reachable only by boat."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking on Beausoleil Island",
          "url": "https://parks.canada.ca/pn-np/on/georg/activ/hike-randonne"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Cambrian Trail",
      "length": "2.0 km",
      "area": "Northern Beausoleil",
      "difficulty": "Extension",
      "level": "blue",
      "details": {
        "lead": "Parks Canada calls it an excellent extension to the Fairy Trail, running down Little Dog Channel and through pine forest.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Little Dog Channel",
                "text": "The trail follows the channel and then enters pine forest."
              },
              {
                "title": "With Fairy",
                "text": "Combine it with the 2.5 km Fairy loop for a longer north-end walk."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "North end",
                "text": "Parks Canada says north-end trails are more challenging, with exposed bedrock that can become slippery when wet."
              },
              {
                "title": "Time",
                "text": "Parks Canada’s pages give no time or elevation for this trail, so allow extra time."
              },
              {
                "title": "Pack",
                "text": "Parks Canada asks hikers to bring sturdy footwear, drinking water and bug spray."
              },
              {
                "title": "Getting there",
                "text": "You need a boat to reach the island. The Landmark Cruises shuttle runs half-day visits from the Port of Honey Harbour, requires reservations, and does not allow bikes or pets."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trail map",
            "text": "Parks Canada has a Beausoleil Island map as a 5 MB PDF on its hiking page."
          },
          {
            "label": "Park fees",
            "text": "Daily admission: adult $7.25, senior $6.25, youth free, family or group $15.00. Regular fees apply from September 8, 2026."
          },
          {
            "label": "Visitor centre",
            "text": "The Cedar Spring Visitor Centre is temporarily closed and reopens in May 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada dispatch on 1-877-852-3100. The park is on islands reachable only by boat."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking on Beausoleil Island",
          "url": "https://parks.canada.ca/pn-np/on/georg/activ/hike-randonne"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Rockview Trail",
      "length": "1.5 km",
      "area": "Northern Beausoleil",
      "difficulty": "Rocky",
      "level": "caution",
      "details": {
        "lead": "A rocky trail with views of bay inlets. It connects to the northern part of the Georgian Trail for the historic Brebeuf Lighthouse.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Bay inlets",
                "text": "Views of bay inlets from a rocky trail."
              },
              {
                "title": "Brebeuf Lighthouse",
                "text": "Connect to the northern part of the Georgian Trail to see the historic lighthouse."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "North end",
                "text": "Parks Canada says north-end trails are more challenging, with exposed bedrock that can become slippery when wet."
              },
              {
                "title": "Time",
                "text": "Parks Canada’s pages give no time or elevation for this trail, so allow extra time."
              },
              {
                "title": "Getting there",
                "text": "You need a boat to reach the island. The Landmark Cruises shuttle runs half-day visits from the Port of Honey Harbour, requires reservations, and does not allow bikes or pets."
              },
              {
                "title": "Rattlesnakes",
                "text": "The eastern massasauga rattlesnake is threatened and Ontario’s only venomous snake. Never pick up a snake, and keep pets on a leash."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trail map",
            "text": "Parks Canada has a Beausoleil Island map as a 5 MB PDF on its hiking page."
          },
          {
            "label": "Park fees",
            "text": "Daily admission: adult $7.25, senior $6.25, youth free, family or group $15.00. Regular fees apply from September 8, 2026."
          },
          {
            "label": "Visitor centre",
            "text": "The Cedar Spring Visitor Centre is temporarily closed and reopens in May 2027."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada dispatch on 1-877-852-3100. The park is on islands reachable only by boat."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking on Beausoleil Island",
          "url": "https://parks.canada.ca/pn-np/on/georg/activ/hike-randonne"
        },
        "checked": "December 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '⛴️',
      title: 'Boat Shuttle',
      text: 'For day visits, reserve a seat with Landmark Cruises from the Port of Honey Harbour. Service does not run every day — check the schedule.',
      time: 'Reservation required',
    },
    {
      icon: '🚤',
      title: 'Water Taxi',
      text: 'For overnight camping, book one of the licensed water taxis in Honey Harbour. Cabin and oTENTik bookings include park transport from 2611 Honey Harbour Road.',
      time: 'Book in advance',
    },
    {
      icon: '🚗',
      title: 'By Car',
      text: 'Drive to Honey Harbour on Georgian Bay — the departure point for all boats to Beausoleil Island. The nearest city is Midland.',
      time: 'Then continue by boat',
    },
  ],

  entryPass: {
    title: 'Entry Fees Apply',
    text: 'Regular Parks Canada fees apply. Youth 17 and under enter free. Boat transport is booked separately.',
    buyText: 'Cabin and oTENTik reservations include transport to the island.',
    url: 'https://reservation.pc.gc.ca',
  },

  stay: [
    {
      icon: '🏕️',
      title: 'Cedar Spring Campground',
      text: 'The main campground on Beausoleil Island, with reserved and wheelchair-accessible sites.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '🛖',
      title: 'Cabins & oTENTiks',
      text: 'Roofed stays on the island — transport from Honey Harbour is included in the booking.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '🏘️',
      title: 'Honey Harbour & Midland',
      text: 'Stay on the mainland and visit for the day by boat shuttle.',
      links: [{ label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Honey+Harbour+Ontario', level: 'blue' }],
    },
  ],

  practical: [
    {
      icon: '📞',
      title: 'Emergency',
      lines: ['911', 'Parks Canada Dispatch:', '1-877-852-3100'],
    },
    {
      icon: 'ℹ️',
      title: 'Park Information',
      lines: ['705-526-8907', '1-888-773-8888', 'info.gbi-ibg@pc.gc.ca'],
    },
    {
      icon: '🐍',
      title: 'Rattlesnakes',
      text: 'Eastern massasaugas are threatened and protected. Watch your step and give them space.',
    },
    {
      icon: '📶',
      title: 'Cell Service',
      text: 'Limited and unreliable on Beausoleil Island — download offline maps first.',
    },
    {
      icon: '🦟',
      title: 'Pack Smart',
      text: 'Bring sturdy footwear, drinking water, and bug spray.',
    },
    {
      icon: 'ℹ️',
      title: 'Visitor Centre',
      text: 'The Cedar Spring Visitor Centre is closed until May 2027.',
    },
  ],

  gallery: [],
};

export default GEORGIAN_BAY_ISLANDS;
