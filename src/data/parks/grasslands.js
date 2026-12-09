// Grasslands National Park — данные страницы /park/grasslands
//
// Фото: снимок пользователя (/sk/parks/grasslands.jpg) — луговые собачки
// у норы в сухой прерии; точное место не подтверждено.
// Галереи нет.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, Grasslands (главная): юг Саскачевана; окаменелости
//   динозавров, граница массового вымирания, очаги, кольца типи,
//   загонные линии для бизонов, остатки погребов; тропа 70 Mile Butte и
//   Ecotour Scenic Drive (West Block); кемпинг Rock Creek (East Block),
//   oTENTik; открыт круглый год, часть услуг только летом; запрет костров
//   (на момент проверки); дроны запрещены; PO Box 150, Val Marie SK
//   S0N 2T0; Visitor Centre 1-877-345-2257; Rock Creek 1-306-750-0937;
//   infopnprairies-grasslandsnpinfo@pc.gc.ca; ЧП 1-877-852-3100.
// - Parks Canada, Hiking: Badlands Parkway (East Block) — 11 км по краю
//   бэдлендов; можно ходить без троп по бэккантри.
// - Parks Canada, Safety: дикая прерия, мало услуг; опасности — бизоны,
//   гремучие змеи, степные пожары, грозы; вся поверхностная вода солёная
//   и непригодна для питья — свою воду везти; правило: если животное
//   сдвинулось из-за вас — вы слишком близко; признаки агрессии бизона —
//   трясёт головой, короткие броски, громко фыркает.
// - Wikipedia: основан в 1981; 907 км² (на общей карточке 731 → взяли 907,
//   как в sk.js); два участка — West Block (~1 ч к югу от Swift Current,
//   центр в Val Marie) и East Block (~1 ч к югу от Assiniboia); долина
//   Frenchman River; смешанная и низкотравная прерия; бизоны, вилорогая
//   антилопа, шалфейный тетерев, кроличий сыч, лисица-корсак, черноногий
//   хорёк, гремучая змея; единственные в Канаде колонии чернохвостых
//   луговых собачек; бизоны возвращены в 2006 из Elk Island — с 71 до 300+
//   к 2015; dark-sky preserve с 2 окт. 2009; 1874 — первые в Западной
//   Канаде останки динозавров (Killdeer Badlands); 1877 — Сидящий Бык и
//   ~5000 сиу укрылись здесь после Литтл-Бигхорна; Frenchman Valley
//   Campground — типи, бэккантри; Valley of 1000 Devils в East Block.
// - Komoot / статьи (сторонние) — длины троп со знаком "~": 70 Mile Butte
//   ~4.2 км, Two Trees ~3.9 км, Valley of 1000 Devils ~11-12 км (источники
//   расходятся).
// - НЕ использовано: точная дистанция до бизонов в метрах (не найдена),
//   «самое тёмное небо в Канаде».

const IMAGE = '/sk/parks/grasslands.jpg';

