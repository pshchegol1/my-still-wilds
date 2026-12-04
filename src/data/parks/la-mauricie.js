// La Mauricie National Park — данные страницы /park/la-mauricie
//
// Фото: снимок пользователя (/qc/parks/la-mauricie.jpg) — вид сверху на
// длинное извилистое озеро среди лесистых холмов, облачное небо.
// Достопримечательности с иконками, галереи нет.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, La Mauricie (главная): «доступный и дикий»; круглый год —
//   походы, кемпинг, каноэ, велосипед, лыжи, Parkway; домики
//   Saint-Jean-des-Piles, исторические лоджи W8banaki и Andrew; связь с
//   атикамеку и W8banakiak; дневная плата, молодёжь бесплатно; Parkway
//   частично закрыт с 13 окт. 2026 по 27 мая 2027; входы Saint-Jean-des-Piles
//   (A-55, съезд 226) и Saint-Mathieu (A-55, съезд 217); 1-888-773-8888;
//   бронь 1-877-737-3783; экстренная служба парка 819-536-3180;
//   information@pc.gc.ca.
// - Parks Canada, Hiking: более 110 км троп.
// - Parks Canada, Trail description: Les Cascades 2.4 км петля, 103 м, 1 ч;
//   Les Falaises 4 км петля, 268 м, 1.5 ч, обзор с утёсов над Wapizagonke;
//   Les Chutes-Waber 7.2 км петля пешком, 349 м, 6-8 ч, водопад Waber;
//   La Tourbière 300 м по настилу через плавучее болото, орхидеи и
//   хищные растения; Lac-du-Pimbina 14.2 км петля, 636 м, 5.5 ч; участок
//   Mekinac вдоль Saint-Maurice закрыт навсегда из-за оползней.
// - Parks Canada, Camping: три кемпинга Mistagance, Rivière-à-la-Pêche,
//   Wapizagonke — более 500 лесных мест; летний сезон 2026: 14 мая — 25 окт.
// - Wikipedia: основан в 1970; 536 км²; Лаврентийские горы, южная часть
//   Канадского щита; ~15 км к северу от Shawinigan, ~45 км от
//   Trois-Rivières; ~150 озёр; лес — 93%; эмблема — обыкновенная гагара;
//   лоси, чёрные медведи, бобры, выдры, рыси, восточные волки; лесная
//   черепаха под угрозой; наскальные рисунки на утёсе озера Wapizagonke;
//   маршрут каноэ-кемпинга через ~12 озёр с волоками, ~200 мест только с
//   воды; 278,923 посетителя в 2022-23.
// - НЕ использовано: Jean Chrétien (нет в источниках), виды рыб для
//   рыбалки, точные даты зимнего сезона.

const IMAGE = '/qc/parks/la-mauricie.jpg';

