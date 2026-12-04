// Pukaskwa National Park — данные страницы /park/pukaskwa
//
// Фото: снимок пользователя (/on/parks/pukaskwa.jpg) — подвесной мост над
// ущельем в лесу. Достопримечательности с иконками, галереи нет.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, Pukaskwa (главная): дикий гранитный берег озера Верхнее,
//   ели и сосны, скалы, песчаные пляжи; чёрные медведи на черничниках,
//   лоси в болотах, гагары; культура анишинаабе; однодневный поход к
//   подвесному мосту над водопадом; бэккантри-тропы и прибрежный маршрут
//   для каяков; кемпинг Hattie Cove, oTENTik, бэккантри-стоянки — бронь;
//   киоск 807-357-1726 (или 807-229-0238), pukaskwaont@pc.gc.ca; экстренно —
//   Parks Canada Dispatch 1-877-852-3100; адрес Hwy 627, Heron Bay;
//   безопасность: медведи, насекомые, озеро Верхнее.
// - Parks Canada, Coastal Hiking trip planner / Backcountry: Coastal Trail
//   ~60 км от Hattie Cove до North Swallow River; водопад Chigaamiwinigum;
//   удалённое место, спасение занимает время, вы сами отвечаете за
//   безопасность.
// - Wikipedia: основан в 1978; 1,878 км²; ~15 км к югу от Marathon; часть
//   "самой длинной неосвоенной береговой линии Великих озёр"; Coastal Trail
//   60 км — часть Voyageur Hiking Trail, два подвесных моста (White River
//   у Chigaamiwinigum и Willow River); Hwy 627 — единственная дорога;
//   Hattie Cove — на севере парка; Pukaskwa Pits — сооружения из камней
//   возрастом около тысячи лет на галечных пляжах; лесные карибу — с ~30 в
//   1970-х до ~4 в 2012, к 2017 исчезли из парка; волки Великих озёр.
// - Сторонние гиды (Explore Mag, Northern Ontario Travel): поход к мосту
//   White River ~18 км туда-обратно, 8-9 ч; Mdaabii Miikna ~24-25 км, 2-3
//   дня; Beach Trail ~2 км т/о — со знаком "~".
// - НЕ использовано: высота моста, роль Biigtigong Nishnaabeg (не
//   подтверждено), даты сезона.

const IMAGE = '/on/parks/pukaskwa.jpg';

