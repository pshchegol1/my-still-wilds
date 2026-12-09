// Riding Mountain National Park — данные страницы /park/riding-mountain
//
// Фото: снимок от пользователя (/mb/parks/riding-mountain.jpg) — осенний лес
// с жёлтыми берёзами и осинами на склонах (точное место не подтверждено).
// Галереи нет.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, Riding Mountain (главная): территория Договора № 2,
//   работа с анишинабе и первыми нациями Договоров 1, 2, 4; луга, леса,
//   волчьи стаи, орхидеи, озёра и болота; тропы во все сезоны; кемпинг только
//   в отведённых местах, нужен permit; 135 Wasagaming Drive, Wasagaming MB;
//   204-848-7275; rmnp.info@pc.gc.ca; ЧП — 1-877-852-3100; молодёжь
//   бесплатно; Visitor Centre в Wasagaming.
// - Parks Canada, Summer Visitor Guide 2026 (через поиск): Ominnik Marsh
//   1.5 км петля; Grey Owl 7.4 км в одну сторону; Bald Hill 9.5 км в одну
//   сторону; Gorge Creek 5.5 км в одну сторону; J.E.T. 9.8 км.
// - Wikipedia: объявлен 30 мая 1933, открыт в июле; биосферный резерват
//   ЮНЕСКО с 1986; 2,969 км² (на карточках 2,973 → взяли 2,969); на
//   Манитобском уступе; Wasagaming на озере Clear Lake — единственный
//   коммерческий центр; ~13 км до Dauphin, ~95 км до Brandon, ~300 км к
//   северо-западу от Winnipeg; три экосистемы — луга, горная бореальная
//   тайга, восточный лиственный лес; лоси, вапити, волки, одна из самых
//   больших популяций чёрных медведей в Северной Америке, рыси, бобры;
//   вольер Lake Audy — ~40 бизонов от 20, привезённых из Альберты в 1931;
//   233 вида птиц, гагары на Clear Lake; Grey Owl жил в хижине в парке в
//   1931 — хижина доступна по тропе; земли Keeseekoowenin Ojibway изъяты в
//   1935, выселение 1936, возвращены в 1994; >400 км троп; кемпинги
//   Wasagaming, Lake Audy, Moon Lake, Deep Lake, Whirlpool Lake (палатки);
//   22 бэккантри-стоянки; гольф Clear Lake; 336,560 посетителей 2022-23.
// - НЕ использовано: описания троп (в найденном — только длины), даты
//   сезона, расстояние от бизонов в метрах.

const IMAGE = '/mb/parks/riding-mountain.jpg';