export const LA_MAURICIE = {
  slug: 'la-mauricie',
  name: 'La Mauricie National Park',
  shortName: 'La Mauricie',
  province: 'Quebec',
  tag: 'Lakes Of The Laurentians · Est. 1970',
  heroImage: IMAGE,
  heroCaption: 'La Mauricie National Park · QC',
  description:
    'About 150 lakes tucked between the rolling, forested hills of the Laurentians. Paddle from lake to lake, hike to waterfalls and clifftop lookouts, and listen for loons — the park’s emblem — about 225 km by road from Montréal.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1970' },
    { label: 'Area', value: '536 km²' },
    { label: 'Rating', value: '4.6 ★' },
    { label: 'Lakes', value: '~150' },
    { label: 'Hiking Trails', value: '110+ km' },
    { label: 'Forest Cover', value: '93%' },
  ],

  badges: ['Canoe Camping', 'Lakes & Loons', 'Year-Round'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 5 },
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 3 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 2 },
  ],

  spotlight: {
    tag: 'Lake Country',
    emoji: '🛶',
    title: 'A Park Made For Paddling',
    text: 'La Mauricie sits on the southern edge of the Canadian Shield, where glaciers left about 150 lakes in its valleys. A canoe-camping route links about a dozen of them by portages, with around 200 campsites reachable only from the water. On a cliff above Lake Wapizagonke are ancient rock paintings, a reminder that Indigenous peoples fished, hunted, and gathered in these valleys long before the park existed.',
    stats: [
      { value: '~150', label: 'Lakes', level: 'blue' },
      { value: '~200', label: 'Water-access campsites', level: 'safe' },
      { value: '110+ km', label: 'Hiking trails', level: 'olive' },
      { value: '93%', label: 'Covered by forest', level: 'gold' },
    ],
  },

  attractions: [
    {
      name: 'Lake Wapizagonke',
      icon: '🛶',
      tag: 'Iconic',
      tagLevel: 'gold',
      meta: 'A long lake reached from Wapizagonke Picnic Area · Canoe, kayak and paddleboard rental in summer · Turtle cave painting',
      status: {label:'Off-season',level:'caution',until:'2027-05-28'},
      details: {
        "lead": "Parks Canada counts nearly 150 lakes and waterways in the park, with about thirty reachable from the Parkway and by canoe trails. Wapizagonke is the one with the picnic area, rentals and the start of the Waber Falls paddle.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Paddling",
                "text": "Canoe, kayak and paddleboard rental is at the Shewenegan, Wapizagonke and Lac-Édouard picnic areas, with life jackets, safety kit and paddles. Day rentals are booked online at locationcanot.com or on 819-532-1234."
              },
              {
                "title": "Lookouts",
                "text": "Les Falaises has two lookouts over the lake, and the Parkway’s Île-aux-Pins and Vide-Bouteille lookouts overlook it."
              },
              {
                "title": "Rock painting",
                "text": "Parks Canada’s Indigenous culture page mentions a cave painting of a turtle at Wapizagonke."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Boat rules",
                "text": "Motorboats, gas or electric, and trailers for launching boats are forbidden. Clean, drain and dry your boat before entering the water."
              },
              {
                "title": "Camping",
                "text": "Backcountry sites with a fire pit open May 28 to October 10, 2027. The Wapizagonke campground runs June 18 to September 5, 2027."
              },
              {
                "title": "Low season",
                "text": "Facilities are closed and there is no staffed help. Day use is sunrise to 10 p.m. in open sectors."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Rentals",
            "text": "The 2026 rental centre hours, September 8 to October 12, have ended. Row-and-go canoes on lac à la Pêche and lac du Caribou need a $30 deposit."
          },
          {
            "label": "Season",
            "text": "The park is in its fall low season until December 16, 2026: facilities are closed and there are no overnight stays, but day visitors are welcome from sunrise to 10 p.m. The summer season runs May 13 to October 24, 2027, and the Saint-Mathieu entrance reopens May 28, 2027."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here do not give the lake’s length or describe its beaches."
          },
          {
            "label": "Contact",
            "text": "Parks Canada information line 1-888-773-8888, information@pc.gc.ca. Reservations 1-877-737-3783. Entrances: Saint-Jean-des-Piles (Hwy 55, exit 226) and Saint-Mathieu (Hwy 55, exit 217)."
          },
          {
            "label": "Emergency",
            "text": "The park’s emergency service is 819-536-3180, on the home and hours pages. Be self-sufficient: cell service is limited in the park."
          }
        ],
        "link": {
          "label": "Parks Canada: Water activities",
          "url": "https://parks.canada.ca/pn-np/qc/mauricie/activ/nautique-nautical"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Waber Falls',
      icon: '💧',
      iconSrc: '/icons/attractions/waterfall-thin.svg',
      tag: 'Waterfall',
      tagLevel: 'blue',
      meta: '27 m falls · Paddle 4.6 km then hike · One-day trip, 6 to 8 hours · Intermediate · No cell service',
      status: {label:'Off-season',level:'caution',until:'2027-05-28'},
      details: {
        "lead": "Parks Canada rates the Waber Falls trip intermediate and calls it a one-day outing of 6 to 8 hours. It starts at the Wapizagonke Picnic Area, entered through Saint-Mathieu.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The falls",
                "text": "The falls are 27 m high."
              },
              {
                "title": "Paddle and hike",
                "text": "Paddle 4.6 km across Wapizagonke, about 1.5 hours, then hike about 4 km, another 1.5 hours, with 213 m of elevation. A boat rental kiosk is at the start."
              },
              {
                "title": "Hike only",
                "text": "Parks Canada’s trail index lists Chutes-Waber as 16 km round trip, 6 hours, moderate, from the Saint-Mathieu entrance."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Do not climb or jump",
                "text": "Climbing and jumping into the falls is prohibited and very dangerous. Evacuation can take hours."
              },
              {
                "title": "No cell service",
                "text": "If someone is hurt, a group member must go back to an employee or to the emergency phone at Wapizagonke Campground."
              },
              {
                "title": "Closed section",
                "text": "The trail from the Waber trailhead to the Anticagamac portage is closed for safety. The Anticagamac Lookout can be reached as a round trip."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trail distances",
            "text": "Parks Canada’s pages give the hike as 4 km on the Waber page and 3.4 km on the lookouts page. An older source lists a 7.2 km loop with 349 m of gain. Confirm distances before you go."
          },
          {
            "label": "Season",
            "text": "The park is in its fall low season until December 16, 2026: facilities are closed and there are no overnight stays, but day visitors are welcome from sunrise to 10 p.m. The summer season runs May 13 to October 24, 2027, and the Saint-Mathieu entrance reopens May 28, 2027."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth free. Low season: adult $7.25, family $15.00. Parks Canada’s fee page does not state the year."
          },
          {
            "label": "Contact",
            "text": "Parks Canada information line 1-888-773-8888, information@pc.gc.ca. Reservations 1-877-737-3783. Entrances: Saint-Jean-des-Piles (Hwy 55, exit 226) and Saint-Mathieu (Hwy 55, exit 217)."
          },
          {
            "label": "Emergency",
            "text": "The park’s emergency service is 819-536-3180, on the home and hours pages. Be self-sufficient: cell service is limited in the park."
          }
        ],
        "link": {
          "label": "Parks Canada: Waber Falls",
          "url": "https://parks.canada.ca/pn-np/qc/mauricie/activ/nautique-nautical/waber"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Les Falaises Lookouts',
      icon: '⛰️',
      tag: 'Viewpoint',
      tagLevel: 'danger',
      meta: '4 km loop, 1.5 hours · Two lookouts over Lake Wapizagonke · Moderate · Saint-Mathieu entrance',
      status: {label:'Off-season',level:'caution',until:'2027-05-28'},
      details: {
        "lead": "Les Falaises is a 4 km loop of about 1.5 hours, rated moderate. It starts near the Saint-Mathieu entrance and has two lookouts over Lake Wapizagonke.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Two lookouts",
                "text": "Both look out over Lake Wapizagonke from the cliffs."
              },
              {
                "title": "To Les Cascades",
                "text": "Les Cascades is reached via Les Falaises. It is a 2.2 km loop of about 1 hour, rated easy."
              },
              {
                "title": "Parkway lookouts",
                "text": "Île-aux-Pins is a 400 m access trail with stairs and views of the lake. Vide-Bouteille is easy to reach and has a red chair."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "No dogs",
                "text": "Parks Canada says pets are not allowed on trails, in the backcountry, in cabins or on beaches."
              },
              {
                "title": "Closed section",
                "text": "The “M” bridge and the Shewenegan Picnic Area section of Les Cascades are closed until further notice for safety."
              },
              {
                "title": "Le Passage",
                "text": "The Le Passage lookout is closed for reconstruction, with reopening scheduled for spring 2027."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "Parks Canada lists Les Falaises as summer only. The Saint-Mathieu entrance reopens May 28, 2027."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth free. Low season: adult $7.25, family $15.00. Parks Canada’s fee page does not state the year."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages give no elevation for this trail. An older source lists 268 m of gain."
          },
          {
            "label": "Contact",
            "text": "Parks Canada information line 1-888-773-8888, information@pc.gc.ca. Reservations 1-877-737-3783. Entrances: Saint-Jean-des-Piles (Hwy 55, exit 226) and Saint-Mathieu (Hwy 55, exit 217)."
          },
          {
            "label": "Emergency",
            "text": "The park’s emergency service is 819-536-3180, on the home and hours pages. Be self-sufficient: cell service is limited in the park."
          }
        ],
        "link": {
          "label": "Parks Canada: Hiking trails",
          "url": "https://parks.canada.ca/pn-np/qc/mauricie/activ/sentiers-trails"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Canoe-Camping Route',
      icon: '🏕️',
      tag: 'Backcountry',
      tagLevel: 'safe',
      meta: '12 lakes · 40 sites and 132 campsites reachable only by canoe · Motorboats forbidden',
      status: {label:'Off-season',level:'caution',until:'2027-05-28'},
      details: {
        "lead": "Parks Canada’s canoe-camping page lists 40 sites with 132 campsites across 12 lakes. Its water activities page gives 136 campsites, so confirm the count when you book.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Twelve lakes",
                "text": "Anticagamac, À la Pêche, Baie Cobb, Baie des Onze Îles, Du Caribou, Des Cinq, Dauphinais, Édouard, Isaïe, Marie, Waber and Wapizagonke."
              },
              {
                "title": "Site facilities",
                "text": "Each site has a dry toilet, a bear-proof food hanger and a fireplace. Fires are not allowed on Des Cinq, Dauphinais, Waber or Anticagamac."
              },
              {
                "title": "Family sites",
                "text": "Family sites include La Pêche #1, Isaïe #1, Du Caribou #1, Édouard #1, Lac des Cinq #1 and Wapizagonke #1 and #11."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Bear safety",
                "text": "Hang your food, and bring 10 m of rope to suspend it. Keep food and garbage out of reach, and never feed wildlife."
              },
              {
                "title": "On the water",
                "text": "A life jacket and a safety kit are mandatory in boats. Stops on islands are prohibited."
              },
              {
                "title": "Wood",
                "text": "Wood is no longer provided at sites. Buy firewood in the park, because outside firewood is prohibited."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Fees",
            "text": "$19.50 per site per night without a fireplace, $30.25 with one. At most two people per tent."
          },
          {
            "label": "Reservations",
            "text": "Book under Backcountry Camping at reservation.pc.gc.ca or 1-877-737-3783. Check-in is after 3 p.m., check-out by 11 a.m., quiet hours 11 p.m. to 7 a.m."
          },
          {
            "label": "Season",
            "text": "Sites with a fire pit open May 28 to October 10, 2027. Sites without one run June 11 to September 5, 2027. Summer departure cutoffs apply, for example 6 p.m. at Wapizagonke."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s canoe-camping page gives no portage count or lengths and no safety-orientation rule. It links to a backcountry camping guide."
          },
          {
            "label": "Contact",
            "text": "Parks Canada information line 1-888-773-8888, information@pc.gc.ca. Reservations 1-877-737-3783. Entrances: Saint-Jean-des-Piles (Hwy 55, exit 226) and Saint-Mathieu (Hwy 55, exit 217)."
          }
        ],
        "link": {
          "label": "Parks Canada: Canoe-camping",
          "url": "https://parks.canada.ca/pn-np/qc/mauricie/activ/camping/canot-camping-canoe"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Laurentian Parkway',
      icon: '🚗',
      tag: 'Scenic Drive',
      tagLevel: 'olive',
      meta: 'Fully open late May to mid-October · Closed between Saint-Mathieu and Rivière-à-la-Pêche until further notice · Lookouts on the way',
      status: {label:'Partly closed',level:'caution',until:'2027-05-27'},
      details: {
        "lead": "The Parkway is fully open from late May to mid-October. A closure notice issued on October 26, 2026 shuts the sector from the Saint-Mathieu entrance to the Rivière à la Pêche Service Centre until further notice.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Lookouts",
                "text": "Île-aux-Pins, Vide-Bouteille and Saint-Maurice lookouts, where birds are often seen over the river. Le Passage is closed for reconstruction until spring 2027."
              },
              {
                "title": "Summer reach",
                "text": "The 2027 summer opening is km 0 to 63 from May 28 to October 11. October 12 to 24 it is km 0 to 8."
              },
              {
                "title": "Winter",
                "text": "Parks Canada lists km 0 to 6 as open from October 26, 2026 to May 27, 2027."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Check before you drive",
                "text": "Parks Canada’s pages disagree on the closure dates, so check the bulletins page before you go."
              },
              {
                "title": "Entrances",
                "text": "Saint-Jean-des-Piles and Saint-Gérard are open year-round. Saint-Gérard is not connected to the Parkway. Saint-Mathieu is closed until May 28, 2027."
              },
              {
                "title": "Map",
                "text": "A Parkway map PDF is linked on the hours page."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflicting dates",
            "text": "The home page says the Parkway is partially closed from October 13, 2026 to May 27, 2027. The closure bulletin says October 26, 2026, until further notice."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth free. Low season: adult $7.25, family $15.00. Parks Canada’s fee page does not state the year."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no speed limit or wildlife rules for the Parkway."
          },
          {
            "label": "Contact",
            "text": "Parks Canada information line 1-888-773-8888, information@pc.gc.ca. Reservations 1-877-737-3783. Entrances: Saint-Jean-des-Piles (Hwy 55, exit 226) and Saint-Mathieu (Hwy 55, exit 217)."
          },
          {
            "label": "Emergency",
            "text": "The park’s emergency service is 819-536-3180, on the home and hours pages. Be self-sufficient: cell service is limited in the park."
          }
        ],
        "link": {
          "label": "Parks Canada: Bulletins",
          "url": "https://parks.canada.ca/pn-np/qc/mauricie/securite-safety/bulletins"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Heritage Lodges',
      icon: '🏡',
      tag: 'History',
      tagLevel: 'purple',
      meta: 'W8banaki sleeps up to 30, Andrew up to 24 · Beside lac à la Pêche · 3.7 km trail from Saint-Gérard',
      status: {label:'Opens Dec 18',level:'caution',until:'2026-12-18'},
      details: {
        "lead": "The W8banaki and Andrew lodges stand on the edge of lac à la Pêche. They were part of the Laurentian Club, a hunting and fishing club that was active when the park was created in 1970.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "W8banaki",
                "text": "Sleeps up to 30."
              },
              {
                "title": "Andrew",
                "text": "Sleeps up to 24."
              },
              {
                "title": "History",
                "text": "Parks Canada says the Kennedy family frequented the club."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Getting there",
                "text": "Reach the lodges by a 3.7 km trail from the Saint-Gérard entrance. A shuttle runs in summer and winter."
              },
              {
                "title": "Booking",
                "text": "Pricing and booking go through ecoparc.ca, which was not checked here."
              },
              {
                "title": "Winter stays",
                "text": "Winter camping and cabins or lodges run December 18, 2026 to March 28, 2027."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "Fall low season runs to December 16, 2026, with no overnight stays. Winter season starts December 17."
          },
          {
            "label": "Not found",
            "text": "Lodge prices and booking rules are not on Parks Canada’s pages. Parks Canada’s Indigenous culture page does not mention W8banakiak."
          },
          {
            "label": "Contact",
            "text": "Parks Canada information line 1-888-773-8888, information@pc.gc.ca. Reservations 1-877-737-3783. Entrances: Saint-Jean-des-Piles (Hwy 55, exit 226) and Saint-Mathieu (Hwy 55, exit 217)."
          },
          {
            "label": "Emergency",
            "text": "The park’s emergency service is 819-536-3180, on the home and hours pages. Be self-sufficient: cell service is limited in the park."
          }
        ],
        "link": {
          "label": "Parks Canada: Cabins and lodges",
          "url": "https://parks.canada.ca/pn-np/qc/mauricie/activ/camping/chalet-cabin"
        },
        "checked": "December 2026"
      },
    },
  ],

  wildlifeWarning:
    'La Mauricie has a healthy black bear population, and bears pass through campgrounds. Store food in your car or a bear locker, keep a clean site, and keep your distance. Watch for moose on the Parkway at dawn and dusk. Black flies and mosquitoes are thick in early summer.',
  wildlife: [
    { name: 'Common Loon', level: 'safe', chance: '★★★★☆ Lakes' },
    { name: 'Beaver', level: 'safe', chance: '★★★☆☆ Ponds & creeks' },
    { name: 'Black Bear', level: 'danger', chance: '★★☆☆☆ Forest & camps' },
    { name: 'Moose', level: 'caution', chance: '★★☆☆☆ Wetlands' },
    { name: 'Wood Turtle', level: 'safe', chance: '★☆☆☆☆ Rare, at risk' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'June — August',
      level: 'safe',
      text: 'Canoeing, beaches, and camping at Mistagance, Rivière-à-la-Pêche, and Wapizagonke. Book early. Bug spray is a must in June.',
      rating: 5,
      note: 'Paddling season',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September — October',
      level: 'danger',
      text: 'Brilliant fall colours over the lakes. Part of the Parkway closes from mid-October; reduced fees in the fall low season.',
      rating: 5,
      note: 'Fall colours',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'December — March',
      level: 'caution',
      text: 'Cross-country skiing, snowshoeing, and winter hiking from the Rivière à la Pêche and Saint-Gérard sectors. Winter accommodation is available.',
      rating: 3,
      note: 'Ski & snowshoe',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'April — May',
      level: 'olive',
      text: 'The park opens sector by sector — the 2026 summer season started gradually from May 14. Check what is open before you go.',
      rating: 2,
      note: 'Gradual opening',
    },
  ],

  trailsNote: {
    title: 'Check Trail Conditions Before You Go',
    text: 'Some trails close for safety. Parks Canada lists the “M” bridge section of Les Cascades as closed until further notice, and the Mekinac section along the Saint-Maurice River is permanently closed because of landslides. Parks Canada does not rank its trails by popularity, so this list starts with the park’s signature Waber Falls trip. Dogs are prohibited on all trails.',
  },

  trailsUrl: 'https://parks.canada.ca/pn-np/qc/mauricie/activ/sentiers-trails',
  trailsLinkLabel: 'All Trails On Parks Canada',
  trails: [
    {
      "name": "Les Chutes-Waber",
      "status": {
        "label": "Off-season",
        "level": "caution",
        "until": "2027-05-28"
      },
      "length": "16 km return",
      "time": "6 hours",
      "area": "Wapizagonke Picnic Area",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "Parks Canada’s trail index lists the Waber Falls hike as 16 km round trip, 6 hours, from the Saint-Mathieu entrance. Its Waber page describes a one-day trip of 6 to 8 hours to 27 m falls.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The falls",
                "text": "The falls are 27 m high."
              },
              {
                "title": "Paddle option",
                "text": "Paddle 4.6 km across Wapizagonke, about 1.5 hours, then hike about 4 km, with 213 m of elevation."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Do not climb or jump",
                "text": "Climbing and jumping into the falls is prohibited and very dangerous. Evacuation can take hours."
              },
              {
                "title": "No cell service",
                "text": "If someone is hurt, a group member must go back to an employee or to the emergency phone at Wapizagonke Campground."
              },
              {
                "title": "No dogs",
                "text": "Parks Canada says dogs are prohibited on all trails."
              },
              {
                "title": "Off-season",
                "text": "Check the trail conditions page before you go: the park is in its low season and facilities are closed."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Distances",
            "text": "Parks Canada gives the hike as 4 km on the Waber page and 3.4 km on the lookouts page. An older source lists a 7.2 km loop with 349 m of gain. Confirm before you go."
          },
          {
            "label": "Trail map",
            "text": "Parks Canada offers hiking map pages and PDFs, and a separate trail conditions page, on its site."
          },
          {
            "label": "Season",
            "text": "Parks Canada lists this trail as summer only, and the Saint-Mathieu entrance reopens May 28, 2027. The park is in its fall low season until December 16, 2026, with facilities closed and day use from sunrise to 10 p.m."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth free. Low season: adult $7.25, family $15.00. Parks Canada’s fee page does not state the year."
          },
          {
            "label": "Contact",
            "text": "Parks Canada information line 1-888-773-8888, information@pc.gc.ca. Entrances: Saint-Jean-des-Piles (Hwy 55, exit 226) and Saint-Mathieu (Hwy 55, exit 217)."
          },
          {
            "label": "Emergency",
            "text": "The park’s emergency service is 819-536-3180, on the home and hours pages. Be self-sufficient: cell service is limited in the park."
          }
        ],
        "link": {
          "label": "Parks Canada: Waber Falls",
          "url": "https://parks.canada.ca/pn-np/qc/mauricie/activ/nautique-nautical/waber"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Les Falaises",
      "status": {
        "label": "Off-season",
        "level": "caution",
        "until": "2027-05-28"
      },
      "length": "4 km loop",
      "time": "1.5 hours",
      "area": "Saint-Mathieu entrance",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "A 4 km loop of about 1.5 hours with two lookouts over Lake Wapizagonke, rated moderate by Parks Canada.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Two lookouts",
                "text": "Both look out over Lake Wapizagonke from the cliffs."
              },
              {
                "title": "To Les Cascades",
                "text": "Les Cascades is reached via Les Falaises."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "No dogs",
                "text": "Parks Canada says dogs are prohibited on all trails."
              },
              {
                "title": "Off-season",
                "text": "Check the trail conditions page before you go: the park is in its low season and facilities are closed."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s trail index gives no elevation. An older source lists 268 m of gain."
          },
          {
            "label": "Trail map",
            "text": "Parks Canada offers hiking map pages and PDFs, and a separate trail conditions page, on its site."
          },
          {
            "label": "Season",
            "text": "Parks Canada lists this trail as summer only, and the Saint-Mathieu entrance reopens May 28, 2027. The park is in its fall low season until December 16, 2026, with facilities closed and day use from sunrise to 10 p.m."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth free. Low season: adult $7.25, family $15.00. Parks Canada’s fee page does not state the year."
          },
          {
            "label": "Contact",
            "text": "Parks Canada information line 1-888-773-8888, information@pc.gc.ca. Entrances: Saint-Jean-des-Piles (Hwy 55, exit 226) and Saint-Mathieu (Hwy 55, exit 217)."
          },
          {
            "label": "Emergency",
            "text": "The park’s emergency service is 819-536-3180, on the home and hours pages. Be self-sufficient: cell service is limited in the park."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking trails",
          "url": "https://parks.canada.ca/pn-np/qc/mauricie/activ/sentiers-trails"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Les Cascades",
      "status": {
        "label": "Partly closed",
        "level": "caution",
        "until": "2027-05-28"
      },
      "length": "2.2 km loop",
      "time": "1 hour",
      "area": "Saint-Mathieu entrance",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "A 2.2 km loop of about 1 hour, rated easy. It is reached via Les Falaises.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Easy loop",
                "text": "Rated easy by Parks Canada and about an hour long."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed section",
                "text": "The “M” bridge and the Shewenegan Picnic Area section are closed until further notice for safety."
              },
              {
                "title": "No dogs",
                "text": "Parks Canada says dogs are prohibited on all trails."
              },
              {
                "title": "Off-season",
                "text": "Check the trail conditions page before you go: the park is in its low season and facilities are closed."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Length",
            "text": "Parks Canada’s trail index lists 2.2 km. An older source lists 2.4 km with 103 m of gain."
          },
          {
            "label": "Trail map",
            "text": "Parks Canada offers hiking map pages and PDFs, and a separate trail conditions page, on its site."
          },
          {
            "label": "Season",
            "text": "Parks Canada lists this trail as summer only, and the Saint-Mathieu entrance reopens May 28, 2027. The park is in its fall low season until December 16, 2026, with facilities closed and day use from sunrise to 10 p.m."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth free. Low season: adult $7.25, family $15.00. Parks Canada’s fee page does not state the year."
          },
          {
            "label": "Contact",
            "text": "Parks Canada information line 1-888-773-8888, information@pc.gc.ca. Entrances: Saint-Jean-des-Piles (Hwy 55, exit 226) and Saint-Mathieu (Hwy 55, exit 217)."
          },
          {
            "label": "Emergency",
            "text": "The park’s emergency service is 819-536-3180, on the home and hours pages. Be self-sufficient: cell service is limited in the park."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking trails",
          "url": "https://parks.canada.ca/pn-np/qc/mauricie/activ/sentiers-trails"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "La Tourbière",
      "status": {
        "label": "Off-season",
        "level": "caution",
        "until": "2027-05-28"
      },
      "length": "0.3 km loop",
      "time": "15 min",
      "area": "Saint-Mathieu entrance",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "A short 0.3 km loop of about 15 minutes, rated easy by Parks Canada.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Floating bog",
                "text": "An older Parks Canada description lists a boardwalk over a floating bog, with orchids and carnivorous plants."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "No dogs",
                "text": "Parks Canada says dogs are prohibited on all trails."
              },
              {
                "title": "Off-season",
                "text": "Check the trail conditions page before you go: the park is in its low season and facilities are closed."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trail map",
            "text": "Parks Canada offers hiking map pages and PDFs, and a separate trail conditions page, on its site."
          },
          {
            "label": "Season",
            "text": "Parks Canada lists this trail as summer only, and the Saint-Mathieu entrance reopens May 28, 2027. The park is in its fall low season until December 16, 2026, with facilities closed and day use from sunrise to 10 p.m."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth free. Low season: adult $7.25, family $15.00. Parks Canada’s fee page does not state the year."
          },
          {
            "label": "Contact",
            "text": "Parks Canada information line 1-888-773-8888, information@pc.gc.ca. Entrances: Saint-Jean-des-Piles (Hwy 55, exit 226) and Saint-Mathieu (Hwy 55, exit 217)."
          },
          {
            "label": "Emergency",
            "text": "The park’s emergency service is 819-536-3180, on the home and hours pages. Be self-sufficient: cell service is limited in the park."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking trails",
          "url": "https://parks.canada.ca/pn-np/qc/mauricie/activ/sentiers-trails"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Lac-du-Pimbina",
      "length": "14 km loop",
      "time": "5.5 hours",
      "area": "Saint-Jean-des-Piles entrance",
      "difficulty": "Difficult",
      "level": "danger",
      "details": {
        "lead": "The park’s longest day loop at 14 km and 5.5 hours, rated difficult. It starts from the Saint-Jean-des-Piles entrance and is listed for summer and winter.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Lac Benoît",
                "text": "Lac Benoît is 4.6 km along the trail."
              },
              {
                "title": "All year",
                "text": "It is the only trail in the index listed for summer and winter."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "No dogs",
                "text": "Parks Canada says dogs are prohibited on all trails."
              },
              {
                "title": "Plan the day",
                "text": "At 5.5 hours, bring food, water and layers."
              },
              {
                "title": "Off-season",
                "text": "Check the trail conditions page before you go: the park is in its low season and facilities are closed."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Length",
            "text": "Parks Canada’s trail index lists 14 km. An older source lists 14.2 km with 636 m of gain."
          },
          {
            "label": "Trail map",
            "text": "Parks Canada offers hiking map pages and PDFs, and a separate trail conditions page, on its site."
          },
          {
            "label": "Season",
            "text": "Parks Canada lists this trail for summer and winter. The winter season runs December 17, 2026 to March 28, 2027, and a winter entry plus cross-country activity pass is required. A Discovery Pass is valid."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth free. Low season: adult $7.25, family $15.00. Parks Canada’s fee page does not state the year."
          },
          {
            "label": "Contact",
            "text": "Parks Canada information line 1-888-773-8888, information@pc.gc.ca. Entrances: Saint-Jean-des-Piles (Hwy 55, exit 226) and Saint-Mathieu (Hwy 55, exit 217)."
          },
          {
            "label": "Emergency",
            "text": "The park’s emergency service is 819-536-3180, on the home and hours pages. Be self-sufficient: cell service is limited in the park."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking trails",
          "url": "https://parks.canada.ca/pn-np/qc/mauricie/activ/sentiers-trails"
        },
        "checked": "December 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '🚗',
      title: 'By Car',
      text: 'Take Highway 55 north. Exit 226 leads to the Saint-Jean-des-Piles entrance; exit 217 leads to the Saint-Mathieu entrance.',
      time: '~15 km north of Shawinigan',
    },
    {
      icon: '🏙️',
      title: 'From Trois-Rivières',
      text: 'The nearest larger city, about 45 km south of the park.',
      time: '~45 min by car',
    },
    {
      icon: '🗺️',
      title: 'Road Trip',
      text: 'See our Montréal to La Mauricie route for the drive and stops along the way.',
      time: 'Weekend trip',
    },
  ],

  entryPass: {
    title: 'Entry Pass Required',
    text: 'Daily visitor fees apply, or use a Parks Canada Discovery Pass. Youth 17 and under enter free. Reduced fees in the fall low season.',
    buyText: 'Book campsites and cabins through the Parks Canada Reservation Service.',
    url: 'https://reservation.pc.gc.ca',
  },

  stay: [
    {
      icon: '🏕️',
      title: 'Three Campgrounds',
      text: 'Mistagance, Rivière-à-la-Pêche, and Wapizagonke — over 500 wooded sites for tents, trailers, and RVs.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '🛶',
      title: 'Canoe-Camping',
      text: 'Around 200 campsites reachable only by water, along a route of lakes and portages.',
      links: [{ label: 'Parks Canada', url: 'https://parks.canada.ca/pn-np/qc/mauricie/activ/camping/canot-camping-canoe', level: 'safe' }],
    },
    {
      icon: '🏡',
      title: 'Heritage Lodges & Cabins',
      text: 'The W8banaki and Andrew lodges and rental cabins at Saint-Jean-des-Piles.',
      links: [{ label: 'Parks Canada', url: 'https://parks.canada.ca/pn-np/qc/mauricie', level: 'safe' }],
    },
    {
      icon: '🏘️',
      title: 'Shawinigan',
      text: 'The nearest town, with hotels and restaurants.',
      links: [
        { label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Shawinigan+Quebec', level: 'blue' },
        { label: 'Airbnb', url: 'https://www.airbnb.ca/s/Shawinigan--Quebec', level: 'danger' },
      ],
    },
  ],

  practical: [
    {
      icon: '📞',
      title: 'Emergency',
      lines: ['911', 'Park emergency service:', '819-536-3180'],
    },
    {
      icon: 'ℹ️',
      title: 'Information',
      lines: ['1-888-773-8888', 'Reservations: 1-877-737-3783', 'information@pc.gc.ca'],
    },
    {
      icon: '🦟',
      title: 'Bugs',
      text: 'Black flies and mosquitoes from late May into July — bring repellent and long sleeves.',
    },
    {
      icon: '🗣️',
      title: 'Language',
      text: 'The region works in French. Park staff manage in English, but signs are mostly in French.',
    },
    {
      icon: '🚧',
      title: 'Parkway Closures',
      text: 'Part of the Parkway is closed from mid-October to late May. Check entrance and parking status.',
    },
    {
      icon: '🐻',
      title: 'Bear Country',
      text: 'Keep food locked away and your campsite clean.',
    },
  ],

  gallery: [],
};

export default LA_MAURICIE;
