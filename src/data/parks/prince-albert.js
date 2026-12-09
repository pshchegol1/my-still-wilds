// Prince Albert National Park — данные страницы /park/prince-albert
//
// Фото: снимок пользователя (/sk/parks/prince-albert.jpg) — тихое озеро с
// отражением ельника и облаков; точное место не подтверждено.
// Галереи нет.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, Prince Albert (главная): центр Саскачевана, где луга
//   овсяницы встречаются с озёрами, болотами и смешанным бореальным лесом;
//   открыт круглый год, часть услуг только летом; лодкам нужен
//   обязательный AIS-permit; «You Are in Black Bear Country»; PO Box 100,
//   Waskesiu Lake SK S0J 2Y0; 306-663-4522; 1-888-773-8888; ЧП в парке
//   1-877-852-3100; princealbertinfo@pc.gc.ca; кемпинг и oTENTik.
// - Wikipedia: объявлен парком 24 марта 1927, открыт 10 августа 1928;
//   3,874 км² (на общей карточке 3,875 → взяли 3,874); ~200 км к северу от
//   Saskatoon, вход ~80 км к северу от г. Prince Albert; Waskesiu Lake —
//   единственный посёлок; озёра Waskesiu, Kingsmere, Crean; >400 равнинных
//   бизонов — единственное свободно живущее стадо в исконном ареале в
//   Канаде, с полным набором хищников; одна из крупнейших колоний белых
//   пеликанов в Канаде на Lavallée Lake — закрыта для посещения; волки
//   зимой ходят по льду и дорогам; Grey Owl — первый натуралист службы
//   парков, жил на Ajawaan Lake, хижина «Beaver Lodge»; кемпинги Beaver Glen
//   (213), Red Deer (161), The Narrows, Namekus Lake, Sandy Lake; бэккантри-
//   тропы 13-54 км; гольф «The Lobstick» (Stanley Thompson); 287,372
//   посетителя 2022-23; рекорд холода −48.3 °C.
// - Tourism Saskatchewan (ссылки на страницы Parks Canada): Mud Creek 2 км
//   петля, бобровая хатка; Boundary Bog 2 км петля, болото,
//   саррацения (pitcher plant); Narrows Peninsula 3 км; Spruce River
//   Highlands 8.5 км петля, вышка 10 м, 3-4 ч; Grey Owl Trail 19.9 км в
//   одну сторону, сложная, ночёвка в бэккантри, регистрация в Visitor Centre.
// - НЕ использовано: подробности биографии Grey Owl, Dark Sky (не
//   подтверждено), даты летнего сезона.

const IMAGE = '/sk/parks/prince-albert.jpg';