export const RIDING_MOUNTAIN = {
  slug: 'riding-mountain',
  name: 'Riding Mountain National Park',
  shortName: 'Riding Mountain',
  province: 'Manitoba',
  tag: 'Manitoba Escarpment · Est. 1933',
  heroImage: IMAGE,
  heroCaption: 'Riding Mountain National Park · MB',
  description:
    'Rising above the Manitoba prairie on the Manitoba Escarpment, Riding Mountain is where grasslands, boreal forest, and eastern hardwood forest meet. Swim at Clear Lake, see bison at Lake Audy, hike to Grey Owl’s cabin — and share the woods with wolves, elk, and black bears.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1933' },
    { label: 'Area', value: '2,969 km²' },
    { label: 'Rating', value: '4.6 ★' },
    { label: 'UNESCO Biosphere', value: 'Since 1986' },
    { label: 'Trails', value: '400+ km' },
    { label: 'Bird Species', value: '233' },
  ],

  badges: ['Three Ecosystems', 'Lake Audy Bison', 'Clear Lake'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 5 },
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 3 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 2 },
  ],

  spotlight: {
    tag: 'Where Ecosystems Meet',
    emoji: '🌲',
    title: 'Three Worlds On One Mountain',
    text: 'Riding Mountain rises from the flat prairie along the Manitoba Escarpment. On top, three ecosystems meet: grasslands, upland boreal forest, and eastern deciduous forest. That mix shelters elk, moose, wolves, and one of the largest black bear populations in North America. Since 1986 the park has been the core of a UNESCO biosphere reserve.',
    stats: [
      { value: '3', label: 'Ecosystems meet here', level: 'safe' },
      { value: '~40', label: 'Bison at Lake Audy', level: 'gold' },
      { value: '400+ km', label: 'Of trails', level: 'blue' },
      { value: '1986', label: 'UNESCO biosphere reserve', level: 'purple' },
    ],
  },

  attractions: [
    {
      name: 'Clear Lake & Wasagaming',
      icon: '🏖️',
      tag: 'Iconic',
      tagLevel: 'gold',
      meta: 'Sandy beaches and unsupervised swimming · Wasagaming, the park’s visitor services hub · Boating needs a permit',
      status: {label:'Motorboats off-season',level:'caution',until:'2027-05-15'},
      details: {
        "lead": "Parks Canada calls Clear Lake, with its sandy beaches and clear water, the most popular spot for swimming in the park. Wasagaming on its shore is the park’s Visitor Services Centre, reached from Highway 10.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Main beach",
                "text": "The Wasagaming beach has change rooms, washrooms and an outdoor shower."
              },
              {
                "title": "More swimming spots",
                "text": "Parks Canada also names Lake Katherine, Lake Audy and Moon Lake."
              },
              {
                "title": "Things to do",
                "text": "The activities list includes canoeing and kayaking, sailboating, kite surfing, cycling, golf, tennis and picnicking."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "No lifeguards",
                "text": "All swimming areas are unsupervised."
              },
              {
                "title": "Swimmer’s itch",
                "text": "A small parasite in most park waters can cause itching. Parks Canada suggests coating skin with mineral or cooking oil, or rubbing it vigorously with a towel."
              },
              {
                "title": "Clean, Drain, Dry",
                "text": "Required before launching. Zebra mussels are in Clear Lake, so every watercraft carrying more than one person must be inspected and permitted. Provincial inspections are not valid in national parks."
              },
              {
                "title": "No-wake zone",
                "text": "Motorboats must stay under 10 km/h within 150 m of shore."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Boating season",
            "text": "The Boat Cove inspection station closed for the season on October 12, 2026. Motorized and trailered watercraft are no longer permitted on Clear Lake, but non-motorized craft may be used with a valid permit. The badge date of May 15, 2027 is an estimate: Parks Canada only says the season resumes in spring, and preparation for 2027 is underway, with a possible motorized launch fee in 2027."
          },
          {
            "label": "2026 rules",
            "text": "Last season motorized boats needed a mandatory tag, were not allowed on Mondays and Tuesdays, and faced a 45-day quarantine from June 8. Whether the same rules return in 2027 is not stated. Inspection staff: 204-396-4579. The maximum fine is $25,000."
          },
          {
            "label": "Work in town",
            "text": "A bulletin of November 6, 2026 announces tree clearing along the lakeshore and FireSmart work at Wasagaming Campground. Small sections of the Lakeshore Trail may close temporarily."
          },
          {
            "label": "Not found",
            "text": "The pages read give no size for the lake, no swimming season dates and no loon information. Shops and restaurants are not listed on Parks Canada’s pages, which link to an outside site."
          },
          {
            "label": "Hours",
            "text": "The Visitor Centre is open Friday to Monday, 9 am to 1 pm and 2 pm to 4:30 pm, and closed Tuesday to Thursday (page dated October 2026; seasonal dates are not stated). The South Gate is staffed Friday 12 pm to 8 pm and Saturday and Sunday 10 am to 6 pm; the North Gate is closed for the season."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free (fee page dated September 2026). The watercraft page mentions free entry through the Canada Strong program for summer 2026, which the fee page does not show, so check before you go."
          },
          {
            "label": "Contact",
            "text": "Park office 204-848-7275, rmnp.info@pc.gc.ca. Visitor Centre at 135 Wasagaming Drive, PO Box 299, Onanole MB R0J 1N0."
          },
          {
            "label": "Emergency",
            "text": "Dial 911. Cell coverage is limited in the park. Parks Canada Dispatch 1-877-852-3100; local RCMP 204-848-2442."
          }
        ],
        "link": {
          "label": "Parks Canada: watercraft and park waters",
          "url": "https://parks.canada.ca/pn-np/mb/riding/activ/moto-boat"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Lake Audy Bison',
      icon: '🦬',
      tag: 'Wildlife',
      tagLevel: 'danger',
      meta: 'About 40 plains bison in a 500-hectare enclosure · Drive in by vehicle · Do not leave your car',
      details: {
        "lead": "The Lake Audy Bison Enclosure holds a captive herd of about 40 plains bison on 500 hectares, divided into winter and summer pastures. Visitors drive in over the cattle guards to see them up close.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Drive-through viewing",
                "text": "You must use a motor vehicle to access the enclosure, from Lake Audy Road off Highway 10 or Provincial Road 354."
              },
              {
                "title": "Two pastures",
                "text": "In early summer the bison move to the south enclosure. In fall the herd, except mature bulls, moves to the north enclosure."
              },
              {
                "title": "Camp nearby",
                "text": "Lake Audy Campground is 41 km west of Wasagaming, with 28 unserviced sites, open mid-May to mid-October."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Stay in your vehicle",
                "text": "Bison are wild animals. Do not approach them or leave your vehicle. You may be fined."
              },
              {
                "title": "Bear country",
                "text": "Parks Canada keeps a “bare campsite” policy at all times. From May 1 to October 31, you may not stay within 100 m of a bear or moose along Highway 10, Highway 19 and Lake Audy Road unless you are fully inside a vehicle."
              },
              {
                "title": "Check the roads",
                "text": "Check road conditions with the park before you go."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "History",
            "text": "Bison were re-introduced in 1931 with 20 animals from Wainwright, Alberta. That herd had bovine tuberculosis and was destroyed, then replaced by 10 plains bison from Elk Island National Park in the 1940s. The present herd descends from them. This corrects the earlier “descended from 20 animals” wording."
          },
          {
            "label": "Herd size",
            "text": "About 40 animals now. The enclosure supports roughly 35 to 40, and surplus animals are sold when the herd exceeds 50."
          },
          {
            "label": "Conflict",
            "text": "The road conditions page (October 30, 2026) lists Lake Audy Road and the road to the Bison Enclosure as open, but its road table also carries Lake Audy bison roads with the word “Closed” and a blank status. Call the park before driving out. The bison page itself is dated July 2024."
          },
          {
            "label": "Not found",
            "text": "The pages read give no enclosure season dates, no numeric viewing distance for bison and no dog rules for the enclosure. The 100 m rule covers only bears and moose."
          },
          {
            "label": "Hours",
            "text": "The Visitor Centre is open Friday to Monday, 9 am to 1 pm and 2 pm to 4:30 pm, and closed Tuesday to Thursday (page dated October 2026; seasonal dates are not stated). The South Gate is staffed Friday 12 pm to 8 pm and Saturday and Sunday 10 am to 6 pm; the North Gate is closed for the season."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free (fee page dated September 2026). The watercraft page mentions free entry through the Canada Strong program for summer 2026, which the fee page does not show, so check before you go."
          },
          {
            "label": "Contact",
            "text": "Park office 204-848-7275, rmnp.info@pc.gc.ca. Visitor Centre at 135 Wasagaming Drive, PO Box 299, Onanole MB R0J 1N0."
          },
          {
            "label": "Emergency",
            "text": "Dial 911. Cell coverage is limited in the park. Parks Canada Dispatch 1-877-852-3100; local RCMP 204-848-2442."
          }
        ],
        "link": {
          "label": "Parks Canada: plains bison",
          "url": "https://parks.canada.ca/pn-np/mb/riding/nature/animals/mammals/bison"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Grey Owl’s Cabin',
      icon: '🛖',
      tag: 'History',
      tagLevel: 'purple',
      meta: '14.8 km return, moderate · Beaver Lodge Lake · Cabin named for the first naturalist hired for the national parks',
      details: {
        "lead": "Parks Canada says Archie Belaney, known as Grey Owl, called this place home during a six-month stay at Beaver Lodge Lake. The cabin is at the end of the Grey Owl Trail, a moderate 14.8 km return hike.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Grey Owl’s cabin",
                "text": "Parks Canada says it is named after the first naturalist hired to inspire Canadians to support the creation and protection of national parks."
              },
              {
                "title": "Boreal forest",
                "text": "The trail runs through the park’s boreal forest."
              },
              {
                "title": "Winter option",
                "text": "In winter you can ski to a warming hut, and the Grey Owl route is listed in the winter trail guide at 14.8 km return."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Trail condition",
                "text": "On the trail conditions page both sections of the Grey Owl Trail read “Good” (December 1, 2026) and the trail was recently cleared of fallen trees."
              },
              {
                "title": "Back-country sites",
                "text": "Back-country campsites are open year-round and must be reserved online before arrival."
              },
              {
                "title": "Bear country",
                "text": "Parks Canada keeps a “bare campsite” policy at all times. From May 1 to October 31, you may not stay within 100 m of a bear or moose along Highway 10, Highway 19 and Lake Audy Road unless you are fully inside a vehicle."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Distance",
            "text": "The trail guide gives 14.8 km return, which matches the 7.4 km one way shown earlier on this site. The Kinosao Trail is a 1.9 km connection, and the guide says the cabin is about 6 km further."
          },
          {
            "label": "Not found",
            "text": "The pages read give no hiking time, no years for Grey Owl’s stay, no details for the cabin or its campsite, no back-country fee and no seasonal closure. The earlier “1931” and “working to bring back beavers” wording is not on Parks Canada’s pages and was removed."
          },
          {
            "label": "Hours",
            "text": "The Visitor Centre is open Friday to Monday, 9 am to 1 pm and 2 pm to 4:30 pm, and closed Tuesday to Thursday (page dated October 2026; seasonal dates are not stated). The South Gate is staffed Friday 12 pm to 8 pm and Saturday and Sunday 10 am to 6 pm; the North Gate is closed for the season."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free (fee page dated September 2026). The watercraft page mentions free entry through the Canada Strong program for summer 2026, which the fee page does not show, so check before you go."
          },
          {
            "label": "Contact",
            "text": "Park office 204-848-7275, rmnp.info@pc.gc.ca. Visitor Centre at 135 Wasagaming Drive, PO Box 299, Onanole MB R0J 1N0."
          },
          {
            "label": "Emergency",
            "text": "Dial 911. Cell coverage is limited in the park. Parks Canada Dispatch 1-877-852-3100; local RCMP 204-848-2442."
          }
        ],
        "link": {
          "label": "Parks Canada: summer trail guide",
          "url": "https://parks.canada.ca/pn-np/mb/riding/visit/activ4/activ6"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Bald Hill',
      icon: '⛰️',
      tag: 'Viewpoint',
      tagLevel: 'olive',
      meta: 'Difficult · 11 km return to the viewpoint · Tracked for skiing in winter',
      details: {
        "lead": "Parks Canada says the difficult Bald Hill trail has a reputation for providing one of the best views in the park. It lists an 11 km return trip to the Bald Hill viewpoint and back.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Escarpment view",
                "text": "One of the best views in Riding Mountain, from the viewpoint at the top."
              },
              {
                "title": "Two segments",
                "text": "The guide lists Reeves to J.E.T. at 1.9 km and J.E.T. to the North Escarpment at 4.3 km, both difficult."
              },
              {
                "title": "Shared use",
                "text": "The guide shows hiking, cycling and horse symbols for the trail."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Use caution",
                "text": "The conditions page lists the segments as “Fair”, with short sections of tread erosion and possible fallen trees (September 2026), and the Bald Hill Lookout as “Good” (October 1, 2026)."
              },
              {
                "title": "Winter",
                "text": "The lower part from the East Trailhead to the J.E.T. junction is tracked for cross-country skiing. The Lower Bald Hill Ski Trail is easy, 5.2 km return."
              },
              {
                "title": "Bear country",
                "text": "Parks Canada keeps a “bare campsite” policy at all times. From May 1 to October 31, you may not stay within 100 m of a bear or moose along Highway 10, Highway 19 and Lake Audy Road unless you are fully inside a vehicle."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "This site said 9.5 km one way. The trail guide gives 11 km return and segments of 1.9 km and 4.3 km, without saying which start point the 11 km uses."
          },
          {
            "label": "Not found",
            "text": "The pages read give no hiking time, no trailhead address and no season or rules specific to Bald Hill. The conditions dates are from autumn 2026, so check the live page."
          },
          {
            "label": "Hours",
            "text": "The Visitor Centre is open Friday to Monday, 9 am to 1 pm and 2 pm to 4:30 pm, and closed Tuesday to Thursday (page dated October 2026; seasonal dates are not stated). The South Gate is staffed Friday 12 pm to 8 pm and Saturday and Sunday 10 am to 6 pm; the North Gate is closed for the season."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free (fee page dated September 2026). The watercraft page mentions free entry through the Canada Strong program for summer 2026, which the fee page does not show, so check before you go."
          },
          {
            "label": "Contact",
            "text": "Park office 204-848-7275, rmnp.info@pc.gc.ca. Visitor Centre at 135 Wasagaming Drive, PO Box 299, Onanole MB R0J 1N0."
          },
          {
            "label": "Emergency",
            "text": "Dial 911. Cell coverage is limited in the park. Parks Canada Dispatch 1-877-852-3100; local RCMP 204-848-2442."
          }
        ],
        "link": {
          "label": "Parks Canada: trail conditions",
          "url": "https://parks.canada.ca/pn-np/mb/riding/visit/activ4/etat-sentiers-trail-conditions"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Ominnik Marsh',
      icon: '🦫',
      iconSrc: '/icons/attractions/marsh-thin.svg',
      tag: 'Easy Walk',
      tagLevel: 'safe',
      meta: '0.5 km loop · Floating boardwalk · Easy',
      details: {
        "lead": "Parks Canada: “From bulrushes to beavers, Ominnik Marsh has it all!” An easy 0.5 km loop follows a floating boardwalk through the marsh.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Floating boardwalk",
                "text": "Listen to the marsh come alive as you follow the boardwalk."
              },
              {
                "title": "Marsh Kit",
                "text": "Parks Canada suggests visiting Friends of Riding Mountain to rent a Marsh Kit."
              },
              {
                "title": "Year-round",
                "text": "The winter trail guide lists it as an easy 0.5 km loop for snowshoeing and walking."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Condition",
                "text": "The conditions page read “Good” on November 6, 2026."
              },
              {
                "title": "Trailhead",
                "text": "The South Lake text mentions the Ominnik Marsh trailhead. Parking appears as a separate point on the map."
              },
              {
                "title": "Bear country",
                "text": "Parks Canada keeps a “bare campsite” policy at all times. From May 1 to October 31, you may not stay within 100 m of a bear or moose along Highway 10, Highway 19 and Lake Audy Road unless you are fully inside a vehicle."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "This site said a 1.5 km loop. Parks Canada’s summer and winter guides both say 0.5 km, so the card now uses 0.5 km."
          },
          {
            "label": "Not found",
            "text": "The pages read give no hiking time, no trailhead address, no Marsh Kit price and no season details."
          },
          {
            "label": "Hours",
            "text": "The Visitor Centre is open Friday to Monday, 9 am to 1 pm and 2 pm to 4:30 pm, and closed Tuesday to Thursday (page dated October 2026; seasonal dates are not stated). The South Gate is staffed Friday 12 pm to 8 pm and Saturday and Sunday 10 am to 6 pm; the North Gate is closed for the season."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free (fee page dated September 2026). The watercraft page mentions free entry through the Canada Strong program for summer 2026, which the fee page does not show, so check before you go."
          },
          {
            "label": "Contact",
            "text": "Park office 204-848-7275, rmnp.info@pc.gc.ca. Visitor Centre at 135 Wasagaming Drive, PO Box 299, Onanole MB R0J 1N0."
          },
          {
            "label": "Emergency",
            "text": "Dial 911. Cell coverage is limited in the park. Parks Canada Dispatch 1-877-852-3100; local RCMP 204-848-2442."
          }
        ],
        "link": {
          "label": "Parks Canada: summer trail guide",
          "url": "https://parks.canada.ca/pn-np/mb/riding/visit/activ4/activ6"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Winter Trails',
      icon: '⛷️',
      tag: 'Snow Sports',
      tagLevel: 'blue',
      meta: 'Nearly 130 km of winter trails · Skiing, snowshoeing and fat biking · Some volunteer-groomed',
      details: {
        "lead": "Parks Canada says cross-country skiing, snowshoeing or fat biking on one of the nearly 130 km of winter trails is the best way to enjoy the park in winter.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Groomed by volunteers",
                "text": "Deep Lake and Moose Lake are groomed and maintained by volunteers, and Flat Lake is maintained by volunteers."
              },
              {
                "title": "Lit trails",
                "text": "Much of the Wasagaming townsite network is lit for the long winter nights."
              },
              {
                "title": "Warming hut",
                "text": "The Grey Owl route leads to a warming hut for a warm drink."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Longer routes",
                "text": "The winter guide lists Grey Owl (14.8 km return), Hilton (11.8 km return), Moon Lake (9.5 km loop, difficult) and Crawford Creek (10.1 km return, difficult)."
              },
              {
                "title": "Check the guide",
                "text": "The trail conditions page has no winter conditions and only links to the winter trail guide."
              },
              {
                "title": "Winter safety",
                "text": "Parks Canada links a winter safety page from the conditions page."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Closures",
            "text": "The conditions page lists construction closures on Crawford Creek and Edwards Creek (September 2026), Moon Lake (November 10, 2026) and an Edwards Creek short loop. Bulletins also list area closures for the North trails and Strathclair Trail. The Strathclair entry reads both “Caution” and “Closed”."
          },
          {
            "label": "Conflict",
            "text": "The Arrowhead trail is 3.4 km in the summer guide but 3.2 km in the winter guide."
          },
          {
            "label": "Not found",
            "text": "The pages read give no winter avalanche or ice safety details, no winter permit rules and no hours for the winter activities page, which was not read. The winter guide is dated February 2026."
          },
          {
            "label": "Hours",
            "text": "The Visitor Centre is open Friday to Monday, 9 am to 1 pm and 2 pm to 4:30 pm, and closed Tuesday to Thursday (page dated October 2026; seasonal dates are not stated). The South Gate is staffed Friday 12 pm to 8 pm and Saturday and Sunday 10 am to 6 pm; the North Gate is closed for the season."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free (fee page dated September 2026). The watercraft page mentions free entry through the Canada Strong program for summer 2026, which the fee page does not show, so check before you go."
          },
          {
            "label": "Contact",
            "text": "Park office 204-848-7275, rmnp.info@pc.gc.ca. Visitor Centre at 135 Wasagaming Drive, PO Box 299, Onanole MB R0J 1N0."
          },
          {
            "label": "Emergency",
            "text": "Dial 911. Cell coverage is limited in the park. Parks Canada Dispatch 1-877-852-3100; local RCMP 204-848-2442."
          }
        ],
        "link": {
          "label": "Parks Canada: winter trail guide",
          "url": "https://parks.canada.ca/pn-np/mb/riding/visit/activ4/activ5"
        },
        "checked": "December 2026"
      },
    },
  ],

  wildlifeWarning:
    'Riding Mountain has one of the largest black bear populations in North America — store food properly and keep a clean camp. Wolves, elk, and moose live here too: keep your distance, keep pets leashed, and never feed wildlife. Watch for animals on the roads at dawn and dusk.',
  wildlife: [
    { name: 'Black Bear', level: 'danger', chance: '★★★★☆ Common' },
    { name: 'Plains Bison', level: 'danger', chance: '★★★★★ Lake Audy' },
    { name: 'Elk', level: 'caution', chance: '★★★☆☆ Meadows' },
    { name: 'Gray Wolf', level: 'caution', chance: '★☆☆☆☆ Rarely seen' },
    { name: 'Common Loon', level: 'safe', chance: '★★★★☆ Clear Lake' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'June — August',
      level: 'safe',
      text: 'Beach days at Clear Lake, camping, and hiking. Wasagaming is busiest in July and August — reserve campsites early.',
      rating: 5,
      note: 'Main season',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September — October',
      level: 'danger',
      text: 'Fall colour across the forests and quieter trails with cooler hiking weather.',
      rating: 5,
      note: 'Fall colours',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'November — March',
      level: 'caution',
      text: 'Trails stay open for winter use — cross-country skiing and snowshoeing. Check road and trail conditions.',
      rating: 3,
      note: 'Ski & snowshoe',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'April — May',
      level: 'olive',
      text: 'Snowmelt and muddy trails. Services gradually open — check hours before visiting.',
      rating: 2,
      note: 'Mud season',
    },
  ],

  trailsNote: {
    title: 'Check Closures Before You Go',
    text: 'Parks Canada does not rank its trails by popularity, so this list starts with the short walks near Wasagaming, then the Grey Owl, East Escarpment and Moon Lake routes. Check trail conditions before longer hikes. Crawford Creek, Edwards Creek, the Edwards Connector and part of Strathclair are closed until further notice, with Moon Lake partly closed. Backcountry trips need a national park camping permit and an entry pass, and you can camp only at designated sites.',
  },

  trailsUrl: 'https://pc.gc.ca/pn-np/mb/riding/visit/activ4/etat-sentiers-trail-conditions',
  trailsLinkLabel: 'Trail Conditions On Parks Canada',
  trails: [
    {
      "name": "Ominnik Marsh",
      "length": "0.5 km loop",
      "area": "Wasagaming",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "A floating boardwalk through the marsh. Parks Canada: “From bulrushes to beavers, Ominnik Marsh has it all!”",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Floating boardwalk",
                "text": "Listen to the marsh come alive as you follow the boardwalk."
              },
              {
                "title": "Marsh Kit",
                "text": "Friends of Riding Mountain rents a Marsh Kit for a deeper look."
              },
              {
                "title": "Winter too",
                "text": "The winter guide lists it for snowshoeing and walking."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Condition",
                "text": "The conditions page read “Good” on November 6, 2026."
              },
              {
                "title": "Trailhead",
                "text": "The South Lake trail can also be reached from the Ominnik Marsh trailhead."
              },
              {
                "title": "Bear country",
                "text": "From May 1 to October 31, you may not stay within 100 m of a bear or moose along Highway 10, Highway 19 and Lake Audy Road unless you are fully inside a vehicle. A “bare campsite” policy applies in the campgrounds."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "The guide gives no hiking time. The guide gives no trailhead address, Marsh Kit price or season. It shows hiking only, with no bike symbol."
          },
          {
            "label": "Conditions",
            "text": "Parks Canada’s trail conditions page is dated September 2026, but some of its comments are from October to December 2026, so check it before you go. The summer guide is dated August 2026."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free (fee page dated September 2026)."
          },
          {
            "label": "Contact",
            "text": "Park office 204-848-7275, rmnp.info@pc.gc.ca. Visitor Centre at 135 Wasagaming Drive, PO Box 299, Onanole MB R0J 1N0."
          },
          {
            "label": "Emergency",
            "text": "Dial 911. Cell coverage is limited in the park, and unreliable in the backcountry. Parks Canada Dispatch 1-877-852-3100; local RCMP 204-848-2442."
          }
        ],
        "link": {
          "label": "Parks Canada: summer trail guide",
          "url": "https://parks.canada.ca/pn-np/mb/riding/visit/activ4/activ6"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Lakeshore Trail",
      "length": "3.6 km + 2.5 km",
      "area": "Wasagaming",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "Two easy sections along the Clear Lake shore: Main Beach to Deep Bay on gravel, then Deep Bay to the Wishing Well on pavement, along the old Lakeshore Road.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Main Beach to Deep Bay",
                "text": "A gravel section of 3.6 km with public docks along the way. Parks Canada suggests it for a morning run or walk."
              },
              {
                "title": "Deep Bay to Wishing Well",
                "text": "A paved 2.5 km section, suitable for strollers, ending at the Wishing Well and gardens."
              },
              {
                "title": "Hike or bike",
                "text": "The guide shows hiking and cycling for both sections."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Temporary closures",
                "text": "A bulletin of November 6, 2026 says small sections of the Lakeshore Trail may close temporarily during tree clearing and FireSmart work."
              },
              {
                "title": "Condition",
                "text": "Listed “Good” on November 4, 2026."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "The guide gives no hiking time. The guide does not say whether the sections are loops or one way."
          },
          {
            "label": "Conditions",
            "text": "Parks Canada’s trail conditions page is dated September 2026, but some of its comments are from October to December 2026, so check it before you go. The summer guide is dated August 2026."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free (fee page dated September 2026)."
          },
          {
            "label": "Contact",
            "text": "Park office 204-848-7275, rmnp.info@pc.gc.ca. Visitor Centre at 135 Wasagaming Drive, PO Box 299, Onanole MB R0J 1N0."
          },
          {
            "label": "Emergency",
            "text": "Dial 911. Cell coverage is limited in the park, and unreliable in the backcountry. Parks Canada Dispatch 1-877-852-3100; local RCMP 204-848-2442."
          }
        ],
        "link": {
          "label": "Parks Canada: trail conditions",
          "url": "https://parks.canada.ca/pn-np/mb/riding/visit/activ4/etat-sentiers-trail-conditions"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Arrowhead",
      "length": "3.4 km loop",
      "area": "Wasagaming",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "A family-friendly loop through rolling glacial terrain near Wasagaming.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Rolling glacial terrain",
                "text": "Parks Canada calls the trail family friendly."
              },
              {
                "title": "Beaver pond",
                "text": "Keep an eye out for the beaver in the pond and try to spot its lodge."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Condition",
                "text": "Listed “Good” on November 14, 2026, recently cleared of fallen trees."
              },
              {
                "title": "Hike or bike",
                "text": "The guide shows hiking and cycling."
              },
              {
                "title": "Bear country",
                "text": "From May 1 to October 31, you may not stay within 100 m of a bear or moose along Highway 10, Highway 19 and Lake Audy Road unless you are fully inside a vehicle. A “bare campsite” policy applies in the campgrounds."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The summer guide gives 3.4 km, the winter guide 3.2 km."
          },
          {
            "label": "Not found",
            "text": "The guide gives no hiking time. The guide gives no trailhead."
          },
          {
            "label": "Conditions",
            "text": "Parks Canada’s trail conditions page is dated September 2026, but some of its comments are from October to December 2026, so check it before you go. The summer guide is dated August 2026."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free (fee page dated September 2026)."
          },
          {
            "label": "Contact",
            "text": "Park office 204-848-7275, rmnp.info@pc.gc.ca. Visitor Centre at 135 Wasagaming Drive, PO Box 299, Onanole MB R0J 1N0."
          },
          {
            "label": "Emergency",
            "text": "Dial 911. Cell coverage is limited in the park, and unreliable in the backcountry. Parks Canada Dispatch 1-877-852-3100; local RCMP 204-848-2442."
          }
        ],
        "link": {
          "label": "Parks Canada: summer trail guide",
          "url": "https://parks.canada.ca/pn-np/mb/riding/visit/activ4/activ6"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Grey Owl",
      "length": "14.8 km return",
      "area": "To Grey Owl’s cabin",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "The route to the cabin where Archie Belaney, known as Grey Owl, lived during a six-month stay at Beaver Lodge Lake.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Grey Owl’s cabin",
                "text": "Named after the first naturalist hired to inspire Canadians to support the creation and protection of national parks."
              },
              {
                "title": "Warming hut",
                "text": "In winter you can ski the route to a warming hut for a warm drink."
              },
              {
                "title": "Hike or bike",
                "text": "The guide shows hiking and cycling."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Shorter option",
                "text": "The 1.9 km Kinosao Trail parallels the Brûlé Trail and joins the Grey Owl Trail. Day hikers can close a 7.5 km loop, or continue about 6 km to the cabin."
              },
              {
                "title": "Condition",
                "text": "Both sections read “Good” on December 1, 2026, recently cleared of fallen trees."
              },
              {
                "title": "Back-country camping",
                "text": "Back-country campsites must be reserved online before arrival."
              },
              {
                "title": "Bear country",
                "text": "From May 1 to October 31, you may not stay within 100 m of a bear or moose along Highway 10, Highway 19 and Lake Audy Road unless you are fully inside a vehicle. A “bare campsite” policy applies in the campgrounds."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "The guide gives no hiking time. The guide gives no cabin hours or campsite details."
          },
          {
            "label": "Conditions",
            "text": "Parks Canada’s trail conditions page is dated September 2026, but some of its comments are from October to December 2026, so check it before you go. The summer guide is dated August 2026."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free (fee page dated September 2026)."
          },
          {
            "label": "Contact",
            "text": "Park office 204-848-7275, rmnp.info@pc.gc.ca. Visitor Centre at 135 Wasagaming Drive, PO Box 299, Onanole MB R0J 1N0."
          },
          {
            "label": "Emergency",
            "text": "Dial 911. Cell coverage is limited in the park, and unreliable in the backcountry. Parks Canada Dispatch 1-877-852-3100; local RCMP 204-848-2442."
          }
        ],
        "link": {
          "label": "Parks Canada: Grey Owl on the trail guide",
          "url": "https://parks.canada.ca/pn-np/mb/riding/visit/activ4/activ6"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Bald Hill",
      "length": "11 km return",
      "area": "East Escarpment",
      "difficulty": "Difficult",
      "level": "danger",
      "details": {
        "lead": "A difficult trail with a reputation for one of the best views in Riding Mountain. The guide lists Reeves to J.E.T. at 1.9 km and J.E.T. to the North Escarpment at 4.3 km, with an 11 km return trip to the viewpoint.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Escarpment view",
                "text": "One of the best views in the park, from the lookout."
              },
              {
                "title": "Two starts",
                "text": "Begin at either the East trailhead or the North Escarpment trailhead. From the North Escarpment trailhead the trail is downhill."
              },
              {
                "title": "Winter skiing",
                "text": "The lower part from the East Trailhead to the J.E.T. junction is tracked for cross-country skiing."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Use caution",
                "text": "The segments were “Fair” in September 2026, with short sections of tread erosion and possible fallen trees. The Lookout was “Good” on October 1, 2026."
              },
              {
                "title": "Hike, bike or ride",
                "text": "The guide shows hiking, cycling and horseback."
              },
              {
                "title": "Bear country",
                "text": "From May 1 to October 31, you may not stay within 100 m of a bear or moose along Highway 10, Highway 19 and Lake Audy Road unless you are fully inside a vehicle. A “bare campsite” policy applies in the campgrounds."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "This site said 9.5 km one way. The guide gives 11 km return, without saying which start the figure uses."
          },
          {
            "label": "Not found",
            "text": "The guide gives no hiking time."
          },
          {
            "label": "Conditions",
            "text": "Parks Canada’s trail conditions page is dated September 2026, but some of its comments are from October to December 2026, so check it before you go. The summer guide is dated August 2026."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free (fee page dated September 2026)."
          },
          {
            "label": "Contact",
            "text": "Park office 204-848-7275, rmnp.info@pc.gc.ca. Visitor Centre at 135 Wasagaming Drive, PO Box 299, Onanole MB R0J 1N0."
          },
          {
            "label": "Emergency",
            "text": "Dial 911. Cell coverage is limited in the park, and unreliable in the backcountry. Parks Canada Dispatch 1-877-852-3100; local RCMP 204-848-2442."
          }
        ],
        "link": {
          "label": "Parks Canada: summer trail guide",
          "url": "https://parks.canada.ca/pn-np/mb/riding/visit/activ4/activ6"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Gorge Creek",
      "length": "6.4 km one way",
      "area": "East Escarpment",
      "difficulty": "Difficult",
      "level": "danger",
      "details": {
        "lead": "A hike-only trail with views, fern-filled creeks and “goat paths”. Leave a vehicle at the Birches trailhead and walk uphill.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Ferns and creeks",
                "text": "The trail follows fern-filled creeks."
              },
              {
                "title": "Views",
                "text": "Parks Canada mentions views and goat paths along the way."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "No bikes",
                "text": "Biking is not permitted on this trail."
              },
              {
                "title": "Poison ivy",
                "text": "The conditions page says to beware of poison ivy."
              },
              {
                "title": "Caution",
                "text": "Listed “Caution” on November 11, 2026, with extensive trail erosion and possible fallen trees."
              },
              {
                "title": "Bear country",
                "text": "From May 1 to October 31, you may not stay within 100 m of a bear or moose along Highway 10, Highway 19 and Lake Audy Road unless you are fully inside a vehicle. A “bare campsite” policy applies in the campgrounds."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The summer guide rates it Difficult and says “not a loop”, without a one-way or return label. The conditions page rates it Moderate. This site said 5.5 km one way."
          },
          {
            "label": "Not found",
            "text": "The guide gives no hiking time."
          },
          {
            "label": "Conditions",
            "text": "Parks Canada’s trail conditions page is dated September 2026, but some of its comments are from October to December 2026, so check it before you go. The summer guide is dated August 2026."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free (fee page dated September 2026)."
          },
          {
            "label": "Contact",
            "text": "Park office 204-848-7275, rmnp.info@pc.gc.ca. Visitor Centre at 135 Wasagaming Drive, PO Box 299, Onanole MB R0J 1N0."
          },
          {
            "label": "Emergency",
            "text": "Dial 911. Cell coverage is limited in the park, and unreliable in the backcountry. Parks Canada Dispatch 1-877-852-3100; local RCMP 204-848-2442."
          }
        ],
        "link": {
          "label": "Parks Canada: summer trail guide",
          "url": "https://parks.canada.ca/pn-np/mb/riding/visit/activ4/activ6"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Oak Ridge",
      "length": "3.1 or 6.5 km loop",
      "area": "East Escarpment",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "A short or a long loop with views over Scott Creek through oak and hazel groves.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Scott Creek views",
                "text": "The loop looks out over Scott Creek."
              },
              {
                "title": "Oak and hazel",
                "text": "Groves of oak and hazel line the route."
              },
              {
                "title": "Agassiz Day Use",
                "text": "The Agassiz Day Use area is further up the road."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Combine it",
                "text": "The 1.6 km Scott Creek trail shares a trailhead and leads to a back-country campsite beside the creek."
              },
              {
                "title": "Condition",
                "text": "Listed “Good” on November 13, 2026."
              },
              {
                "title": "Bear country",
                "text": "From May 1 to October 31, you may not stay within 100 m of a bear or moose along Highway 10, Highway 19 and Lake Audy Road unless you are fully inside a vehicle. A “bare campsite” policy applies in the campgrounds."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "The guide gives no hiking time. The guide gives no trailhead address."
          },
          {
            "label": "Conditions",
            "text": "Parks Canada’s trail conditions page is dated September 2026, but some of its comments are from October to December 2026, so check it before you go. The summer guide is dated August 2026."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free (fee page dated September 2026)."
          },
          {
            "label": "Contact",
            "text": "Park office 204-848-7275, rmnp.info@pc.gc.ca. Visitor Centre at 135 Wasagaming Drive, PO Box 299, Onanole MB R0J 1N0."
          },
          {
            "label": "Emergency",
            "text": "Dial 911. Cell coverage is limited in the park, and unreliable in the backcountry. Parks Canada Dispatch 1-877-852-3100; local RCMP 204-848-2442."
          }
        ],
        "link": {
          "label": "Parks Canada: summer trail guide",
          "url": "https://parks.canada.ca/pn-np/mb/riding/visit/activ4/activ6"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Moon Lake",
      "status": {
        "label": "Section closed",
        "level": "closed",
        "until": "2027-06-01"
      },
      "length": "9.5 km loop",
      "area": "Riding Mountain Parkway",
      "difficulty": "Difficult",
      "level": "danger",
      "details": {
        "lead": "A difficult loop along the shore of Moon Lake through spruce and fir. Expect a number of wet crossings.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Lakeshore forest",
                "text": "Spruce and fir grow along the shore."
              },
              {
                "title": "Animal tracks",
                "text": "Parks Canada says many animal tracks line the trail."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Wet crossings",
                "text": "Expect a number of wet crossings."
              },
              {
                "title": "Respect closures",
                "text": "Respect all posted notices and signs in the construction area."
              },
              {
                "title": "Bear country",
                "text": "From May 1 to October 31, you may not stay within 100 m of a bear or moose along Highway 10, Highway 19 and Lake Audy Road unless you are fully inside a vehicle. A “bare campsite” policy applies in the campgrounds."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Closure",
            "text": "A trail section has been closed since November 6, 2026 “until further notice” because of bridge replacement and active construction. The badge date of June 1, 2027 is an estimate: no reopening date is stated."
          },
          {
            "label": "Not found",
            "text": "The guide gives no hiking time."
          },
          {
            "label": "Conditions",
            "text": "Parks Canada’s trail conditions page is dated September 2026, but some of its comments are from October to December 2026, so check it before you go. The summer guide is dated August 2026."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free (fee page dated September 2026)."
          },
          {
            "label": "Contact",
            "text": "Park office 204-848-7275, rmnp.info@pc.gc.ca. Visitor Centre at 135 Wasagaming Drive, PO Box 299, Onanole MB R0J 1N0."
          },
          {
            "label": "Emergency",
            "text": "Dial 911. Cell coverage is limited in the park, and unreliable in the backcountry. Parks Canada Dispatch 1-877-852-3100; local RCMP 204-848-2442."
          }
        ],
        "link": {
          "label": "Parks Canada: trail conditions",
          "url": "https://parks.canada.ca/pn-np/mb/riding/visit/activ4/etat-sentiers-trail-conditions"
        },
        "checked": "December 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '🚗',
      title: 'By Car',
      text: 'About 300 km northwest of Winnipeg. Wasagaming, on Clear Lake, is at the south entrance — about 95 km north of Brandon.',
      time: '~300 km from Winnipeg',
    },
    {
      icon: '🏘️',
      title: 'From Dauphin',
      text: 'Dauphin is just north of the park, about 13 km from its boundary.',
      time: 'North side',
    },
    {
      icon: '🗺️',
      title: 'Road Trip',
      text: 'See our Winnipeg to Riding Mountain route for the drive and stops along the way.',
      time: 'Weekend trip',
    },
  ],

  entryPass: {
    title: 'Entry Pass Required',
    text: 'Daily visitor fees apply, or use a Parks Canada Discovery Pass. Youth 17 and under enter free.',
    buyText: 'Reserve campsites and accommodation through Parks Canada reservations.',
    url: 'https://reservation.pc.gc.ca',
  },

  stay: [
    {
      icon: '🏕️',
      title: 'Wasagaming Campground',
      text: 'The main campground, steps from Clear Lake and the townsite.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '⛺',
      title: 'Lake Campgrounds',
      text: 'Quieter camping at Lake Audy, Moon Lake, Deep Lake, and tent-only Whirlpool Lake.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '🎒',
      title: 'Backcountry',
      text: '22 wilderness campsites along the backcountry trails — permit required.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '🏘️',
      title: 'Wasagaming',
      text: 'The park’s only townsite, with places to stay and eat.',
      links: [
        { label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Wasagaming', level: 'blue' },
        { label: 'Airbnb', url: 'https://www.airbnb.ca/s/Wasagaming--Manitoba', level: 'danger' },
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
      lines: ['204-848-7275', 'rmnp.info@pc.gc.ca'],
    },
    {
      icon: '📍',
      title: 'Address',
      text: '135 Wasagaming Drive, Wasagaming, MB',
    },
    {
      icon: '🐻',
      title: 'Bear Country',
      text: 'One of North America’s largest black bear populations — lock food away.',
    },
    {
      icon: '🚤',
      title: 'Watercraft',
      text: 'Boats and paddle craft must follow the park’s watercraft rules to protect its lakes.',
    },
    {
      icon: '🪶',
      title: 'Treaty 2 Territory',
      text: 'The park is in Treaty 2 territory and works with Anishinabe and First Nations of Treaties 1, 2, and 4.',
    },
  ],

  gallery: [],
};

export default RIDING_MOUNTAIN;