export const GRASSLANDS = {
  slug: 'grasslands',
  name: 'Grasslands National Park',
  shortName: 'Grasslands',
  province: 'Saskatchewan',
  tag: 'Wild Prairie & Dark Skies · Est. 1981',
  heroImage: IMAGE,
  heroCaption: 'Grasslands National Park · SK',
  description:
    'One of the last wild stretches of native prairie in Canada. Watch bison and prairie dogs, walk the badlands where Western Canada’s first dinosaur bones were found, and sleep under the stars of a dark-sky preserve.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1981' },
    { label: 'Area', value: '907 km²' },
    { label: 'Rating', value: '4.5 ★' },
    { label: 'Dark Sky', value: 'Since 2009' },
    { label: 'Bison', value: 'Back Since 2006' },
    { label: 'Two Blocks', value: 'West & East' },
  ],

  badges: ['Bison', 'Prairie Dogs', 'Dark-Sky Preserve'],

  bestSeasons: [
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 4 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 5 },
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 4 },
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 2 },
  ],

  spotlight: {
    tag: 'Living Prairie',
    emoji: '🦬',
    title: 'The Prairie As It Used To Be',
    text: 'Grasslands protects mixed-grass and shortgrass prairie along the Montana border — a landscape that has almost vanished elsewhere. Plains bison returned in 2006, the only black-tailed prairie dog colonies in Canada live here, and black-footed ferrets have been brought back after 70 years. History runs deep too: tipi rings, bison drive lanes, and the Killdeer Badlands, where the first dinosaur remains in Western Canada were found in 1874.',
    stats: [
      { value: '2006', label: 'Bison reintroduced', level: 'gold' },
      { value: '300+', label: 'Bison by 2015', level: 'danger' },
      { value: '1874', label: 'First dinosaur find in W. Canada', level: 'olive' },
      { value: '2009', label: 'Dark-sky preserve', level: 'purple' },
    ],
  },

  attractions: [
    {
      name: 'Prairie Dog Towns',
      icon: '🐿️',
      tag: 'Only In Canada',
      tagLevel: 'gold',
      meta: 'About 25 colonies in and around the West Block · Top Dogtown Trail · Pets not allowed',
      details: {
        "lead": "Parks Canada says Grasslands and the neighbouring land are the only place in Canada where black-tailed prairie dogs live in the wild. There are some 25 colonies in and around the park.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Top Dogtown Trail",
                "text": "A 750 m hard-surfaced loop of about 20 minutes, easy, from Ecotour pull-off #2."
              },
              {
                "title": "Telescopes",
                "text": "Viewing telescopes stand at Stop 2 and Stop 7 on the Ecotour road."
              },
              {
                "title": "Burrowing owls",
                "text": "Look for endangered burrowing owls at dawn and dusk from the Ecotour road within the towns."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Go early",
                "text": "Prairie dogs are active by day and forage in the first two hours after sunrise."
              },
              {
                "title": "No pets",
                "text": "All prairie dog towns are closed to household pets, in an order from May 20, 2026 that lasts until further notice. Dogs elsewhere must be on a leash."
              },
              {
                "title": "Owl rules",
                "text": "Stay on designated roads and trails, keep at least 100 m from burrowing owls and limit viewing to 15 minutes per colony."
              },
              {
                "title": "Plague risk",
                "text": "Fleas on prairie dog colonies could spread sylvatic plague, which was first recorded in the park in 2010."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Colonies",
            "text": "Colonies range from 0.55 to 171.56 hectares. Parks Canada roughly estimates 17,000 to 23,000 animals, after a decline between 2007 and 2013. The first colony was found six miles north of Val Marie in 1927."
          },
          {
            "label": "Wording",
            "text": "The wildlife index says “the only remaining black-tailed prairie dog colonies in Canada”, and the species page says the only place in Canada where they live in the wild."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here name no individual colonies, give no viewing distance for prairie dogs and no no-feeding rule specific to them. Whether they are visible in winter is not stated."
          },
          {
            "label": "Winter",
            "text": "The park is open year-round, but the Visitor Centre in Val Marie and the Rock Creek reception are closed from mid-October to April 30, and front-country camping is closed. The Frenchman Valley and Rock Creek day-use areas stay open."
          },
          {
            "label": "Fire ban",
            "text": "A fire ban has been in effect since July 30, 2026 across both blocks until further notice. It bans all open fires, with narrow exceptions for propane fire pits, stoves and lanterns at designated campsites and cooking shelters."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $7.25, senior $6.25, family or group $15.00, youth 17 and under free. During the winter closure you can pay by phone or at self-serve kiosks at 70 Mile Butte, the Ecotour North Entrance, the Frenchman Valley Coulee Centre and Rock Creek. The fee page is dated June 2025 and does not label its prices by year."
          },
          {
            "label": "Contact",
            "text": "Visitor Centre in Val Marie 1-877-345-2257 (winter questions Monday to Friday), Rock Creek Campground Reception 1-306-750-0937, infopnprairies-grasslandsnpinfo@pc.gc.ca. P.O. Box 150, Val Marie SK S0N 2T0."
          },
          {
            "label": "Emergency",
            "text": "Call 911 (cell coverage is limited) or Parks Canada Dispatch at 1-877-852-3100. West Block RCMP in Ponteix 306-625-6400; East Block RCMP in Assiniboia 306-642-7110."
          }
        ],
        "link": {
          "label": "Parks Canada: black-tailed prairie dog",
          "url": "https://parks.canada.ca/pn-np/sk/grasslands/nature/faune-wildlife/Chien_de_prairie-prairie_dog"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Ecotour Scenic Drive',
      icon: '🚗',
      tag: 'West Block',
      tagLevel: 'blue',
      meta: '20 km self-guided drive through the Frenchman River Valley · 1–3 hours · Fuel up first',
      details: {
        "lead": "The Ecotour is a 20 km self-guided driving tour through the Frenchman River Valley in the West Block. Parks Canada gives 1 to 3 hours, and says it usually takes about 2.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Numbered pull-offs",
                "text": "Information panels line the road. Trailheads sit at pull-off #2 (Top Dogtown), #3 (Timbergulch) and #6 (Larson)."
              },
              {
                "title": "Wildlife on the way",
                "text": "Prairie dog colonies and bison country border the road, with telescopes at Stop 2 and Stop 7."
              },
              {
                "title": "Day-use areas",
                "text": "Picnic day-use areas lie along the route."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "80 km round trip",
                "text": "The drive is about 80 km round trip to Val Marie, so fill the tank first. Parks Canada says services are limited."
              },
              {
                "title": "Roads when wet",
                "text": "Roads in the park can become impassable when wet."
              },
              {
                "title": "Stay on the road",
                "text": "Vehicles must stay on public roads and designated pull-offs."
              },
              {
                "title": "Bison: 100 m",
                "text": "Keep at least 100 m from bison, also when hiking, cycling or with pets. In a vehicle, stay inside, drive slowly and do not honk."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Brochure",
            "text": "Pick up the self-guided brochure from the Visitor Centre, which is closed until April 30. Fees can be paid at the Ecotour North Entrance kiosk."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no road surface, no season dates for the drive, no RV or trailer advice and no road-closure notice. Cell service in the park is limited."
          },
          {
            "label": "Snakes",
            "text": "Prairie rattlesnakes live here. Parks Canada recommends sturdy ankle-high footwear and snake gaiters, and insect repellent with DEET."
          },
          {
            "title": "Bring water",
            "text": "Parks Canada says to bring at least 4 litres per person per day, because surface water is too salty to drink."
          },
          {
            "label": "Fire ban",
            "text": "A fire ban has been in effect since July 30, 2026 across both blocks until further notice. It bans all open fires, with narrow exceptions for propane fire pits, stoves and lanterns at designated campsites and cooking shelters."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $7.25, senior $6.25, family or group $15.00, youth 17 and under free. During the winter closure you can pay by phone or at self-serve kiosks at 70 Mile Butte, the Ecotour North Entrance, the Frenchman Valley Coulee Centre and Rock Creek. The fee page is dated June 2025 and does not label its prices by year."
          },
          {
            "label": "Contact",
            "text": "Visitor Centre in Val Marie 1-877-345-2257 (winter questions Monday to Friday), Rock Creek Campground Reception 1-306-750-0937, infopnprairies-grasslandsnpinfo@pc.gc.ca. P.O. Box 150, Val Marie SK S0N 2T0."
          },
          {
            "label": "Emergency",
            "text": "Call 911 (cell coverage is limited) or Parks Canada Dispatch at 1-877-852-3100. West Block RCMP in Ponteix 306-625-6400; East Block RCMP in Assiniboia 306-642-7110."
          }
        ],
        "link": {
          "label": "Parks Canada: Ecotour Scenic Drive",
          "url": "https://parks.canada.ca/pn-np/sk/grasslands/activ/experiences/ecocircuit-ecotour"
        },
        "checked": "December 2026"
      },
    },
    {
      name: '70 Mile Butte',
      icon: '⛰️',
      tag: 'Sunset Hike',
      tagLevel: 'danger',
      meta: '2 km loop · 1–2 hours · Difficult · Switchbacks with views of the Frenchman River Valley',
      details: {
        "lead": "Parks Canada rates 70 Mile Butte difficult: a well-graded 2 km loop with short steep sections and switchbacks, and breath-taking views of the Frenchman River Valley.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Valley views",
                "text": "Breath-taking views of the Frenchman River Valley."
              },
              {
                "title": "Interpretive panels",
                "text": "Panels along the way explain the landscape."
              },
              {
                "title": "Longer trails",
                "text": "The Bearpaw Sea Trail (10 km one way, difficult) branches from it."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Mud after rain",
                "text": "The trail becomes quite muddy after rain, so let it dry before using it."
              },
              {
                "title": "Stay on the trail",
                "text": "The December 3, 2026 conditions note says to stay on designated trails and viewpoints."
              },
              {
                "title": "Bring water",
                "text": "Parks Canada says to bring at least 4 litres per person per day, because surface water is too salty to drink."
              },
              {
                "title": "Bison: 100 m",
                "text": "Keep at least 100 m from bison, also when hiking, cycling or with pets. In a vehicle, stay inside, drive slowly and do not honk."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "The trail branches from the Eagle Butte Trail, which starts from a gate at the parking area. A self-serve fee kiosk is at 70 Mile Butte."
          },
          {
            "label": "Conflict",
            "text": "Parks Canada gives 2 km on both its trail page and hiking list. The “about 4.2 km” on this site came from a third-party source and was not confirmed."
          },
          {
            "label": "Not found",
            "text": "The page gives no elevation gain and no safe-distance guidance for this trail beyond the general rules."
          },
          {
            "label": "Winter",
            "text": "The park is open year-round, but the Visitor Centre in Val Marie and the Rock Creek reception are closed from mid-October to April 30, and front-country camping is closed. The Frenchman Valley and Rock Creek day-use areas stay open."
          },
          {
            "label": "Fire ban",
            "text": "A fire ban has been in effect since July 30, 2026 across both blocks until further notice. It bans all open fires, with narrow exceptions for propane fire pits, stoves and lanterns at designated campsites and cooking shelters."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $7.25, senior $6.25, family or group $15.00, youth 17 and under free. During the winter closure you can pay by phone or at self-serve kiosks at 70 Mile Butte, the Ecotour North Entrance, the Frenchman Valley Coulee Centre and Rock Creek. The fee page is dated June 2025 and does not label its prices by year."
          },
          {
            "label": "Contact",
            "text": "Visitor Centre in Val Marie 1-877-345-2257 (winter questions Monday to Friday), Rock Creek Campground Reception 1-306-750-0937, infopnprairies-grasslandsnpinfo@pc.gc.ca. P.O. Box 150, Val Marie SK S0N 2T0."
          },
          {
            "label": "Emergency",
            "text": "Call 911 (cell coverage is limited) or Parks Canada Dispatch at 1-877-852-3100. West Block RCMP in Ponteix 306-625-6400; East Block RCMP in Assiniboia 306-642-7110."
          }
        ],
        "link": {
          "label": "Parks Canada: 70 Mile Butte Trail",
          "url": "https://parks.canada.ca/pn-np/sk/grasslands/activ/experiences/randonee-hiking/70_mile"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Badlands Parkway',
      icon: '🏜️',
      tag: 'East Block',
      tagLevel: 'olive',
      meta: '11 km single-lane paved road · 20 pull-offs · Open May 1 to October 31',
      status: {label:'Closed to vehicles',level:'closed',until:'2027-05-01'},
      details: {
        "lead": "The Badlands Parkway in the East Block is an 11 km single-lane paved road designed for two-way traffic, with 20 pull-offs and six viewpoints over the badlands.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Six viewpoints",
                "text": "Twenty pull-offs and six unique viewpoints look out over the badlands."
              },
              {
                "title": "Dawn and dusk wildlife",
                "text": "Watch for wildlife at dawn and dusk. Snakes and lizards may bask on the road."
              },
              {
                "title": "Camp nearby",
                "text": "The parkway is for daytime visits only. Camp at Rock Creek Campground or in the backcountry."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Trailers",
                "text": "Park trailers at the designated trailer parking before driving the parkway."
              },
              {
                "title": "Stay on the road",
                "text": "Staying on the road avoids getting stuck or starting a wildfire from hot exhaust."
              },
              {
                "title": "Weather",
                "text": "Be prepared for strong wind and rain, and travel at the speed limit or less."
              },
              {
                "title": "Washrooms",
                "text": "Washrooms are at Rock Creek, nearby."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Winter",
            "text": "The parkway is closed to vehicles from November 1, but stays open to foot traffic. It is not snow-cleared. The badge date uses the May 1 opening of 2026 as an estimate for 2027."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no speed limit figure, no fuel details and no cell-coverage information for the parkway."
          },
          {
            "title": "Bring water",
            "text": "Parks Canada says to bring at least 4 litres per person per day, because surface water is too salty to drink."
          },
          {
            "label": "Fire ban",
            "text": "A fire ban has been in effect since July 30, 2026 across both blocks until further notice. It bans all open fires, with narrow exceptions for propane fire pits, stoves and lanterns at designated campsites and cooking shelters."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $7.25, senior $6.25, family or group $15.00, youth 17 and under free. During the winter closure you can pay by phone or at self-serve kiosks at 70 Mile Butte, the Ecotour North Entrance, the Frenchman Valley Coulee Centre and Rock Creek. The fee page is dated June 2025 and does not label its prices by year."
          },
          {
            "label": "Contact",
            "text": "Visitor Centre in Val Marie 1-877-345-2257 (winter questions Monday to Friday), Rock Creek Campground Reception 1-306-750-0937, infopnprairies-grasslandsnpinfo@pc.gc.ca. P.O. Box 150, Val Marie SK S0N 2T0."
          },
          {
            "label": "Emergency",
            "text": "Call 911 (cell coverage is limited) or Parks Canada Dispatch at 1-877-852-3100. West Block RCMP in Ponteix 306-625-6400; East Block RCMP in Assiniboia 306-642-7110."
          }
        ],
        "link": {
          "label": "Parks Canada: Badlands Parkway",
          "url": "https://parks.canada.ca/pn-np/sk/grasslands/activ/experiences/badlands"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Dark-Sky Preserve',
      icon: '🌌',
      tag: 'Stargazing',
      tagLevel: 'purple',
      meta: 'Parks Canada Dark Sky Preserve · Frenchman Valley Campground · Beyond the Big Dipper program',
      status: {label:'Campgrounds closed',level:'caution',until:'2027-05-01'},
      details: {
        "lead": "Parks Canada says the park received the designation of a Dark Sky Preserve and calls it one of the largest and darkest in Canada, and one of the best places to observe deep sky objects.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Frenchman Valley",
                "text": "The astronomy page names the Frenchman Valley Campground as a night-viewing location in the preserve."
              },
              {
                "title": "Beyond the Big Dipper",
                "text": "A program where experienced astronomers set up their telescopes. Parks Canada lists no dates."
              },
              {
                "title": "Open sky",
                "text": "Parks Canada calls the preserve one of the best places to observe deep sky objects."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Camping closed in winter",
                "text": "Front-country camping is closed. The Frenchman Valley Day Use Area (Coulee Centre, vault toilet) stays open."
              },
              {
                "title": "2027 reservations",
                "text": "The 2027 reservation launch is Friday, January 29 at 8 a.m. CT, at reservation.pc.gc.ca or 1-877-737-3783."
              },
              {
                "title": "Prairie fire",
                "text": "If you see smoke, report it to 911 immediately."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no designation year (this site shows 2009), do not name the Royal Astronomical Society of Canada, and list no dates for dark-sky events. The events calendar was not read."
          },
          {
            "label": "Winter",
            "text": "The park is open year-round, but the Visitor Centre in Val Marie and the Rock Creek reception are closed from mid-October to April 30, and front-country camping is closed. The Frenchman Valley and Rock Creek day-use areas stay open."
          },
          {
            "label": "Fire ban",
            "text": "A fire ban has been in effect since July 30, 2026 across both blocks until further notice. It bans all open fires, with narrow exceptions for propane fire pits, stoves and lanterns at designated campsites and cooking shelters."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $7.25, senior $6.25, family or group $15.00, youth 17 and under free. During the winter closure you can pay by phone or at self-serve kiosks at 70 Mile Butte, the Ecotour North Entrance, the Frenchman Valley Coulee Centre and Rock Creek. The fee page is dated June 2025 and does not label its prices by year."
          },
          {
            "label": "Contact",
            "text": "Visitor Centre in Val Marie 1-877-345-2257 (winter questions Monday to Friday), Rock Creek Campground Reception 1-306-750-0937, infopnprairies-grasslandsnpinfo@pc.gc.ca. P.O. Box 150, Val Marie SK S0N 2T0."
          },
          {
            "label": "Emergency",
            "text": "Call 911 (cell coverage is limited) or Parks Canada Dispatch at 1-877-852-3100. West Block RCMP in Ponteix 306-625-6400; East Block RCMP in Assiniboia 306-642-7110."
          }
        ],
        "link": {
          "label": "Parks Canada: astronomy",
          "url": "https://parks.canada.ca/pn-np/sk/grasslands/activ/experiences/astronomie-astronomy"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Tipi Rings & Fossils',
      icon: '🦕',
      tag: 'Deep History',
      tagLevel: 'safe',
      meta: 'Over 20,000 tipi rings · Bison drive lanes · Fossil Fever dig program',
      details: {
        "lead": "Parks Canada lists dinosaur fossils, the mass extinction boundary, hearth sites, tipi rings, bison drive lanes and cellar depressions set among the living prairie. It calls the park one of the largest concentrations of undisturbed precontact cultural resources in Canada.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Over 20,000 tipi rings",
                "text": "Parks Canada says more than 20,000 tipi rings have been found in the park."
              },
              {
                "title": "Long Indigenous history",
                "text": "Habitation dates back 10,000 years. The A’aninin, Nakoda, Nehiyawak, Niitsitapi, Dakota and Lakota are named, and Métis presence is shown in the Pinto Horse Buttes."
              },
              {
                "title": "Sitting Bull",
                "text": "After the Battle of Little Big Horn, Sitting Bull and 4,000 Lakota Sioux sought sanctuary here."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Fossil Fever",
                "text": "A five-day event where small groups join paleontologists from the Royal Saskatchewan Museum on a day’s dig. Parks Canada lists no dates."
              },
              {
                "title": "Guided programs",
                "text": "Guided hikes with interpreters cover paleontology and history. Programs are delivered in English."
              },
              {
                "title": "Look, don’t touch",
                "text": "Parks Canada’s pages read here state no rule on touching or removing fossils or artifacts, so leave everything where you find it."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no explanation of the mass extinction boundary, no cellar locations, no Killdeer Badlands fossil history (the 1874 dinosaur find is not stated) and no site directions."
          },
          {
            "label": "History",
            "text": "A 1965 study picked the Killdeer Badlands and Frenchman River area as most suitable. An agreement was signed on June 19, 1981, and the park was proclaimed on February 19, 2001."
          },
          {
            "label": "Winter",
            "text": "The park is open year-round, but the Visitor Centre in Val Marie and the Rock Creek reception are closed from mid-October to April 30, and front-country camping is closed. The Frenchman Valley and Rock Creek day-use areas stay open."
          },
          {
            "label": "Fire ban",
            "text": "A fire ban has been in effect since July 30, 2026 across both blocks until further notice. It bans all open fires, with narrow exceptions for propane fire pits, stoves and lanterns at designated campsites and cooking shelters."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $7.25, senior $6.25, family or group $15.00, youth 17 and under free. During the winter closure you can pay by phone or at self-serve kiosks at 70 Mile Butte, the Ecotour North Entrance, the Frenchman Valley Coulee Centre and Rock Creek. The fee page is dated June 2025 and does not label its prices by year."
          },
          {
            "label": "Contact",
            "text": "Visitor Centre in Val Marie 1-877-345-2257 (winter questions Monday to Friday), Rock Creek Campground Reception 1-306-750-0937, infopnprairies-grasslandsnpinfo@pc.gc.ca. P.O. Box 150, Val Marie SK S0N 2T0."
          },
          {
            "label": "Emergency",
            "text": "Call 911 (cell coverage is limited) or Parks Canada Dispatch at 1-877-852-3100. West Block RCMP in Ponteix 306-625-6400; East Block RCMP in Assiniboia 306-642-7110."
          }
        ],
        "link": {
          "label": "Parks Canada: culture and history",
          "url": "https://parks.canada.ca/pn-np/sk/grasslands/culture"
        },
        "checked": "December 2026"
      },
    },
  ],

  wildlifeWarning:
    'Bison are wild and unpredictable. If an animal moves because of you, you are too close. Watch for warning signs — head shaking, short charges, loud snorting — and back away. Prairie rattlesnakes live here: watch your step, and wear long pants or snake gaiters.',
  wildlife: [
    { name: 'Plains Bison', level: 'danger', chance: '★★★★☆ West Block' },
    { name: 'Prairie Dog', level: 'safe', chance: '★★★★★ Colonies' },
    { name: 'Pronghorn', level: 'safe', chance: '★★★☆☆ Open prairie' },
    { name: 'Prairie Rattlesnake', level: 'danger', chance: '★★☆☆☆ Watch your step' },
    { name: 'Burrowing Owl', level: 'safe', chance: '★☆☆☆☆ Rare, at risk' },
  ],

  seasons: [
    {
      icon: '🌸',
      name: 'Spring',
      months: 'April — June',
      level: 'olive',
      text: 'Green prairie and wildflowers. Weather can change fast — storms roll in over the open plains.',
      rating: 4,
      note: 'Green prairie',
    },
    {
      icon: '☀️',
      name: 'Summer',
      months: 'July — August',
      level: 'safe',
      text: 'Hot and dry with little shade. Hike early or late, carry lots of water, and check for fire bans.',
      rating: 4,
      note: 'Hot & dry',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September — October',
      level: 'danger',
      text: 'Golden grass, cooler hiking weather, and long, dark nights for stargazing.',
      rating: 5,
      note: 'Best hiking',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'November — March',
      level: 'caution',
      text: 'The park is open year-round, but services are limited. Know your options before exploring the snowy prairie.',
      rating: 2,
      note: 'Limited services',
    },
  ],

  trailsNote: {
    title: 'Bring All Your Water',
    text: 'Parks Canada does not rank its trails by popularity, so this list starts with the short West Block walks, then the longer prairie, coulee and badlands routes. Surface water is too salty to drink, so carry at least 4 litres per person per day. Keep 100 m from bison, listen for rattlesnakes and check trail and road conditions with park staff. Shorter trails not listed here: Riverwalk (3 km), Larson (1.5 km), Rock Creek (1 km), Creek to Peak (1.5 km). Longer ones: Broken Hills (11 km), Bearpaw Sea (10 km), and the very difficult Otter Basin Route (15 km).',
  },

  trailsUrl: 'https://www.parks.canada.ca/pn-np/sk/grasslands/activ/experiences/randonee-hiking',
  trailsLinkLabel: 'Hiking On Parks Canada',
  trails: [
    {
      "name": "Eagle Butte Trail",
      "length": "2 km loop",
      "time": "1 hour",
      "area": "West Block",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "A well-graded, surfaced trail that climbs gently around Eagle Butte, suitable for all levels. Parks Canada recommends it for wildflowers and soaring birds of prey.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Wildflowers",
                "text": "May to early July is peak season for flower blooms."
              },
              {
                "title": "Birds of prey",
                "text": "A good place to watch soaring raptors."
              },
              {
                "title": "Interpretive panels",
                "text": "Panels describe prairie vegetation, human history and the geology."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Trailhead",
                "text": "A gate at the parking area. The 70 Mile Butte Trail branches from this trail."
              },
              {
                "title": "Bison: 100 m",
                "text": "Keep at least 100 m from bison, the length of a football field. Take extra care in May and June when cows guard newborn calves, and in July and August during breeding season."
              },
              {
                "title": "Rattlesnakes",
                "text": "Do not wear headphones so you can hear a rattle. Wear ankle-covering boots and long, loose pants."
              },
              {
                "title": "Bring water",
                "text": "Bring at least 4 litres per person per day. Surface water is too salty to drink. Potable water is at the Frenchman Valley and Rock Creek campgrounds."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "The trail page gives no directions to the parking area, no season or closure details, and no bike rules. The page was last modified in September 2023."
          },
          {
            "label": "Conditions",
            "text": "The trail conditions page (comment dated December 3, 2026) lists variable winter conditions and says to stay on designated trails and viewpoints. It shows no trail closures. A fire ban has been in effect since July 30, 2026 until further notice."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $7.25, senior $6.25, family or group $15.00, youth 17 and under free. The fee page is dated June 2025 and does not label its prices by year."
          },
          {
            "label": "Contact",
            "text": "Visitor Centre in Val Marie 1-877-345-2257, Rock Creek Campground Reception 1-306-750-0937, infopnprairies-grasslandsnpinfo@pc.gc.ca."
          },
          {
            "label": "Emergency",
            "text": "Call 911 (cell coverage is limited) or Parks Canada Dispatch at 1-877-852-3100. If you see smoke, report it to 911 immediately."
          }
        ],
        "link": {
          "label": "Parks Canada: Eagle Butte Trail",
          "url": "https://parks.canada.ca/pn-np/sk/grasslands/activ/experiences/randonee-hiking/eagle"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "70 Mile Butte Trail",
      "length": "2 km loop",
      "time": "1–2 hours",
      "area": "West Block",
      "difficulty": "Difficult",
      "level": "danger",
      "details": {
        "lead": "Breath-taking views of the Frenchman River Valley for a smaller time commitment. Well-graded with short, steep sections and switchbacks: challenging but worth the effort.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Valley views",
                "text": "Views over the Frenchman River Valley."
              },
              {
                "title": "Longer trails",
                "text": "The 10 km Bearpaw Sea Trail branches from it."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Mud after rain",
                "text": "The trail becomes quite muddy after rain, so allow time for it to dry before using it."
              },
              {
                "title": "Trailhead",
                "text": "It branches from the Eagle Butte Trail."
              },
              {
                "title": "Bison: 100 m",
                "text": "Keep at least 100 m from bison, the length of a football field. Take extra care in May and June when cows guard newborn calves, and in July and August during breeding season."
              },
              {
                "title": "Rattlesnakes",
                "text": "Do not wear headphones so you can hear a rattle. Wear ankle-covering boots and long, loose pants."
              },
              {
                "title": "Bring water",
                "text": "Bring at least 4 litres per person per day. Surface water is too salty to drink. Potable water is at the Frenchman Valley and Rock Creek campgrounds."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "The trail page gives no directions, season or closure details. The page was last modified in September 2023."
          },
          {
            "label": "Conditions",
            "text": "The trail conditions page (comment dated December 3, 2026) lists variable winter conditions and says to stay on designated trails and viewpoints. It shows no trail closures. A fire ban has been in effect since July 30, 2026 until further notice."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $7.25, senior $6.25, family or group $15.00, youth 17 and under free. The fee page is dated June 2025 and does not label its prices by year."
          },
          {
            "label": "Contact",
            "text": "Visitor Centre in Val Marie 1-877-345-2257, Rock Creek Campground Reception 1-306-750-0937, infopnprairies-grasslandsnpinfo@pc.gc.ca."
          },
          {
            "label": "Emergency",
            "text": "Call 911 (cell coverage is limited) or Parks Canada Dispatch at 1-877-852-3100. If you see smoke, report it to 911 immediately."
          }
        ],
        "link": {
          "label": "Parks Canada: 70 Mile Butte Trail",
          "url": "https://parks.canada.ca/pn-np/sk/grasslands/activ/experiences/randonee-hiking/70_mile"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Top Dogtown Trail",
      "length": "750 m loop",
      "time": "20 minutes",
      "area": "West Block",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "A short loop from Ecotour pull-off #2 into a black-tailed prairie dog colony. Parks Canada lists it as easy and about 20 minutes.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Prairie dog colony",
                "text": "Parks Canada calls Grasslands the only place in Canada where black-tailed prairie dogs live in the wild."
              },
              {
                "title": "Viewing scope",
                "text": "A telescope stands at Ecotour Stop 2."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "No pets",
                "text": "All prairie dog towns are closed to household pets in an order from May 20, 2026 that lasts until further notice."
              },
              {
                "title": "Stay on the trail",
                "text": "Stay on designated trails and viewpoints, as the conditions page says."
              },
              {
                "title": "Rattlesnakes",
                "text": "Do not wear headphones so you can hear a rattle. Wear ankle-covering boots and long, loose pants."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "The trail page itself was not read, only the hiking list. It gave the trailhead, length, time and difficulty."
          },
          {
            "label": "Conditions",
            "text": "The trail conditions page (comment dated December 3, 2026) lists variable winter conditions and says to stay on designated trails and viewpoints. It shows no trail closures. A fire ban has been in effect since July 30, 2026 until further notice."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $7.25, senior $6.25, family or group $15.00, youth 17 and under free. The fee page is dated June 2025 and does not label its prices by year."
          },
          {
            "label": "Contact",
            "text": "Visitor Centre in Val Marie 1-877-345-2257, Rock Creek Campground Reception 1-306-750-0937, infopnprairies-grasslandsnpinfo@pc.gc.ca."
          },
          {
            "label": "Emergency",
            "text": "Call 911 (cell coverage is limited) or Parks Canada Dispatch at 1-877-852-3100. If you see smoke, report it to 911 immediately."
          }
        ],
        "link": {
          "label": "Parks Canada: prairie dog wildlife page",
          "url": "https://parks.canada.ca/pn-np/sk/grasslands/nature/faune-wildlife/Chien_de_prairie-prairie_dog"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Two Trees Trail",
      "length": "4 km loop",
      "time": "1–2 hours",
      "area": "West Block",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "An introduction to prairie grasslands for visitors short on time. Look for cultural features at your feet and songbirds such as Sprague’s pipits overhead.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Sprague’s pipits",
                "text": "Parks Canada suggests keeping an eye skyward for songbirds such as Sprague’s pipits."
              },
              {
                "title": "Viewing scope",
                "text": "A scope at the end looks far beyond the trail, toward Three Sisters on the horizon."
              },
              {
                "title": "Cultural features",
                "text": "Seek out cultural features at your feet."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Trailhead",
                "text": "Two Trees Day Use Area. The Riverwalk Trail starts from the same place."
              },
              {
                "title": "Bison: 100 m",
                "text": "Keep at least 100 m from bison, the length of a football field. Take extra care in May and June when cows guard newborn calves, and in July and August during breeding season."
              },
              {
                "title": "Rattlesnakes",
                "text": "Do not wear headphones so you can hear a rattle. Wear ankle-covering boots and long, loose pants."
              },
              {
                "title": "Bring water",
                "text": "Bring at least 4 litres per person per day. Surface water is too salty to drink. Potable water is at the Frenchman Valley and Rock Creek campgrounds."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "Parks Canada gives 4 km on both its list and trail page. The “~3.9 km” previously shown on this site was not confirmed."
          },
          {
            "label": "Not found",
            "text": "The trail page gives no directions, season or closure details. The page was last modified in November 2022."
          },
          {
            "label": "Conditions",
            "text": "The trail conditions page (comment dated December 3, 2026) lists variable winter conditions and says to stay on designated trails and viewpoints. It shows no trail closures. A fire ban has been in effect since July 30, 2026 until further notice."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $7.25, senior $6.25, family or group $15.00, youth 17 and under free. The fee page is dated June 2025 and does not label its prices by year."
          },
          {
            "label": "Contact",
            "text": "Visitor Centre in Val Marie 1-877-345-2257, Rock Creek Campground Reception 1-306-750-0937, infopnprairies-grasslandsnpinfo@pc.gc.ca."
          },
          {
            "label": "Emergency",
            "text": "Call 911 (cell coverage is limited) or Parks Canada Dispatch at 1-877-852-3100. If you see smoke, report it to 911 immediately."
          }
        ],
        "link": {
          "label": "Parks Canada: Two Trees Trail",
          "url": "https://parks.canada.ca/pn-np/sk/grasslands/activ/experiences/randonee-hiking/deux_arbres-two_trees"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Three Sisters Trail",
      "length": "8 km return",
      "time": "2–3 hours",
      "area": "West Block",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "An old vehicle trail through open grassland to the Saskatchewan Natural History monument, which marks the start of the first black-tailed prairie dog sanctuary in Canada.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Prairie dog monument",
                "text": "The colony still surrounds the monument."
              },
              {
                "title": "River valley view",
                "text": "A view of the river valley comes before the monument."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Trailhead",
                "text": "Access is from the Rosefield Grid."
              },
              {
                "title": "No pets",
                "text": "Pets are not permitted on prairie dog colonies."
              },
              {
                "title": "Bison: 100 m",
                "text": "Keep at least 100 m from bison, the length of a football field. Take extra care in May and June when cows guard newborn calves, and in July and August during breeding season."
              },
              {
                "title": "Rattlesnakes",
                "text": "Do not wear headphones so you can hear a rattle. Wear ankle-covering boots and long, loose pants."
              },
              {
                "title": "Bring water",
                "text": "Bring at least 4 litres per person per day. Surface water is too salty to drink. Potable water is at the Frenchman Valley and Rock Creek campgrounds."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "The trail page gives no directions to the Rosefield Grid, no season or closure details and no bike rules. The page was last modified in October 2023."
          },
          {
            "label": "Conditions",
            "text": "The trail conditions page (comment dated December 3, 2026) lists variable winter conditions and says to stay on designated trails and viewpoints. It shows no trail closures. A fire ban has been in effect since July 30, 2026 until further notice."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $7.25, senior $6.25, family or group $15.00, youth 17 and under free. The fee page is dated June 2025 and does not label its prices by year."
          },
          {
            "label": "Contact",
            "text": "Visitor Centre in Val Marie 1-877-345-2257, Rock Creek Campground Reception 1-306-750-0937, infopnprairies-grasslandsnpinfo@pc.gc.ca."
          },
          {
            "label": "Emergency",
            "text": "Call 911 (cell coverage is limited) or Parks Canada Dispatch at 1-877-852-3100. If you see smoke, report it to 911 immediately."
          }
        ],
        "link": {
          "label": "Parks Canada: Three Sisters Trail",
          "url": "https://parks.canada.ca/pn-np/sk/grasslands/activ/experiences/randonee-hiking/trois_soeurs-_three_sisters"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Timbergulch Trail",
      "length": "15 km loop",
      "time": "5–6 hours",
      "area": "West Block",
      "difficulty": "Difficult",
      "level": "danger",
      "details": {
        "lead": "One of the most challenging trails in the park. It crosses three prominent coulee bottoms where bison tend to linger. Be prepared for exposure, wind, unstable footing and “feeling small” in a big landscape.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Bison country",
                "text": "The coulee bottoms are inviting habitat for bison."
              },
              {
                "title": "Big landscape",
                "text": "Open grassland and wind, with no shelter along the way."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Markers knocked down",
                "text": "Bison occasionally scratch on the trail markers and knock them down. Watch your surroundings and use your orienteering skills."
              },
              {
                "title": "Trailhead",
                "text": "Ecotour pull-off #3."
              },
              {
                "title": "Bison: 100 m",
                "text": "Keep at least 100 m from bison, the length of a football field. Take extra care in May and June when cows guard newborn calves, and in July and August during breeding season."
              },
              {
                "title": "Rattlesnakes",
                "text": "Do not wear headphones so you can hear a rattle. Wear ankle-covering boots and long, loose pants."
              },
              {
                "title": "Bring water",
                "text": "Bring at least 4 litres per person per day. Surface water is too salty to drink. Potable water is at the Frenchman Valley and Rock Creek campgrounds."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "The trail page gives no directions or season details. The page was last modified in October 2023."
          },
          {
            "label": "Conditions",
            "text": "The trail conditions page (comment dated December 3, 2026) lists variable winter conditions and says to stay on designated trails and viewpoints. It shows no trail closures. A fire ban has been in effect since July 30, 2026 until further notice."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $7.25, senior $6.25, family or group $15.00, youth 17 and under free. The fee page is dated June 2025 and does not label its prices by year."
          },
          {
            "label": "Contact",
            "text": "Visitor Centre in Val Marie 1-877-345-2257, Rock Creek Campground Reception 1-306-750-0937, infopnprairies-grasslandsnpinfo@pc.gc.ca."
          },
          {
            "label": "Emergency",
            "text": "Call 911 (cell coverage is limited) or Parks Canada Dispatch at 1-877-852-3100. If you see smoke, report it to 911 immediately."
          }
        ],
        "link": {
          "label": "Parks Canada: Timbergulch Trail",
          "url": "https://parks.canada.ca/pn-np/sk/grasslands/activ/experiences/randonee-hiking/timbergulch"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Valley of 1000 Devils Trail",
      "length": "10 km return",
      "time": "3–4 hours",
      "area": "East Block",
      "difficulty": "Difficult",
      "level": "danger",
      "details": {
        "lead": "A trail through coulees and upland mixed grass prairie, across the basin of Hellfire Creek and on to the gateway of the badlands, with clay buttes, steep-sided drainages and a photo spot.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Badlands gateway",
                "text": "Explore clay buttes and steep-sided drainages at the end."
              },
              {
                "title": "Hellfire Creek",
                "text": "The trail crosses the creek basin before the badlands."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Heat in the badlands",
                "text": "Clay soils absorb heat and there are no cooling winds. Plan to hike in the early morning or early evening and be ready for extreme heat."
              },
              {
                "title": "Red Buttes",
                "text": "The Red Buttes Trail continues northwest from this trail."
              },
              {
                "title": "Rattlesnakes",
                "text": "Do not wear headphones so you can hear a rattle. Wear ankle-covering boots and long, loose pants."
              },
              {
                "title": "Bring water",
                "text": "Bring at least 4 litres per person per day. Surface water is too salty to drink. Potable water is at the Frenchman Valley and Rock Creek campgrounds."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The list gives the trailhead as northwest off Rock Creek Trail, while the trail page says west across the Rock Creek bridge. The page was last modified in August 2025."
          },
          {
            "label": "Not found",
            "text": "The trail page gives no season or closure details."
          },
          {
            "label": "Conditions",
            "text": "The trail conditions page (comment dated December 3, 2026) lists variable winter conditions and says to stay on designated trails and viewpoints. It shows no trail closures. A fire ban has been in effect since July 30, 2026 until further notice."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $7.25, senior $6.25, family or group $15.00, youth 17 and under free. The fee page is dated June 2025 and does not label its prices by year."
          },
          {
            "label": "Contact",
            "text": "Visitor Centre in Val Marie 1-877-345-2257, Rock Creek Campground Reception 1-306-750-0937, infopnprairies-grasslandsnpinfo@pc.gc.ca."
          },
          {
            "label": "Emergency",
            "text": "Call 911 (cell coverage is limited) or Parks Canada Dispatch at 1-877-852-3100. If you see smoke, report it to 911 immediately."
          }
        ],
        "link": {
          "label": "Parks Canada: Valley of 1000 Devils Trail",
          "url": "https://parks.canada.ca/pn-np/sk/grasslands/activ/experiences/randonee-hiking/dvls"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Red Buttes Trail",
      "length": "16 km return",
      "time": "5–7 hours",
      "area": "East Block",
      "difficulty": "Difficult",
      "level": "danger",
      "details": {
        "lead": "A long route to buttes turned red by oxidized iron carbonate, through challenging creek bottoms and past cattle fence lines. Parks Canada says the destination view is ample reward.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Red buttes",
                "text": "The buttes are turned red by oxidized iron carbonate activity."
              },
              {
                "title": "Creek bottoms",
                "text": "The route crosses challenging creek bottoms."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Cattle and gates",
                "text": "You may see cattle grazing in this area. Be mindful of gates and fences."
              },
              {
                "title": "Trailhead",
                "text": "Northwest off the Valley of 1000 Devils Trail."
              },
              {
                "title": "Rattlesnakes",
                "text": "Do not wear headphones so you can hear a rattle. Wear ankle-covering boots and long, loose pants."
              },
              {
                "title": "Bring water",
                "text": "Bring at least 4 litres per person per day. Surface water is too salty to drink. Potable water is at the Frenchman Valley and Rock Creek campgrounds."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "The trail page gives no season or closure details and no bike rules. The page was last modified in February 2024."
          },
          {
            "label": "Conditions",
            "text": "The trail conditions page (comment dated December 3, 2026) lists variable winter conditions and says to stay on designated trails and viewpoints. It shows no trail closures. A fire ban has been in effect since July 30, 2026 until further notice."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $7.25, senior $6.25, family or group $15.00, youth 17 and under free. The fee page is dated June 2025 and does not label its prices by year."
          },
          {
            "label": "Contact",
            "text": "Visitor Centre in Val Marie 1-877-345-2257, Rock Creek Campground Reception 1-306-750-0937, infopnprairies-grasslandsnpinfo@pc.gc.ca."
          },
          {
            "label": "Emergency",
            "text": "Call 911 (cell coverage is limited) or Parks Canada Dispatch at 1-877-852-3100. If you see smoke, report it to 911 immediately."
          }
        ],
        "link": {
          "label": "Parks Canada: Red Buttes Trail",
          "url": "https://parks.canada.ca/pn-np/sk/grasslands/activ/experiences/randonee-hiking/buttes_rouges-red_buttes"
        },
        "checked": "December 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '🚗',
      title: 'West Block',
      text: 'About an hour south of Swift Current. The main Visitor Centre is in the village of Val Marie.',
      time: '~1 h from Swift Current',
    },
    {
      icon: '🚙',
      title: 'East Block',
      text: 'About an hour south of Assiniboia, in the Wood Mountain Hills — wilder and more remote.',
      time: '~1 h from Assiniboia',
    },
    {
      icon: '🗺️',
      title: 'Road Trip',
      text: 'See our Regina to Grasslands route for the drive across southern Saskatchewan.',
      time: 'Weekend trip',
    },
  ],

  entryPass: {
    title: 'Entry Pass Required',
    text: 'Daily visitor fees apply, or use a Parks Canada Discovery Pass. Youth 17 and under enter free.',
    buyText: 'Reserve campsites and oTENTiks through Parks Canada reservations.',
    url: 'https://reservation.pc.gc.ca',
  },

  stay: [
    {
      icon: '🏕️',
      title: 'Frenchman Valley Campground',
      text: 'West Block campground with serviced sites, tipi camping, and a cook shelter.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '⛺',
      title: 'Rock Creek Campground',
      text: 'East Block campground near the badlands, with its own phone line: 1-306-750-0937.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '🎒',
      title: 'Backcountry Camping',
      text: 'Pick your own spot on the open prairie — for well-prepared, self-sufficient campers.',
      links: [{ label: 'Parks Canada', url: 'https://parks.canada.ca/pn-np/sk/grasslands', level: 'safe' }],
    },
  ],

  practical: [
    {
      icon: '📞',
      title: 'Emergency',
      lines: ['911', 'In the park:', '1-877-852-3100'],
    },
    {
      icon: 'ℹ️',
      title: 'Visitor Centre',
      lines: ['1-877-345-2257', 'Rock Creek: 1-306-750-0937'],
    },
    {
      icon: '📍',
      title: 'Address',
      text: 'PO Box 150, Val Marie, SK S0N 2T0',
    },
    {
      icon: '💧',
      title: 'No Drinking Water',
      text: 'Surface water is salty and unsafe. Carry all the water you need.',
    },
    {
      icon: '🔥',
      title: 'Fire Bans',
      text: 'Fire bans can cover both blocks, including campgrounds. Check bulletins before you go.',
    },
    {
      icon: '🚁',
      title: 'No Drones',
      text: 'Recreational drones are prohibited in all Parks Canada places.',
    },
  ],

  gallery: [],
};

export default GRASSLANDS;
