// Pacific Rim National Park Reserve — данные страницы /park/pacific-rim

export const PACIFIC_RIM = {
  slug: 'pacific-rim',
  name: 'Pacific Rim National Park Reserve',
  shortName: 'Pacific Rim',
  province: 'British Columbia',
  tag: 'BC · National Park Reserve · Est. 1970',
  heroImage: '/bc/parks/pacific-rim.jpg',
  description:
    "Canada's most dramatic meeting of land and ocean — ancient temperate rainforest, world-class surf beaches, and labyrinthine sea kayak routes along the wild west coast of Vancouver Island. One of the most breathtaking places on Earth.",

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'Surf Tofino', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1970' },
    { label: 'Area', value: '511 km²' },
    { label: 'Coastline', value: '130 km' },
    { label: 'From Victoria', value: '4.5h Drive' },
    { label: '3 Units', value: 'Beach · Broken · Nitinat' },
    { label: 'Surf Town', value: 'Tofino ★' },
  ],

  badges: ['World-Class Surf', 'Temperate Rainforest', 'Sea Kayaking'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 5 },
    { icon: '🌧️', label: 'Winter', level: 'blue', rating: 4 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 4 },
  ],

  spotlight: {
    tag: "Tofino Special",
    emoji: '🏄',
    iconSrc: '/icons/attractions/surfer-thin.svg',
    title: "Tofino — Canada's Surf Capital",
    text: 'The town of Tofino sits at the edge of Pacific Rim and is one of the most beloved destinations in all of Canada. World-class surfing year-round, whale watching, hot springs, and the most dramatic storm watching in the country — winter storms bring 10-metre waves crashing onto Long Beach while visitors watch from cozy lodges. The annual Tofino Storm Watching season (October–March) is as popular as the summer beach season.',
    link: { label: 'Tourism Tofino', url: 'https://www.tourismtofino.com' },
  },

  attractionsTag: 'Three Units',
  attractionsTitle: 'Pacific Rim Has Three Distinct Areas',
  attractions: [
    {
      name: 'Long Beach Unit',
      icon: '🏖️',
      tag: 'Most Visited',
      tagLevel: 'blue',
      meta: 'Surf beaches · Rainforest trails · Kwisitis Visitor Centre · Open year-round',
      status: {label:'Wave warning Nov 24–26',level:'closed',until:'2026-11-26'},
      details: {
        "lead": "The park’s most visited area, on Vancouver Island’s west coast in the traditional territories of the Nuu-chah-nulth First Nations. Park access is all year round.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Beaches",
                "text": "Long Beach, Combers Beach, Wickaninnish Beach and Florencia Bay. Washrooms are at Wickaninnish Beach, Incinerator Rock, Long Beach, Combers Beach and Florencia Bay, with change rooms at the first three."
              },
              {
                "title": "Kwisitis Visitor Centre",
                "text": "At the south end of Wickaninnish Beach, with an outside deck for watching whales, storms and surfers. Open year-round with reduced hours."
              },
              {
                "title": "Rainforest and coast trails",
                "text": "Parks Canada lists Rainforest Trail A and B, the Nuu-chah-nulth Trail and Radar Hill Trail as open. Schooner Cove Trail is closed until further notice."
              },
              {
                "title": "Surfing",
                "text": "All beaches are unsupervised, with no lifeguards. Water is 7 to 14 °C, so Parks Canada advises at least a 4 mm wetsuit in summer and 5 mm in winter, and a lesson from a licensed surf school."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Wave and king tide warning",
                "text": "From November 24 to 26, 2026 Parks Canada warns of seas up to 4 to 7 m and water 50 to 70 cm above the normal highest tide. Avoid in-water activities; beach parking lots and beach areas may close."
              },
              {
                "title": "Wildlife",
                "text": "Stay 100 m or more from wolves, bears and cougars. There is a Long Beach Unit-wide wolf warning. Report wolf sightings to 1-877-852-3100 or 250-726-3604. Fines can reach $25,000."
              },
              {
                "title": "Dogs",
                "text": "Dogs must be on a leash at all times, and are prohibited on many beaches and trails between Green Point Rocks and Willowbrae Trail until further notice. Check Parks Canada’s dog page."
              },
              {
                "title": "Beach fires",
                "text": "Allowed at Florencia, Wickaninnish and Radar beaches. Not allowed on Long Beach between the bottom of Schooner Trail and Sandhill Creek on Combers Beach."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Park pass",
            "text": "Every visitor needs a valid National Park Entry Pass, displayed in the vehicle when you stop. Parking is included. Youth 17 and under are free."
          },
          {
            "label": "Beach Entry Pass",
            "text": "Valid for 4 hours at Long Beach, Kwisitis Visitor Centre, Incinerator Rock, Combers Beach and Wickaninnish Beach."
          },
          {
            "label": "Visitor Centre hours",
            "text": "October 27, 2026 to February 1, 2027: Thursday to Monday, 9:30 am to 4:30 pm."
          },
          {
            "label": "Camping",
            "text": "Green Point Campground is open May to October. Reserve at reservation.pc.gc.ca or 1-877-737-3783."
          }
        ],
        "link": {
          "label": "Parks Canada: Long Beach Unit",
          "url": "https://parks.canada.ca/pn-np/bc/pacificrim/activ/plage-long-long-beach"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'Broken Group Islands',
      icon: '🚣',
      tag: 'Sea Kayak',
      tagLevel: 'blue',
      meta: 'Barkley Sound · Boat access only · Camping on six islands · Paddling skills required',
      status: {label:'Camping closed until May 1',level:'closed',until:'2027-04-30'},
      details: {
        "lead": "A sheltered maze of bays and islands in the heart of Barkley Sound, reached only by boat. The islands hold many sites of spiritual and cultural significance for the Tseshaht and Hupacasath First Nations.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Getting there",
                "text": "Paddlers can park and launch at the Toquaht Nation’s Secret Beach Campground and Kayak Launch. Broken Islands Lodge runs a scheduled passenger ferry that carries paddlers and boats to the protected waters just north of the islands (250-720-7358). Licensed operators may also drop clients off, but not at the camping islands."
              },
              {
                "title": "Camping",
                "text": "Only on Hand, Turret, Gibraltar, Dodd, Clarke and Gilbert Islands, from May 1 to September 30. A backcountry camping permit is required, with a maximum of 4 nights at any one camping area and 14 days in the islands."
              },
              {
                "title": "Day visits",
                "text": "Day users need only a valid National Park Entry Pass."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Know your skills",
                "text": "Parks Canada expects you to plot a course by chart and compass, navigate in fog, perform group and self-rescue, and give first aid."
              },
              {
                "title": "Channels",
                "text": "Paddling through Loudon and Imperial Eagle Channels is not recommended, and neither is paddling in from Bamfield or Ucluelet. Strong winds funnel through the channels, and Coaster Channel is best in light winds, generally early morning."
              },
              {
                "title": "Cold water",
                "text": "Water is 7 to 15 °C, and survival time in 10 °C water is 2 to 3 hours. Some crossings take 3 hours or more, and the weather can change within minutes."
              },
              {
                "title": "Water and waste",
                "text": "There is no drinking water, so bring 4 to 6 litres per person per day. There is no garbage pick-up, so pack everything out."
              },
              {
                "title": "Respect the land",
                "text": "Effingham, Nettle and Keith Islands have reserve lands, and you need written permission to land on Effingham and Nettle. Tseshaht Beachkeepers patrol in summer."
              },
              {
                "title": "Safety",
                "text": "In a tsunami, try to gain 20 m of elevation in 20 minutes. Keep at least 400 m from Southern Resident killer whales. File a written trip plan with a contact."
              },
              {
                "title": "Closure",
                "text": "Parks Canada’s page said qaaha (Willis Island) was closed until further notice by Superintendent Order after a November 2024 windstorm. Check for updates."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "Overnight camping May 1 to September 30; closed October 1 to April 30."
          },
          {
            "label": "Reservations",
            "text": "reservation.pc.gc.ca or 1-877-737-3783. In 2026 they opened on January 29 at 8 am PT. No stand-by."
          },
          {
            "label": "Group size",
            "text": "Up to 12 people."
          },
          {
            "label": "Emergency",
            "text": "1-877-852-3100 or 250-726-3604."
          }
        ],
        "link": {
          "label": "Parks Canada: Broken Group Islands",
          "url": "https://parks.canada.ca/pn-np/bc/pacificrim/activ/broken-group"
        },
        "checked": "November 2026"
      },
    },
    {
      name: 'West Coast Trail',
      icon: '🥾',
      tag: 'Legendary',
      tagLevel: 'safe',
      meta: '75 km · 6 to 8 days · Reservation required · Open May 1 – September 30',
      status: {label:'Closed until May 1',level:'closed',until:'2027-04-30'},
      details: {
        "lead": "A 75 km backpacking trail from Pachena Bay to Gordon River, in the traditional territories of the Huu-ay-aht, Ditidaht and Pacheedaht First Nations. Hiking it end to end takes 6 to 8 days.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Season",
                "text": "Open and reservable from May 1 to September 30 each year. The trail is closed from October 7 to April 30."
              },
              {
                "title": "Three trailheads",
                "text": "Pachena Bay in the north, Balaats’adt (Nitinaht Village) at the mid-point and Gordon River in the south. Entry anywhere else is not allowed unless you are being evacuated."
              },
              {
                "title": "Ladders and ferries",
                "text": "Hikers climb more than 100 ladder systems. There are ferry crossings at Gordon River and Nitinaht Narrows, and a water taxi from Balaats’adt."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Reserve early",
                "text": "Reservations for 2026 opened on February 5, 2026 at 8 am PT, online or on 1-877-737-3783. All spaces are reservable and there is no stand-by."
              },
              {
                "title": "Fees",
                "text": "There is a park entry fee, a backcountry use permit, a reservation fee, an orientation fee and ferry fees. The amounts are on Parks Canada’s fee page. Cancelling 21 days or more ahead is refundable except for the reservation fee."
              },
              {
                "title": "Mandatory briefing",
                "text": "Everyone must watch the West Coast Trail Hiker Safety Primer and attend a pre-hike briefing at Pachena Bay or Gordon River at 10 am or 2 pm."
              },
              {
                "title": "Experience",
                "text": "You must be proficient in multi-day overnight backpacking. The minimum age for an overnight permit is 6, but the trail is not recommended for anyone under 12. Groups are limited to 10."
              },
              {
                "title": "Remote",
                "text": "Help can take up to 24 hours to reach you, and boardwalks may be missing or rotten. At least one person per group must carry bear spray."
              },
              {
                "title": "Respect private land",
                "text": "First Nation reserves and treaty settlement lands along the trail are private property. Dogs are not permitted unless they are service animals."
              },
              {
                "title": "Closed areas",
                "text": "The Carmanah Point and Pachena Point Light Stations are closed to the public, and the Nitinaht Triangle is closed to all guests."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Distance",
            "text": "75 km from Pachena Bay to Gordon River."
          },
          {
            "label": "Time",
            "text": "6 to 8 days end to end."
          },
          {
            "label": "Reservations",
            "text": "reservation.pc.gc.ca or 1-877-737-3783, 8 am to 6 pm PST, seven days a week."
          },
          {
            "label": "2027 season",
            "text": "Parks Canada has not yet published 2027 reservation dates."
          }
        ],
        "link": {
          "label": "Parks Canada: West Coast Trail",
          "url": "https://parks.canada.ca/pn-np/bc/pacificrim/activ/SCO-WCT"
        },
        "checked": "November 2026"
      },
    },
  ],

  wildlifeWarning:
    'Black and Grizzly Bears active throughout the park. Carry bear spray at all times on trails. On the West Coast Trail, bear canisters are mandatory. Store all food in provided bear boxes at campsites. Never approach wildlife.',
  wildlife: [
    { name: 'Grey Whale', level: 'safe', chance: '★★★★★ March–Oct migration' },
    { name: 'Humpback Whale', level: 'safe', chance: '★★★★☆ Summer feeding' },
    { name: 'Stellar Sea Lion', level: 'safe', chance: '★★★★★ Rocks and shore' },
    { name: 'Sea Otter', level: 'safe', chance: '★★★★☆ Kelp forests' },
    { name: 'Black Bear', level: 'danger', chance: '★★★★☆ Beaches at low tide' },
    { name: 'Grey Wolf', level: 'caution', chance: '★★★☆☆ Beach wolves rare' },
    { name: 'Bald Eagle', level: 'safe', chance: '★★★★★ Everywhere' },
    { name: 'Pacific White-sided Dolphin', level: 'safe', chance: '★★★★☆ Boat tours' },
    { name: 'Pacific Salmon', level: 'safe', chance: '★★★★★ Rivers in fall' },
    { name: 'Tufted Puffin', level: 'safe', chance: '★★★☆☆ Offshore islands' },
    { name: 'Dungeness Crab', level: 'safe', chance: '★★★★★ Tidal pools' },
    { name: 'Giant Pacific Octopus', level: 'safe', chance: '★★★☆☆ Scuba diving' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'June — August',
      level: 'safe',
      text: 'Peak season — best surf conditions, whale watching, hiking, and sea kayaking. Long Beach is glorious. Tofino is extremely busy — book accommodations 6+ months ahead. Grey whales feeding offshore.',
      rating: 5,
      note: 'Book early!',
    },
    {
      icon: '🌧️',
      name: 'Fall / Storm Season',
      months: 'October — November',
      level: 'danger',
      text: "Legendary storm watching season — 10-metre waves, dramatic skies, and incredible power. Watching Pacific storms from Tofino lodges is one of BC's most unique travel experiences. Fewer crowds, lower prices.",
      rating: 5,
      note: 'Storm watching!',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'December — February',
      level: 'blue',
      text: "Wild and raw — the rainforest is lush and misty, surf is consistent, and you'll have Long Beach nearly to yourself. Grey whale migration begins in March. Excellent for experienced surfers and nature lovers.",
      rating: 4,
      note: 'Raw beauty',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'March — May',
      level: 'olive',
      text: "Grey whale migration peaks in March — one of the world's great wildlife spectacles. Wildflowers on the rainforest floor. Fewer crowds than summer. West Coast Trail opens May 1.",
      rating: 4,
      note: 'Grey whales!',
    },
  ],

  trailsUrl: 'https://www.alltrails.com/parks/canada/british-columbia/pacific-rim-national-park-reserve',
  trails: [
    {
      "name": "West Coast Trail",
      "length": "75 km point-to-point",
      "gain": "",
      "time": "6–8 days",
      "area": "West Coast Trail Unit · Reservation required",
      "difficulty": "Hard",
      "status": {
        "label": "Closed until May 1",
        "level": "closed",
        "until": "2027-04-30"
      },
      "details": {
        "lead": "A 75 km backpacking trail from Pachena Bay to Gordon River, in the traditional territories of the Huu-ay-aht, Ditidaht and Pacheedaht First Nations. Parks Canada rates every segment difficult.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Season",
                "text": "Open to overnight visitors from May 1 to September 30. In winter only the stretch from Pachena Bay trailhead to kilometre 8 is open; the other segments are closed until May."
              },
              {
                "title": "Three trailheads",
                "text": "Pachena Bay in the north, Balaats’adt (Nitinaht Village) at the mid-point and Gordon River in the south."
              },
              {
                "title": "Ladders and ferries",
                "text": "Hikers climb more than 100 ladder systems, and cross by ferry at Gordon River and Nitinaht Narrows."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Reservations",
                "text": "All spaces are reservable, with no stand-by. Reservations for 2026 opened on February 5, 2026 at 8 am PT. Parks Canada limits the number of overnight hikers each day but does not publish the number on its pages."
              },
              {
                "title": "Fees and briefing",
                "text": "There is a park entry fee, a backcountry use permit, a reservation fee, an orientation fee and ferry fees (amounts are on Parks Canada’s fee page). Everyone must watch the Hiker Safety Primer and attend a pre-hike briefing."
              },
              {
                "title": "Experience",
                "text": "You must be proficient in multi-day overnight backpacking. The minimum age for an overnight permit is 6, but the trail is not recommended under 12. Groups are limited to 10."
              },
              {
                "title": "Remote",
                "text": "Help can take up to 24 hours to reach you. At least one person per group must carry bear spray. Dogs are not permitted unless they are service animals."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Distance",
            "text": "75 km from Pachena Bay to Gordon River."
          },
          {
            "label": "Time",
            "text": "6 to 8 days end to end."
          },
          {
            "label": "Reservations",
            "text": "reservation.pc.gc.ca or 1-877-737-3783."
          },
          {
            "label": "2027 season",
            "text": "Parks Canada has not yet published 2027 reservation dates."
          }
        ],
        "link": {
          "label": "Parks Canada: West Coast Trail",
          "url": "https://parks.canada.ca/pn-np/bc/pacificrim/activ/SCO-WCT"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Rainforest Trail (Loop A & B)",
      "length": "1 km each loop",
      "gain": "",
      "time": "",
      "area": "Long Beach Unit · Old-growth",
      "difficulty": "Moderate",
      "details": {
        "lead": "Two 1 km boardwalk loops through the rainforest, one on each side of Highway 4, with interpretive panels along the way.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Loop A",
                "text": "A 1 km loop, mostly 80 cm wooden boardwalk with some gravel and many staircases up and down the ravine, plus wide decks with interpretive panels."
              },
              {
                "title": "Loop B",
                "text": "A 1 km loop, mostly 80 cm boardwalk with some gravel, staircases and box steps. Its trailhead is at the very back of the parking lot."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Parking",
                "text": "Loop A starts across Highway 4 from a very small lot between Green Point Campground and Wick Road, by a pedestrian crosswalk. RVs and buses cannot park there and should use the Combers lot, then walk the ʔapsčiik t̓ašii (2 km)."
              },
              {
                "title": "Underfoot",
                "text": "On November 25, 2026 Parks Canada listed both loops as open, with uneven boardwalk sections. Stay on the trail."
              },
              {
                "title": "Wolves",
                "text": "Parks Canada has a wolf warning on nearly every Long Beach Unit trail. Stay 100 m or more from wolves, bears and cougars, travel in groups and carry bear spray."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Distance",
            "text": "1 km per loop."
          },
          {
            "label": "Difficulty",
            "text": "Parks Canada lists it as moderate."
          },
          {
            "label": "Park pass",
            "text": "A National Park Entry Pass is required."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking in Pacific Rim",
          "url": "https://parks.canada.ca/pn-np/bc/pacificrim/activ/randonnee-hiking"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "South Beach Trail",
      "length": "1.6 km return",
      "gain": "",
      "time": "",
      "area": "Long Beach Unit · Wave watching",
      "difficulty": "Moderate",
      "details": {
        "lead": "A short trail behind the Kwisitis Visitor Centre to a beach that Parks Canada calls spectacular, but potentially dangerous, for wave watching.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The walk",
                "text": "800 m one way over asphalt, gravel and boardwalk, with a steep 1.2 m ramp with slats. It branches from the Nuu-chah-nulth Trail."
              },
              {
                "title": "Wave watching",
                "text": "The beach is a popular spot to watch waves, which is also why Parks Canada says water activities are not recommended here."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Wave warning",
                "text": "Parks Canada warned of extreme waves and a king tide from November 24 to 26, 2026. Stay off the water and well back from the surf, and check the bulletins."
              },
              {
                "title": "Dogs",
                "text": "Parks Canada’s conditions page lists the trail as closed to dogs."
              },
              {
                "title": "Wolves",
                "text": "Parks Canada has a wolf warning on nearly every Long Beach Unit trail. Stay 100 m or more from wolves, bears and cougars, travel in groups and carry bear spray."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Distance",
            "text": "800 m one way."
          },
          {
            "label": "Trailhead",
            "text": "Behind the Kwisitis Visitor Centre."
          },
          {
            "label": "Park pass",
            "text": "A National Park Entry Pass is required."
          }
        ],
        "link": {
          "label": "Parks Canada: trail conditions",
          "url": "https://parks.canada.ca/pn-np/bc/pacificrim/activ/randonnee-hiking/etat-sentiers-trail-conditions"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Willowbrae Trail",
      "length": "2.8 km return",
      "gain": "",
      "time": "",
      "area": "Long Beach Unit · Florencia Bay",
      "difficulty": "Moderate",
      "status": {
        "label": "Limited access (Oct 2026)",
        "level": "caution"
      },
      "details": {
        "lead": "A 1.4 km walk to Florencia Bay South. It was part of the two-day travel route between Ucluelet and Tofino before the road was built in 1942.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The route",
                "text": "A 2 to 3 m wide gravel path with some slopes steeper than 10 degrees, then a long, steep boardwalk staircase down to Florencia Bay South."
              },
              {
                "title": "Halfmoon Bay",
                "text": "The Halfmoon Bay Trail branches off 1.3 km from the trailhead lot. It is 1.8 km one way including the Willowbrae Trail, and Parks Canada calls it one of the less frequented trails and beaches."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Limited access",
                "text": "On October 30, 2026 Parks Canada listed the trail as limited access, with some sections in poor condition. Check the trail conditions page."
              },
              {
                "title": "Finding it",
                "text": "The trailhead is off Willowbrae Road, 2 km south of the Ucluelet–Tofino junction. It is not signed from the highway, parking is minimal, and there is no RV or bus parking."
              },
              {
                "title": "Dogs",
                "text": "Parks Canada’s conditions page lists the trail as closed to dogs."
              },
              {
                "title": "Wolves",
                "text": "Parks Canada has a wolf warning on nearly every Long Beach Unit trail. Stay 100 m or more from wolves, bears and cougars, travel in groups and carry bear spray."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Distance",
            "text": "1.4 km one way."
          },
          {
            "label": "Trailhead",
            "text": "Willowbrae Road, 2 km south of the Ucluelet–Tofino junction."
          },
          {
            "label": "Park pass",
            "text": "A National Park Entry Pass is required."
          }
        ],
        "link": {
          "label": "Parks Canada: trail conditions",
          "url": "https://parks.canada.ca/pn-np/bc/pacificrim/activ/randonnee-hiking/etat-sentiers-trail-conditions"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Radar Hill Trail",
      "length": "1 km return",
      "gain": "",
      "time": "",
      "area": "Long Beach Unit · Viewpoint",
      "difficulty": "Moderate",
      "details": {
        "lead": "A short paved climb to what Parks Canada calls the highest vantage point in the Long Beach Unit.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The climb",
                "text": "500 m one way on a paved path with a very steep incline."
              },
              {
                "title": "Viewing decks",
                "text": "Observation decks at the top, with ramp access."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Conditions",
                "text": "On October 30, 2026 Parks Canada listed the trail as open and in good condition."
              },
              {
                "title": "Getting there",
                "text": "Radar Road runs off Highway 4 at the northern boundary of the Long Beach Unit."
              },
              {
                "title": "Wolves",
                "text": "Parks Canada has a wolf warning on nearly every Long Beach Unit trail. Stay 100 m or more from wolves, bears and cougars, travel in groups and carry bear spray."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Distance",
            "text": "500 m one way."
          },
          {
            "label": "Surface",
            "text": "Paved, with a very steep incline."
          },
          {
            "label": "Park pass",
            "text": "A National Park Entry Pass is required."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking in Pacific Rim",
          "url": "https://parks.canada.ca/pn-np/bc/pacificrim/activ/randonnee-hiking"
        },
        "checked": "November 2026"
      }
    },
    {
      "name": "Shorepine Bog Trail",
      "length": "800 m loop",
      "gain": "",
      "time": "",
      "area": "Long Beach Unit · Boardwalk",
      "difficulty": "Easy",
      "status": {
        "label": "Limited access (Oct 2026)",
        "level": "caution"
      },
      "details": {
        "lead": "A short boardwalk loop through a bog of stunted pines, with no stairs. Parks Canada’s page nicknames it the “broccoli forest”.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The boardwalk",
                "text": "A 1.2 m wide loop with no stairs and minimal slope change. It floats on the bog, so it can be uneven."
              },
              {
                "title": "Where",
                "text": "On Wickaninnish Road, 300 m south of the Florencia Bay North turnoff."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Limited access",
                "text": "On October 19, 2026 Parks Canada listed trail work in progress and limited access. Check before you go."
              },
              {
                "title": "No washrooms",
                "text": "The nearest are at the Wickaninnish Day Use Area."
              },
              {
                "title": "Difficulty",
                "text": "Parks Canada rates it easy on the conditions page but moderate on the hiking page."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Distance",
            "text": "800 m loop."
          },
          {
            "label": "Parking",
            "text": "No RV parking."
          },
          {
            "label": "Dogs",
            "text": "Parks Canada’s conditions page lists the trail as closed to dogs."
          }
        ],
        "link": {
          "label": "Parks Canada: trail conditions",
          "url": "https://parks.canada.ca/pn-np/bc/pacificrim/activ/randonnee-hiking/etat-sentiers-trail-conditions"
        },
        "checked": "November 2026"
      }
    }
  ],
  trailsNote: {
    title: 'West Coast Trail Reservations',
    text: 'The West Coast Trail is open to overnight hikers from May 1 to September 30, and every space must be reserved. Reservations for 2026 opened on February 5, 2026; Parks Canada has not yet published 2027 dates. It limits the number of overnight hikers each day, and an orientation is mandatory.',
  },

  gettingThere: [
    {
      icon: '🚗',
      title: 'By Car + Ferry',
      text: 'From Victoria: BC Ferries to Nanaimo, then drive Hwy 4 west through Port Alberni to Tofino — 4.5 hours total. From Vancouver: Ferry to Nanaimo then 3.5h drive. The drive through the mountains on Hwy 4 is spectacular but has one narrow mountain pass.',
      time: '4.5h from Victoria · 5h from Vancouver',
    },
    {
      icon: '✈️',
      title: 'Fly into Tofino',
      text: 'Tofino-Long Beach Airport (YAZ) has scheduled flights from Vancouver (35 min) with Pacific Coastal Airlines. A tiny regional airport but a massive time saver. Car rental available at the airport.',
      time: '35 min flight from Vancouver YVR',
    },
    {
      icon: '🚌',
      title: 'By Bus — Tofino Bus',
      text: 'Tofino Bus runs daily service from Victoria and Nanaimo to Tofino and Ucluelet — a popular option for backpackers and surfers without cars. Takes longer but very affordable and convenient.',
      time: 'Victoria to Tofino ~6h by bus',
    },
  ],
  entryPass: {
    title: 'Parks Canada Discovery Pass',
    text: 'A day pass or annual Discovery Pass covers entry to Pacific Rim year-round.',
    buyText: 'Buy online before you go.',
    url: 'https://reservation.pc.gc.ca',
  },

  stay: [
    {
      icon: '🏨',
      title: 'Tofino — Luxury & Mid-Range',
      text: "Wickaninnish Inn is one of Canada's most celebrated hotels — built on the rocks above the surf. Pacific Sands Beach Resort and Long Beach Lodge are also exceptional. Book 6+ months ahead for summer.",
      links: [
        { label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Tofino+BC', level: 'blue' },
        { label: 'Expedia', url: 'https://www.expedia.ca/Tofino-Hotels.d6140174.Travel-Guide-Hotels', level: 'gold' },
      ],
    },
    {
      icon: '🏕️',
      title: 'Green Point Campground',
      text: "Parks Canada's campground right on Long Beach — falling asleep to the sound of Pacific waves. The most coveted campsites in BC. Reservations open in January and sell out in minutes for summer.",
      links: [
        { label: 'Parks Canada', url: 'https://reservation.pc.gc.ca/PacificRim', level: 'safe' },
      ],
    },
    {
      icon: '🏠',
      title: 'Vacation Rentals — Tofino',
      text: 'Many beautiful vacation homes, cabins, and surf houses available in Tofino. Great for groups — split costs and cook fresh seafood. Airbnb and VRBO have excellent options.',
      links: [
        { label: 'Airbnb', url: 'https://www.airbnb.ca/s/Tofino--BC', level: 'danger' },
        { label: 'VRBO', url: 'https://www.vrbo.com/vacation-rentals/canada/british-columbia/tofino', level: 'blue' },
      ],
    },
    {
      icon: '🌊',
      title: 'Ucluelet — Quieter Alternative',
      text: 'The town of Ucluelet is 40 km south of Tofino — less visited, more affordable, and with its own incredible Wild Pacific Trail. Black Rock Oceanfront Resort has stunning views.',
      links: [
        { label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Ucluelet+BC', level: 'blue' },
      ],
    },
    {
      icon: '🚣',
      title: 'Broken Group Islands Camping',
      text: 'Primitive camping on islands in Barkley Sound — accessible only by kayak or water taxi from Ucluelet or Bamfield. Apply for permit through Parks Canada. Unforgettable wilderness experience.',
      links: [
        { label: 'Permits', url: 'https://reservation.pc.gc.ca/PacificRim', level: 'safe' },
      ],
    },
    {
      icon: '🥾',
      title: 'West Coast Trail Camping',
      text: 'Designated campsites along the 75 km trail — included with your WCT permit. Sleep on wild beaches, in old-growth forest, and on dramatic clifftops. A true wilderness experience.',
      links: [
        { label: 'WCT Permit', url: 'https://reservation.pc.gc.ca/PacificRim/WCT', level: 'safe' },
      ],
    },
  ],

  practical: [
    { icon: '📞', title: 'Emergency', lines: ['911', 'Park Wardens · 250-726-3500', '24/7'] },
    { icon: '🐻', title: 'Bear Safety', text: 'Bear spray required on trails. Bear canisters mandatory on the WCT.' },
    { icon: '🎫', title: 'Parks Pass', text: 'Discovery Pass or day pass required. Buy online at reservation.pc.gc.ca.' },
    { icon: '🏄', title: 'Surf Rentals', text: 'Boards and wetsuits available in Tofino year-round — water stays cool, wear a hood.' },
    { icon: '🌧️', title: 'Rain Gear', text: 'Pack for rain any season — this is a temperate rainforest. Waterproof everything.' },
    { icon: '📶', title: 'Cell Service', text: 'Spotty outside Tofino and Ucluelet. Download offline maps before you go.' },
    { icon: '🌊', title: 'Tide Tables', text: 'Check tides before beach hikes — some routes are impassable at high tide.' },
    { icon: '🦞', title: 'Local Seafood', text: "Fresh Dungeness crab and spot prawns are a Tofino must — try Tacofino or the Fish Store." },
  ],

  gallery: [
    '/bc/parks/pacific-rim.jpg',
    '/ab/parks/Pacific Rim National Park.png',
  ],
};

export default PACIFIC_RIM;
