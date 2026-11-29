// Yoho National Park — данные страницы /park/yoho

const BASE = "/parks/Yoho National Park";

export const YOHO = {
  slug: 'yoho',
  name: 'Yoho National Park',
  province: 'British Columbia',
  tag: 'UNESCO World Heritage · Est. 1886',
  heroImage: `${BASE}/Emerald Lake.jpg`,
  heroCaption: 'Emerald Lake · Yoho NP · BC',
  description:
    '"Yoho" is a Cree word meaning awe and wonder — and the park lives up to its name. Home to the famous Emerald Lake, the towering Takakkaw Falls, and the Burgess Shale fossil beds — one of the most important paleontological sites on Earth.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1886' },
    { label: 'Area', value: '1,313 km²' },
    { label: 'Rating', value: '4.7 ★' },
    { label: 'Highest Peak', value: 'Mt Goodsir 3,567m' },
    { label: 'Takakkaw Falls', value: '384m high' },
    { label: 'Fossils', value: '505M years old' },
  ],

  badges: ['UNESCO', 'Burgess Shale', 'Summer Only'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 5 },
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 2 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 3 },
  ],

  attractions: [
    {
      name: 'Emerald Lake',
      image: `${BASE}/Emerald Lake.jpg`,
      tag: '🏆 Iconic',
      tagLevel: 'blue',
      meta: 'Gem-coloured lake · 5.2 km lakeshore trail · Parking is extremely limited',
      details: {
        "lead": "Parks Canada describes an afternoon stroll around a gem-coloured lake, with views of mountain peaks and wildflowers.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Lakeshore trail",
                "text": "A gentle gravel path of 5.2 km with minimal elevation gain, surrounded by mountain and glacier views. It runs from the parking area to the bridge at the back of the lake."
              },
              {
                "title": "Canoes",
                "text": "Parks Canada lists canoe rental on a first-come, first-served basis. See the water closure below before you plan on it."
              },
              {
                "title": "Open all year",
                "text": "Emerald Lake Road, 3 km west of Field, is open year-round."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Parking",
                "text": "Parking is extremely limited."
              },
              {
                "title": "Water closure",
                "text": "All waterbodies in Yoho and Kootenay national parks are closed to watercraft and angling until March 31, 2027, to limit the spread of aquatic invasive species, including whirling disease."
              },
              {
                "title": "Rules",
                "text": "Personal watercraft are prohibited. Recreational drones are prohibited in Yoho, with fines of up to $25,000."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Getting there",
            "text": "Emerald Lake Road, 3 km west of Field, B.C."
          },
          {
            "label": "Info",
            "text": "Yoho Visitor Centre, 1-250-343-6783 (open May to mid-October). The centre is closed from October 13 to April 30."
          }
        ],
        "link": {
          "label": "Parks Canada: points of interest in Yoho",
          "url": "https://parks.canada.ca/pn-np/bc/yoho/activ/places"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Takakkaw Falls',
      image: `${BASE}/Takakkaw Falls.jpg`,
      tag: '💧 Waterfall',
      tagLevel: 'blue',
      meta: 'One of the highest waterfalls in Canada · Yoho Valley Road · Open mid-June to mid-October',
      status: {label:'Road closed until mid-June',level:'closed',until:'2027-06-15'},
      details: {
        "lead": "Parks Canada calls it one of the highest waterfalls in Canada. It is reached by the Yoho Valley Road, which has tight switchbacks.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The drive",
                "text": "The Yoho Valley Road starts 5 km east of Field and leads up the valley to the falls."
              },
              {
                "title": "At the falls",
                "text": "Facilities include a viewpoint, washrooms, picnic tables and accessible facilities."
              },
              {
                "title": "Stay close",
                "text": "The Takakkaw Falls front-country campground is about 300 m from the parking lot. Campgrounds run from mid-May to early October."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Seasonal road",
                "text": "The road is open from mid-June to mid-October, weather permitting, and closed the rest of the year because of avalanche risk. Parks Canada gives no exact 2026 or 2027 dates."
              },
              {
                "title": "Switchbacks",
                "text": "Vehicles over 7 m (23 ft) must reverse to get around the tight switchbacks. Trailers are not permitted."
              },
              {
                "title": "Bears",
                "text": "Carry bear spray and know how to use it."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Height",
            "text": "Parks Canada does not give a height or ranking on its Yoho pages, so none is shown here."
          },
          {
            "label": "Closed now",
            "text": "The road is closed for the season. Check Parks Canada before planning a visit."
          }
        ],
        "link": {
          "label": "Parks Canada: hours of operation",
          "url": "https://parks.canada.ca/pn-np/bc/yoho/visit/heures-hours"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Burgess Shale',
      image: `${BASE}/Burgess Shale.jpeg`,
      tag: '🦕 Fossils',
      tagLevel: 'gold',
      meta: 'Over 500 million years old · UNESCO World Heritage · Guided hikes only',
      status: {label:'Guided hikes closed for the season',level:'closed',until:'2027-07-01'},
      details: {
        "lead": "Over 500 million years ago, long before dinosaurs, this land lay under a shallow sea. The fossil sites are protected as part of a UNESCO World Heritage Site and can be visited only on scheduled guided hikes or with a research permit.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Walcott Quarry",
                "text": "Difficult. 22 km return, 900 m of climbing, about 11 hours, 7 am to 6 pm. Parks Canada’s 2026 hikes ran from July to September. Meet at the Yoho Lake and Iceline Trail parking lot."
              },
              {
                "title": "Mount Stephen",
                "text": "Difficult. 10 km return, 800 m of climbing, about 7.5 hours, 7 am to 2:30 pm. Meet at the Yoho Visitor Centre in Field."
              },
              {
                "title": "Stanley Glacier",
                "text": "Moderate. 10 km return, 365 m of climbing, about 7 hours. This one is in Kootenay National Park, not Yoho."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Book early",
                "text": "Reservations for 2026 opened on January 20 at 8 am MT, online at reservation.pc.gc.ca or on 1-877-737-3783. The 2027 dates have not been published."
              },
              {
                "title": "Fees",
                "text": "2026 adult prices: Walcott Quarry $131.00, Mount Stephen $101.75, Stanley Glacier $88.25, plus a reservation fee ($11.50 online, $13.50 by phone). Seniors and youth pay less. A valid national park pass is required."
              },
              {
                "title": "Walcott rules",
                "text": "Children under 10 are not allowed on the Walcott Quarry hike. It is not advised for people with recurring knee, back or ankle injuries."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Guides",
            "text": "Led by Parks Canada interpreters."
          },
          {
            "label": "Access",
            "text": "The Burgess Shale fossil beds are restricted year-round."
          }
        ],
        "link": {
          "label": "Parks Canada: Burgess Shale guided hikes",
          "url": "https://parks.canada.ca/pn-np/bc/yoho/activ/burgess"
        },
        "checked": "November 2026"
      },
    },
    {
      name: "Lake O'Hara",
      image: `${BASE}/Lake O'Hara.jpg`,
      tag: '🏔️ Alpine',
      tagLevel: 'safe',
      meta: 'Reserved shuttle or 22 km round-trip walk · Shuttle runs June to early October · 30 campsites',
      status: {label:'Closed for the season',level:'closed',until:'2027-06-18'},
      details: {
        "lead": "An alpine area reached by an 11 km road. Access is limited: you take a reserved shuttle bus or walk the road, which is 22 km round trip.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Lake Oesa",
                "text": "3.2 km one way, 240 m of climbing."
              },
              {
                "title": "Opabin Plateau Circuit",
                "text": "5.9 km circuit, 250 m of climbing."
              },
              {
                "title": "Lake McArthur",
                "text": "8 km circuit, 310 m of climbing."
              },
              {
                "title": "Lake O’Hara Shoreline",
                "text": "A 2.8 km circuit around the lake."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Shuttle",
                "text": "In 2026 it ran June 19 to October 4, from 12 km west of Lake Louise or 13 km east of Field. Seats were allocated by random draw, applications March 2 to March 23. The fee was $25.50 per person round trip, up to 6 people per reservation."
              },
              {
                "title": "Camping",
                "text": "Only 30 sites, up to 3 consecutive nights and 4 people per tent pad. The 2026 season ran June 19 to October 4, with reservations opening February 10 at 8 am MT."
              },
              {
                "title": "Rules",
                "text": "Cycling is prohibited on the road. Pets are not allowed on the bus or at the campground, but leashed pets may walk the road. Carry bear spray."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Closed now",
            "text": "The shuttle and campground are closed for the season. Parks Canada has not published 2027 dates."
          },
          {
            "label": "Odaray Plateau",
            "text": "Seasonal closure from May 1 to November 30."
          },
          {
            "label": "Stay",
            "text": "Lake O’Hara Lodge, and the Alpine Club of Canada’s Elizabeth Parker Hut (fall lottery)."
          }
        ],
        "link": {
          "label": "Parks Canada: visit Lake O’Hara",
          "url": "https://parks.canada.ca/pn-np/bc/yoho/activ/randonnee-hike/ohara/visit"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Natural Bridge',
      image: `${BASE}/Natural Bridge.jpg`,
      tag: '🌊 Canyon',
      tagLevel: 'blue',
      meta: 'Kicking Horse River cascades under a stone bridge · Accessible viewpoint · Washrooms',
      details: {
        "lead": "The Kicking Horse River cascades under a naturally formed stone bridge. The river is named for a near-fatal kick that stunned James Hector while exploring the area in 1858.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The bridge",
                "text": "A natural stone arch over the river, with a viewpoint and an interpretive exhibit."
              },
              {
                "title": "Heritage river",
                "text": "The Kicking Horse is a Canadian Heritage River. Parks Canada’s page describes it running from Wapta Lake to the Natural Bridge and Wapta Falls."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Facilities",
                "text": "Accessible viewpoint and washrooms are listed."
              },
              {
                "title": "Seasonal",
                "text": "Parks Canada closes day-use and picnic areas from mid-October to mid-May."
              },
              {
                "title": "Water closure",
                "text": "All waterbodies in Yoho and Kootenay national parks are closed to watercraft and angling until March 31, 2027, to limit the spread of aquatic invasive species, including whirling disease."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not covered",
            "text": "Parks Canada’s Yoho pages give no safety distance or parking details for this stop, so none are shown here."
          }
        ],
        "link": {
          "label": "Parks Canada: points of interest in Yoho",
          "url": "https://parks.canada.ca/pn-np/bc/yoho/activ/places"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Spiral Tunnels Viewpoint',
      image: `${BASE}/Spiral Tunnels Viewpoint.jpeg`,
      tag: '🚂 Heritage',
      tagLevel: 'safe',
      meta: 'Watch trains through the Spiral Tunnels · Viewpoints on the Trans-Canada Highway · Interpretive exhibit',
      details: {
        "lead": "Parks Canada invites visitors to watch trains snake through the Spiral Tunnels from the viewpoints on the Trans-Canada Highway or Yoho Valley Road.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Train watching",
                "text": "Trains snake through the Spiral Tunnels, and Parks Canada points visitors to the viewpoints to watch them."
              },
              {
                "title": "Exhibit",
                "text": "Parks Canada lists an interpretive exhibit and an accessible viewpoint."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Where to look",
                "text": "Parks Canada names viewpoints on the Trans-Canada Highway and on the Yoho Valley Road. The Yoho Valley Road is closed from mid-October to mid-June."
              },
              {
                "title": "Timing",
                "text": "Parks Canada gives no train schedule, so a visit may mean waiting for a train."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not covered",
            "text": "Parks Canada’s Yoho pages do not give the tunnels’ construction date, grade or exact viewpoint distances, so none are shown here."
          }
        ],
        "link": {
          "label": "Parks Canada: points of interest in Yoho",
          "url": "https://parks.canada.ca/pn-np/bc/yoho/activ/places"
        },
        "checked": "November 2026"
      },
    },
  ],

  wildlifeWarning:
    'Always carry bear spray in Yoho. Grizzly and black bears are active throughout the park, especially on the Yoho Valley trails. Keep 100m from bears, 30m from all other wildlife.',
  wildlife: [
    { name: 'Grizzly Bear', level: 'danger', chance: '★★★☆☆ Moderate — valley trails' },
    { name: 'Black Bear', level: 'danger', chance: '★★★★☆ Common — spring' },
    { name: 'Elk / Wapiti', level: 'caution', chance: '★★★★☆ Very common' },
    { name: 'Moose', level: 'caution', chance: '★★★☆☆ Wetland areas' },
    { name: 'Mountain Goat', level: 'safe', chance: '★★★☆☆ High rocky terrain' },
    { name: 'Bighorn Sheep', level: 'safe', chance: '★★★☆☆ Road sides' },
    { name: 'River Otter', level: 'safe', chance: '★★☆☆☆ Emerald Lake area' },
    { name: 'Bald Eagle', level: 'safe', chance: '★★★☆☆ River corridors' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'June — August',
      level: 'safe',
      text: "Peak season. Takakkaw Falls at full force from glacier melt. All trails open. Lake O'Hara bus running. Emerald Lake canoe rentals available. Book months ahead for Lake O'Hara.",
      rating: 5,
      note: 'Perfect',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September — October',
      level: 'danger',
      text: "Golden larches at Lake O'Hara in late September are breathtaking. Fewer crowds after Labour Day. Elk rut in September. Takakkaw road closes in October — check before visiting.",
      rating: 5,
      note: 'Larches!',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'November — March',
      level: 'caution',
      text: "Most roads and facilities closed including Takakkaw and Lake O'Hara access. Emerald Lake area accessible and beautiful in snow. Snowshoeing around the lake is magical.",
      rating: 2,
      note: 'Limited access',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'April — May',
      level: 'olive',
      text: 'Snow still on most trails. Bears emerging from hibernation. Some lower valley trails accessible. Takakkaw road typically opens in late May or June depending on snowpack.',
      rating: 3,
      note: 'Limited trails',
    },
  ],

  trailsNote: {
    title: 'Before You Hike',
    text: 'Always carry bear spray, make noise and travel in tight groups. Stay 100 m from bears and 30 m from elk, deer and moose. Prime hiking season is July to mid-September, and many passes stay snow-bound until late June. The Yoho Valley Road to Takakkaw Falls is closed from mid-October to mid-June. Check Parks Canada’s trail conditions report and bulletins before you go. Report bear, cougar, wolf or coyote encounters to Parks Canada Dispatch on 1-403-762-1470.',
  },

  trailsUrl: 'https://parks.canada.ca/pn-np/bc/yoho/activ/randonnee-hike/jour-day',
  trailsLinkLabel: 'All Trails On Parks Canada',
  trails: [
    {
      "name": "Iceline Trail",
      "status": {
        "label": "Yoho Valley Road closed until mid-June",
        "level": "closed",
        "until": "2027-06-15"
      },
      "length": "20.3 km loop",
      "gain": "1,090 m gain",
      "time": "8 hours or 2 days",
      "area": "Yoho Valley · from Takakkaw Falls",
      "difficulty": "Hard",
      "details": {
        "lead": "Parks Canada calls it a signature circuit. The loop starts at the Takakkaw Falls parking lot and climbs through the Little Yoho Valley.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "Iceline via Little Yoho is 20.3 km with 1,090 m of climbing, 8 hours or 2 days. Rated difficult."
              },
              {
                "title": "Shorter version",
                "text": "Iceline via Celeste Lake is 17.4 km with 970 m of climbing, 7 hours or 2 days."
              },
              {
                "title": "Overnight",
                "text": "Parks Canada’s backcountry page lists different figures for the 2-day trip (20.8 km, 710 m), so check which route you are planning."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Yoho Valley Road",
                "text": "The road to the Takakkaw Falls parking lot is closed from mid-October to mid-June. Vehicles over 7 m must reverse on the switchbacks, and trailers are not permitted. The lot fills early in summer and on weekends."
              },
              {
                "title": "Snow season",
                "text": "Parks Canada does not recommend hiking snow-covered trails at and above treeline from mid-October to mid-June. Prime hiking season is July to mid-September."
              },
              {
                "title": "Overnight rules",
                "text": "A backcountry permit is mandatory. Campfires are not permitted in the backcountry. Most campsites need advance reservations for July to September."
              },
              {
                "title": "Bears",
                "text": "Carry bear spray where you can reach it, make noise and travel in tight groups. Stay 100 m from bears and 30 m from elk, deer and moose."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Takakkaw Falls parking lot, at the end of Yoho Valley Road."
          },
          {
            "label": "Closed now",
            "text": "The road is closed for the season, so the trailhead cannot be reached by car."
          }
        ],
        "link": {
          "label": "Parks Canada: Yoho day hikes",
          "url": "https://parks.canada.ca/pn-np/bc/yoho/activ/randonnee-hike/jour-day"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Emerald Triangle",
      "length": "18.8 km loop",
      "gain": "1,285 m gain",
      "time": "8 hours",
      "area": "Emerald Lake",
      "difficulty": "Hard",
      "details": {
        "lead": "Parks Canada calls it a popular loop hike. It starts at Emerald Lake and climbs about 1,285 m before looping back.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "18.8 km, about 8 hours, with 1,285 m of climbing and descent. Rated difficult."
              },
              {
                "title": "Wapta Highline",
                "text": "Parks Canada mentions the Wapta Highline as part of the Emerald Triangle description."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Area closure",
                "text": "A Burgess Shale closure in Emerald Basin was issued on September 9, 2026. Entering the marked area is prohibited to protect fossils, with penalties of up to $100,000. Check the map on Parks Canada’s bulletin before you go."
              },
              {
                "title": "Parking",
                "text": "The Emerald Lake parking lot fills early in summer and on weekends."
              },
              {
                "title": "Snow season",
                "text": "Parks Canada does not recommend hiking snow-covered trails at and above treeline from mid-October to mid-June. Prime hiking season is July to mid-September."
              },
              {
                "title": "Bears",
                "text": "Carry bear spray where you can reach it, make noise and travel in tight groups. Stay 100 m from bears and 30 m from elk, deer and moose."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Emerald Lake parking lot or the Burgess Pass trailhead."
          },
          {
            "label": "Difficulty",
            "text": "Parks Canada rates it difficult."
          }
        ],
        "link": {
          "label": "Parks Canada: Yoho day hikes",
          "url": "https://parks.canada.ca/pn-np/bc/yoho/activ/randonnee-hike/jour-day"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Emerald Lakeshore",
      "length": "5.2 km loop",
      "gain": "Minimal gain",
      "time": "2 hours",
      "area": "Emerald Lake",
      "difficulty": "Easy",
      "details": {
        "lead": "A gentle lakeshore loop with views of mountain peaks, glaciers and wildflowers around a gem-coloured lake.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "5.2 km, about 2 hours, with minimal elevation gain. Rated easy."
              },
              {
                "title": "Views",
                "text": "Mountain and glacier views surround the lake."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Mud and roots",
                "text": "Come prepared for muddy and rooty conditions along the east side of the loop."
              },
              {
                "title": "Parking",
                "text": "Parking is extremely limited and fills early in summer and on weekends."
              },
              {
                "title": "Right now",
                "text": "Parks Canada’s October 25, 2026 report listed the loop as snow-covered, wet, muddy and slippery."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Emerald Lake parking lot or the Burgess Pass trailhead. Emerald Lake Road is open year-round."
          },
          {
            "label": "Water",
            "text": "The lake is closed to watercraft and angling until March 31, 2027."
          }
        ],
        "link": {
          "label": "Parks Canada: Yoho day hikes",
          "url": "https://parks.canada.ca/pn-np/bc/yoho/activ/randonnee-hike/jour-day"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Takakkaw Falls Walk",
      "status": {
        "label": "Yoho Valley Road closed until mid-June",
        "level": "closed",
        "until": "2027-06-15"
      },
      "length": "0.9 km one way",
      "gain": "Minimal gain",
      "time": "30 min",
      "area": "End of Yoho Valley Road",
      "difficulty": "Easy",
      "details": {
        "lead": "A flat, paved path from the parking lot to one of the highest waterfalls in Canada, as Parks Canada describes it.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The walk",
                "text": "0.9 km one way, about 30 minutes, with minimal elevation gain. Rated easy."
              },
              {
                "title": "Facilities",
                "text": "Viewpoint, washrooms, picnic tables and accessible facilities."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Yoho Valley Road",
                "text": "The road to the Takakkaw Falls parking lot is closed from mid-October to mid-June. Vehicles over 7 m must reverse on the switchbacks, and trailers are not permitted. The lot fills early in summer and on weekends."
              },
              {
                "title": "Camping",
                "text": "The front-country campground is about 300 m from the parking lot and runs from mid-May to early October."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Takakkaw Falls parking lot, at the end of Yoho Valley Road."
          },
          {
            "label": "Closed now",
            "text": "The road is closed for the season."
          }
        ],
        "link": {
          "label": "Parks Canada: Yoho day hikes",
          "url": "https://parks.canada.ca/pn-np/bc/yoho/activ/randonnee-hike/jour-day"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Whaleback",
      "status": {
        "label": "Yoho Valley Road closed until mid-June",
        "level": "closed",
        "until": "2027-06-15"
      },
      "length": "20.5 km loop",
      "gain": "1,110 m gain",
      "time": "7.5 hours or 2 days",
      "area": "Yoho Valley · from Takakkaw Falls",
      "difficulty": "Hard",
      "details": {
        "lead": "Parks Canada calls this a classic circuit. It starts at the Takakkaw Falls parking lot, and the counter-clockwise direction is recommended.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "20.5 km with 1,110 m of climbing, 7.5 hours or 2 days. Rated difficult."
              },
              {
                "title": "Direction",
                "text": "Counter-clockwise is the direction Parks Canada recommends."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Seasonal bridge",
                "text": "The route uses a seasonal suspension bridge. Check the trail conditions report to make sure it is in."
              },
              {
                "title": "Yoho Valley Road",
                "text": "The road to the Takakkaw Falls parking lot is closed from mid-October to mid-June. Vehicles over 7 m must reverse on the switchbacks, and trailers are not permitted. The lot fills early in summer and on weekends."
              },
              {
                "title": "Snow season",
                "text": "Parks Canada does not recommend hiking snow-covered trails at and above treeline from mid-October to mid-June. Prime hiking season is July to mid-September."
              },
              {
                "title": "Bears",
                "text": "Carry bear spray where you can reach it, make noise and travel in tight groups. Stay 100 m from bears and 30 m from elk, deer and moose."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Takakkaw Falls parking lot, at the end of Yoho Valley Road."
          },
          {
            "label": "Closed now",
            "text": "The road is closed for the season."
          }
        ],
        "link": {
          "label": "Parks Canada: Yoho day hikes",
          "url": "https://parks.canada.ca/pn-np/bc/yoho/activ/randonnee-hike/jour-day"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Hamilton Lake",
      "length": "5.1 km one way",
      "gain": "915 m gain",
      "time": "5 hours return",
      "area": "Emerald Lake",
      "difficulty": "Hard",
      "details": {
        "lead": "Parks Canada describes a steep and steady climb to a cliff-circled alpine tarn.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The climb",
                "text": "5.1 km one way with 915 m of climbing, about 5 hours return. Rated difficult."
              },
              {
                "title": "The lake",
                "text": "An alpine tarn circled by cliffs."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Parking",
                "text": "The Emerald Lake lot fills early in summer and on weekends."
              },
              {
                "title": "Snow season",
                "text": "Parks Canada does not recommend hiking snow-covered trails at and above treeline from mid-October to mid-June. Prime hiking season is July to mid-September."
              },
              {
                "title": "Bears",
                "text": "Carry bear spray where you can reach it, make noise and travel in tight groups. Stay 100 m from bears and 30 m from elk, deer and moose."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Emerald Lake parking lot or the Burgess Pass trailhead."
          },
          {
            "label": "Difficulty",
            "text": "Parks Canada rates it difficult."
          }
        ],
        "link": {
          "label": "Parks Canada: Yoho day hikes",
          "url": "https://parks.canada.ca/pn-np/bc/yoho/activ/randonnee-hike/jour-day"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Yoho Valley Trail",
      "status": {
        "label": "Yoho Valley Road closed until mid-June",
        "level": "closed",
        "until": "2027-06-15"
      },
      "length": "Up to 6.4 km one way",
      "gain": "270 m gain",
      "time": "4 hours return",
      "area": "Yoho Valley · from Takakkaw Falls",
      "difficulty": "Moderate",
      "details": {
        "lead": "A valley trail from the Takakkaw Falls parking lot with easy and moderate sections. Parks Canada notes that Twin Falls is 3.9 km beyond Laughing Falls.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The trail",
                "text": "Up to 6.4 km one way with 270 m of climbing, about 4 hours return. Parks Canada lists easy and moderate segments."
              },
              {
                "title": "Twin Falls",
                "text": "Parks Canada’s backcountry page lists Twin Falls as a 2-day trip of 16.4 km with 300 m of climbing."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Yoho Valley Road",
                "text": "The road to the Takakkaw Falls parking lot is closed from mid-October to mid-June. Vehicles over 7 m must reverse on the switchbacks, and trailers are not permitted. The lot fills early in summer and on weekends."
              },
              {
                "title": "Camping",
                "text": "Backcountry campgrounds at Yoho Lake, Laughing Falls, Twin Falls and Little Yoho need a permit. Campfires are not permitted."
              },
              {
                "title": "Bears",
                "text": "Carry bear spray where you can reach it, make noise and travel in tight groups. Stay 100 m from bears and 30 m from elk, deer and moose."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Takakkaw Falls parking lot, at the end of Yoho Valley Road."
          },
          {
            "label": "Closed now",
            "text": "The road is closed for the season."
          }
        ],
        "link": {
          "label": "Parks Canada: Yoho day hikes",
          "url": "https://parks.canada.ca/pn-np/bc/yoho/activ/randonnee-hike/jour-day"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Wapta Falls",
      "status": {
        "label": "Walk-in only",
        "level": "caution",
        "until": "2027-05-31"
      },
      "length": "2.2 km one way",
      "gain": "80 m gain",
      "time": "1.5 hours return",
      "area": "26 km west of Field",
      "difficulty": "Easy",
      "details": {
        "lead": "An easy walk from the day-use area to Wapta Falls on the Kicking Horse River.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The walk",
                "text": "2.2 km one way, about 1.5 hours return, with 80 m of climbing and 115 m of descent. Rated easy."
              },
              {
                "title": "Winter",
                "text": "On October 25, 2026 Parks Canada listed the trail as snow-covered with walk-in access only."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Access road",
                "text": "The 2 km Wapta Falls Road is closed to vehicles in winter. Parks Canada gives two different dates, “mid-October to mid-May” and “late October to late May”, so check before you go."
              },
              {
                "title": "Direction",
                "text": "The trailhead has eastbound access only from the Trans-Canada Highway."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Wapta Falls day-use area, 26 km west of Field on the Trans-Canada Highway."
          },
          {
            "label": "Difficulty",
            "text": "Parks Canada rates it easy."
          }
        ],
        "link": {
          "label": "Parks Canada: Yoho day hikes",
          "url": "https://parks.canada.ca/pn-np/bc/yoho/activ/randonnee-hike/jour-day"
        },
        "checked": "November 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '✈️',
      title: 'By Plane',
      text: 'Fly into Calgary International Airport (YYC) — the closest major airport. From Calgary drive west on the Trans-Canada Highway through Banff and into Yoho. The park entrance is at Field, BC.',
      time: '3 hours from Calgary Airport',
    },
    {
      icon: '🚗',
      title: 'By Car',
      text: "Take the Trans-Canada Highway (Hwy 1) west from Banff — Yoho begins just after the BC border. Field is the park's main community. Yoho Valley Road (to Takakkaw Falls) is steep and winding.",
      time: '27 km west of Lake Louise on Hwy 1',
    },
    {
      icon: '🚌',
      title: 'By Bus',
      text: "No direct public bus service to Yoho. Rent a car from Calgary or Banff. The Lake O'Hara area has a restricted Parks Canada bus — reservation required separately from park entry.",
      time: 'Car essential — no transit service',
    },
  ],

  entryPass: {
    title: 'Entry Pass Required',
    text: 'Parks Canada Discovery Pass or daily pass. Children under 18 always free.',
    buyText: "Lake O'Hara bus needs a separate reservation — opens April 1st and books out in minutes.",
    url: 'https://reservation.pc.gc.ca',
  },

  stay: [
    {
      icon: '🏰',
      title: 'Emerald Lake Lodge',
      text: 'The iconic log cabin lodge right on the shores of Emerald Lake. Stunning views, fireplace rooms, fine dining, and complete wilderness immersion. One of the most romantic hotels in Canada.',
      links: [
        { label: 'Booking.com', url: 'https://www.booking.com/hotel/ca/emerald-lake-lodge.html', level: 'blue' },
        { label: 'Official Site', url: 'https://www.crmr.com/emerald', level: 'gold' },
      ],
    },
    {
      icon: '🏕️',
      title: 'Camping in Yoho',
      text: "Kicking Horse Campground is the largest — near Field. Hoodoo Creek Campground has beautiful views. Lake O'Hara Campground requires the bus reservation plus a separate camping permit.",
      links: [
        { label: 'Parks Canada', url: 'https://reservation.pc.gc.ca/Yoho', level: 'safe' },
      ],
    },
    {
      icon: '🏘️',
      title: 'Field, BC',
      text: 'The small community of Field inside the park has a few B&Bs, the Truffle Pigs Bistro, and the iconic Field station. A charming, authentic mountain village with a very local feel.',
      links: [
        { label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Field+British+Columbia', level: 'blue' },
        { label: 'Airbnb', url: 'https://www.airbnb.ca/s/Field--British-Columbia', level: 'danger' },
      ],
    },
    {
      icon: '🛖',
      title: "Lake O'Hara Lodge",
      text: 'A legendary backcountry lodge accessible only by the restricted bus. Cabins and main lodge rooms available. One of the most exclusive and beautiful places to stay in all of Canada.',
      links: [
        { label: 'Official Site', url: 'https://www.lakeohara.com', level: 'gold' },
      ],
    },
    {
      icon: '🏨',
      title: 'Lake Louise (nearby)',
      text: 'Lake Louise in Banff, just 27 km east, offers many hotel options. A great base for exploring both Banff and Yoho parks on the same trip.',
      links: [
        { label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Lake+Louise+Alberta', level: 'blue' },
        { label: 'Expedia', url: 'https://www.expedia.ca', level: 'gold' },
      ],
    },
    {
      icon: '🏠',
      title: 'Golden, BC (nearby)',
      text: 'The town of Golden is 55 km west of Field on the Trans-Canada. More affordable than Lake Louise with many hotels, hostels, and vacation rentals. Also a gateway to Glacier NP.',
      links: [
        { label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Golden+British+Columbia', level: 'blue' },
        { label: 'Airbnb', url: 'https://www.airbnb.ca/s/Golden--British-Columbia', level: 'danger' },
      ],
    },
  ],

  practical: [
    {
      icon: '📞',
      title: 'Park Emergency',
      lines: ['250-343-6783', 'Parks Canada Dispatch', '24/7 Emergency Line'],
    },
    {
      icon: '🐻',
      title: 'Bear Spray',
      text: 'Mandatory on Yoho Valley and backcountry trails. Available to rent or buy in Field or Golden.',
    },
    {
      icon: '🦕',
      title: 'Burgess Shale Permit',
      text: 'Fossil beds are protected — access only with a licensed guided hike. Collecting fossils is strictly prohibited.',
    },
    {
      icon: '📶',
      title: 'Cell Service',
      text: 'Very limited — spotty in Field, none in the Yoho Valley or on trails. Carry a paper map and satellite communicator.',
    },
    {
      icon: '🌡️',
      title: 'Weather',
      text: 'Cool and wet even in summer. Snow possible any month at higher elevations. Pack layers and rain gear.',
    },
    {
      icon: '🏥',
      title: 'Hospital',
      lines: ['Golden & District Hospital', '835 9th Ave S, Golden, BC', '250-344-5271'],
    },
    {
      icon: '🚌',
      title: "Lake O'Hara Bus",
      text: 'Reservations open April 1st and sell out in minutes — book the instant the window opens.',
    },
    {
      icon: '🔒',
      title: 'Wildlife Corridors',
      text: 'Trails can close without notice for bear activity. Always check the Parks Canada trail report before hiking.',
    },
  ],

  gallery: [
    `${BASE}/Emerald Lake.jpg`,
    `${BASE}/Takakkaw Falls.jpg`,
    `${BASE}/Lake O'Hara.jpg`,
  ],
};

export default YOHO;