export const PUKASKWA = {
  slug: 'pukaskwa',
  name: 'Pukaskwa National Park',
  shortName: 'Pukaskwa',
  province: 'Ontario',
  tag: 'Lake Superior Wilderness · Est. 1978',
  heroImage: IMAGE,
  heroCaption: 'Pukaskwa National Park · ON',
  description:
    'Wild granite shores, windswept spruce, and the cold, clear water of Lake Superior. Pukaskwa protects part of the longest undeveloped shoreline on the Great Lakes — reached by just one road, and explored on foot or by kayak.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1978' },
    { label: 'Area', value: '1,878 km²' },
    { label: 'Rating', value: '4.6 ★' },
    { label: 'Coastal Trail', value: '~60 km' },
    { label: 'Road In', value: 'Only Hwy 627' },
    { label: 'Shoreline', value: 'Lake Superior' },
  ],

  badges: ['Lake Superior', 'Backcountry', 'Anishinaabe Heritage'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 4 },
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 1 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 2 },
  ],

  spotlight: {
    tag: 'Superior Wilderness',
    emoji: '🌊',
    title: 'The Wild Coast Of Lake Superior',
    text: 'Pukaskwa guards part of the longest undeveloped shoreline anywhere on the Great Lakes. Only one road reaches the park — beyond Hattie Cove, the coast is roadless. The 60 km Coastal Hiking Trail follows the shore over granite and cobble beaches, crossing rivers on suspension bridges. On some beaches you can see the Pukaskwa Pits: stone structures built by the area’s first peoples about a thousand years ago.',
    stats: [
      { value: '~60 km', label: 'Coastal Hiking Trail', level: 'safe' },
      { value: '1', label: 'Road into the park', level: 'blue' },
      { value: '2', label: 'Suspension bridges on the trail', level: 'gold' },
      { value: '~1,000', label: 'Years — Pukaskwa Pits', level: 'danger' },
    ],
  },

  attractions: [
    {
      name: 'White River Suspension Bridge',
      icon: '🌉',
      tag: 'Iconic',
      tagLevel: 'gold',
      meta: 'A swaying span 23 m above Chigaamiwinigum Falls · 18 km day hike, 8 to 9 hours return · Rated difficult',
      status: {label:'Closed for season',level:'caution',until:'2027-05-15'},
      details: {
        "lead": "The bridge is on the Coastal Hiking Trail. Parks Canada lists the hike from the Visitor Centre as 18 km return, 8 to 9 hours, with 15 m of elevation gain and loss.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The bridge",
                "text": "Parks Canada describes it as a swaying span set 23 metres above powerful Chigamiwinigum Falls."
              },
              {
                "title": "Terrain",
                "text": "Natural surface with some obstacles, loose rock and tree roots. Parks Canada rates the hike difficult."
              },
              {
                "title": "Season",
                "text": "The hike is described as a May to mid-October trip. Trail conditions pages listed the trails as open in autumn 2026."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Start early",
                "text": "At 8 to 9 hours return, plan for a full day with food, water and layers."
              },
              {
                "title": "Check conditions",
                "text": "Follow all posted warnings and closures along the trail. The park’s trail conditions page notes wet and muddy sections on the Coastal Hiking Trail."
              },
              {
                "title": "Lake Superior is cold",
                "text": "Parks Canada says the lake is cold and unpredictable, with an average temperature of only 4°C (39°F) year-round."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Visitor Centre, Hattie Cove. The Visitor Centre is open 10 a.m. to 4 p.m. from June 15 to September 15."
          },
          {
            "label": "Season",
            "text": "Parks Canada calls Pukaskwa a three-season park and says facilities are closed from November to May. Backcountry trails and campsites are open, weather permitting, from May 15 to October 14. The hours page gives October 15 instead, so check before you go."
          },
          {
            "label": "Fees",
            "text": "Daily admission is charged on arrival. Parks Canada’s fee page, dated June 2025, lists adult $7.25, senior $6.25 and youth free. It does not state 2026 rates."
          },
          {
            "label": "Emergency",
            "text": "Call Parks Canada dispatch on 1-877-852-3100, the number on the park’s home page. The park is remote, so help takes time to arrive."
          }
        ],
        "link": {
          "label": "Parks Canada: Day hiking",
          "url": "https://parks.canada.ca/pn-np/on/pukaskwa/activ/experience/randonnees-hiking"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Coastal Hiking Trail',
      icon: '🎒',
      tag: 'Backcountry',
      tagLevel: 'danger',
      meta: 'About 60 km of wild Superior shoreline · Experienced hikers only · Safety orientation required',
      status: {label:'Closed for season',level:'caution',until:'2027-05-15'},
      details: {
        "lead": "Parks Canada calls it the wildest hike on the wildest shore of all of the Great Lakes. The backcountry page gives the trail as 60 km.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Remote shoreline",
                "text": "The route follows the Lake Superior coast through the park’s backcountry."
              },
              {
                "title": "Mdaabii Miikna",
                "text": "A loop meaning “go to the shore trail” in Anishinaabemowin, reached south of Playter Harbour and north of the White River Suspension Bridge."
              },
              {
                "title": "Trail conditions",
                "text": "Segments listed as open in autumn 2026, recommended for experienced hikers only, with wet and muddy sections."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Safety orientation",
                "text": "A safety orientation is required before you start. Register at the Park Kiosk on arrival."
              },
              {
                "title": "Boat shuttles",
                "text": "Private licensed operators run shuttles. They are weather dependent, and it is common for them to be cancelled in September and October."
              },
              {
                "title": "Limited parties",
                "text": "Only a limited number of parties are permitted, and the park may cancel a trip for safety."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Backcountry fee",
            "text": "The fee page lists $15.00 per person per night, plus a reservation fee. Daily admission is also charged."
          },
          {
            "label": "Reservations",
            "text": "Book at reservation.pc.gc.ca or 1-877-737-3783. Reservation opening dates are posted on the park’s website."
          },
          {
            "label": "Season",
            "text": "Parks Canada calls Pukaskwa a three-season park and says facilities are closed from November to May. Backcountry trails and campsites are open, weather permitting, from May 15 to October 14. The hours page gives October 15 instead, so check before you go."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages do not name the shuttle operators. Contact the park for the provider list."
          },
          {
            "label": "Emergency",
            "text": "Call Parks Canada dispatch on 1-877-852-3100, the number on the park’s home page. The park is remote, so help takes time to arrive."
          }
        ],
        "link": {
          "label": "Parks Canada: Backcountry hiking and paddling",
          "url": "https://parks.canada.ca/pn-np/on/pukaskwa/activ/experience/arriere-back"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Hattie Cove',
      icon: '🏕️',
      tag: 'Base Camp',
      tagLevel: 'safe',
      meta: '67 drive-in sites and 5 oTENTiks · Beaches and trails from the door · Visitor Centre and Park Kiosk',
      status: {label:'Closed for season',level:'caution',until:'2027-05-15'},
      details: {
        "lead": "Hattie Cove is the park’s main base. Its campground has 67 vehicle-accessible sites, each for one vehicle and up to six people.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Campground",
                "text": "Comfort stations with flush toilets, showers and potable water. Sites are first-come, first-stay, with no frontcountry reservations."
              },
              {
                "title": "oTENTiks",
                "text": "Five units, each sleeping up to six on three platforms. Walk-in only, with carts provided. No plumbing inside."
              },
              {
                "title": "Short trails",
                "text": "Boardwalk Beach Trail (1.2 km, accessible), Beach Trail (2 km), Southern Headland Trail (2.2 km) and Manito Miikana (2 km)."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Check-in",
                "text": "Campground check-in and check-out are both 11 a.m. oTENTik check-in is after 3 p.m., check-out before 11 a.m."
              },
              {
                "title": "Shoulder seasons",
                "text": "South Loop is open May 15 to June 14 and September 16 to October 14, with reduced fees. Dates are weather dependent."
              },
              {
                "title": "oTENTik rules",
                "text": "Stays run 1 to 13 nights. Quiet hours are 11 p.m. to 7 a.m. Fires are only allowed in the firepit or wood stove, and may be banned."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Hours",
            "text": "Park Kiosk: 9 a.m. to 4 p.m. May 15 to June 14, 9 a.m. to 7 p.m. June 15 to September 15, 9 a.m. to 4 p.m. September 16 to October 15. The Administration Office is open Monday to Friday, 8:30 a.m. to 4:30 p.m., year round."
          },
          {
            "label": "Fees",
            "text": "Parks Canada’s June 2025 fee page lists peak camping at $31.75 unserviced and $147.50 for an oTENTik. It does not state 2026 rates."
          },
          {
            "label": "oTENTik booking",
            "text": "Book at reservation.pc.gc.ca or 1-877-737-3783. Reservable May 15 to October 14."
          },
          {
            "label": "Season",
            "text": "Parks Canada calls Pukaskwa a three-season park and says facilities are closed from November to May. Backcountry trails and campsites are open, weather permitting, from May 15 to October 14. The hours page gives October 15 instead, so check before you go."
          },
          {
            "label": "Contact",
            "text": "Hwy 627, Heron Bay. Park office 807-229-0801, pukaskwaont@pc.gc.ca. Parks Canada’s pages show other phone numbers too (807-229-0238), so confirm before you call."
          }
        ],
        "link": {
          "label": "Parks Canada: Hattie Cove campground",
          "url": "https://parks.canada.ca/pn-np/on/pukaskwa/activ/camping/avant-front"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Pukaskwa Pits',
      icon: '🪨',
      tag: 'Heritage',
      tagLevel: 'purple',
      meta: 'Heritage on the Superior shore · Parks Canada’s pages give no detail on the pits',
      details: {
        "lead": "Parks Canada’s Pukaskwa pages that were checked do not describe the Pukaskwa Pits, so no dates or locations are given here.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Anishinaabe homeland",
                "text": "Parks Canada says the park is on the homelands of the local Anishinaabe, who continue to hunt, trap and fish."
              },
              {
                "title": "Anishinaabe camp",
                "text": "The park lists an Anishinaabe camp as a place for sharing culture, history and story."
              },
              {
                "title": "Walk of Teachings",
                "text": "Bimose Kinoomagewnan is a 3.7 km, about 2 hour return trail around Halfway Lake, with the Seven Grandfather Teachings from Ojibway elders and youth."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Ask the park",
                "text": "Ask Park staff about cultural sites and any rules for visiting them before you go."
              },
              {
                "title": "Spirit Trail",
                "text": "Manito Miikana is a 2 km, 1 hour return trail near Hattie Cove, called the Spirit Trail by Parks Canada."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages give no age, number, location or visiting rules for the pits. Wikipedia describes them as ancient stone structures on the shore, but that is not confirmed here."
          },
          {
            "label": "Learn more",
            "text": "The park’s culture pages include “An Anishinaabe creation story” and a park history section."
          },
          {
            "label": "Contact",
            "text": "Hwy 627, Heron Bay. Park office 807-229-0801, pukaskwaont@pc.gc.ca. Parks Canada’s pages show other phone numbers too (807-229-0238), so confirm before you call."
          }
        ],
        "link": {
          "label": "Parks Canada: Culture and history",
          "url": "https://parks.canada.ca/pn-np/on/pukaskwa/culture"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Coastal Paddling Route',
      icon: '🛶',
      tag: 'Kayaking',
      tagLevel: 'blue',
      meta: '135 km along the park’s most remote shoreline · Comparable to ocean paddling · Technical skill required',
      status: {label:'Closed for season',level:'caution',until:'2027-05-15'},
      details: {
        "lead": "Parks Canada says paddlers can cover 135 kilometres along dramatic shoreline in the park’s most remote region.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Remote coast",
                "text": "The route runs through the most remote part of the park."
              },
              {
                "title": "Interior rivers",
                "text": "The White River and Pukaskwa River are also listed for interior paddling. Contact the park at 807-229-0801."
              },
              {
                "title": "Hattie Cove arrival",
                "text": "Parks Canada notes that paddling or sailing into Hattie Cove can be tricky, as it is easy to pass by."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Skill level",
                "text": "Parks Canada says the route is comparable to ocean paddling and demands technical knowledge and skill."
              },
              {
                "title": "Lake Superior is cold",
                "text": "Parks Canada says the lake is cold and unpredictable, with an average temperature of only 4°C (39°F) year-round."
              },
              {
                "title": "Safety orientation",
                "text": "A safety orientation is required before you start. Call ahead if you plan to enter by water from the south or north access points."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Reservations",
            "text": "Book at reservation.pc.gc.ca or 1-877-737-3783."
          },
          {
            "label": "Season",
            "text": "Parks Canada calls Pukaskwa a three-season park and says facilities are closed from November to May. Backcountry trails and campsites are open, weather permitting, from May 15 to October 14. The hours page gives October 15 instead, so check before you go."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s trail conditions page links to current Coastal Paddling Route notices, which were not readable here. Check them before you go."
          },
          {
            "label": "Emergency",
            "text": "Call Parks Canada dispatch on 1-877-852-3100, the number on the park’s home page. The park is remote, so help takes time to arrive."
          }
        ],
        "link": {
          "label": "Parks Canada: Backcountry hiking and paddling",
          "url": "https://parks.canada.ca/pn-np/on/pukaskwa/activ/experience/arriere-back"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Blueberry Season',
      icon: '🫐',
      tag: 'Wildlife',
      tagLevel: 'olive',
      meta: 'Black bears, moose and grey wolves live here · Report bear sightings to park staff',
      details: {
        "lead": "Parks Canada lists large mammals including moose, American black bear and grey wolf. The park also has beaver, otter and lynx.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Black bears",
                "text": "Bears feed on blueberries in the park. Parks Canada asks visitors to report any bear sightings to park staff."
              },
              {
                "title": "Woodland caribou",
                "text": "Pukaskwa has the southernmost mainland herd of woodland caribou in the world. The estimate is 5 to 16 animals, and caribou are a threatened species at risk in Canada."
              },
              {
                "title": "Rarely seen",
                "text": "Caribou have not been observed at the calving islands since 2011, so sightings are very unlikely."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Bear country",
                "text": "Parks Canada links a “Safety in Bear Country” guide from its safety page. Read it before hiking or camping."
              },
              {
                "title": "Fishing",
                "text": "Pike, walleye and trout. Ontario regulations apply and live bait and lead sinkers are not permitted. Do not eat fish from Halfway Lake, which has naturally high mercury."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here do not give a bear-viewing distance, blueberry dates or loon details. Ask park staff."
          },
          {
            "label": "Fishing licence",
            "text": "Licences can be bought in the community of Marathon."
          },
          {
            "label": "Contact",
            "text": "Hwy 627, Heron Bay. Park office 807-229-0801, pukaskwaont@pc.gc.ca. Parks Canada’s pages show other phone numbers too (807-229-0238), so confirm before you call."
          },
          {
            "label": "Emergency",
            "text": "Call Parks Canada dispatch on 1-877-852-3100, the number on the park’s home page. The park is remote, so help takes time to arrive."
          }
        ],
        "link": {
          "label": "Parks Canada: Mammals",
          "url": "https://parks.canada.ca/pn-np/on/pukaskwa/nature/faune-wildlife/mammiferes-mammals"
        },
        "checked": "December 2026"
      },
    },
  ],

  wildlifeWarning:
    'This is bear country — black bears feed on blueberries along the trails. Carry bear spray, store food properly, and keep 100 m from bears. Watch for moose on Highway 627, and be ready for biting insects in early summer.',
  wildlife: [
    { name: 'Black Bear', level: 'danger', chance: '★★★☆☆ Blueberry patches' },
    { name: 'Moose', level: 'caution', chance: '★★★☆☆ Wetlands' },
    { name: 'Common Loon', level: 'safe', chance: '★★★★☆ Lakes at sunset' },
    { name: 'Gray Wolf', level: 'caution', chance: '★☆☆☆☆ Rarely seen' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'June — August',
      level: 'safe',
      text: 'The main hiking and paddling season. Reserve Hattie Cove sites, oTENTiks, and backcountry campsites ahead. Bring bug protection.',
      rating: 5,
      note: 'Main season',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September — October',
      level: 'danger',
      text: 'Fewer bugs and quieter trails, but Lake Superior storms grow stronger. Check site conditions before you go.',
      rating: 4,
      note: 'Quieter',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'November — April',
      level: 'caution',
      text: 'Snow-covered and largely closed. For experienced winter travellers only — check Parks Canada site conditions.',
      rating: 1,
      note: 'Closed season',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'May',
      level: 'olive',
      text: 'Lingering snow and cold water. Services open later in the season — check dates and hours before planning a trip.',
      rating: 2,
      note: 'Season starts',
    },
  ],

  trailsNote: {
    title: 'Remote And Rugged — Rescues Take Time',
    text: 'Pukaskwa’s backcountry is remote, and help can be far away. Parks Canada does not rank its trails by popularity, so this list starts with the signature bridge hike and the Coastal Hiking Trail, then the short trails from Hattie Cove. Check the park’s trail conditions page before you go.',
  },
  trailsUrl: 'https://parks.canada.ca/pn-np/on/pukaskwa/activ/experience/randonnees-hiking',
  trailsLinkLabel: 'All Trails On Parks Canada',
  trails: [
    {
      "name": "White River Suspension Bridge",
      "status": {
        "label": "Closed for season",
        "level": "caution",
        "until": "2027-05-15"
      },
      "length": "18 km return",
      "time": "8–9 hours",
      "area": "Hattie Cove",
      "difficulty": "Difficult",
      "level": "danger",
      "details": {
        "lead": "The park’s signature day hike follows the Coastal Hiking Trail to a swaying span 23 metres above Chigamiwinigum Falls. Parks Canada lists 15 m of elevation gain and loss.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The bridge",
                "text": "A suspension bridge high above powerful Chigamiwinigum Falls."
              },
              {
                "title": "Coastal Hiking Trail",
                "text": "The route is part of the 60 km Coastal Hiking Trail along the Lake Superior shore."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Surface",
                "text": "Natural surface. Parks Canada notes obstacles such as loose rock, tree roots and driftwood on some trails."
              },
              {
                "title": "Plan a full day",
                "text": "At 8 to 9 hours return, carry food, water and layers."
              },
              {
                "title": "Wet and muddy",
                "text": "The park’s conditions page notes wet and muddy sections on the Coastal Hiking Trail, recommended for experienced hikers."
              },
              {
                "title": "Lake Superior is cold",
                "text": "Parks Canada says the lake is cold and unpredictable, with an average temperature of only 4°C (39°F) year-round."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Hike season",
            "text": "Parks Canada describes the bridge hike as a May to mid-October trip."
          },
          {
            "label": "Conditions",
            "text": "Check the park’s trail conditions page before you go. All listed trails were open in autumn 2026."
          },
          {
            "label": "Trailhead",
            "text": "The Visitor Centre at Hattie Cove, open 10 a.m. to 4 p.m. from June 15 to September 15."
          },
          {
            "label": "Season",
            "text": "Parks Canada calls Pukaskwa a three-season park and says facilities are closed from November to May. Backcountry trails and campsites are open, weather permitting, from May 15 to October 14. The hours page gives October 15 instead."
          },
          {
            "label": "Admission",
            "text": "Parks Canada’s fee page, dated June 2025, lists daily adult $7.25, senior $6.25 and youth free. It does not state 2026 rates."
          },
          {
            "label": "Contact",
            "text": "Hwy 627, Heron Bay. Park office 807-229-0801, pukaskwaont@pc.gc.ca. Parks Canada’s pages show other phone numbers too (807-229-0238), so confirm before you call."
          },
          {
            "label": "Emergency",
            "text": "Call Parks Canada dispatch on 1-877-852-3100, the number on the park’s home page. The park is remote, so help takes time to arrive."
          }
        ],
        "link": {
          "label": "Parks Canada: day hiking",
          "url": "https://parks.canada.ca/pn-np/on/pukaskwa/activ/experience/randonnees-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Coastal Hiking Trail",
      "status": {
        "label": "Closed for season",
        "level": "caution",
        "until": "2027-05-15"
      },
      "length": "60 km one way",
      "time": "Multi-day",
      "area": "Hattie Cove to North Swallow River",
      "difficulty": "Backcountry",
      "level": "danger",
      "details": {
        "lead": "Parks Canada calls it the wildest hike on the wildest shore of all of the Great Lakes. A safety orientation is required before you start.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Remote shoreline",
                "text": "The route follows the Lake Superior coast through the park’s backcountry."
              },
              {
                "title": "Side loop",
                "text": "Mdaabii Miikna branches off the trail south of Playter Harbour and north of the White River Suspension Bridge."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Safety orientation",
                "text": "Required before the hike. Register at the Park Kiosk on arrival."
              },
              {
                "title": "Boat shuttles",
                "text": "Private licensed operators run shuttles, weather permitting. It is common for them to be cancelled in September and October."
              },
              {
                "title": "Limited parties",
                "text": "Only a limited number of parties are permitted, and the park may cancel a trip for safety."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Backcountry fee",
            "text": "The fee page lists $15.00 per person per night, plus a reservation fee."
          },
          {
            "label": "Reservations",
            "text": "Book at reservation.pc.gc.ca or 1-877-737-3783."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s trail conditions segments run to 58.7 km, against the 60 km on the backcountry page. The shuttle operators are not named."
          },
          {
            "label": "Conditions",
            "text": "Check the park’s trail conditions page before you go. All listed trails were open in autumn 2026."
          },
          {
            "label": "Season",
            "text": "Parks Canada calls Pukaskwa a three-season park and says facilities are closed from November to May. Backcountry trails and campsites are open, weather permitting, from May 15 to October 14. The hours page gives October 15 instead."
          },
          {
            "label": "Admission",
            "text": "Parks Canada’s fee page, dated June 2025, lists daily adult $7.25, senior $6.25 and youth free. It does not state 2026 rates."
          },
          {
            "label": "Contact",
            "text": "Hwy 627, Heron Bay. Park office 807-229-0801, pukaskwaont@pc.gc.ca. Parks Canada’s pages show other phone numbers too (807-229-0238), so confirm before you call."
          },
          {
            "label": "Emergency",
            "text": "Call Parks Canada dispatch on 1-877-852-3100, the number on the park’s home page. The park is remote, so help takes time to arrive."
          }
        ],
        "link": {
          "label": "Parks Canada: backcountry hiking and paddling",
          "url": "https://parks.canada.ca/pn-np/on/pukaskwa/activ/experience/arriere-back"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Mdaabii Miikna",
      "status": {
        "label": "Closed for season",
        "level": "caution",
        "until": "2027-05-15"
      },
      "length": "Loop",
      "time": "Backcountry",
      "area": "South of Playter Harbour",
      "difficulty": "Loop",
      "level": "caution",
      "details": {
        "lead": "The name means “go to the shore trail” in Anishinaabemowin. It is a loop reached from the Coastal Hiking Trail, south of Playter Harbour and north of the White River Suspension Bridge.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Shore trail",
                "text": "A loop that leaves the Coastal Hiking Trail for the Superior shoreline."
              },
              {
                "title": "Conditions",
                "text": "Segments were listed as open in autumn 2026, recommended for experienced hikers only."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Wet and muddy",
                "text": "The conditions page notes wet and muddy sections."
              },
              {
                "title": "Safety orientation",
                "text": "The same backcountry rules apply: orientation, registration at the Park Kiosk and reservations."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Length",
            "text": "The conditions page lists 13.45 km across the loop’s segments. Parks Canada does not state a single loop length or hiking time, so confirm with park staff."
          },
          {
            "label": "Reservations",
            "text": "Book at reservation.pc.gc.ca or 1-877-737-3783."
          },
          {
            "label": "Conditions",
            "text": "Check the park’s trail conditions page before you go. All listed trails were open in autumn 2026."
          },
          {
            "label": "Season",
            "text": "Parks Canada calls Pukaskwa a three-season park and says facilities are closed from November to May. Backcountry trails and campsites are open, weather permitting, from May 15 to October 14. The hours page gives October 15 instead."
          },
          {
            "label": "Admission",
            "text": "Parks Canada’s fee page, dated June 2025, lists daily adult $7.25, senior $6.25 and youth free. It does not state 2026 rates."
          },
          {
            "label": "Contact",
            "text": "Hwy 627, Heron Bay. Park office 807-229-0801, pukaskwaont@pc.gc.ca. Parks Canada’s pages show other phone numbers too (807-229-0238), so confirm before you call."
          },
          {
            "label": "Emergency",
            "text": "Call Parks Canada dispatch on 1-877-852-3100, the number on the park’s home page. The park is remote, so help takes time to arrive."
          }
        ],
        "link": {
          "label": "Parks Canada: backcountry hiking and paddling",
          "url": "https://parks.canada.ca/pn-np/on/pukaskwa/activ/experience/arriere-back"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Beach Trail",
      "length": "2 km return",
      "time": "1 hour",
      "area": "Hattie Cove",
      "difficulty": "Beach",
      "level": "blue",
      "details": {
        "lead": "A walk to the Superior shore with sandy and driftwood beaches, including Middle Beach. Parks Canada lists 5 m of elevation gain.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Sandy beaches",
                "text": "Sandy and driftwood-strewn beaches along the lake."
              },
              {
                "title": "Middle Beach",
                "text": "Part of the beach route from the Visitor Centre."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Driftwood",
                "text": "Natural surface, sandy, with frequent driftwood obstacles."
              },
              {
                "title": "Lake Superior is cold",
                "text": "Parks Canada says the lake is cold and unpredictable, with an average temperature of only 4°C (39°F) year-round."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conditions",
            "text": "Check the park’s trail conditions page before you go. All listed trails were open in autumn 2026."
          },
          {
            "label": "Trailhead",
            "text": "The Visitor Centre at Hattie Cove, open 10 a.m. to 4 p.m. from June 15 to September 15."
          },
          {
            "label": "Season",
            "text": "Parks Canada calls Pukaskwa a three-season park and says facilities are closed from November to May. Backcountry trails and campsites are open, weather permitting, from May 15 to October 14. The hours page gives October 15 instead."
          },
          {
            "label": "Admission",
            "text": "Parks Canada’s fee page, dated June 2025, lists daily adult $7.25, senior $6.25 and youth free. It does not state 2026 rates."
          },
          {
            "label": "Contact",
            "text": "Hwy 627, Heron Bay. Park office 807-229-0801, pukaskwaont@pc.gc.ca. Parks Canada’s pages show other phone numbers too (807-229-0238), so confirm before you call."
          },
          {
            "label": "Emergency",
            "text": "Call Parks Canada dispatch on 1-877-852-3100, the number on the park’s home page. The park is remote, so help takes time to arrive."
          }
        ],
        "link": {
          "label": "Parks Canada: day hiking",
          "url": "https://parks.canada.ca/pn-np/on/pukaskwa/activ/experience/randonnees-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Boardwalk Beach Trail",
      "length": "1.2 km return",
      "time": "30 min",
      "area": "Hattie Cove",
      "difficulty": "Accessible",
      "level": "safe",
      "details": {
        "lead": "The shortest route to the shore, with 0.2 km of boardwalk. Parks Canada lists it as accessible and leading to Horseshoe Bay.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Horseshoe Bay",
                "text": "The trail leads from the Visitor Centre to Horseshoe Bay."
              },
              {
                "title": "Accessible",
                "text": "Parks Canada lists the trail as accessible."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Short walk",
                "text": "About 30 minutes return from the Visitor Centre, with 2 m of elevation change."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conditions",
            "text": "Check the park’s trail conditions page before you go. All listed trails were open in autumn 2026."
          },
          {
            "label": "Trailhead",
            "text": "The Visitor Centre at Hattie Cove, open 10 a.m. to 4 p.m. from June 15 to September 15."
          },
          {
            "label": "Season",
            "text": "Parks Canada calls Pukaskwa a three-season park and says facilities are closed from November to May. Backcountry trails and campsites are open, weather permitting, from May 15 to October 14. The hours page gives October 15 instead."
          },
          {
            "label": "Admission",
            "text": "Parks Canada’s fee page, dated June 2025, lists daily adult $7.25, senior $6.25 and youth free. It does not state 2026 rates."
          },
          {
            "label": "Contact",
            "text": "Hwy 627, Heron Bay. Park office 807-229-0801, pukaskwaont@pc.gc.ca. Parks Canada’s pages show other phone numbers too (807-229-0238), so confirm before you call."
          },
          {
            "label": "Emergency",
            "text": "Call Parks Canada dispatch on 1-877-852-3100, the number on the park’s home page. The park is remote, so help takes time to arrive."
          }
        ],
        "link": {
          "label": "Parks Canada: day hiking",
          "url": "https://parks.canada.ca/pn-np/on/pukaskwa/activ/experience/randonnees-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Southern Headland Trail",
      "length": "2.2 km return",
      "time": "1 h 15 min",
      "area": "Hattie Cove",
      "difficulty": "Headland",
      "level": "olive",
      "details": {
        "lead": "A short day hike from the Visitor Centre. Parks Canada lists 15 m of elevation gain and 1 hour 15 minutes return.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Elevation",
                "text": "Parks Canada lists 15 m of elevation gain, more than the Boardwalk Beach and Beach trails."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Surface",
                "text": "Natural surface. Parks Canada notes obstacles such as loose rock, tree roots and driftwood on some trails."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s day hiking list gives no description of this trail’s views."
          },
          {
            "label": "Conditions",
            "text": "Check the park’s trail conditions page before you go. All listed trails were open in autumn 2026."
          },
          {
            "label": "Trailhead",
            "text": "The Visitor Centre at Hattie Cove, open 10 a.m. to 4 p.m. from June 15 to September 15."
          },
          {
            "label": "Season",
            "text": "Parks Canada calls Pukaskwa a three-season park and says facilities are closed from November to May. Backcountry trails and campsites are open, weather permitting, from May 15 to October 14. The hours page gives October 15 instead."
          },
          {
            "label": "Admission",
            "text": "Parks Canada’s fee page, dated June 2025, lists daily adult $7.25, senior $6.25 and youth free. It does not state 2026 rates."
          },
          {
            "label": "Contact",
            "text": "Hwy 627, Heron Bay. Park office 807-229-0801, pukaskwaont@pc.gc.ca. Parks Canada’s pages show other phone numbers too (807-229-0238), so confirm before you call."
          },
          {
            "label": "Emergency",
            "text": "Call Parks Canada dispatch on 1-877-852-3100, the number on the park’s home page. The park is remote, so help takes time to arrive."
          }
        ],
        "link": {
          "label": "Parks Canada: day hiking",
          "url": "https://parks.canada.ca/pn-np/on/pukaskwa/activ/experience/randonnees-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Manito Miikana",
      "length": "2 km return",
      "time": "1 hour",
      "area": "Hattie Cove",
      "difficulty": "Spirit Trail",
      "level": "purple",
      "details": {
        "lead": "Parks Canada calls it the Spirit Trail. It is a 2 km, 1 hour return walk with 17 m of elevation gain.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Spirit Trail",
                "text": "The trail’s name, Manito Miikana, is presented by Parks Canada as the Spirit Trail."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Surface",
                "text": "Natural surface. Parks Canada notes obstacles such as loose rock, tree roots and driftwood on some trails."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s day hiking page gives no further description of this trail."
          },
          {
            "label": "Conditions",
            "text": "Check the park’s trail conditions page before you go. All listed trails were open in autumn 2026."
          },
          {
            "label": "Trailhead",
            "text": "The Visitor Centre at Hattie Cove, open 10 a.m. to 4 p.m. from June 15 to September 15."
          },
          {
            "label": "Season",
            "text": "Parks Canada calls Pukaskwa a three-season park and says facilities are closed from November to May. Backcountry trails and campsites are open, weather permitting, from May 15 to October 14. The hours page gives October 15 instead."
          },
          {
            "label": "Admission",
            "text": "Parks Canada’s fee page, dated June 2025, lists daily adult $7.25, senior $6.25 and youth free. It does not state 2026 rates."
          },
          {
            "label": "Contact",
            "text": "Hwy 627, Heron Bay. Park office 807-229-0801, pukaskwaont@pc.gc.ca. Parks Canada’s pages show other phone numbers too (807-229-0238), so confirm before you call."
          },
          {
            "label": "Emergency",
            "text": "Call Parks Canada dispatch on 1-877-852-3100, the number on the park’s home page. The park is remote, so help takes time to arrive."
          }
        ],
        "link": {
          "label": "Parks Canada: day hiking",
          "url": "https://parks.canada.ca/pn-np/on/pukaskwa/activ/experience/randonnees-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Bimose Kinoomagewnan",
      "length": "3.7 km return",
      "time": "2 hours",
      "area": "Halfway Lake",
      "difficulty": "Teachings",
      "level": "gold",
      "details": {
        "lead": "The Walk of Teachings circles Halfway Lake and shares the Seven Grandfather Teachings from Ojibway elders and youth.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Seven Grandfather Teachings",
                "text": "Teachings from Ojibway elders and youth along the walk."
              },
              {
                "title": "Halfway Lake",
                "text": "The trail goes around the lake, with 12 m of elevation change."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Fishing",
                "text": "Halfway Lake has naturally high mercury. Parks Canada recommends not eating fish caught there."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conditions",
            "text": "Check the park’s trail conditions page before you go. All listed trails were open in autumn 2026."
          },
          {
            "label": "Trailhead",
            "text": "The Visitor Centre at Hattie Cove, open 10 a.m. to 4 p.m. from June 15 to September 15."
          },
          {
            "label": "Season",
            "text": "Parks Canada calls Pukaskwa a three-season park and says facilities are closed from November to May. Backcountry trails and campsites are open, weather permitting, from May 15 to October 14. The hours page gives October 15 instead."
          },
          {
            "label": "Admission",
            "text": "Parks Canada’s fee page, dated June 2025, lists daily adult $7.25, senior $6.25 and youth free. It does not state 2026 rates."
          },
          {
            "label": "Contact",
            "text": "Hwy 627, Heron Bay. Park office 807-229-0801, pukaskwaont@pc.gc.ca. Parks Canada’s pages show other phone numbers too (807-229-0238), so confirm before you call."
          },
          {
            "label": "Emergency",
            "text": "Call Parks Canada dispatch on 1-877-852-3100, the number on the park’s home page. The park is remote, so help takes time to arrive."
          }
        ],
        "link": {
          "label": "Parks Canada: day hiking",
          "url": "https://parks.canada.ca/pn-np/on/pukaskwa/activ/experience/randonnees-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Hattie Cove Fire Walk",
      "length": "0.7 km return",
      "time": "20 min",
      "area": "Hattie Cove",
      "difficulty": "Short",
      "level": "safe",
      "details": {
        "lead": "A quick walk on the Coastal Hiking Trail through the area of the 2012 Hattie Cove prescribed fire.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Prescribed fire",
                "text": "The route passes through the 2012 Hattie Cove Prescribed Fire area."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Quick start",
                "text": "At 20 minutes return, it is the shortest listed trail from the Visitor Centre."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conditions",
            "text": "Check the park’s trail conditions page before you go. All listed trails were open in autumn 2026."
          },
          {
            "label": "Trailhead",
            "text": "The Visitor Centre at Hattie Cove, open 10 a.m. to 4 p.m. from June 15 to September 15."
          },
          {
            "label": "Season",
            "text": "Parks Canada calls Pukaskwa a three-season park and says facilities are closed from November to May. Backcountry trails and campsites are open, weather permitting, from May 15 to October 14. The hours page gives October 15 instead."
          },
          {
            "label": "Admission",
            "text": "Parks Canada’s fee page, dated June 2025, lists daily adult $7.25, senior $6.25 and youth free. It does not state 2026 rates."
          },
          {
            "label": "Contact",
            "text": "Hwy 627, Heron Bay. Park office 807-229-0801, pukaskwaont@pc.gc.ca. Parks Canada’s pages show other phone numbers too (807-229-0238), so confirm before you call."
          },
          {
            "label": "Emergency",
            "text": "Call Parks Canada dispatch on 1-877-852-3100, the number on the park’s home page. The park is remote, so help takes time to arrive."
          }
        ],
        "link": {
          "label": "Parks Canada: day hiking",
          "url": "https://parks.canada.ca/pn-np/on/pukaskwa/activ/experience/randonnees-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Combination Hike",
      "length": "6.3 km",
      "time": "3.5 hours",
      "area": "Hattie Cove",
      "difficulty": "Combo",
      "level": "blue",
      "details": {
        "lead": "Parks Canada lists a combination hike of 6.3 km and about 3.5 hours with 17 m of elevation change.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Half-day outing",
                "text": "The longest of the day hikes that start from the Visitor Centre, apart from the bridge hike."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Surface",
                "text": "Natural surface. Parks Canada notes obstacles such as loose rock, tree roots and driftwood on some trails."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s list does not say which trails are linked, so ask at the Visitor Centre."
          },
          {
            "label": "Conditions",
            "text": "Check the park’s trail conditions page before you go. All listed trails were open in autumn 2026."
          },
          {
            "label": "Trailhead",
            "text": "The Visitor Centre at Hattie Cove, open 10 a.m. to 4 p.m. from June 15 to September 15."
          },
          {
            "label": "Season",
            "text": "Parks Canada calls Pukaskwa a three-season park and says facilities are closed from November to May. Backcountry trails and campsites are open, weather permitting, from May 15 to October 14. The hours page gives October 15 instead."
          },
          {
            "label": "Admission",
            "text": "Parks Canada’s fee page, dated June 2025, lists daily adult $7.25, senior $6.25 and youth free. It does not state 2026 rates."
          },
          {
            "label": "Contact",
            "text": "Hwy 627, Heron Bay. Park office 807-229-0801, pukaskwaont@pc.gc.ca. Parks Canada’s pages show other phone numbers too (807-229-0238), so confirm before you call."
          },
          {
            "label": "Emergency",
            "text": "Call Parks Canada dispatch on 1-877-852-3100, the number on the park’s home page. The park is remote, so help takes time to arrive."
          }
        ],
        "link": {
          "label": "Parks Canada: day hiking",
          "url": "https://parks.canada.ca/pn-np/on/pukaskwa/activ/experience/randonnees-hiking"
        },
        "checked": "December 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '🚗',
      title: 'By Car',
      text: 'Highway 627 is the only road into the park, near the town of Marathon on Lake Superior’s north shore. The park is about 15 km south of Marathon.',
      time: 'Hattie Cove: end of Hwy 627',
    },
    {
      icon: '✈️',
      title: 'By Plane',
      text: 'The nearest larger city airport is Thunder Bay; from there it is a long drive east along the Lake Superior shore.',
      time: 'Then continue by car',
    },
    {
      icon: '🛶',
      title: 'Into The Backcountry',
      text: 'Beyond Hattie Cove, the coast is reached only on foot along the Coastal Trail or by boat or kayak.',
      time: 'Reservations required',
    },
  ],

  entryPass: {
    title: 'Fees & Reservations',
    text: 'Daily visitor fees apply. Youth 17 and under enter free. oTENTiks and backcountry campsites must be reserved.',
    buyText: 'Check Hattie Cove parking capacity and site conditions before you go.',
    url: 'https://reservation.pc.gc.ca',
  },

  stay: [
    {
      icon: '🏕️',
      title: 'Hattie Cove Campground',
      text: 'The park’s frontcountry campground near Lake Superior beaches and the start of the Coastal Trail.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '⛺',
      title: 'oTENTiks',
      text: 'Ready-to-camp tent-cabins at Hattie Cove — reservations required.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '🏘️',
      title: 'Marathon, ON',
      text: 'The nearest town, on the Trans-Canada Highway, with places to stay and supplies.',
      links: [{ label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Marathon+Ontario', level: 'blue' }],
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
      title: 'Park Kiosk',
      lines: ['807-357-1726', 'Backup: 807-229-0238', 'pukaskwaont@pc.gc.ca'],
    },
    {
      icon: '🌊',
      title: 'Lake Superior',
      text: 'Cold water and sudden storms. Paddle only with the right skills and gear.',
    },
    {
      icon: '🦟',
      title: 'Bugs',
      text: 'Bring repellent and bug-proof clothing — the park lists bugs as a key safety concern.',
    },
    {
      icon: '🪨',
      title: 'Leave It Be',
      text: 'Never move rocks at the Pukaskwa Pits — they are a thousand-year-old cultural heritage.',
    },
    {
      icon: '🐻',
      title: 'Bear Country',
      text: 'Carry bear spray, store food properly, and keep a clean camp.',
    },
  ],

  gallery: [],
};

export default PUKASKWA;
