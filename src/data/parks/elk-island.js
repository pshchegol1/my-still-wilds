// Elk Island National Park — данные страницы /park/elk-island

const BASE = '/parks/Elk Island National Park';

export const ELK_ISLAND = {
  slug: 'elk-island',
  name: 'Elk Island National Park',
  shortName: 'Elk Island',
  province: 'Alberta',
  tag: "Canada's Bison Capital · Est. 1906",
  // Акцент страницы (подзаголовок, основная кнопка, бейджи) — золотисто-
  // амбровый, в тон оригинальному макету (--elk-light: #A06828).
  accentLevel: 'gold',
  heroImage: '/ab/parks/elk-island-hero.jpg',
  description:
    "A hidden gem just outside Edmonton — Canada's most accessible national park and one of the world's most important bison conservation areas. Over 2,500 free-roaming bison, elk, moose, and some of the best stargazing in Alberta.",

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1906' },
    { label: 'Area', value: '194 km²' },
    { label: 'From Edmonton', value: '45 min' },
    { label: 'Bison Count', value: '800+' },
    { label: 'Wildlife Species', value: '250+' },
    { label: 'Dark Sky', value: '★ Preserve' },
  ],

  badges: ['Bison Conservation', 'Dark Sky Preserve', 'Year Round'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 5 },
    { icon: '❄️', label: 'Winter', level: 'blue', rating: 4 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 4 },
  ],

  spotlight: {
    tag: 'Home of Canada’s Bison',
    emoji: '🦬',
    title: "Home of Canada's Plains and Wood Bison",
    text: 'Elk Island is one of the most important bison conservation sites in the world. The park maintains two fully fenced herds — Plains Bison on the south side and the rarer Wood Bison on the north side. In the late 1800s, bison were nearly extinct with fewer than 1,000 animals left in North America. Today Elk Island’s conservation program has helped restore bison populations across the continent. Every bison in Yellowstone National Park traces its lineage to Elk Island stock.',
    stats: [
      { value: '800+', label: 'Plains Bison', level: 'gold' },
      { value: '350+', label: 'Wood Bison', level: 'safe' },
      { value: '1906', label: 'Est. as park', level: 'gold' },
      { value: '50+', label: 'Countries received bison', level: 'blue' },
    ],
  },

  attractions: [
    {
      name: 'Bison Drive',
      image: `${BASE}/Bison Drive.jpg`,
      tag: 'Iconic',
      tagLevel: 'gold',
      meta: 'Bison Loop Road · Viewing from your vehicle · Closed since November 17, 2026 for snow, ice and wildlife',
      status: {label:'Bison Loop Road closed',level:'closed'},
      details: {
        "lead": "The park is a fenced bison reserve east of Edmonton. Parks Canada’s history says that between 1907 and 1912 more than 700 wild bison were shipped by train to Elk Island.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Bison conservation",
                "text": "About 40 bison remained in 1909 after the Pablo-Allard herd was moved. An isolated wood bison herd was brought in in 1965, and in 1972 the herds were declared disease-free and free of cattle genes."
              },
              {
                "title": "Sharing the herd",
                "text": "In 2016, 87 plains bison went to the Blackfeet Nation in Montana, and in 2017 16 plains bison were moved to Banff National Park, where the first calf was born on Earth Day 2018."
              },
              {
                "title": "Fenced park",
                "text": "Elk Island is the only national park in Canada that is completely fenced."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Road closed",
                "text": "Parks Canada closed the Bison Loop Road and the surrounding area on November 17, 2026 because of snow and icy conditions and to avoid disturbing wildlife. No end date is given."
              },
              {
                "title": "Viewing rules",
                "text": "Until December 31, 2026 no one may approach, stay or view within 100 m of any bison unless completely inside a legally parked vehicle. Use the thumb test: if your thumb covers the bison at arm’s length, you are about 100 m away."
              },
              {
                "title": "Extra caution",
                "text": "Take special care in May and June (calves) and during the rut, from late July to early September, and with dogs."
              },
              {
                "title": "Plan",
                "text": "There is no gas station in the park, so arrive with a full tank. Roads are not regularly patrolled and there is no towing service."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Herds",
            "text": "Parks Canada’s bison safety page does not say which area each herd uses, so check the park map before you go."
          },
          {
            "label": "Visitor centre",
            "text": "Wahkotowin Visitor Information Centre, off Highway 16, is open 7 days a week 9:30 am to 4:30 pm. Phone 1-780-922-5790. Hours are subject to change."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Parks Canada’s fee page does not state the year."
          }
        ],
        "link": {
          "label": "Parks Canada: Be bison wise",
          "url": "https://parks.canada.ca/pn-np/ab/elkisland/securite-safety/bison"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Dark Sky Preserve Stargazing',
      image: `${BASE}/Dark Sky Preserve Stargazing.jpg`,
      tag: 'Dark Sky',
      tagLevel: 'blue',
      meta: 'Part of the Beaver Hills Dark Sky Preserve, designated in 2006 · The park is open all day, every day',
      details: {
        "lead": "Elk Island is part of the Beaver Hills Dark Sky Preserve, which the Royal Astronomical Society of Canada designated in 2006, the park’s centenary year.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Open all hours",
                "text": "Parks Canada says the park is open all day, every day, so you can stay out after dark."
              },
              {
                "title": "Programs",
                "text": "Parks Canada lists a Snowshoe and Stargaze program at $41.00 and Gateway to the stars at $18.50. Check the tours page for dates."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Winter nights",
                "text": "Roads are not regularly patrolled and there is no towing service, so tell someone your plans."
              },
              {
                "title": "Ice",
                "text": "Avoid frozen lakes unless the ice is at least 10 cm thick for walking, according to AdventureSmart."
              },
              {
                "title": "Bison",
                "text": "Bison are dangerous, unpredictable and may charge without warning. Stay at least 100 m away and never chase or scare them. Fines can reach $25,000."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada Dispatch on 1-877-852-3100. Cell coverage varies in the park."
          },
          {
            "label": "Visitor centre",
            "text": "Wahkotowin Visitor Information Centre, off Highway 16, is open 7 days a week 9:30 am to 4:30 pm. Phone 1-780-922-5790. Hours are subject to change."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Parks Canada’s fee page does not state the year."
          }
        ],
        "link": {
          "label": "Parks Canada: stargazing",
          "url": "https://parks.canada.ca/pn-np/ab/elkisland/activ/experiences/etoiles-stargazing"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Astotin Lake',
      image: `${BASE}/Astotin Lake.jpg`,
      tag: 'Water',
      tagLevel: 'safe',
      meta: 'Canoeing around the islands · Kayaking · Windsurfing · Beach · Campground closed for the season',
      status: {label:'Campground closed',level:'closed',until:'2027-05-20'},
      details: {
        "lead": "The park’s main recreation area. Parks Canada lists canoeing around the many islands, kayaking, windsurfing, a beach, picnicking and, in winter, ice skating.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "On the water",
                "text": "Canoeing is available around one of the many islands on Astotin Lake, and Beaver Bay is a picnic spot."
              },
              {
                "title": "Campground",
                "text": "Astotin Lake Campground has 75 unserviced reservable sites, including 15 walk-in tent sites and 5 oTENTik sites. It runs from mid-May to Thanksgiving, weather permitting."
              },
              {
                "title": "Kites",
                "text": "Kites are allowed only in the Astotin Lake Day Use Area."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed now",
                "text": "The campground kiosk is closed from October 13, 2026 to May 20, 2027, and Parks Canada closed the campground to the public on October 14, 2026. The Astotin Theatre Interpretive Centre is closed until May 21, 2027."
              },
              {
                "title": "Algae advisory",
                "text": "Parks Canada’s safety page still shows a blue-green algae advisory for the lake, asking visitors to avoid contact with the water. Its dates are inconsistent, so check before swimming."
              },
              {
                "title": "Winter",
                "text": "Ice skating is at the Astotin Lake area. Check ice thickness before going on the lake."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Camping fees",
            "text": "One night is $31.75 for an unserviced site, $19.50 for overflow and $147.50 for an oTENTik. Reservations cost $11.50 online or $13.50 by phone."
          },
          {
            "label": "Visitor centre",
            "text": "Wahkotowin Visitor Information Centre, off Highway 16, is open 7 days a week 9:30 am to 4:30 pm. Phone 1-780-922-5790. Hours are subject to change."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Parks Canada’s fee page does not state the year."
          }
        ],
        "link": {
          "label": "Parks Canada: Astotin Lake Campground",
          "url": "https://parks.canada.ca/pn-np/ab/elkisland/activ/camping/astotin"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Aspen Parkland',
      image: `${BASE}/Aspen Parkland.jpg`,
      tag: 'Forest',
      tagLevel: 'gold',
      meta: '194 km² of forest, bogs and prairie · Amiskwaciy, the Beaver Hills · Over 80 km of trails',
      status: {label:'Tawayik area closed',level:'closed'},
      details: {
        "lead": "Parks Canada describes the park as 194 km² of forest, bogs and prairie. It sits in the Beaver Hills, which the Cree call Amiskwaciy, within Treaty 6 territory and the Métis homeland.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Trails",
                "text": "More than 80 km of trails cross the park."
              },
              {
                "title": "Biosphere Reserve",
                "text": "Beaver Hills was designated a UNESCO Biosphere Reserve in 2016."
              },
              {
                "title": "Why it exists",
                "text": "The park was established in 1906 to protect one of Canada’s few remaining elk herds."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed area",
                "text": "From November 24, 2026 Parks Canada closed Tawayik Lake Road, the Tawayik Day Use Area, the Tawayik Lake Trail and the Shirley Lake Trail for visitor safety in winter. No end date is given."
              },
              {
                "title": "Black bears",
                "text": "Parks Canada advises hiking in groups of four or more, carrying bear spray and keeping dogs leashed."
              },
              {
                "title": "Wildlife areas",
                "text": "Small posted areas may be closed for wildlife through December 31, 2026. They are marked only in the field."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Wildlife",
            "text": "Parks Canada lists bison, elk, moose, white-tailed deer, wolves, foxes, cougars and black bears."
          },
          {
            "label": "Visitor centre",
            "text": "Wahkotowin Visitor Information Centre, off Highway 16, is open 7 days a week 9:30 am to 4:30 pm. Phone 1-780-922-5790. Hours are subject to change."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Parks Canada’s fee page does not state the year."
          }
        ],
        "link": {
          "label": "Parks Canada: Elk Island bulletins",
          "url": "https://parks.canada.ca/pn-np/ab/elkisland/securite-safety/bulletins"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Winter Wildlife & Skiing',
      image: `${BASE}/Winter Wildlife & Skiing.jpg`,
      tag: 'Winter',
      tagLevel: 'blue',
      meta: 'Cross-country skiing and snowshoeing on any trail · Ice skating at Astotin Lake · Trails are not groomed',
      details: {
        "lead": "Parks Canada says winter is a fabulous time to enjoy the park, and that wildlife viewing is at its best.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Snowshoeing",
                "text": "Snowshoers are welcome to explore any trail in the park. A snowshoe rental is $23.00 per pair per day."
              },
              {
                "title": "Skiing",
                "text": "Cross-country skiing is allowed, but the trails are not groomed for skiing."
              },
              {
                "title": "Skating",
                "text": "Ice skating is at the Astotin Lake area."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closures",
                "text": "The Bison Loop Road closed on November 17, 2026, and the Tawayik and Shirley Lake areas closed on November 24, 2026."
              },
              {
                "title": "Ice",
                "text": "AdventureSmart recommends at least 10 cm of ice for walking and cross-country skiing."
              },
              {
                "title": "Drive prepared",
                "text": "There is no gas station in the park. Roads are not regularly patrolled, and Parks Canada does not offer towing. Winter tires are recommended on icy roads."
              },
              {
                "title": "Bison",
                "text": "Bison are dangerous, unpredictable and may charge without warning. Stay at least 100 m away and never chase or scare them. Fines can reach $25,000."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Hospital",
            "text": "The nearest hospitals are in Lamont, Sherwood Park and Fort Saskatchewan. Lamont’s closes at 8 pm."
          },
          {
            "label": "Emergency",
            "text": "Call 911, or Parks Canada Dispatch on 1-877-852-3100. Cell coverage varies in the park."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Parks Canada’s fee page does not state the year."
          }
        ],
        "link": {
          "label": "Parks Canada: winter activities",
          "url": "https://parks.canada.ca/pn-np/ab/elkisland/activ/experiences/hivernales-winter"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'World-Class Birding',
      image: `${BASE}/World-Class Birding.jpg`,
      tag: 'Birding',
      tagLevel: 'safe',
      meta: 'More than 250 bird species · Trumpeter swans reintroduced in 1987 · Avian influenza advisory in force',
      details: {
        "lead": "Parks Canada lists more than 250 species of birds in the park, and the trumpeter swan was reintroduced here in 1987 through the Transplant program.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Species",
                "text": "More than 250 bird species, compared with more than 42 mammal species, five amphibians, one reptile and two fish."
              },
              {
                "title": "Swans",
                "text": "Trumpeter swans were reintroduced in 1987."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Avian influenza",
                "text": "Never approach or handle wildlife, including sick, injured or dead birds. Report them to 1-877-852-3100 or to a staff member."
              },
              {
                "title": "Black bears",
                "text": "Carry bear spray, keep dogs leashed, and if a bear is beside the road, drive by slowly but do not stop."
              },
              {
                "title": "Bison",
                "text": "Bison are dangerous, unpredictable and may charge without warning. Stay at least 100 m away and never chase or scare them. Fines can reach $25,000."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Where",
            "text": "Parks Canada’s pages give no species list or best spots, so ask at the visitor centre."
          },
          {
            "label": "Visitor centre",
            "text": "Wahkotowin Visitor Information Centre, off Highway 16, is open 7 days a week 9:30 am to 4:30 pm. Phone 1-780-922-5790. Hours are subject to change."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Parks Canada’s fee page does not state the year."
          }
        ],
        "link": {
          "label": "Parks Canada: Elk Island National Park",
          "url": "https://parks.canada.ca/pn-np/ab/elkisland"
        },
        "checked": "December 2026"
      },
    },
  ],

  wildlifeWarning:
    'Bison are dangerous wild animals. Stay at least 100m from bison at all times. Never approach, feed, or block their path. Bison can run 60 km/h and are responsible for more injuries in national parks than any other animal. Stay in your vehicle when bison are near the road.',
  wildlife: [
    { name: 'Plains Bison', level: 'danger', chance: '★★★★★ Guaranteed sighting' },
    { name: 'Wood Bison', level: 'danger', chance: '★★★★☆ North section only' },
    { name: 'Elk / Wapiti', level: 'caution', chance: '★★★★★ Very common' },
    { name: 'Moose', level: 'caution', chance: '★★★★☆ Wetland areas' },
    { name: 'Black Bear', level: 'danger', chance: '★★☆☆☆ Occasional' },
    { name: 'Coyote', level: 'caution', chance: '★★★★☆ Very common' },
    { name: 'Beaver', level: 'safe', chance: '★★★★☆ Ponds and lakes' },
    { name: 'Trumpeter Swan', level: 'safe', chance: '★★★★☆ Astotin Lake' },
    { name: 'Common Loon', level: 'safe', chance: '★★★★☆ Lake areas' },
    { name: 'Muskrat', level: 'safe', chance: '★★★★☆ Wetlands' },
    { name: 'White-tailed Deer', level: 'safe', chance: '★★★★★ Everywhere' },
    { name: 'Great Horned Owl', level: 'safe', chance: '★★★☆☆ Dawn and dusk' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'June — August',
      level: 'safe',
      text: 'Ideal for hiking, canoeing on Astotin Lake, and wildlife viewing. Bison calves born in May–June. Mosquitoes can be intense in June — bring strong repellent. Evenings perfect for stargazing.',
      rating: 5,
      note: 'Perfect',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September — October',
      level: 'danger',
      text: 'Absolute best season. Golden aspen forests, elk rut in September (you can hear the bulls bugling!), bison in full winter coats, and spectacular Milky Way on clear nights. No mosquitoes!',
      rating: 5,
      note: 'Best overall!',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'November — March',
      level: 'blue',
      text: "Magical and underrated. Bison in deep snow is one of Canada's most dramatic wildlife sights. Groomed cross-country ski trails, snowshoeing, and the best Northern Lights visibility of the year.",
      rating: 4,
      note: 'Northern Lights',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'April — May',
      level: 'olive',
      text: 'Bison calving season — watch newborn calves in May. Migrating birds arrive in huge numbers in April. Trails can be muddy. Bears active. Aspen leaves emerging — fresh and green.',
      rating: 4,
      note: 'Bison calves!',
    },
  ],

  trailsUrl: 'https://parks.canada.ca/pn-np/ab/elkisland/activ/experiences/randonee-hiking',
  trailsLinkLabel: 'All Trails On Parks Canada',
  trailsNote: {
    title: 'Bison on Trails',
    text: 'Bison roam freely on the trails. Stay at least 100 m away, avoid approaching them along trails, make noise, and never run or try to go around a bison in dense bush. Parks Canada does not rank trails by popularity, and its trail report from November 2026 lists Tawayik Lake, Shirley Lake, Simmons and the Living Waters Boardwalk as closed. Winter trails are not groomed for skiing.',
  },
  trails: [
    {
      "name": "Wood Bison Trail",
      "length": "15.6 km loop",
      "time": "4–5 hours",
      "area": "North Park · Yellowhead Highway",
      "difficulty": "Hard",
      "details": {
        "lead": "Parks Canada says this is the only trail on which you can see wood bison, the larger and rarer subspecies of bison. Boardwalks lead through wide open grassland.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "15.6 km, about 4 to 5 hours, rated difficult."
              },
              {
                "title": "Wood bison",
                "text": "The trail is Parks Canada’s only place to see wood bison."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Now",
                "text": "On October 28, 2026 Parks Canada listed the trail as fair, with slushy sections."
              },
              {
                "title": "Bison on the trail",
                "text": "Stay at least 100 m away (if your thumb covers the bison at arm’s length you are about that far). Avoid approaching bison along trails, since they may charge more readily. Make noise so they know you are there."
              },
              {
                "title": "Shared trails",
                "text": "Hikers, trail runners, mountain bikers, horseback riders and wildlife all use the trails. Keep dogs on a leash and under control."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Access from the Yellowhead Highway."
          },
          {
            "label": "Plan",
            "text": "There is no gas station in the park, cell coverage varies, and roads are not regularly patrolled. Emergency: 911 or Parks Canada Dispatch 1-877-852-3100."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Parks Canada’s fee page does not state the year."
          }
        ],
        "link": {
          "label": "Parks Canada: Elk Island hiking",
          "url": "https://parks.canada.ca/pn-np/ab/elkisland/activ/experiences/randonee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Hayburger Trail",
      "length": "11.6 km loop",
      "time": "3–4 hours",
      "area": "Elk Island Parkway",
      "difficulty": "Easy",
      "details": {
        "lead": "An easy long loop named after a family that homesteaded in the park until the 1930s.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "11.6 km, about 3 to 4 hours, rated easy."
              },
              {
                "title": "History",
                "text": "The name comes from a family that homesteaded in the park until the 1930s."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Quicksand",
                "text": "Stay on the trail, because there are hidden areas of quicksand in some of the large meadows."
              },
              {
                "title": "Winter",
                "text": "Trails are not groomed for skiing, and snowshoers are welcome on any trail. On November 25 to 27, 2026 Parks Canada listed this trail as fair or good with snow-covered sections."
              },
              {
                "title": "Bison on the trail",
                "text": "Stay at least 100 m away (if your thumb covers the bison at arm’s length you are about that far). Avoid approaching bison along trails, since they may charge more readily. Make noise so they know you are there."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Access from the Elk Island Parkway."
          },
          {
            "label": "Plan",
            "text": "There is no gas station in the park, cell coverage varies, and roads are not regularly patrolled. Emergency: 911 or Parks Canada Dispatch 1-877-852-3100."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Parks Canada’s fee page does not state the year."
          }
        ],
        "link": {
          "label": "Parks Canada: Elk Island hiking",
          "url": "https://parks.canada.ca/pn-np/ab/elkisland/activ/experiences/randonee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Amisk Wuche",
      "length": "2.7 km loop",
      "time": "1–1.5 hours",
      "area": "Elk Island Parkway · Wetlands",
      "difficulty": "Moderate",
      "details": {
        "lead": "A floating boardwalk crosses small kettle lakes and beaver ponds. Amisk Wuche is the Cree name for the Beaver Hills.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "2.7 km, about 1 to 1.5 hours, rated moderate."
              },
              {
                "title": "Boardwalks",
                "text": "A series of floating boardwalks takes the trail across small kettle lakes and beaver ponds."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Winter",
                "text": "Trails are not groomed for skiing, and snowshoers are welcome on any trail. On November 25 to 27, 2026 Parks Canada listed this trail as fair or good with snow-covered sections."
              },
              {
                "title": "Bison on the trail",
                "text": "Stay at least 100 m away (if your thumb covers the bison at arm’s length you are about that far). Avoid approaching bison along trails, since they may charge more readily. Make noise so they know you are there."
              },
              {
                "title": "Shared trails",
                "text": "Hikers, trail runners, mountain bikers, horseback riders and wildlife all use the trails. Keep dogs on a leash and under control."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Accessed from the Elk Island Parkway."
          },
          {
            "label": "Plan",
            "text": "There is no gas station in the park, cell coverage varies, and roads are not regularly patrolled. Emergency: 911 or Parks Canada Dispatch 1-877-852-3100."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Parks Canada’s fee page does not state the year."
          }
        ],
        "link": {
          "label": "Parks Canada: Elk Island hiking",
          "url": "https://parks.canada.ca/pn-np/ab/elkisland/activ/experiences/randonee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Lakeview Trail",
      "length": "3.7 km loop",
      "time": "1–2 hours",
      "area": "Astotin Lake",
      "difficulty": "Easy",
      "details": {
        "lead": "An easy loop with a panoramic view of Astotin Lake, starting at the main recreation area.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "3.7 km, about 1 to 2 hours, rated easy."
              },
              {
                "title": "The view",
                "text": "Parks Canada says the trail offers a panoramic view of Astotin Lake."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Winter",
                "text": "Trails are not groomed for skiing, and snowshoers are welcome on any trail. On November 25 to 27, 2026 Parks Canada listed this trail as fair or good with snow-covered sections."
              },
              {
                "title": "Nearby",
                "text": "The Astotin Lake campground and the Astotin Theatre Interpretive Centre are closed for the season."
              },
              {
                "title": "Bison on the trail",
                "text": "Stay at least 100 m away (if your thumb covers the bison at arm’s length you are about that far). Avoid approaching bison along trails, since they may charge more readily. Make noise so they know you are there."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Sandy Beach near the Pavilion, or the North Astotin Lake parking lot."
          },
          {
            "label": "Plan",
            "text": "There is no gas station in the park, cell coverage varies, and roads are not regularly patrolled. Emergency: 911 or Parks Canada Dispatch 1-877-852-3100."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Parks Canada’s fee page does not state the year."
          }
        ],
        "link": {
          "label": "Parks Canada: Elk Island hiking",
          "url": "https://parks.canada.ca/pn-np/ab/elkisland/activ/experiences/randonee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Shoreline Trail",
      "length": "6 km return",
      "time": "2–3 hours",
      "area": "Astotin Lake",
      "difficulty": "Easy",
      "details": {
        "lead": "A paved trail that follows the original road around Astotin Lake.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The walk",
                "text": "3 km one way or 6 km return, about 2 to 3 hours, rated easy and paved."
              },
              {
                "title": "Beaver Bay",
                "text": "Beaver Bay is a picnic area on a peninsula along the trail."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Winter",
                "text": "Trails are not groomed for skiing, and snowshoers are welcome on any trail. On November 25 to 27, 2026 Parks Canada listed this trail as fair or good with snow-covered sections."
              },
              {
                "title": "Bison on the trail",
                "text": "Stay at least 100 m away (if your thumb covers the bison at arm’s length you are about that far). Avoid approaching bison along trails, since they may charge more readily. Make noise so they know you are there."
              },
              {
                "title": "Shared trails",
                "text": "Hikers, trail runners, mountain bikers, horseback riders and wildlife all use the trails. Keep dogs on a leash and under control."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "The golf course parking lot in the Astotin recreation area (east), or along the Administration Road (west)."
          },
          {
            "label": "Plan",
            "text": "There is no gas station in the park, cell coverage varies, and roads are not regularly patrolled. Emergency: 911 or Parks Canada Dispatch 1-877-852-3100."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Parks Canada’s fee page does not state the year."
          }
        ],
        "link": {
          "label": "Parks Canada: Elk Island hiking",
          "url": "https://parks.canada.ca/pn-np/ab/elkisland/activ/experiences/randonee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Moss Lake Trail",
      "length": "4.8 / 12.6 km loops",
      "time": "1.5–4.5 hours",
      "area": "Elk Island Parkway",
      "difficulty": "Moderate",
      "details": {
        "lead": "Two loops through sandy-soil forest with many small rolling hills: a shorter moderate loop and a longer difficult one.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Short loop",
                "text": "4.8 km, about 1.5 to 2.5 hours, rated moderate."
              },
              {
                "title": "Long loop",
                "text": "12.6 km, about 3.5 to 4.5 hours, rated difficult."
              },
              {
                "title": "The land",
                "text": "Parks Canada says sandy soil changes the vegetation along the trail, and the rolling hills make it a challenging ski trail."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Now",
                "text": "On November 27, 2026 Parks Canada listed it as fair, snow covered with wet and muddy sections."
              },
              {
                "title": "Bison on the trail",
                "text": "Stay at least 100 m away (if your thumb covers the bison at arm’s length you are about that far). Avoid approaching bison along trails, since they may charge more readily. Make noise so they know you are there."
              },
              {
                "title": "Shared trails",
                "text": "Hikers, trail runners, mountain bikers, horseback riders and wildlife all use the trails. Keep dogs on a leash and under control."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Accessible from the Elk Island Parkway."
          },
          {
            "label": "Plan",
            "text": "There is no gas station in the park, cell coverage varies, and roads are not regularly patrolled. Emergency: 911 or Parks Canada Dispatch 1-877-852-3100."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Parks Canada’s fee page does not state the year."
          }
        ],
        "link": {
          "label": "Parks Canada: Elk Island hiking",
          "url": "https://parks.canada.ca/pn-np/ab/elkisland/activ/experiences/randonee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Tawayik Lake Trail",
      "status": {
        "label": "Closed",
        "level": "closed"
      },
      "length": "15.1 km loop",
      "time": "4–5 hours",
      "area": "Tawayik Lake parking lot",
      "difficulty": "Hard",
      "details": {
        "lead": "Tawayik is the Cree word for halfway. This difficult loop is closed right now.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "15.1 km, about 4 to 5 hours, rated difficult."
              },
              {
                "title": "A bench",
                "text": "Near the trailhead is a bench commemorating the visit of Pope John Paul II in 1984."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed",
                "text": "From November 24, 2026 Parks Canada closed Tawayik Lake Road, the day-use area, the Tawayik Lake Trail and the Shirley Lake Trail for visitor safety in winter. Its trail report lists dangerous snow conditions. No end date is given."
              },
              {
                "title": "Dogs",
                "text": "No dogs are allowed on the southern leg of the Tawayik Lake Trail."
              },
              {
                "title": "Bison on the trail",
                "text": "Stay at least 100 m away (if your thumb covers the bison at arm’s length you are about that far). Avoid approaching bison along trails, since they may charge more readily. Make noise so they know you are there."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Tawayik Lake parking lot."
          },
          {
            "label": "Plan",
            "text": "There is no gas station in the park, cell coverage varies, and roads are not regularly patrolled. Emergency: 911 or Parks Canada Dispatch 1-877-852-3100."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Parks Canada’s fee page does not state the year."
          }
        ],
        "link": {
          "label": "Parks Canada: trail conditions",
          "url": "https://parks.canada.ca/pn-np/ab/elkisland/activ/experiences/randonee-hiking/etat-sentiers-trail-conditions"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Shirley Lake Trail",
      "status": {
        "label": "Closed",
        "level": "closed"
      },
      "length": "11.6 km loop",
      "time": "3–4 hours",
      "area": "Tawayik Trail parking lot",
      "difficulty": "Moderate",
      "details": {
        "lead": "Numerous shallow lakes and ponds along the trail make it ideal for watching nesting waterfowl.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "11.6 km, about 3 to 4 hours, rated moderate."
              },
              {
                "title": "Birds",
                "text": "The ponds are a good place for nesting waterfowl."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed",
                "text": "The trail is inside the November 24, 2026 Tawayik closure. On November 30, 2026 Parks Canada’s trail report also listed it as closed because of high water levels. No end date is given."
              },
              {
                "title": "Bison on the trail",
                "text": "Stay at least 100 m away (if your thumb covers the bison at arm’s length you are about that far). Avoid approaching bison along trails, since they may charge more readily. Make noise so they know you are there."
              },
              {
                "title": "Shared trails",
                "text": "Hikers, trail runners, mountain bikers, horseback riders and wildlife all use the trails. Keep dogs on a leash and under control."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Accessible from the Tawayik Trail parking lot."
          },
          {
            "label": "Plan",
            "text": "There is no gas station in the park, cell coverage varies, and roads are not regularly patrolled. Emergency: 911 or Parks Canada Dispatch 1-877-852-3100."
          },
          {
            "label": "Park pass",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. Parks Canada’s fee page does not state the year."
          }
        ],
        "link": {
          "label": "Parks Canada: trail conditions",
          "url": "https://parks.canada.ca/pn-np/ab/elkisland/activ/experiences/randonee-hiking/etat-sentiers-trail-conditions"
        },
        "checked": "December 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '🚗',
      title: 'By Car — Best Option',
      text: 'Take Yellowhead Highway (Hwy 16) east from Edmonton for 45 km. Turn right onto Range Road 210. The south park entrance is clearly signed. Takes about 45 minutes from downtown Edmonton. A car is essential — no public transit.',
      time: '45 min from Downtown Edmonton',
    },
    {
      icon: '🚌',
      title: 'Tours from Edmonton',
      text: "Several Edmonton tour operators offer guided day trips to Elk Island with knowledgeable naturalist guides. A great option if you don't have a car — guides know the best spots to find bison and other wildlife.",
      time: 'No public transit — guided tour or rental car',
    },
    {
      icon: '✈️',
      title: 'Flying to Edmonton',
      text: 'Fly into Edmonton International Airport (YEG). Rent a car at the airport and drive east on Hwy 16 — Elk Island is only 60 km from the airport. The perfect add-on to an Edmonton city trip.',
      time: '60 km from YEG · 50 min drive',
    },
  ],
  entryPass: {
    title: 'Parks Canada Discovery Pass',
    text: 'A day pass or annual Discovery Pass covers entry to Elk Island year-round.',
    buyText: 'Buy online before you go to skip the gate lineup.',
    url: 'https://reservation.pc.gc.ca',
  },

  stay: [
    {
      icon: '🏕️',
      title: 'Astotin Lake Campground',
      text: 'The only campground inside the park — sites right on the lake, with washrooms and firepits. Book well ahead for summer weekends.',
      links: [
        { label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' },
      ],
    },
    {
      icon: '🏨',
      title: 'Sherwood Park',
      text: 'The closest town with hotels, 25 minutes from the park — a practical base if camping isn’t your thing.',
      links: [
        { label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Sherwood+Park+AB', level: 'blue' },
      ],
    },
    {
      icon: '🏙️',
      title: 'Edmonton',
      text: '45 minutes from the park with the widest range of hotels — easy to combine with a city trip.',
      links: [
        { label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Edmonton', level: 'blue' },
        { label: 'Expedia', url: 'https://www.expedia.ca/Edmonton-Hotels.d178294.Travel-Guide-Hotels', level: 'gold' },
      ],
    },
  ],

  practical: [
    { icon: '📞', title: 'Emergency', lines: ['911', 'Park Wardens · 780-992-2950', '24/7'] },
    { icon: '🦬', title: 'Bison Safety', text: 'Stay 100m away at all times. Never approach, feed, or block their path.' },
    { icon: '🎫', title: 'Parks Pass', text: 'Discovery Pass or day pass required. Buy online at reservation.pc.gc.ca.' },
    { icon: '🦟', title: 'Mosquitoes', text: 'Intense in June — bring strong repellent and cover up at dawn/dusk.' },
    { icon: '🌌', title: 'Dark Sky Preserve', text: 'No artificial lighting after dark — one of Alberta’s best stargazing spots.' },
    { icon: '🚌', title: 'No Public Transit', text: 'A car or guided tour is required — there is no bus service to the park.' },
    { icon: '🥶', title: 'Winter Driving', text: 'Loop roads are plowed but can be icy — winter tires recommended Nov–Mar.' },
    { icon: '📶', title: 'Cell Service', text: 'Spotty inside the park. Download maps and trail info before you arrive.' },
  ],

  gallery: [
    `${BASE}/Elk.jpg`,
    '/ab/parks/elk-island-gallery-2.jpg',
    '/ab/parks/Elk Island National Park.png',
  ],
};

export default ELK_ISLAND;