export const PRINCE_ALBERT = {
  slug: 'prince-albert',
  name: 'Prince Albert National Park',
  shortName: 'Prince Albert',
  province: 'Saskatchewan',
  tag: 'Where Prairie Meets Boreal · Est. 1927',
  heroImage: IMAGE,
  heroCaption: 'Prince Albert National Park · SK',
  description:
    'Where prairie grasslands give way to lakes, wetlands, and boreal forest. Paddle Waskesiu Lake, hike to Grey Owl’s cabin, and share the park with free-roaming plains bison, wolves, and white pelicans.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1927' },
    { label: 'Area', value: '3,874 km²' },
    { label: 'Rating', value: '4.6 ★' },
    { label: 'Plains Bison', value: '400+' },
    { label: 'Big Lakes', value: '3' },
    { label: 'From Saskatoon', value: '~200 km' },
  ],

  badges: ['Free-Roaming Bison', 'Grey Owl’s Cabin', 'Lakes & Boreal'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 4 },
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 3 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 2 },
  ],

  spotlight: {
    tag: 'Wild Bison',
    emoji: '🦬',
    title: 'Canada’s Only Free-Ranging Bison In Their Original Range',
    text: 'In the park’s southwest corner, where aspen forest meets meadows, lives a herd of more than 400 plains bison. It is the only free-ranging herd in Canada still living in its original range — alongside its natural predators, including wolves. The park also protects one of Canada’s largest white pelican colonies on Lavallée Lake, closed to visitors so the birds can nest undisturbed.',
    stats: [
      { value: '400+', label: 'Plains bison', level: 'gold' },
      { value: '19.9 km', label: 'Grey Owl Trail, one way', level: 'danger' },
      { value: '1927', label: 'Park created', level: 'blue' },
      { value: '3,874 km²', label: 'Of lakes, forest & prairie', level: 'safe' },
    ],
  },

  attractions: [
    {
      name: 'Grey Owl’s Cabin',
      icon: '🛖',
      tag: 'Iconic',
      tagLevel: 'gold',
      meta: 'Trail 19.9 km one way, 10–12 hours · Ajawaan Lake · Boat-and-portage route via Kingsmere Lake',
      details: {
        "lead": "Grey Owl’s cabin is on Ajawaan Lake. Parks Canada lists the Grey Owl Trail as a difficult 19.9 km one-way hike of 10 to 12 hours around the eastern shore of Kingsmere Lake.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Who Grey Owl was",
                "text": "Parks Canada says Archibald Belaney was an Englishman who called himself Grey Owl, not an Indigenous man. He lived at Ajawaan Lake from the 1930s with pet beavers and wrote three books there."
              },
              {
                "title": "Anahareo",
                "text": "Gertrude Bernard, known as Anahareo, was a Mohawk woman from Mattawa, Ontario, who encouraged him to share his stories."
              },
              {
                "title": "Graves at the lake",
                "text": "Parks Canada says Belaney, Anahareo and their daughter Shirley Dawn are buried near their cabins on Ajawaan Lake."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Two ways in",
                "text": "On foot or by bike, follow the trail to the right of the Kingsmere River. By water, take the rail portage along the Kingsmere River, then paddle east along Kingsmere Lake."
              },
              {
                "title": "Trailhead",
                "text": "It is 32.5 km down the Kingsmere Road."
              },
              {
                "title": "Boat permit",
                "text": "All watercraft need a free aquatic invasive species certification permit before entering park waters."
              },
              {
                "title": "Bear country",
                "text": "Stay at least 100 m from a black bear. Bear spray is recommended, and dogs must be on a leash at all times."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The hiking list says 20 km one way and the trail page says 19.9 km. The trail page was last modified in May 2024."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no return distance, no water taxi or shuttle, no backcountry campsites, registration, fees or season for the route. The “Routes to Grey Owl’s Cabin” page is linked but was not read."
          },
          {
            "label": "Season",
            "text": "The park is open all year round, but some services are only open in summer. The Visitor Centre keeps winter hours from November 9, 2026 to May 19, 2027: closed Monday and Tuesday, Wednesday to Friday 9 a.m. to 3:30 p.m., Saturday and Sunday 10 a.m. to 4 p.m. The Nature Centre is closed for winter."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. The fee page is dated December 2025 and does not label its prices by year."
          },
          {
            "label": "Contact",
            "text": "Visitor Centre and information 306-663-4522, toll free 1-888-773-8888, princealbertinfo@pc.gc.ca. Box 100, 969 Lakeview Drive, Waskesiu Lake SK S0J 2Y0."
          },
          {
            "label": "Emergency",
            "text": "Call 911. For wildlife, wildfire, search and rescue or poaching, Parks Canada’s line is 1-877-852-3100. Cell coverage is limited, and in the backcountry satellite devices are often the only reliable option."
          }
        ],
        "link": {
          "label": "Parks Canada: Grey Owl Trail",
          "url": "https://parks.canada.ca/pn-np/sk/princealbert/activ/experiences/randonee-hiking/grey-owl"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Waskesiu Lake',
      icon: '🏖️',
      tag: 'Lake Life',
      tagLevel: 'blue',
      meta: '10 vehicle-accessible beaches · Unsupervised swimming · Free boat permit required',
      status: {label:'Off-season',level:'caution',until:'2027-05-19'},
      details: {
        "lead": "The town of Waskesiu Lake offers a full range of accommodation, including camping, hotels and cabin rentals. From May to September it adds dining and retail outlets. Parks Canada lists 10 vehicle-accessible beaches in the park.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Waskesiu Main Beach",
                "text": "A 600 m sandy beach with change rooms on an accessible deck, bathrooms and hot showers, near restaurants and shops."
              },
              {
                "title": "More beaches",
                "text": "Beaver Glen, Point View, Birch Bay, South Bay near Mud Creek, Trippes Beach, Paignton and Narrows. Trippes is the launch for a short 2 km paddle to King Island."
              },
              {
                "title": "Three marinas",
                "text": "Waskesiu main marina, The Narrows and Hanging Heart Lakes."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "No lifeguards",
                "text": "Beaches are not supervised and swimming is at your own risk. Swimming temperatures are usually reached by the end of June and last until early September."
              },
              {
                "title": "Boat permit",
                "text": "The free watercraft certification permit applies to motorboats, canoes, kayaks, paddleboards and inflatables. Get it at the gates, the Visitor Centre, a marina or a self-certification station at launches."
              },
              {
                "title": "Wind and cold",
                "text": "Strong winds can develop rapidly on Waskesiu, Kingsmere and Crean lakes, and the water can be cold even in summer. Carry an approved life jacket and a whistle."
              },
              {
                "title": "Swimmer’s itch",
                "text": "Swimmer’s itch and blue-green algae can periodically be found in park waters. Ask the Visitor Centre for current reports."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Watercraft order",
            "text": "An order from July 3, 2026, in force until further notice, requires inspection and decontamination of watercraft that touched Lake of the Prairies waters or came from outside Saskatchewan before a permit is issued."
          },
          {
            "label": "Permits",
            "text": "2026 permits were valid for the 2026 boating season, and inspection hours ran May 11 to September 1, 2026. Dates for 2027 are not stated. Call 306-479-0007 for inspections outside those dates."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no beach season dates, no marina or rental prices, and no current algae advisory. Motorized pleasure craft are allowed only on Waskesiu, Crean, Kingsmere, Sandy and Hanging Heart lakes."
          },
          {
            "label": "Season",
            "text": "The park is open all year round, but some services are only open in summer. The Visitor Centre keeps winter hours from November 9, 2026 to May 19, 2027: closed Monday and Tuesday, Wednesday to Friday 9 a.m. to 3:30 p.m., Saturday and Sunday 10 a.m. to 4 p.m. The Nature Centre is closed for winter."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. The fee page is dated December 2025 and does not label its prices by year."
          },
          {
            "label": "Contact",
            "text": "Visitor Centre and information 306-663-4522, toll free 1-888-773-8888, princealbertinfo@pc.gc.ca. Box 100, 969 Lakeview Drive, Waskesiu Lake SK S0J 2Y0."
          },
          {
            "label": "Emergency",
            "text": "Call 911. For wildlife, wildfire, search and rescue or poaching, Parks Canada’s line is 1-877-852-3100. Cell coverage is limited, and in the backcountry satellite devices are often the only reliable option."
          }
        ],
        "link": {
          "label": "Parks Canada: beaches and swimming",
          "url": "https://parks.canada.ca/pn-np/sk/princealbert/activ/experiences/plages-beaches"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Plains Bison',
      icon: '🦬',
      tag: 'Wildlife',
      tagLevel: 'danger',
      meta: 'Sturgeon River plains bison herd · Amyot Lake area · Keep your distance',
      details: {
        "lead": "The Sturgeon River plains bison herd was introduced by the Saskatchewan government in 1969 and is one of very few free-ranging plains bison herds. Parks Canada says it frequents the Amyot Lake area.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Best place to look",
                "text": "The Amyot Lake Trail, a difficult 2 km one-way hike of 1 hour, remains one of the best places to see these bison."
              },
              {
                "title": "Valleyview meadows",
                "text": "The Valleyview Trail Network, 28.7 km, passes rare rough fescue meadows in areas the herd frequents."
              },
              {
                "title": "Accessible lookout",
                "text": "The Valleyview Lookout Trail is 200 m one way and wheelchair accessible."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Rut season",
                "text": "The rut runs from late summer through the fall, and male animals are more aggressive then."
              },
              {
                "title": "Keep your distance",
                "text": "Parks Canada says to keep at least 30 m from elk and other ungulates and 100 m from predators. It states no separate distance for bison."
              },
              {
                "title": "Never feed",
                "text": "Feeding or luring wildlife with food is unlawful."
              },
              {
                "title": "Driving",
                "text": "If animals are on the road, stay in your vehicle, pull onto the shoulder and turn on hazard lights."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Getting there",
            "text": "Start from the Valleyview Day Use Area. The Amyot Lake trailhead is 5.2 km along the Valleyview Trail Network from the parking lot."
          },
          {
            "label": "Conflict",
            "text": "The hiking list gives the Valleyview network as 2 to 3 days, the trail page 5 to 6 hours."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no herd size, no claim that it is the only free-ranging herd in its original range, no bison viewing season and no safety distance specific to bison."
          },
          {
            "label": "Season",
            "text": "The park is open all year round, but some services are only open in summer. The Visitor Centre keeps winter hours from November 9, 2026 to May 19, 2027: closed Monday and Tuesday, Wednesday to Friday 9 a.m. to 3:30 p.m., Saturday and Sunday 10 a.m. to 4 p.m. The Nature Centre is closed for winter."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. The fee page is dated December 2025 and does not label its prices by year."
          },
          {
            "label": "Contact",
            "text": "Visitor Centre and information 306-663-4522, toll free 1-888-773-8888, princealbertinfo@pc.gc.ca. Box 100, 969 Lakeview Drive, Waskesiu Lake SK S0J 2Y0."
          },
          {
            "label": "Emergency",
            "text": "Call 911. For wildlife, wildfire, search and rescue or poaching, Parks Canada’s line is 1-877-852-3100. Cell coverage is limited, and in the backcountry satellite devices are often the only reliable option."
          }
        ],
        "link": {
          "label": "Parks Canada: Amyot Lake Trail",
          "url": "https://parks.canada.ca/pn-np/sk/princealbert/activ/experiences/randonee-hiking/amyot"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Spruce River Highlands',
      icon: '🗼',
      tag: 'Viewpoint',
      tagLevel: 'olive',
      meta: '8.5 km loop · 3–4 hours · Difficult · 10 m viewing tower',
      details: {
        "lead": "Parks Canada rates the Spruce River Highlands loop difficult, with steep hills and some exposed roots and rocks. A tower rises 10 m above a hilltop with a view of the Spruce River.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Tower view",
                "text": "Climb the tower, 10 m above a hilltop, for a vista of the Spruce River."
              },
              {
                "title": "Ridge and Anglin Lake",
                "text": "Going clockwise over rollercoaster terrain, the trail reaches a ridge with Anglin Lake in the distance."
              },
              {
                "title": "Wildflowers and colour",
                "text": "Parks Canada calls wildflowers and fall colours especially alluring."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Wet spots",
                "text": "Open slopes give way to level ground that may have wet spots."
              },
              {
                "title": "Trailhead",
                "text": "It is 29 km from the Visitor Centre on Highway 263."
              },
              {
                "title": "Dogs on leash",
                "text": "Dogs are welcome on trails if kept on a leash and cleaned up after."
              },
              {
                "title": "Bear country",
                "text": "Stay at least 100 m from a black bear. Bear spray is recommended, and dogs must be on a leash at all times."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The hiking list says 3 hours, the trail page says 3 to 4 hours."
          },
          {
            "label": "Not found",
            "text": "The trail page gives no surface description, wildlife list, bike rules or closures. The separate 15 m Height-of-Land Tower at Shady Lake is a different trail."
          },
          {
            "label": "Winter",
            "text": "The park’s winter trail conditions page lists only ski and snowshoe trails, and not this one."
          },
          {
            "label": "Season",
            "text": "The park is open all year round, but some services are only open in summer. The Visitor Centre keeps winter hours from November 9, 2026 to May 19, 2027: closed Monday and Tuesday, Wednesday to Friday 9 a.m. to 3:30 p.m., Saturday and Sunday 10 a.m. to 4 p.m. The Nature Centre is closed for winter."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. The fee page is dated December 2025 and does not label its prices by year."
          },
          {
            "label": "Contact",
            "text": "Visitor Centre and information 306-663-4522, toll free 1-888-773-8888, princealbertinfo@pc.gc.ca. Box 100, 969 Lakeview Drive, Waskesiu Lake SK S0J 2Y0."
          },
          {
            "label": "Emergency",
            "text": "Call 911. For wildlife, wildfire, search and rescue or poaching, Parks Canada’s line is 1-877-852-3100. Cell coverage is limited, and in the backcountry satellite devices are often the only reliable option."
          }
        ],
        "link": {
          "label": "Parks Canada: Spruce River Highlands",
          "url": "https://parks.canada.ca/pn-np/sk/princealbert/activ/experiences/randonee-hiking/riviere-spruce-river"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Boundary Bog',
      icon: '🌿',
      tag: 'Easy Walk',
      tagLevel: 'safe',
      meta: '2 km loop · 45–60 minutes · Easy · Boardwalk into a fen with pitcher plants',
      details: {
        "lead": "An easy 2 km loop where a boardwalk lets you step down into the heart of one of the park’s many fens. Look for pitcher plants.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Boardwalk into the fen",
                "text": "The boardwalk takes you right into the wetland."
              },
              {
                "title": "Pitcher plants",
                "text": "Parks Canada points out the carnivorous pitcher plant as a thing to look for."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Quick stop",
                "text": "The loop takes 45 to 60 minutes and is rated easy."
              },
              {
                "title": "Trailhead",
                "text": "It is 4.5 km from the Visitor Centre on Highway 264."
              },
              {
                "title": "Dogs on leash",
                "text": "Dogs are welcome on trails if kept on a leash and cleaned up after."
              },
              {
                "title": "Bear country",
                "text": "Stay at least 100 m from a black bear. Bear spray is recommended, and dogs must be on a leash at all times."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The hiking list calls it a boreal forest bog, while the trail page says fen."
          },
          {
            "label": "Not found",
            "text": "The trail page gives no wildlife list, no bike rules and no closures. The older description of a kettle lake and black spruce bog is not on the pages read."
          },
          {
            "label": "Season",
            "text": "The park is open all year round, but some services are only open in summer. The Visitor Centre keeps winter hours from November 9, 2026 to May 19, 2027: closed Monday and Tuesday, Wednesday to Friday 9 a.m. to 3:30 p.m., Saturday and Sunday 10 a.m. to 4 p.m. The Nature Centre is closed for winter."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. The fee page is dated December 2025 and does not label its prices by year."
          },
          {
            "label": "Contact",
            "text": "Visitor Centre and information 306-663-4522, toll free 1-888-773-8888, princealbertinfo@pc.gc.ca. Box 100, 969 Lakeview Drive, Waskesiu Lake SK S0J 2Y0."
          },
          {
            "label": "Emergency",
            "text": "Call 911. For wildlife, wildfire, search and rescue or poaching, Parks Canada’s line is 1-877-852-3100. Cell coverage is limited, and in the backcountry satellite devices are often the only reliable option."
          }
        ],
        "link": {
          "label": "Parks Canada: Boundary Bog",
          "url": "https://parks.canada.ca/pn-np/sk/princealbert/activ/experiences/randonee-hiking/limitrophe-boundary"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'The Lobstick Golf Course',
      icon: '⛳',
      tag: 'Heritage',
      tagLevel: 'purple',
      meta: 'Stanley Thompson design built in 1935 · Waskesiu · Match-play tournaments',
      details: {
        "lead": "Parks Canada describes Waskesiu’s Lobstick Golf Course as built in 1935 and designed by Stanley Thompson, and as one of the finest golf experiences in Saskatchewan.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Historic design",
                "text": "Built in 1935 to a Stanley Thompson design."
              },
              {
                "title": "Tournaments",
                "text": "The course hosts annual match-play Lobstick tournaments, and offers private tournament bookings and food services."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Check the course site",
                "text": "Parks Canada links to waskesiugolf.com for the Lobstick. That site was not read here, so confirm season, rates and tee times there."
              },
              {
                "title": "A second course",
                "text": "Elk Ridge Resort has 27 holes just outside the East Gate, 8 km from Waskesiu Lake on Highway 264."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s golf page gives no number of holes for the Lobstick, no operator, no season dates, no rates, no tee-time booking and no phone. It was last modified in November 2022."
          },
          {
            "label": "Season",
            "text": "The park is open all year round, but some services are only open in summer. The Visitor Centre keeps winter hours from November 9, 2026 to May 19, 2027: closed Monday and Tuesday, Wednesday to Friday 9 a.m. to 3:30 p.m., Saturday and Sunday 10 a.m. to 4 p.m. The Nature Centre is closed for winter."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. The fee page is dated December 2025 and does not label its prices by year."
          },
          {
            "label": "Contact",
            "text": "Visitor Centre and information 306-663-4522, toll free 1-888-773-8888, princealbertinfo@pc.gc.ca. Box 100, 969 Lakeview Drive, Waskesiu Lake SK S0J 2Y0."
          },
          {
            "label": "Emergency",
            "text": "Call 911. For wildlife, wildfire, search and rescue or poaching, Parks Canada’s line is 1-877-852-3100. Cell coverage is limited, and in the backcountry satellite devices are often the only reliable option."
          }
        ],
        "link": {
          "label": "Parks Canada: golf",
          "url": "https://parks.canada.ca/pn-np/sk/princealbert/activ/experiences/golf"
        },
        "checked": "December 2026"
      },
    },
  ],

  wildlifeWarning:
    'You are in black bear country: store food properly and keep a clean camp. Never approach bison — they are wild and unpredictable. In winter, wolves often travel on frozen lakes and plowed roads; keep pets leashed and close.',
  wildlife: [
    { name: 'Black Bear', level: 'danger', chance: '★★★☆☆ Forest & camps' },
    { name: 'Plains Bison', level: 'danger', chance: '★☆☆☆☆ Remote southwest' },
    { name: 'Gray Wolf', level: 'caution', chance: '★★☆☆☆ Winter, frozen lakes' },
    { name: 'Beaver', level: 'safe', chance: '★★★☆☆ Mud Creek' },
    { name: 'White Pelican', level: 'safe', chance: '★★★☆☆ Lakes in summer' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'June — August',
      level: 'safe',
      text: 'Beaches, paddling, and camping at Waskesiu. Boats need an aquatic invasive species permit before entering park waters.',
      rating: 5,
      note: 'Main season',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September — October',
      level: 'danger',
      text: 'Golden aspens and tamaracks, quieter trails, and fewer bugs. Some services close after summer.',
      rating: 4,
      note: 'Golden aspen',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'November — March',
      level: 'caution',
      text: 'The park is open year-round. Very cold — temperatures have dropped below −48 °C. Watch for wolf tracks on the lakes.',
      rating: 3,
      note: 'Deep cold',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'April — May',
      level: 'olive',
      text: 'Ice-out on the lakes and the start of the season. Many services open closer to summer.',
      rating: 2,
      note: 'Ice-out',
    },
  ],

  trailsNote: {
    title: 'Bear Country: Stay 100 m Back',
    text: 'Parks Canada does not rank its trails by popularity, so this list starts with the short, well-known walks near Waskesiu, then the viewpoints, the bison country and the Grey Owl Trail. You are in black bear country: stay at least 100 m from bears, keep dogs on a leash and carry bear spray. Cellphone coverage is limited.',
  },

  trailsUrl: 'https://parks.canada.ca/pn-np/sk/princealbert/activ/experiences/randonee-hiking',
  trailsLinkLabel: 'Hiking On Parks Canada',
  trails: [
    {
      "name": "Mud Creek",
      "length": "2 km loop",
      "time": "45–60 min",
      "area": "South Bay & Mud Creek",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "A lakeside trail that turns upstream to follow Mud Creek through aspen, with glimpses of King Island and the creek through the trees.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Lake and creek",
                "text": "The route runs along the lakeshore, then upstream beside Mud Creek."
              },
              {
                "title": "King Island views",
                "text": "Parks Canada says glimpses of King Island and Mud Creek wink through the trees."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Bears in spring",
                "text": "In spring, spawning fish attract black bears to the area."
              },
              {
                "title": "Bear country",
                "text": "Stay at least 100 m from a black bear. Bear spray is recommended, and dogs must be on a leash at all times."
              },
              {
                "title": "Trailhead",
                "text": "It is 4.5 km down the Narrows Road, at the South Bay day-use area."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "The trail page gives no surface description, bike rules or closures."
          },
          {
            "label": "Conditions",
            "text": "The Visitor Centre keeps winter hours until May 19, 2027 (closed Monday and Tuesday). The park’s trail conditions page lists only winter ski and snowshoe trails, and the individual trail pages date from 2024, so call 306-663-4522 before you go."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. The fee page is dated December 2025 and does not label its prices by year."
          },
          {
            "label": "Contact",
            "text": "Visitor Centre and information 306-663-4522, toll free 1-888-773-8888, princealbertinfo@pc.gc.ca. Box 100, 969 Lakeview Drive, Waskesiu Lake SK S0J 2Y0."
          },
          {
            "label": "Emergency",
            "text": "Call 911. For wildlife, wildfire, search and rescue or poaching, Parks Canada’s line is 1-877-852-3100. Cell coverage is limited, and in the backcountry satellite devices are often the only reliable option."
          }
        ],
        "link": {
          "label": "Parks Canada: Mud Creek",
          "url": "https://parks.canada.ca/pn-np/sk/princealbert/activ/experiences/randonee-hiking/ruisseau-mud-creek"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Boundary Bog",
      "length": "2 km loop",
      "time": "45–60 min",
      "area": "Highway 264",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "A boardwalk lets you step down into the heart of one of the park’s many fens. Look for pitcher plants.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Boardwalk into the fen",
                "text": "The boardwalk takes you right into the wetland."
              },
              {
                "title": "Pitcher plants",
                "text": "Parks Canada points out the carnivorous pitcher plant to look for."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Trailhead",
                "text": "It is 4.5 km from the Visitor Centre on Highway 264."
              },
              {
                "title": "Dogs welcome",
                "text": "Dogs are welcome on a leash. Pick up after them."
              },
              {
                "title": "Bear country",
                "text": "Stay at least 100 m from a black bear. Bear spray is recommended, and dogs must be on a leash at all times."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The hiking list calls it a boreal forest bog, while the trail page says fen."
          },
          {
            "label": "Conditions",
            "text": "The Visitor Centre keeps winter hours until May 19, 2027 (closed Monday and Tuesday). The park’s trail conditions page lists only winter ski and snowshoe trails, and the individual trail pages date from 2024, so call 306-663-4522 before you go."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. The fee page is dated December 2025 and does not label its prices by year."
          },
          {
            "label": "Contact",
            "text": "Visitor Centre and information 306-663-4522, toll free 1-888-773-8888, princealbertinfo@pc.gc.ca. Box 100, 969 Lakeview Drive, Waskesiu Lake SK S0J 2Y0."
          },
          {
            "label": "Emergency",
            "text": "Call 911. For wildlife, wildfire, search and rescue or poaching, Parks Canada’s line is 1-877-852-3100. Cell coverage is limited, and in the backcountry satellite devices are often the only reliable option."
          }
        ],
        "link": {
          "label": "Parks Canada: Boundary Bog",
          "url": "https://parks.canada.ca/pn-np/sk/princealbert/activ/experiences/randonee-hiking/limitrophe-boundary"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Shady Lake & Height-of-Land Tower",
      "length": "1.7 km loop",
      "time": "40 min",
      "area": "Highway 263",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "Parks Canada’s Shady Lake loop descends 70 m through birch and aspen to a muddy mineral lick on the shore of narrow Shady Lake. A spur leads to a 15 m lookout tower.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Mineral lick",
                "text": "Look for the tracks of elk, deer and moose at the muddy lick, and listen for loons and grebes."
              },
              {
                "title": "The tower",
                "text": "From the top of the 15 m tower you are 100 m higher than Waskesiu, with views of King Island, Shady Lake and Beartrap Creek."
              },
              {
                "title": "A watershed divide",
                "text": "The tower marks the divide between waters flowing to the Churchill River and to the Saskatchewan River."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Night views",
                "text": "Parks Canada suggests coming at night for the stars from the tower."
              },
              {
                "title": "Trailheads",
                "text": "Shady Lake is 8 km from the Visitor Centre on Highway 263, and the tower is 8.5 km."
              },
              {
                "title": "Bear country",
                "text": "Stay at least 100 m from a black bear. Bear spray is recommended, and dogs must be on a leash at all times."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "Parks Canada gives 40 minutes on the trail page and 45 minutes on the list. The list mentions a 45 m staircase, which the trail page does not. The spur to the tower is 750 m on the Shady Lake page and 60 m on the tower page, and the tower’s own time is 15 minutes versus 20 to 30 on the list."
          },
          {
            "label": "Conditions",
            "text": "The Visitor Centre keeps winter hours until May 19, 2027 (closed Monday and Tuesday). The park’s trail conditions page lists only winter ski and snowshoe trails, and the individual trail pages date from 2024, so call 306-663-4522 before you go."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. The fee page is dated December 2025 and does not label its prices by year."
          },
          {
            "label": "Contact",
            "text": "Visitor Centre and information 306-663-4522, toll free 1-888-773-8888, princealbertinfo@pc.gc.ca. Box 100, 969 Lakeview Drive, Waskesiu Lake SK S0J 2Y0."
          },
          {
            "label": "Emergency",
            "text": "Call 911. For wildlife, wildfire, search and rescue or poaching, Parks Canada’s line is 1-877-852-3100. Cell coverage is limited, and in the backcountry satellite devices are often the only reliable option."
          }
        ],
        "link": {
          "label": "Parks Canada: Shady Lake",
          "url": "https://parks.canada.ca/pn-np/sk/princealbert/activ/experiences/randonee-hiking/shady"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Narrows Peninsula",
      "length": "3 km loop",
      "time": "1 hour",
      "area": "Waskesiu Lake",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "A rolling trail with an ostrich fern bed and expansive views of Waskesiu Lake. Jack pine leads to a boardwalk and beach.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Ostrich ferns",
                "text": "The fern bed peaks in early summer."
              },
              {
                "title": "Lake views",
                "text": "Expansive views over Waskesiu Lake."
              },
              {
                "title": "Boardwalk and beach",
                "text": "The trail ends with a boardwalk and a beach."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Some steep sections",
                "text": "Parks Canada rates it moderate, with some steep sections."
              },
              {
                "title": "Dogs welcome",
                "text": "Dogs are welcome on a leash. Pick up after them."
              },
              {
                "title": "Bear country",
                "text": "Stay at least 100 m from a black bear. Bear spray is recommended, and dogs must be on a leash at all times."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The trail page puts the trailhead 22 km down the Kingsmere Road, although the neighbouring Mud Creek and Treebeard trails are given on the Narrows Road. Confirm the road at the Visitor Centre."
          },
          {
            "label": "Conditions",
            "text": "The Visitor Centre keeps winter hours until May 19, 2027 (closed Monday and Tuesday). The park’s trail conditions page lists only winter ski and snowshoe trails, and the individual trail pages date from 2024, so call 306-663-4522 before you go."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. The fee page is dated December 2025 and does not label its prices by year."
          },
          {
            "label": "Contact",
            "text": "Visitor Centre and information 306-663-4522, toll free 1-888-773-8888, princealbertinfo@pc.gc.ca. Box 100, 969 Lakeview Drive, Waskesiu Lake SK S0J 2Y0."
          },
          {
            "label": "Emergency",
            "text": "Call 911. For wildlife, wildfire, search and rescue or poaching, Parks Canada’s line is 1-877-852-3100. Cell coverage is limited, and in the backcountry satellite devices are often the only reliable option."
          }
        ],
        "link": {
          "label": "Parks Canada: Narrows Peninsula",
          "url": "https://parks.canada.ca/pn-np/sk/princealbert/activ/experiences/randonee-hiking/narrows"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Spruce River Highlands",
      "length": "8.5 km loop",
      "time": "3–4 hours",
      "area": "Highway 263",
      "difficulty": "Difficult",
      "level": "danger",
      "details": {
        "lead": "Parks Canada rates the loop difficult, with steep hills and some exposed roots and rocks. A tower rises 10 m above a hilltop with a view of the Spruce River.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Tower view",
                "text": "Climb the tower for a vista of the Spruce River."
              },
              {
                "title": "Ridge and Anglin Lake",
                "text": "Going clockwise over rollercoaster terrain, the trail reaches a ridge with Anglin Lake in the distance."
              },
              {
                "title": "Wildflowers and colour",
                "text": "Parks Canada calls wildflowers and fall colours especially alluring."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Wet spots",
                "text": "Open slopes give way to level ground that may have wet spots."
              },
              {
                "title": "Trailhead",
                "text": "It is 29 km from the Visitor Centre on Highway 263."
              },
              {
                "title": "Bear country",
                "text": "Stay at least 100 m from a black bear. Bear spray is recommended, and dogs must be on a leash at all times."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The hiking list says 3 hours and the trail page says 3 to 4 hours."
          },
          {
            "label": "Conditions",
            "text": "The Visitor Centre keeps winter hours until May 19, 2027 (closed Monday and Tuesday). The park’s trail conditions page lists only winter ski and snowshoe trails, and the individual trail pages date from 2024, so call 306-663-4522 before you go."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. The fee page is dated December 2025 and does not label its prices by year."
          },
          {
            "label": "Contact",
            "text": "Visitor Centre and information 306-663-4522, toll free 1-888-773-8888, princealbertinfo@pc.gc.ca. Box 100, 969 Lakeview Drive, Waskesiu Lake SK S0J 2Y0."
          },
          {
            "label": "Emergency",
            "text": "Call 911. For wildlife, wildfire, search and rescue or poaching, Parks Canada’s line is 1-877-852-3100. Cell coverage is limited, and in the backcountry satellite devices are often the only reliable option."
          }
        ],
        "link": {
          "label": "Parks Canada: Spruce River Highlands",
          "url": "https://parks.canada.ca/pn-np/sk/princealbert/activ/experiences/randonee-hiking/riviere-spruce-river"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Valleyview Trail Network",
      "length": "28.7 km network",
      "time": "5–6 hours",
      "area": "Valleyview Day Use Area",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "A network of loops that travels through rare rough fescue meadows, in areas frequented by the Sturgeon River plains bison herd.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Lookout",
                "text": "The Valleyview Lookout Trail is 200 m one way, 30 minutes, easy and wheelchair accessible."
              },
              {
                "title": "Easy Loop",
                "text": "4.1 km, easy, about 1 hour. The Stoney Plain Meadow Spur adds 1 km one way."
              },
              {
                "title": "Moderate and Difficult loops",
                "text": "8 km in 2 to 3 hours, and 24.5 km in 8 to 10 hours through Jonassons Flats, a rare fescue grassland."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Camping",
                "text": "Parks Canada notes great random camping opportunities along the Moderate Loop."
              },
              {
                "title": "Bison country",
                "text": "Parks Canada asks for at least 30 m from elk and other ungulates and 100 m from predators. It states no separate bison distance, and the rut makes males more aggressive."
              },
              {
                "title": "Bear country",
                "text": "Stay at least 100 m from a black bear. Bear spray is recommended, and dogs must be on a leash at all times."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The hiking list says 2 to 3 days for the network, the trail page 5 to 6 hours. The Easy Loop is 1 hour on the list and 60 to 90 minutes on the page."
          },
          {
            "label": "Conditions",
            "text": "The Visitor Centre keeps winter hours until May 19, 2027 (closed Monday and Tuesday). The park’s trail conditions page lists only winter ski and snowshoe trails, and the individual trail pages date from 2024, so call 306-663-4522 before you go."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. The fee page is dated December 2025 and does not label its prices by year."
          },
          {
            "label": "Contact",
            "text": "Visitor Centre and information 306-663-4522, toll free 1-888-773-8888, princealbertinfo@pc.gc.ca. Box 100, 969 Lakeview Drive, Waskesiu Lake SK S0J 2Y0."
          },
          {
            "label": "Emergency",
            "text": "Call 911. For wildlife, wildfire, search and rescue or poaching, Parks Canada’s line is 1-877-852-3100. Cell coverage is limited, and in the backcountry satellite devices are often the only reliable option."
          }
        ],
        "link": {
          "label": "Parks Canada: Valleyview",
          "url": "https://parks.canada.ca/pn-np/sk/princealbert/activ/experiences/randonee-hiking/valleyview"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Amyot Lake",
      "length": "2 km one way",
      "time": "1 hour",
      "area": "Valleyview to Amyot Lake",
      "difficulty": "Difficult",
      "level": "danger",
      "details": {
        "lead": "The Sturgeon River plains bison herd frequents the Amyot Lake area, and Parks Canada says this trail remains one of the best places to see these free-ranging bison.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Plains bison",
                "text": "Introduced by the Saskatchewan government in 1969, the herd is one of very few free-ranging plains bison herds."
              },
              {
                "title": "Remote lake",
                "text": "The trail leaves the Valleyview Day Use Area south toward Amyot Lake."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Keep your distance",
                "text": "Parks Canada says to stay at least 30 m from elk and other ungulates and 100 m from predators. It states no separate distance for bison."
              },
              {
                "title": "Never feed",
                "text": "Feeding or luring wildlife with food is unlawful."
              },
              {
                "title": "Bear country",
                "text": "Stay at least 100 m from a black bear. Bear spray is recommended, and dogs must be on a leash at all times."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Getting there",
            "text": "Depart the Valleyview Day Use Area south to the 5.7 km point of the West Side Boundary Trail. The trailhead is also given as 5.2 km from the parking lot along the Valleyview network."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages give no herd size or bison viewing season."
          },
          {
            "label": "Conditions",
            "text": "The Visitor Centre keeps winter hours until May 19, 2027 (closed Monday and Tuesday). The park’s trail conditions page lists only winter ski and snowshoe trails, and the individual trail pages date from 2024, so call 306-663-4522 before you go."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. The fee page is dated December 2025 and does not label its prices by year."
          },
          {
            "label": "Contact",
            "text": "Visitor Centre and information 306-663-4522, toll free 1-888-773-8888, princealbertinfo@pc.gc.ca. Box 100, 969 Lakeview Drive, Waskesiu Lake SK S0J 2Y0."
          },
          {
            "label": "Emergency",
            "text": "Call 911. For wildlife, wildfire, search and rescue or poaching, Parks Canada’s line is 1-877-852-3100. Cell coverage is limited, and in the backcountry satellite devices are often the only reliable option."
          }
        ],
        "link": {
          "label": "Parks Canada: Amyot Lake Trail",
          "url": "https://parks.canada.ca/pn-np/sk/princealbert/activ/experiences/randonee-hiking/amyot"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Grey Owl Trail",
      "length": "19.9 km one way",
      "time": "10–12 hours",
      "area": "Kingsmere Lake",
      "difficulty": "Difficult",
      "level": "danger",
      "details": {
        "lead": "Parks Canada lists the Grey Owl Trail as a difficult 19.9 km one-way route of 10 to 12 hours that follows the eastern shore around Kingsmere Lake. Its page describes Grey Owl’s years in the park.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Boreal forest",
                "text": "Parks Canada says the trail shows the diversity of the boreal forest along Kingsmere Lake’s eastern shore."
              },
              {
                "title": "Grey Owl’s cabin",
                "text": "The trail page tells the story of Grey Owl, who lived on Ajawaan Lake from the 1930s. Parks Canada’s separate page on routes to his cabin was not read here."
              },
              {
                "title": "Two ways in",
                "text": "Follow the trail to the right of the Kingsmere River, or take the rail portage and paddle east along Kingsmere Lake."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Trailhead",
                "text": "It is 32.5 km down the Kingsmere Road. The Kingsmere River Trail, 1.5 km one way, starts at the same place."
              },
              {
                "title": "Boat permit",
                "text": "Watercraft need a free aquatic invasive species certification permit."
              },
              {
                "title": "Bear country",
                "text": "Stay at least 100 m from a black bear. Bear spray is recommended, and dogs must be on a leash at all times."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The hiking list says 20 km one way and the trail page says 19.9 km. The trail page was last modified in May 2024."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no return distance, backcountry campsites, registration, fees or season for this route."
          },
          {
            "label": "Conditions",
            "text": "The Visitor Centre keeps winter hours until May 19, 2027 (closed Monday and Tuesday). The park’s trail conditions page lists only winter ski and snowshoe trails, and the individual trail pages date from 2024, so call 306-663-4522 before you go."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. The fee page is dated December 2025 and does not label its prices by year."
          },
          {
            "label": "Contact",
            "text": "Visitor Centre and information 306-663-4522, toll free 1-888-773-8888, princealbertinfo@pc.gc.ca. Box 100, 969 Lakeview Drive, Waskesiu Lake SK S0J 2Y0."
          },
          {
            "label": "Emergency",
            "text": "Call 911. For wildlife, wildfire, search and rescue or poaching, Parks Canada’s line is 1-877-852-3100. Cell coverage is limited, and in the backcountry satellite devices are often the only reliable option."
          }
        ],
        "link": {
          "label": "Parks Canada: Grey Owl Trail",
          "url": "https://parks.canada.ca/pn-np/sk/princealbert/activ/experiences/randonee-hiking/grey-owl"
        },
        "checked": "December 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '🚗',
      title: 'By Car',
      text: 'The main entrance is about 80 km north of the city of Prince Albert, and about 200 km north of Saskatoon.',
      time: 'Waskesiu Lake townsite',
    },
    {
      icon: '✈️',
      title: 'By Plane',
      text: 'Fly into Saskatoon, then drive north. You will need a car inside the park.',
      time: 'Then continue by car',
    },
    {
      icon: '🗺️',
      title: 'Road Trip',
      text: 'See our Saskatoon to Prince Albert National Park route for stops along the way.',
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
      title: 'Beaver Glen & Red Deer',
      text: 'The main campgrounds near Waskesiu — Beaver Glen (213 sites) and Red Deer (161 full-hookup sites).',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '⛺',
      title: 'Lakeside Campgrounds',
      text: 'Quieter campgrounds at The Narrows, Namekus Lake, and Sandy Lake.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '🏘️',
      title: 'Waskesiu Lake',
      text: 'Cabins, lodges, and hotels in the park’s townsite.',
      links: [
        { label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Waskesiu+Lake', level: 'blue' },
        { label: 'Airbnb', url: 'https://www.airbnb.ca/s/Waskesiu-Lake--Saskatchewan', level: 'danger' },
      ],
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
      title: 'Park Information',
      lines: ['306-663-4522', 'princealbertinfo@pc.gc.ca'],
    },
    {
      icon: '📍',
      title: 'Address',
      text: 'PO Box 100, Waskesiu Lake, SK S0J 2Y0',
    },
    {
      icon: '🚤',
      title: 'Boat Permit',
      text: 'All watercraft need an aquatic invasive species certification permit before entering park waters.',
    },
    {
      icon: '🐻',
      title: 'Bear Country',
      text: 'Lock food away and keep a clean campsite.',
    },
    {
      icon: '🦟',
      title: 'Bugs',
      text: 'Bring repellent for summer hikes near lakes and bogs.',
    },
  ],

  gallery: [],
};

export default PRINCE_ALBERT;
