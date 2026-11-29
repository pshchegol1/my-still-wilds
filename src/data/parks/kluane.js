// Kluane National Park — данные страницы /park/kluane

export const KLUANE = {
  slug: 'kluane',
  name: 'Kluane National Park',
  shortName: 'Kluane',
  province: 'Yukon',
  tag: 'UNESCO World Heritage · Est. 1972',
  heroImage: '/yt/parks/kluane.jpg',
  description:
    "Home to Canada's highest peaks, the world's largest non-polar icefields, and some of the most intact wilderness on Earth. Kluane is raw, remote, and humbling — a place where glaciers the size of small countries flow between mountains that touch the sky.",

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'Mt Logan', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1972' },
    { label: 'Area', value: '22,013 km²' },
    { label: 'UNESCO', value: '★ 1979' },
    { label: 'Highest Peak', value: 'Mt Logan 5,959m' },
    { label: 'Icefield Size', value: '~8,000 km²' },
    { label: 'From Whitehorse', value: '2h Drive' },
  ],

  badges: ['Largest Icefields', 'Grizzly Bears', 'Aurora Viewing'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 4 },
    { icon: '🌌', label: 'Winter', level: 'blue', rating: 4 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 3 },
  ],

  spotlight: {
    tag: 'UNESCO World Heritage',
    emoji: '🧊',
    title: "UNESCO World Heritage Site · World's Largest Non-Polar Icefields",
    text: 'Kluane contains the largest non-polar icefields on Earth — over 80% of the park is covered in glaciers and permanent ice. The St. Elias Mountains here are the tallest coastal range in the world. Mt. Logan at 5,959m is Canada’s highest peak and the second highest in North America after Denali. The park forms part of the largest internationally protected wilderness area on the planet, shared with Wrangell-St. Elias (Alaska), Glacier Bay (Alaska), and Tatshenshini-Alsek (BC) — together a UNESCO site of 97,000 km².',
    stats: [
      { value: '5,959m', label: "Mt. Logan — Canada's highest", level: 'blue' },
      { value: '~8,000 km²', label: 'Icefield area', level: 'safe' },
      { value: '97,000 km²', label: 'Total UNESCO complex', level: 'gold' },
      { value: '1979', label: 'UNESCO designated', level: 'danger' },
    ],
  },

  attractions: [
    {
      name: 'Kaskawulsh Glacier Viewpoint',
      icon: '🏔️',
      tag: 'Iconic',
      tagLevel: 'blue',
      meta: 'Seen on foot from Sheep Creek, Observation Mountain and the Ä’äy Chù (Slims River) routes',
      details: {
        "lead": "The Kaskawulsh is one of Kluane’s great glaciers. Parks Canada names no roadside viewpoint for it: you see it on foot, on trails and routes that are not marked or maintained.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Sheep Creek trail (Trail 2)",
                "text": "Moderate, 10 km return with 430 m of climbing, 3 to 6 hours. It climbs the side of Thechàl Dhâl’ (Sheep Mountain) for views of the Ä’äy Chù (Slims River) Valley."
              },
              {
                "title": "Observation Mountain (Route C)",
                "text": "A difficult route of 19 km and 1,920 m of climbing over 1 to 2 days, with what Parks Canada calls stunning views of the Kaskawulsh Glacier."
              },
              {
                "title": "Ä’äy Chù (Slims River) East (Route D)",
                "text": "46 km over 2 to 4 days, with good views of the toe of the Kaskawulsh Glacier."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed areas",
                "text": "The south face of Thechàl Dhâl’ is closed to all public access year-round. The Thechàl Dhâl’ Ridge Route is closed seasonally, May 1 to June 15."
              },
              {
                "title": "Overnight rules",
                "text": "Overnight trips between April 1 and November 15 need a backcountry permit and registration, and bear-resistant food canisters are mandatory in most areas."
              },
              {
                "title": "A river that moved",
                "text": "In May 2016 a meltwater channel formed and the glacier’s meltwater was diverted away from the Ä’äy Chù. The Kluane Lake level dropped significantly, affecting access to and use of the lake."
              },
              {
                "title": "No transit",
                "text": "There is no public transit to the trailheads."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Visitor centre",
            "text": "Thechàl Dhâl’ Visitor Centre, a one-hour drive north of Haines Junction, has a spotting scope for sheep. It is closed for the season and reopens in May 2027."
          },
          {
            "label": "Territory",
            "text": "Kluane lies in the traditional territory of the Champagne and Aishihik First Nations and the Kluane First Nation, and Parks Canada manages the park cooperatively with them."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking in Kluane",
          "url": "https://parks.canada.ca/pn-np/yt/kluane/activ/randonnee-hiking"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Northern Lights',
      icon: '🌌',
      tag: 'Aurora',
      tagLevel: 'purple',
      meta: 'Dark-sky country · Kathleen Lake Dark Sky Festival · Haines Junction is the base',
      details: {
        "lead": "Kluane is a place to watch the aurora away from city lights. Parks Canada’s pages say little about the aurora itself, so the season advice below comes from travel guides.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Dark Sky Festival",
                "text": "Kluane’s 10th annual Northern Nights Dark Sky Festival was held on September 18 and 19, 2026 at Mät’àtäna Män (Kathleen Lake Day Use Area)."
              },
              {
                "title": "Where to watch",
                "text": "Travel Yukon calls Haines Junction the gateway to the park and suggests Kathleen Lake, a short drive from town, for aurora watchers."
              },
              {
                "title": "Season",
                "text": "One travel guide says to visit between September and April. Clear, dark nights matter more than the date."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Off-season",
                "text": "The park’s visitor centres are closed for the season and reopen in May 2027, and winter conditions are harsh."
              },
              {
                "title": "Winter camping",
                "text": "From November 16 to March 31 overnight camping is allowed without a permit, except in the Kluane Icefields area."
              },
              {
                "title": "Check the forecast",
                "text": "Aurora activity and cloud cover change daily, so watch the forecast and have a flexible plan."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Base",
            "text": "Haines Junction, a short drive from Kathleen Lake (per Travel Yukon)."
          },
          {
            "label": "Festival",
            "text": "Held in September. Check Parks Canada for the 2027 dates."
          }
        ],
        "link": {
          "label": "Parks Canada: Northern Nights",
          "url": "https://parks.canada.ca/pn-np/yt/kluane/activ/nuits-nordique-northern-nights"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Flightseeing over the Icefields',
      icon: '✈️',
      tag: 'Adventure',
      tagLevel: 'safe',
      meta: 'Mount Logan, Canada’s highest peak (5,959 m) · The world’s largest non-polar icefields',
      details: {
        "lead": "Much of the park’s interior can only be seen from the air. Parks Canada says the park covers 21,980 km² and that Mount Logan (5,959 m) is visible only from its remote interior.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The icefields",
                "text": "Kluane contains the most extensive ice fields outside the poles, covering more than 80% of the park."
              },
              {
                "title": "Mount Logan",
                "text": "Canada’s highest peak, at 5,959 m. Kluane also holds 17 of the country’s 20 tallest mountains."
              },
              {
                "title": "Who flies",
                "text": "Several local companies offer flightseeing tours. Parks Canada names no operators except Icefield Discovery, a base camp in the icefields (icefielddiscovery.com)."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Pick a licensed operator",
                "text": "Landing aircraft in the park needs a permit, and operators must hold a Parks Canada licence. Ask before you book."
              },
              {
                "title": "Weather",
                "text": "Flights depend on the weather and visibility. Keep a spare day in your plans."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "Not stated by Parks Canada. Ask the operators."
          },
          {
            "label": "Prices",
            "text": "Set by the operators. Parks Canada does not list them."
          }
        ],
        "link": {
          "label": "Parks Canada: flightseeing",
          "url": "https://parks.canada.ca/pn-np/yt/kluane/activ/aeriennes-flightseeing"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Kluane Lake',
      icon: '🎣',
      tag: 'Wilderness',
      tagLevel: 'safe',
      meta: 'Fed by the Ä’äy Chù (Slims River) · Level dropped after the river changed course in 2016',
      details: {
        "lead": "A large lake fed by the Ä’äy Chù (Slims River). In May 2016 the Kaskawulsh Glacier’s meltwater was diverted away from that river and the lake level dropped significantly.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "What changed",
                "text": "In May 2016, during an unusually warm spring, a meltwater channel formed and the outlet is now 17 m lower. Access to and use of the lake were affected."
              },
              {
                "title": "Fishing in the park",
                "text": "A national parks fishing licence is required and Yukon licences are not valid. Parks Canada names lake trout, Arctic grayling and rainbow trout, and lists Kathleen, Mush, Bates and St Elias lakes as popular areas."
              },
              {
                "title": "Boating",
                "text": "Motorboats are permitted only on Kathleen Lake and Mush Lake."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Licence fees",
                "text": "A national parks fishing licence costs $15 for a day or $51.25 for the year. Licences are sold at the Haines Junction Visitor Centre, Fas Gas and Top Spot."
              },
              {
                "title": "Salmon",
                "text": "The kokanee salmon fishery is closed."
              },
              {
                "title": "Visitor centre",
                "text": "The Haines Junction Visitor Centre is closed for the season and reopens in May 2027."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Fishing",
            "text": "A national parks fishing licence is required in the park. Kluane Lake itself is not listed as a park fishing area."
          },
          {
            "label": "Contact",
            "text": "Parks Canada, 867-634-5248 in the off-season."
          }
        ],
        "link": {
          "label": "Parks Canada: fishing in Kluane",
          "url": "https://parks.canada.ca/pn-np/yt/kluane/activ/peche-fishing"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Grizzly Bear Viewing',
      icon: '🐻',
      tag: 'Wildlife',
      tagLevel: 'danger',
      meta: 'Grizzly country · Bear spray, groups and bear canisters · Report every sighting',
      details: {
        "lead": "Kluane is grizzly country. Adult males weigh about 250 kg and females about 150 kg, and Parks Canada asks every visitor to be ready for an encounter.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Spotting scope",
                "text": "The Thechàl Dhâl’ Visitor Centre has a spotting scope, set up for watching sheep on the mountain."
              },
              {
                "title": "Why it matters",
                "text": "Parks Canada gives no sighting odds or bear numbers, only safety rules for a park with grizzlies."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "On the trail",
                "text": "Carry bear spray at all times, travel in groups and make noise. Bear bells alone are not enough."
              },
              {
                "title": "If you meet one",
                "text": "Do not run. Back away slowly, and if the bear comes within range of your spray, use it. Firearms are not permitted in national parks."
              },
              {
                "title": "Food",
                "text": "Keep food at least 50 m downwind of your tent at non-designated sites. Bear-resistant food canisters are required on overnight trips between April 1 and November 15, except in the Icefields, Kathleen Lake and Mush Lake areas; you can rent one for $6 a night."
              },
              {
                "title": "Report sightings",
                "text": "Use the Kluane Bear Observation Form or call 867-634-7250."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Bear spray",
            "text": "Carry it at all times and know how to use it."
          },
          {
            "label": "Emergency",
            "text": "Dispatch: 1-780-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: bear safety",
          "url": "https://parks.canada.ca/pn-np/yt/kluane/securite-safety/ours-bears"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Alsek River Rafting',
      icon: '🛶',
      tag: 'Adventure',
      tagLevel: 'blue',
      meta: '250 km of wilderness · Registration and permits required · For experienced river travellers',
      details: {
        "lead": "The Alsek is a Canadian Heritage River that traverses 250 km of wilderness through Kluane, Tatshenshini-Alsek Provincial Park and Glacier Bay. Parks Canada warns that injuries and deaths have occurred.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Permits and registration",
                "text": "An overnight backcountry permit is required, and registration is mandatory. Do not pre-register online; call 867-634-5248 and collect your permit in Haines Junction."
              },
              {
                "title": "Put-in",
                "text": "There is one departure from Serpentine Creek every other day."
              },
              {
                "title": "Take-outs",
                "text": "A Lowell Glacier take-out by air needs an aircraft access permit, with one group a day every other day. Tatshenshini-Alsek Park needs a separate permit, and Dry Bay in Glacier Bay needs a take-out date from the US National Park Service, allocated in December."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Skill level",
                "text": "River travellers should be competent with Class III and IV rapids. Two Class III–IV rapids below the Lowell Glacier should be scouted."
              },
              {
                "title": "Turnback Canyon",
                "text": "A 7 km run of continuous Class V–VI water. Parks Canada says travelling through it is not recommended."
              },
              {
                "title": "Cold and wind",
                "text": "Hypothermia and drowning are the most common causes of death. Strong south winds can reach 100 km/h, and ice floes are possible."
              },
              {
                "title": "Kit and contact",
                "text": "Parks Canada recommends at least two boats per party, rafts of 4 m or more and dry suits. Cell phones do not work along the river, so take a satellite phone. Dispatch: 1-780-852-3100."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Fees",
            "text": "Fees apply, including a separate permit for Tatshenshini-Alsek Park. Parks Canada’s Alsek pages list no amounts."
          },
          {
            "label": "Outfitters",
            "text": "Commercial operators need a Parks Canada business licence and Kluane guide licences."
          },
          {
            "label": "Season",
            "text": "Not stated for the river. Overnight permits are required between April 1 and November 15."
          }
        ],
        "link": {
          "label": "Parks Canada: Alsek River permits",
          "url": "https://parks.canada.ca/pn-np/yt/kluane/activ/alsek/permis-permits"
        },
        "checked": "November 2026"
      },
    },
  ],

  wildlifeWarning:
    'Kluane has one of the highest densities of Grizzly Bears in North America. Carry bear spray at all times. Make noise on trails. Bear canisters required for overnight trips. Never hike alone in this park — groups of 4+ strongly recommended. All food must be stored in approved containers.',
  wildlife: [
    { name: 'Grizzly Bear', level: 'danger', chance: '★★★★★ Very high density' },
    { name: 'Black Bear', level: 'danger', chance: '★★★☆☆ Lower elevations' },
    { name: 'Mountain Lion', level: 'danger', chance: '★★☆☆☆ Rarely seen' },
    { name: 'Grey Wolf', level: 'caution', chance: '★★★☆☆ Pack territories' },
    { name: "Caribou (Dall's)", level: 'safe', chance: '★★★★☆ Alpine meadows' },
    { name: "Dall's Sheep", level: 'safe', chance: '★★★★★ Cliff faces' },
    { name: 'Moose', level: 'caution', chance: '★★★★☆ Valleys & lakes' },
    { name: 'Bald Eagle', level: 'safe', chance: '★★★★★ Everywhere' },
    { name: 'Arctic Fox', level: 'safe', chance: '★★★☆☆ Higher elevations' },
    { name: 'Beaver', level: 'safe', chance: '★★★★☆ Rivers & ponds' },
    { name: 'Great Grey Owl', level: 'safe', chance: '★★★☆☆ Forest edges' },
    { name: 'Golden Eagle', level: 'safe', chance: '★★★★☆ Alpine soaring' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'June — August',
      level: 'safe',
      text: 'Only window for most hiking trails — snowpack melts by late June. Up to 20 hours of daylight in June. Grizzlies very active. Flightseeing season. Alsek River rafting. Wildflowers in July. Essential to book everything months ahead.',
      rating: 5,
      note: 'Only hiking window',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September — October',
      level: 'danger',
      text: 'Spectacular fall colours across the Yukon — golden aspens and crimson bearberry. Grizzlies hyperphagia (eating constantly before hibernation). First Northern Lights of the season appear in August–September. Trails closing by late September.',
      rating: 4,
      note: 'First aurora!',
    },
    {
      icon: '🌌',
      name: 'Winter',
      months: 'November — March',
      level: 'blue',
      text: 'Peak Northern Lights season — the dark skies of Kluane and Whitehorse are among the best in Canada. Cross-country skiing, snowshoeing, and dog sledding near Haines Junction. Extreme cold — temperatures can reach -40°C.',
      rating: 4,
      note: 'Best Aurora!',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'April — May',
      level: 'olive',
      text: 'Snow still deep in the mountains — trails inaccessible. Grizzlies emerging from dens in late April. Migratory birds arriving. Good for wildlife viewing by vehicle. Skiing possible through May at higher elevations.',
      rating: 3,
      note: 'Bears emerging',
    },
  ],

  trailsUrl: 'https://www.alltrails.com/parks/canada/yukon-territory/kluane-national-park-and-reserve',
  trailsNote: {
    title: 'Wilderness Alert',
    text: 'Kluane’s routes are not marked or maintained, and hikers must be self-sufficient. Overnight trips between April 1 and November 15 need a backcountry permit and registration, and bear-resistant canisters are mandatory. Cell phones do not work in most of the park, so carry a satellite phone or messenger. Emergency dispatch: 1-780-852-3100.',
  },
  trails: [
    {
      "name": "Sheep Creek Trail",
      "length": "10 km return",
      "gain": "430 m gain",
      "time": "3–6 hours",
      "area": "Thechàl Dhâl’ (Sheep Mountain) · Trail 2",
      "difficulty": "Moderate",
      "details": {
        "lead": "Parks Canada calls this popular trail. It climbs the side of Thechàl Dhâl’ (Sheep Mountain) for views of the Ä’äy Chù (Slims River) Valley.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The climb",
                "text": "10 km return with 430 m of elevation gain, moderate, 3 to 6 hours."
              },
              {
                "title": "Shepherd’s Knoll",
                "text": "A short route that begins on the Sheep Creek Trail: 1 to 2 km, 20 to 90 minutes, easy to moderate. Parks Canada notes Dall sheep tracks there."
              },
              {
                "title": "Conditions",
                "text": "On August 26, 2026 Parks Canada listed the trail as in good condition."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed area",
                "text": "The south face of Thechàl Dhâl’ is closed to all public access year-round, and dogs are prohibited there."
              },
              {
                "title": "Rules",
                "text": "Bicycles and camping are not permitted on this trail."
              },
              {
                "title": "No transit",
                "text": "There is no public transport to the trailheads."
              },
              {
                "title": "Off-season",
                "text": "The park’s visitor centres are closed for the season and reopen in May 2027. The latest trail reports on Parks Canada’s page date from August and October 2026, so check for current conditions."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Distance",
            "text": "10 km (6 mi) return."
          },
          {
            "label": "Climb",
            "text": "430 m (1,400 ft)."
          },
          {
            "label": "Time",
            "text": "3 to 6 hours."
          },
          {
            "label": "Difficulty",
            "text": "Moderate."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking in Kluane",
          "url": "https://parks.canada.ca/pn-np/yt/kluane/activ/randonnee-hiking"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "King’s Throne Trail",
      "length": "10 km return",
      "gain": "548 m gain",
      "time": "4–6 hours",
      "area": "Kathleen Lake · Trail 10",
      "difficulty": "Hard",
      "details": {
        "lead": "A steep trail from Kathleen Lake to a glacial cirque with alpine flowers. Parks Canada calls it a challenging 5 km each way.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The cirque",
                "text": "10 km return with 548 m of climbing, difficult, 4 to 6 hours."
              },
              {
                "title": "Summit route",
                "text": "The King’s Throne Summit route climbs from the throne seat to the summit: 6 km, 2 to 4 hours, 710 m of climbing. It is a route, not a trail, for experienced hikers only."
              },
              {
                "title": "Conditions",
                "text": "On August 27, 2026 Parks Canada reported the trail free of brush and mainly dry."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Higher up",
                "text": "Be prepared for the possibility of winter conditions at higher elevations, and for route finding on the summit route."
              },
              {
                "title": "Rules",
                "text": "Bicycles are not permitted on this trail."
              },
              {
                "title": "Kathleen Lake",
                "text": "The Kathleen Lake campground and oTENTik are closed for the season and reopen in May 2027."
              },
              {
                "title": "Bears",
                "text": "Carry bear spray at all times, travel in groups and make noise."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Distance",
            "text": "10 km (6 mi) return."
          },
          {
            "label": "Climb",
            "text": "548 m (1,800 ft)."
          },
          {
            "label": "Time",
            "text": "4 to 6 hours."
          },
          {
            "label": "Difficulty",
            "text": "Difficult."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking in Kluane",
          "url": "https://parks.canada.ca/pn-np/yt/kluane/activ/randonnee-hiking"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Auriol Trail",
      "length": "15 km loop",
      "gain": "400 m gain",
      "time": "4–6 hours",
      "area": "Haines Junction · Trail 8",
      "difficulty": "Moderate",
      "details": {
        "lead": "A loop above Haines Junction that rises from spruce and aspen forest to sub-alpine terrain. Parks Canada also calls it a popular ski trail.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "15 km with 400 m of climbing, moderate, 4 to 6 hours."
              },
              {
                "title": "Camping at the top",
                "text": "There is a primitive campground at the top, so the loop can also be an overnight trip."
              },
              {
                "title": "Conditions",
                "text": "On August 26, 2026 Parks Canada reported the trail in good condition, with a few wet or muddy sections."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Overnight rules",
                "text": "Overnight trips between April 1 and November 15 need a backcountry permit and registration, and approved bear-resistant food canisters are mandatory."
              },
              {
                "title": "Creeks",
                "text": "There are some creek bridges along the route."
              },
              {
                "title": "Off-season",
                "text": "The park’s visitor centres are closed for the season and reopen in May 2027. The latest trail reports on Parks Canada’s page date from August and October 2026, so check for current conditions."
              },
              {
                "title": "Bears",
                "text": "Carry bear spray at all times, travel in groups and make noise."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Distance",
            "text": "15 km (9 mi) loop."
          },
          {
            "label": "Climb",
            "text": "400 m (1,300 ft)."
          },
          {
            "label": "Time",
            "text": "4 to 6 hours."
          },
          {
            "label": "Difficulty",
            "text": "Moderate."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking in Kluane",
          "url": "https://parks.canada.ca/pn-np/yt/kluane/activ/randonnee-hiking"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Rock Glacier Trail",
      "length": "1.6 km",
      "gain": "90 m gain",
      "time": "30 min – 2 hours",
      "area": "Dezadeash Lake area · Trail 11",
      "difficulty": "Easy",
      "details": {
        "lead": "A self-guiding trail with a view of Dezadeash Lake. Parks Canada calls it an excellent way to see and learn about rock glaciers.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Self-guiding",
                "text": "A 1.6 km (1 mi) self-guiding trail about rock glaciers."
              },
              {
                "title": "View",
                "text": "The climb of 90 m ends with a view of Dezadeash Lake."
              },
              {
                "title": "Conditions",
                "text": "On August 26, 2026 Parks Canada listed the trail as in good condition."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Rules",
                "text": "Bicycles are not permitted on this trail."
              },
              {
                "title": "Off-season",
                "text": "The park’s visitor centres are closed for the season and reopen in May 2027. The latest trail reports on Parks Canada’s page date from August and October 2026, so check for current conditions."
              },
              {
                "title": "Bears",
                "text": "Carry bear spray at all times, travel in groups and make noise."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Distance",
            "text": "1.6 km (1 mi)."
          },
          {
            "label": "Climb",
            "text": "90 m (300 ft)."
          },
          {
            "label": "Time",
            "text": "30 minutes to 2 hours."
          },
          {
            "label": "Difficulty",
            "text": "Easy."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking in Kluane",
          "url": "https://parks.canada.ca/pn-np/yt/kluane/activ/randonnee-hiking"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Kokanee Trail",
      "length": "1 km boardwalk",
      "gain": "",
      "time": "10–30 min",
      "area": "Kathleen Lake · Trail 9",
      "difficulty": "Easy",
      "details": {
        "lead": "A wheelchair-accessible boardwalk along the shore of Kathleen Lake, starting from the day-use area.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Accessible",
                "text": "The boardwalk is wheelchair accessible and takes 10 to 30 minutes."
              },
              {
                "title": "Length",
                "text": "The hiking table gives 1 km (0.6 mi), while the Kathleen Lake page gives 0.5 km."
              },
              {
                "title": "Conditions",
                "text": "On August 26, 2026 Parks Canada listed the trail as in good condition."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Rules",
                "text": "Bicycles are not permitted on this trail."
              },
              {
                "title": "Kokanee fishery",
                "text": "The kokanee salmon fishery in the park is closed."
              },
              {
                "title": "Off-season",
                "text": "The park’s visitor centres are closed for the season and reopen in May 2027. The latest trail reports on Parks Canada’s page date from August and October 2026, so check for current conditions."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Distance",
            "text": "About 1 km (0.6 mi)."
          },
          {
            "label": "Climb",
            "text": "3 m."
          },
          {
            "label": "Trailhead",
            "text": "Kathleen Lake day-use area, 27 km south of Haines Junction."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking in Kluane",
          "url": "https://parks.canada.ca/pn-np/yt/kluane/activ/randonnee-hiking"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Observation Mountain Route",
      "length": "19 km route",
      "gain": "1,920 m gain",
      "time": "1–2 days",
      "area": "Ä’äy Chù (Slims River) West · Route C",
      "difficulty": "Hard",
      "details": {
        "lead": "Parks Canada calls it “A Kluane classic!” This is a route, not a trail: it starts at the Canada Creek campground and climbs Observation Mountain for stunning views of the Kaskawulsh Glacier.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The route",
                "text": "19 km and 1,920 m of climbing over 1 to 2 days."
              },
              {
                "title": "Getting to the start",
                "text": "The Canada Creek campground is the end of the 45 km Ä’äy Chù (Slims River) West trail, a 2 to 4 day trip with 97 m of climbing."
              },
              {
                "title": "Conditions",
                "text": "On August 26, 2026 Parks Canada listed the Slims River West trail and the Observation Mountain summit route as good, with a campfire ban in effect."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Self-reliance",
                "text": "Routes are not marked or maintained. You need wilderness travel experience, excellent route finding, and map and compass skills."
              },
              {
                "title": "Overnight rules",
                "text": "Overnight trips between April 1 and November 15 need a backcountry permit and registration, and bear-resistant canisters are mandatory."
              },
              {
                "title": "Communication",
                "text": "Cell phones do not work in most of the park. A satellite phone or messenger is strongly recommended. Emergency dispatch: 1-780-852-3100."
              },
              {
                "title": "Off-season",
                "text": "The park’s visitor centres are closed for the season and reopen in May 2027. The latest trail reports on Parks Canada’s page date from August and October 2026, so check for current conditions."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Distance",
            "text": "19 km (12 mi)."
          },
          {
            "label": "Climb",
            "text": "1,920 m (6,299 ft)."
          },
          {
            "label": "Time",
            "text": "1 to 2 days."
          },
          {
            "label": "Rules",
            "text": "Bicycles are not permitted."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking in Kluane",
          "url": "https://parks.canada.ca/pn-np/yt/kluane/activ/randonnee-hiking"
        },
        "checked": "November 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '🚗',
      title: 'By Car — Alaska Highway',
      text: 'Drive the legendary Alaska Highway (Hwy 1) from Whitehorse west to Haines Junction — 2 hours. The park entrance and visitor centre are in Haines Junction. The drive itself is spectacular. A car is essential — no public transit to the park.',
      time: '2h from Whitehorse · 2.5h from Skagway Alaska',
    },
    {
      icon: '✈️',
      title: 'Fly to Whitehorse',
      text: 'Whitehorse Airport (YXY) has daily flights from Vancouver (2.5h) and Calgary (2h) with Air Canada and WestJet. From Whitehorse, rent a car and drive 2 hours west to Haines Junction and Kluane.',
      time: '2.5h from Vancouver YVR · 2h from Calgary YYC',
    },
    {
      icon: '🚌',
      title: 'By Bus — Whitehorse to Haines Junction',
      text: 'Seasonal shuttle services connect Whitehorse to Haines Junction in summer. Limited schedule — a rental car gives far more flexibility for exploring the park and trailheads.',
      time: 'Whitehorse to Haines Junction ~2h',
    },
  ],
  entryPass: {
    title: 'Parks Canada Discovery Pass',
    text: 'A day pass or annual Discovery Pass covers entry to Kluane year-round.',
    buyText: 'Register at the Haines Junction visitor centre before any backcountry trip.',
    url: 'https://reservation.pc.gc.ca',
  },

  stay: [
    {
      icon: '🏨',
      title: 'Haines Junction Hotels',
      text: 'The gateway town to Kluane — Raven Hotel and Alcan Motor Inn are the main options. Basic but comfortable, with the visitor centre right in town.',
      links: [
        { label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Haines+Junction+Yukon', level: 'blue' },
      ],
    },
    {
      icon: '🏕️',
      title: 'Kathleen Lake Campground',
      text: "Parks Canada's only front-country campground — right on the turquoise lake with mountain views. First-come, first-served in shoulder season.",
      links: [
        { label: 'Parks Canada', url: 'https://reservation.pc.gc.ca/Kluane', level: 'safe' },
      ],
    },
    {
      icon: '🏙️',
      title: 'Whitehorse',
      text: '2 hours from the park with the widest range of hotels, restaurants, and flights. A practical base for exploring the Yukon beyond Kluane too.',
      links: [
        { label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Whitehorse+Yukon', level: 'blue' },
        { label: 'Expedia', url: 'https://www.expedia.ca', level: 'gold' },
      ],
    },
  ],

  practical: [
    { icon: '📞', title: 'Emergency', lines: ['911', 'Park Wardens · 867-634-7207', '24/7'] },
    { icon: '🐻', title: 'Bear Safety', text: 'Bear spray mandatory, canisters required overnight. Hike in groups of 4+.' },
    { icon: '🎫', title: 'Register First', text: 'All backcountry trips must register at the Haines Junction visitor centre.' },
    { icon: '🛰️', title: 'Satellite Comms', text: 'No cell service in the park — carry a satellite communicator for emergencies.' },
    { icon: '🥶', title: 'Extreme Cold', text: 'Winter temperatures can reach -40°C. Dress for serious cold if visiting Nov–Mar.' },
    { icon: '⛽', title: 'Fuel Up', text: 'Fill up in Whitehorse or Haines Junction — services are very sparse beyond that.' },
    { icon: '🌌', title: 'Aurora Season', text: 'Best viewed Aug–Apr, away from Haines Junction lights, on clear cold nights.' },
    { icon: '🗺️', title: 'Navigation', text: 'Most trails unmarked past the first few km — strong map and compass skills required.' },
  ],

  gallery: [
    '/yt/parks/kluane.jpg',
    '/ab/parks/Kluane National Park.png',
    '/mb/parks/Kluane National Park.png',
  ],
};

export default KLUANE;
