// Quttinirpaaq National Park — данные страницы /park/quttinirpaaq
//
// Фото: по просьбе — снимок с карточки (/nu/parks/quttirpaaq.png): люди с
// санями на морском льду у низких заснеженных холмов. Для Quttinirpaaq
// характерны «зазубренные чёрные пики» и большие ледники — здесь их нет;
// место не подтверждено (похоже на южнее, например залив у Икалуита).
// Сказано пользователю. Галереи нет.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, Quttinirpaaq (главная): самый северный нацпарк Канады;
//   «Quttinirpaaq» на инуктитуте — «земля на вершине мира»; тундра,
//   зазубренные чёрные пики, огромные ледники; овцебыки и карибу Пири;
//   археологические места возрастом в тысячи лет; однодневные и
//   многодневные походы, в т.ч. от Tanquary Fiord; весенние лыжные
//   походы; скалолазание, ледники, бэккантри-кемпинг; гиды, аутфиттеры и
//   жильё — в Resolute Bay и Grise Fiord; совместное управление с инуитами;
//   открыт круглый год; офис в Resolute 1-867-252-3000; 1-888-773-8888;
//   nunavut.info@pc.gc.ca; ЧП 1-780-852-3100.
// - Wikipedia: 1988 — Ellesmere Island National Park Reserve, 1999 —
//   переименован, 2000 — полноценный нацпарк (на карточке 1988 → оставили);
//   37,775 км² — второй по величине парк Канады после Wood Buffalo; северо-
//   восток острова Элсмир, ближайший посёлок — Alert; второй самый северный
//   парк на Земле (после Северо-Восточной Гренландии); Barbeau Peak 2,616 м
//   — высшая точка Нунавута; район озера Hazen — теплее, больше жизни;
//   станции и грунтовые полосы — Tanquary Fiord, Lake Hazen, Ward Hunt
//   Island; полярная пустыня; полярный день май-август, полярная ночь
//   ноябрь-февраль; зайцы, лемминги, овцебыки, полярные волки, очень мало
//   карибу Пири, кречеты; Fort Conger — исследовательская база, Federal
//   Heritage Building.
// - В nu.js была опечатка «Quttirpaaq» → исправлено на «Quttinirpaaq».
// - НЕ использовано: число посетителей (7 vs ~50 — Wikipedia противоречит),
//   стоимость чартеров, расстояние до полюса.

const IMAGE = '/nu/parks/quttirpaaq.png';

export const QUTTINIRPAAQ = {
  slug: 'quttinirpaaq',
  name: 'Quttinirpaaq National Park',
  shortName: 'Quttinirpaaq',
  province: 'Nunavut',
  tag: 'Top Of The World · Est. 1988',
  heroImage: IMAGE,
  heroCaption: 'Quttinirpaaq National Park · NU',
  description:
    'Quttinirpaaq means “land at the top of the world” in Inuktitut. Canada’s northernmost national park covers the far end of Ellesmere Island — a polar desert of jagged black peaks, massive glaciers, muskoxen, and Arctic wolves under the midnight sun.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1988' },
    { label: 'Area', value: '37,775 km²' },
    { label: 'Rating', value: '4.6 ★' },
    { label: 'Barbeau Peak', value: '2,616 m' },
    { label: 'Midnight Sun', value: 'May — August' },
    { label: 'Canada Rank', value: '#2 By Size' },
  ],

  badges: ['Northernmost Park', 'Glaciers', 'Polar Desert'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 4 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 1 },
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 1 },
  ],

  spotlight: {
    tag: 'Northernmost Canada',
    emoji: '🧭',
    title: 'The Park At The Top Of The World',
    text: 'Quttinirpaaq is Canada’s northernmost national park and the second-largest in the country, after Wood Buffalo. It holds Barbeau Peak — at 2,616 m the highest point in Nunavut — and Fort Conger, a historic base of early Arctic exploration. The land is a polar desert with very little precipitation, yet around Lake Hazen milder summers support more plants and animals.',
    stats: [
      { value: '2,616 m', label: 'Barbeau Peak', level: 'gold' },
      { value: '37,775 km²', label: '2nd-largest park in Canada', level: 'blue' },
      { value: '4 mo', label: 'Of midnight sun', level: 'olive' },
      { value: '4 mo', label: 'Of polar night', level: 'purple' },
    ],
  },

  attractions: [
    {
      name: 'Tanquary Fiord',
      icon: '🛩️',
      tag: 'Gateway',
      tagLevel: 'gold',
      meta: 'Station and charter gateway · 9–10 day loop around the Ad Astra and Viking Ice Caps · 3–5 day trips · Weatherhaven shelter',
      status: {label:'Off season',level:'caution',until:'2027-05-01'},
      details: {
        "lead": "Parks Canada says visitors access the park from Tanquary Fiord Station. The most popular route is a 9 to 10 day loop from here around the Ad Astra and Viking Ice Caps, and several 3 to 5 day trips also start from the fiord.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Station and visitor centre",
                "text": "A visitor centre with charging power, picnic tables and a small museum of 1960s Tanquary Fiord research artifacts."
              },
              {
                "title": "Gull Glacier",
                "text": "Parks Canada’s glacier travel page names Gull Glacier, viewed from Tanquary Fiord."
              },
              {
                "title": "Weatherhaven shelter",
                "text": "One unit with four double bedrooms, for up to 2 people per room, with a visitor kitchen tent, outhouses and a solar shower nearby."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Reserve the shelter",
                "text": "Reservations are required, and you pay $37.25 a night for single occupancy or $31.00 for double occupancy, booked for the full stay. No cooking or smoking inside, and a damage deposit is charged."
              },
              {
                "title": "Hiking guides",
                "text": "Parks Canada links a Tanquary Fiord Hiking Guide (5.6 MB) and a Kettle Lake Walking Tour (3.8 MB)."
              },
              {
                "title": "No trails",
                "text": "There are no established trails. Hikers must be experienced in wilderness travel and map use."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "Parks Canada gives the operating season as about May to August. The badge date of May 1, 2027 is an estimate."
          },
          {
            "label": "Not found",
            "text": "The airstrip and warden station are named on Wikipedia, not on the Parks Canada pages read. Weatherhaven facilities at Lake Hazen, route distances and difficulty ratings are not stated."
          },
          {
            "label": "Camping",
            "text": "Backcountry camping has no designated sites. Visitors must carry white gas stoves, and food and garbage are stored inside the Weatherhaven."
          },
          {
            "label": "Conditions",
            "text": "Parks Canada lists extreme and rapidly changing weather, unpredictable river crossings, high winds and polar bear country. You must be self-reliant and responsible for your own safety."
          },
          {
            "label": "Polar bears",
            "text": "Encounters are low in frequency, but bears may be met at any time of year and in any area of the park, even on glaciers. The more people in your party, the less likely you are to meet one. Distances and deterrent rules are on pages not read."
          },
          {
            "label": "Registration",
            "text": "It is mandatory to register all trips before entering and de-register afterwards. Before May, book at the Parks Canada office in Iqaluit at least 48 hours ahead. During the operating season (about May to August), register at the station in the park by asking your charter company to contact park staff at Tanquary Fiord, which takes one to two hours. De-register within 24 hours of finishing. A detailed itinerary is required for hiking or skiing from Tanquary Fiord in May to August."
          },
          {
            "label": "Rescue",
            "text": "Parks Canada says rescue capabilities are limited and could take a week or more, so parties must be self-sufficient and capable of self-rescue."
          },
          {
            "label": "Getting there",
            "text": "Resolute Bay is the launch point: Canadian North flies Iqaluit–Resolute Bay (via Ottawa, Montreal or Yellowknife to Iqaluit). A chartered Twin Otter from Resolute Bay to Tanquary Fiord costs about $70,000 return, depending on fuel, and carries 8 to 9 people and up to 1,200 kg. Kenn Borek Air charters from Resolute Bay, and charter companies are very busy in summer. Be flexible, because weather can cause lengthy delays."
          },
          {
            "label": "Rules",
            "text": "Fires are not permitted, so carry white gas or naphtha and portable stoves. Camp anywhere except at archaeological sites, special preservation areas, rockfall areas and wildlife habitat such as sedge meadows. Sport fishing is prohibited, pets are not allowed, and recreational drones are banned. Do not build cairns. Pack out garbage, and keep feces and dish water 100 m from camps, routes and water."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00 (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Resolute office 1-867-252-3000, toll free 1-888-773-8888, nunavut.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round. The Iqaluit office takes registrations Monday to Friday, 8:30 to 12 and 1 to 5."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking",
          "url": "https://parks.canada.ca/pn-np/nu/quttinirpaaq/activ/randonnees-hiking"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Lake Hazen',
      icon: '💧',
      tag: 'Arctic Oasis',
      tagLevel: 'blue',
      meta: 'One of the largest and deepest lakes above the Arctic Circle · A thermal oasis in a polar desert · Arctic char',
      details: {
        "lead": "Parks Canada calls Lake Hazen one of the largest and deepest lakes in the world above the Arctic Circle. It lies in the centre of the park, a thermal oasis that supports higher densities of wildlife than the rest of the park.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Warm summers",
                "text": "Summers can be surprisingly warm, particularly in the Lake Hazen area. Wikipedia says up to 20 °C."
              },
              {
                "title": "Wildlife oasis",
                "text": "Arctic hares congregate in groups of hundreds, and the lowlands have lush vegetation and wet tundra meadows."
              },
              {
                "title": "Arctic char",
                "text": "The only freshwater fish species in the park. Sport fishing is prohibited, though."
              },
              {
                "title": "Big lake",
                "text": "Wikipedia gives 537.5 km² and up to 74 km long, covered by ice about ten months a year."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Hike in",
                "text": "Wikipedia describes a backpacking route of about 100 km between Lake Hazen and Tanquary Fiord, whose station is 70 km southwest of the lake."
              },
              {
                "title": "Glaciers",
                "text": "Wikipedia says the lake is fed by the Henrietta Nesmith and Gilmour glaciers."
              },
              {
                "title": "History",
                "text": "Adolphus Greely discovered the lake in 1882, and Camp Hazen was established in 1957."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "Wikipedia gives the lake’s depth as 267 m in the infobox and up to 269 m in the text. Parks Canada gives no figure. The earlier text said the lake has an airstrip and warden station, which Wikipedia supports but the Parks Canada pages read do not."
          },
          {
            "label": "Not found",
            "text": "Parks Canada gives no lake size, temperatures, camping spots or access details for Lake Hazen on the pages read."
          },
          {
            "label": "Conditions",
            "text": "Parks Canada lists extreme and rapidly changing weather, unpredictable river crossings, high winds and polar bear country. You must be self-reliant and responsible for your own safety."
          },
          {
            "label": "Polar bears",
            "text": "Encounters are low in frequency, but bears may be met at any time of year and in any area of the park, even on glaciers. The more people in your party, the less likely you are to meet one. Distances and deterrent rules are on pages not read."
          },
          {
            "label": "Registration",
            "text": "It is mandatory to register all trips before entering and de-register afterwards. Before May, book at the Parks Canada office in Iqaluit at least 48 hours ahead. During the operating season (about May to August), register at the station in the park by asking your charter company to contact park staff at Tanquary Fiord, which takes one to two hours. De-register within 24 hours of finishing. A detailed itinerary is required for hiking or skiing from Tanquary Fiord in May to August."
          },
          {
            "label": "Rescue",
            "text": "Parks Canada says rescue capabilities are limited and could take a week or more, so parties must be self-sufficient and capable of self-rescue."
          },
          {
            "label": "Getting there",
            "text": "Resolute Bay is the launch point: Canadian North flies Iqaluit–Resolute Bay (via Ottawa, Montreal or Yellowknife to Iqaluit). A chartered Twin Otter from Resolute Bay to Tanquary Fiord costs about $70,000 return, depending on fuel, and carries 8 to 9 people and up to 1,200 kg. Kenn Borek Air charters from Resolute Bay, and charter companies are very busy in summer. Be flexible, because weather can cause lengthy delays."
          },
          {
            "label": "Rules",
            "text": "Fires are not permitted, so carry white gas or naphtha and portable stoves. Camp anywhere except at archaeological sites, special preservation areas, rockfall areas and wildlife habitat such as sedge meadows. Sport fishing is prohibited, pets are not allowed, and recreational drones are banned. Do not build cairns. Pack out garbage, and keep feces and dish water 100 m from camps, routes and water."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00 (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Resolute office 1-867-252-3000, toll free 1-888-773-8888, nunavut.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round. The Iqaluit office takes registrations Monday to Friday, 8:30 to 12 and 1 to 5."
          }
        ],
        "link": {
          "label": "Parks Canada: ecosystems and habitats",
          "url": "https://parks.canada.ca/pn-np/nu/quttinirpaaq/nature/environnement-environment/habitats"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Barbeau Peak',
      icon: '🏔️',
      tag: 'Highest Point',
      tagLevel: 'danger',
      meta: '2,616 m · Highest peak in Nunavut · Parks Canada: highest in eastern North America · Few parties have summited',
      details: {
        "lead": "Parks Canada calls Barbeau Peak, at 2,616 m, the highest peak in eastern North America. Wikipedia adds that it is the highest mountain in Nunavut and the Canadian Arctic, in the British Empire Range of the Arctic Cordillera.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Ski summit",
                "text": "Parks Canada’s ski page notes that one party was among the few to reach the summit of Barbeau Peak."
              },
              {
                "title": "First ascent",
                "text": "Geoffrey Hattersley-Smith climbed it in June 1967, with a second ascent in June 1982, according to Wikipedia. The peak was named in 1969 after Marius Barbeau."
              },
              {
                "title": "Ice cap country",
                "text": "Glaciers and ice caps cover 36% of the park, with ice fields up to 900 m thick and nunatak peaks over 2,500 m."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Guides need certification",
                "text": "Guides in glaciated or technical mountain terrain need full IFMGA, IVBV, UIAGM or ACMG certification as an Alpine, Mountain or Ski guide."
              },
              {
                "title": "Glacier skills",
                "text": "Only people experienced in glacier travel and crevasse rescue, with proper equipment, should travel on glaciers."
              },
              {
                "title": "Plan for a week",
                "text": "Rescue could take a week or more, so be self-sufficient."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "Wikipedia gives the first ascent as 7 June 1967 in the text and June 5, 1967 in the infobox. Its “highest in eastern North America” claim is tagged as needing a citation, and Parks Canada makes the same claim."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s glacier travel page does not name Barbeau Peak, and its pages read give no mountaineering season, route or location for the peak."
          },
          {
            "label": "Conditions",
            "text": "Parks Canada lists extreme and rapidly changing weather, unpredictable river crossings, high winds and polar bear country. You must be self-reliant and responsible for your own safety."
          },
          {
            "label": "Polar bears",
            "text": "Encounters are low in frequency, but bears may be met at any time of year and in any area of the park, even on glaciers. The more people in your party, the less likely you are to meet one. Distances and deterrent rules are on pages not read."
          },
          {
            "label": "Registration",
            "text": "It is mandatory to register all trips before entering and de-register afterwards. Before May, book at the Parks Canada office in Iqaluit at least 48 hours ahead. During the operating season (about May to August), register at the station in the park by asking your charter company to contact park staff at Tanquary Fiord, which takes one to two hours. De-register within 24 hours of finishing. A detailed itinerary is required for hiking or skiing from Tanquary Fiord in May to August."
          },
          {
            "label": "Rescue",
            "text": "Parks Canada says rescue capabilities are limited and could take a week or more, so parties must be self-sufficient and capable of self-rescue."
          },
          {
            "label": "Getting there",
            "text": "Resolute Bay is the launch point: Canadian North flies Iqaluit–Resolute Bay (via Ottawa, Montreal or Yellowknife to Iqaluit). A chartered Twin Otter from Resolute Bay to Tanquary Fiord costs about $70,000 return, depending on fuel, and carries 8 to 9 people and up to 1,200 kg. Kenn Borek Air charters from Resolute Bay, and charter companies are very busy in summer. Be flexible, because weather can cause lengthy delays."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00 (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Resolute office 1-867-252-3000, toll free 1-888-773-8888, nunavut.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round. The Iqaluit office takes registrations Monday to Friday, 8:30 to 12 and 1 to 5."
          }
        ],
        "link": {
          "label": "Parks Canada: glacier travel",
          "url": "https://parks.canada.ca/pn-np/nu/quttinirpaaq/activ/escalade-climb"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Fort Conger',
      icon: '🏚️',
      tag: 'History',
      tagLevel: 'purple',
      meta: 'Built 1881 for the Greely expedition · Used until 1935 · Visits only by special permission with park staff',
      details: {
        "lead": "Parks Canada says visits to historic Fort Conger are possible only by special permission, and a Parks Canada staff person must accompany the group. Wikipedia describes it as a base built in 1881 on the north shore of Lady Franklin Bay.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Greely expedition",
                "text": "The US Lady Franklin Bay Expedition under Lt. Adolphus Greely built the fort in August 1881, with twenty-five men, including Inuit, living there over two years."
              },
              {
                "title": "Peary and others",
                "text": "Robert Peary reached it in 1899 and tore down the original building, reusing the wood for smaller ones. Other explorers used it between 1915 and 1935."
              },
              {
                "title": "Heritage",
                "text": "Some structures were designated Classified Federal Heritage Buildings in 1991."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Ask early",
                "text": "Ask the park office well before your trip, since access is only by special permission."
              },
              {
                "title": "Nares expedition",
                "text": "The British crew of HMS Discovery wintered at Discovery Harbour in 1875 and left provisions, most of them unfound when Greely arrived."
              },
              {
                "title": "Leave things alone",
                "text": "Archaeological sites, such as tent rings, fox traps and food caches, are not to be disturbed."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s own history page returned an error, so its account of Fort Conger, the heritage status and how to reach the site are not confirmed. The history above is from Wikipedia."
          },
          {
            "label": "Conflict",
            "text": "Wikipedia’s Quttinirpaaq article says Fort Conger is maintained as a Federal Heritage Building, while its Fort Conger article says some structures are Classified Federal Heritage Buildings."
          },
          {
            "label": "Conditions",
            "text": "Parks Canada lists extreme and rapidly changing weather, unpredictable river crossings, high winds and polar bear country. You must be self-reliant and responsible for your own safety."
          },
          {
            "label": "Polar bears",
            "text": "Encounters are low in frequency, but bears may be met at any time of year and in any area of the park, even on glaciers. The more people in your party, the less likely you are to meet one. Distances and deterrent rules are on pages not read."
          },
          {
            "label": "Registration",
            "text": "It is mandatory to register all trips before entering and de-register afterwards. Before May, book at the Parks Canada office in Iqaluit at least 48 hours ahead. During the operating season (about May to August), register at the station in the park by asking your charter company to contact park staff at Tanquary Fiord, which takes one to two hours. De-register within 24 hours of finishing. A detailed itinerary is required for hiking or skiing from Tanquary Fiord in May to August."
          },
          {
            "label": "Rescue",
            "text": "Parks Canada says rescue capabilities are limited and could take a week or more, so parties must be self-sufficient and capable of self-rescue."
          },
          {
            "label": "Getting there",
            "text": "Resolute Bay is the launch point: Canadian North flies Iqaluit–Resolute Bay (via Ottawa, Montreal or Yellowknife to Iqaluit). A chartered Twin Otter from Resolute Bay to Tanquary Fiord costs about $70,000 return, depending on fuel, and carries 8 to 9 people and up to 1,200 kg. Kenn Borek Air charters from Resolute Bay, and charter companies are very busy in summer. Be flexible, because weather can cause lengthy delays."
          },
          {
            "label": "Rules",
            "text": "Fires are not permitted, so carry white gas or naphtha and portable stoves. Camp anywhere except at archaeological sites, special preservation areas, rockfall areas and wildlife habitat such as sedge meadows. Sport fishing is prohibited, pets are not allowed, and recreational drones are banned. Do not build cairns. Pack out garbage, and keep feces and dish water 100 m from camps, routes and water."
          },
          {
            "label": "Contact",
            "text": "Resolute office 1-867-252-3000, toll free 1-888-773-8888, nunavut.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round. The Iqaluit office takes registrations Monday to Friday, 8:30 to 12 and 1 to 5."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking (Fort Conger access)",
          "url": "https://parks.canada.ca/pn-np/nu/quttinirpaaq/activ/randonnees-hiking"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Ward Hunt Island',
      icon: '🧊',
      tag: 'Far North',
      tagLevel: 'olive',
      meta: 'Off the north coast, 750 km from the North Pole · CEN research station since 1998 · STOL airstrip (Wikipedia)',
      details: {
        "lead": "Wikipedia describes Ward Hunt Island as a small, uninhabited island in the Arctic Ocean off the north coast of Ellesmere Island, near the Ward Hunt Ice Shelf, and part of the park. It lies just 750 km from the geographic North Pole.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Research station",
                "text": "The CEN research station, co-owned by Université Laval’s Centre d’études nordiques and Parks Canada, has operated since 1998."
              },
              {
                "title": "Ice shelf",
                "text": "On 29 July 2008 a giant chunk of ice, 35.9 km², broke away."
              },
              {
                "title": "Earlier stations",
                "text": "A Canadian Defence Research Board station opened in 1959 and ran until the late 1960s."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Airstrip",
                "text": "The island has an airstrip for STOL aircraft, mainly Twin Otters."
              },
              {
                "title": "North Pole trips",
                "text": "Parks Canada links a “Travelling to the North Pole” page, which was not read."
              },
              {
                "title": "Ask the park",
                "text": "Plan any visit with the Resolute office, since Parks Canada’s pages read here give no access details."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "Wikipedia’s infobox gives the highest point as 415 m and a caption gives Walker Hill as 439 m."
          },
          {
            "label": "Not found",
            "text": "The pages read from Parks Canada do not mention Ward Hunt Island, so access, season and any station or airstrip details are only from Wikipedia. Wikipedia’s park article lists a warden station and gravel airstrip there."
          },
          {
            "label": "Conditions",
            "text": "Parks Canada lists extreme and rapidly changing weather, unpredictable river crossings, high winds and polar bear country. You must be self-reliant and responsible for your own safety."
          },
          {
            "label": "Polar bears",
            "text": "Encounters are low in frequency, but bears may be met at any time of year and in any area of the park, even on glaciers. The more people in your party, the less likely you are to meet one. Distances and deterrent rules are on pages not read."
          },
          {
            "label": "Registration",
            "text": "It is mandatory to register all trips before entering and de-register afterwards. Before May, book at the Parks Canada office in Iqaluit at least 48 hours ahead. During the operating season (about May to August), register at the station in the park by asking your charter company to contact park staff at Tanquary Fiord, which takes one to two hours. De-register within 24 hours of finishing. A detailed itinerary is required for hiking or skiing from Tanquary Fiord in May to August."
          },
          {
            "label": "Rescue",
            "text": "Parks Canada says rescue capabilities are limited and could take a week or more, so parties must be self-sufficient and capable of self-rescue."
          },
          {
            "label": "Getting there",
            "text": "Resolute Bay is the launch point: Canadian North flies Iqaluit–Resolute Bay (via Ottawa, Montreal or Yellowknife to Iqaluit). A chartered Twin Otter from Resolute Bay to Tanquary Fiord costs about $70,000 return, depending on fuel, and carries 8 to 9 people and up to 1,200 kg. Kenn Borek Air charters from Resolute Bay, and charter companies are very busy in summer. Be flexible, because weather can cause lengthy delays."
          },
          {
            "label": "Rules",
            "text": "Fires are not permitted, so carry white gas or naphtha and portable stoves. Camp anywhere except at archaeological sites, special preservation areas, rockfall areas and wildlife habitat such as sedge meadows. Sport fishing is prohibited, pets are not allowed, and recreational drones are banned. Do not build cairns. Pack out garbage, and keep feces and dish water 100 m from camps, routes and water."
          },
          {
            "label": "Contact",
            "text": "Resolute office 1-867-252-3000, toll free 1-888-773-8888, nunavut.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round. The Iqaluit office takes registrations Monday to Friday, 8:30 to 12 and 1 to 5."
          }
        ],
        "link": {
          "label": "Parks Canada: Quttinirpaaq National Park",
          "url": "https://parks.canada.ca/pn-np/nu/quttinirpaaq"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Spring Ski Touring',
      icon: '⛷️',
      tag: 'Expeditions',
      tagLevel: 'safe',
      meta: 'April and May · Stable weather · Not for beginners · Glacier and avalanche skills required',
      status: {label:'Season over',level:'caution',until:'2027-04-01'},
      details: {
        "lead": "Parks Canada says spring, in April and May, is an excellent time to ski tour in the park thanks to relatively stable weather. Parties must be totally self-sufficient and prepared to support themselves for several days in a rescue.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Stable weather",
                "text": "Parks Canada gives relatively stable weather as the reason for April and May."
              },
              {
                "title": "Barbeau Peak",
                "text": "One party was among the few to reach the summit of Barbeau Peak on skis."
              },
              {
                "title": "Ice caps",
                "text": "Ad Astra and Viking Ice Caps and Gull Glacier are named on Parks Canada’s pages."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Skills",
                "text": "Strong ski touring, glacier travel and avalanche safety skills are expected. This is not for beginners."
              },
              {
                "title": "Crevasse rescue",
                "text": "Only people experienced in glacier travel and crevasse rescue, with proper equipment, should travel on glaciers."
              },
              {
                "title": "Certified guides",
                "text": "Guides in glaciated or technical terrain need full IFMGA, IVBV, UIAGM or ACMG certification."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "The badge date of April 1, 2027 is an estimate based on Parks Canada’s April and May window. Before May, trips are registered at the Parks Canada office in Iqaluit."
          },
          {
            "label": "Not found",
            "text": "Ski routes, distances, durations and shelters are not stated on the pages read."
          },
          {
            "label": "Conditions",
            "text": "Parks Canada lists extreme and rapidly changing weather, unpredictable river crossings, high winds and polar bear country. You must be self-reliant and responsible for your own safety."
          },
          {
            "label": "Polar bears",
            "text": "Encounters are low in frequency, but bears may be met at any time of year and in any area of the park, even on glaciers. The more people in your party, the less likely you are to meet one. Distances and deterrent rules are on pages not read."
          },
          {
            "label": "Registration",
            "text": "It is mandatory to register all trips before entering and de-register afterwards. Before May, book at the Parks Canada office in Iqaluit at least 48 hours ahead. During the operating season (about May to August), register at the station in the park by asking your charter company to contact park staff at Tanquary Fiord, which takes one to two hours. De-register within 24 hours of finishing. A detailed itinerary is required for hiking or skiing from Tanquary Fiord in May to August."
          },
          {
            "label": "Rescue",
            "text": "Parks Canada says rescue capabilities are limited and could take a week or more, so parties must be self-sufficient and capable of self-rescue."
          },
          {
            "label": "Getting there",
            "text": "Resolute Bay is the launch point: Canadian North flies Iqaluit–Resolute Bay (via Ottawa, Montreal or Yellowknife to Iqaluit). A chartered Twin Otter from Resolute Bay to Tanquary Fiord costs about $70,000 return, depending on fuel, and carries 8 to 9 people and up to 1,200 kg. Kenn Borek Air charters from Resolute Bay, and charter companies are very busy in summer. Be flexible, because weather can cause lengthy delays."
          },
          {
            "label": "Rules",
            "text": "Fires are not permitted, so carry white gas or naphtha and portable stoves. Camp anywhere except at archaeological sites, special preservation areas, rockfall areas and wildlife habitat such as sedge meadows. Sport fishing is prohibited, pets are not allowed, and recreational drones are banned. Do not build cairns. Pack out garbage, and keep feces and dish water 100 m from camps, routes and water."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00 (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Resolute office 1-867-252-3000, toll free 1-888-773-8888, nunavut.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round. The Iqaluit office takes registrations Monday to Friday, 8:30 to 12 and 1 to 5."
          }
        ],
        "link": {
          "label": "Parks Canada: skiing",
          "url": "https://parks.canada.ca/pn-np/nu/quttinirpaaq/activ/ski"
        },
        "checked": "December 2026"
      },
    },
  ],

  wildlifeWarning:
    'Arctic wolves, muskoxen, and polar bears can be encountered. Keep a safe distance from all wildlife and read Parks Canada’s polar bear safety guidance. In this remote polar desert, search and rescue can take a long time — you must be fully self-reliant.',
  wildlife: [
    { name: 'Muskox', level: 'caution', chance: '★★★☆☆ Valleys' },
    { name: 'Arctic Wolf', level: 'caution', chance: '★★☆☆☆ Tundra' },
    { name: 'Arctic Hare', level: 'safe', chance: '★★★☆☆ Tundra' },
    { name: 'Peary Caribou', level: 'safe', chance: '★☆☆☆☆ Very rare' },
    { name: 'Gyrfalcon', level: 'safe', chance: '★☆☆☆☆ Cliffs' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'June — August',
      level: 'safe',
      text: 'Hiking and trekking under the midnight sun. Summers are short and often cool.',
      rating: 5,
      note: 'Midnight sun',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'Spring',
      level: 'olive',
      text: 'Spring ski touring season. The midnight sun begins in May.',
      rating: 4,
      note: 'Ski season',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September — October',
      level: 'danger',
      text: 'Rapid freeze-up and fading light.',
      rating: 1,
      note: 'Freeze-up',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'November — February',
      level: 'caution',
      text: 'Polar night — the sun does not rise. Extreme cold.',
      rating: 1,
      note: 'Polar night',
    },
  ],

  trailsNote: {
    title: 'Expedition-Level Wilderness',
    text: 'Quttinirpaaq is a remote polar desert. Parks Canada says there are no established trails, rescue could take a week or more, and every trip must be registered before entry. It does not rank these experiences by popularity, so this list starts with the Tanquary Fiord hikes, then skiing, glacier travel, Fort Conger, flights and tour companies.',
  },

  trailsUrl: 'https://parks.canada.ca/pn-np/nu/quttinirpaaq',
  trailsLinkLabel: 'Plan Your Trip On Parks Canada',
  trailsTag: 'Ways To Visit',
  trailsTitle: { lead: 'How To', highlight: 'Explore Quttinirpaaq' },
  trails: [
    {
      "name": "Ad Astra & Viking Ice Cap Loop",
      "status": {
        "label": "Off season",
        "level": "caution",
        "until": "2027-05-01"
      },
      "length": "Loop",
      "time": "9–10 days",
      "area": "Tanquary Fiord",
      "difficulty": "Self-reliant",
      "level": "danger",
      "details": {
        "lead": "Parks Canada calls this the most popular route: a 9 to 10 day loop from Tanquary Fiord around the Ad Astra and Viking Ice Caps. There are no established trails, so hikers must be experienced in wilderness travel and map use.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Ice cap country",
                "text": "The route circles two named ice caps in the park’s glaciated highlands."
              },
              {
                "title": "Start at the station",
                "text": "Hikers access the park from Tanquary Fiord Station, with a visitor centre and Weatherhaven shelter nearby."
              },
              {
                "title": "Wildlife on the way",
                "text": "Parks Canada’s hiking page mentions seeing muskoxen and wolves."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Self-rescue",
                "text": "Be self-sufficient and capable of self-rescue, because rescue could take a week or more."
              },
              {
                "title": "File an itinerary",
                "text": "A detailed itinerary is required for hiking from Tanquary Fiord in May to August."
              },
              {
                "title": "Use the guide",
                "text": "Parks Canada links a Tanquary Fiord Hiking Guide PDF (5.6 MB)."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "Parks Canada gives about May to August as the season when the Tanquary Fiord station operates. It does not state a hiking season, so the badge date of May 1, 2027 is an estimate."
          },
          {
            "label": "Not found",
            "text": "Distances, daily stages, difficulty ratings and river-crossing advice are not stated on the pages read."
          },
          {
            "label": "Conditions",
            "text": "Parks Canada lists extreme and rapidly changing weather, unpredictable river crossings, high winds and polar bear country. You must be self-reliant and responsible for your own safety."
          },
          {
            "label": "Polar bears",
            "text": "Encounters are low in frequency, but bears may be met at any time of year and in any area of the park, even on glaciers. The more people in your party, the less likely you are to meet one. Distances and deterrent rules are on pages not read."
          },
          {
            "label": "Registration",
            "text": "It is mandatory to register all trips before entering and de-register afterwards. Before May, book at the Parks Canada office in Iqaluit at least 48 hours ahead. During the operating season (about May to August), register at the station in the park by asking your charter company to contact park staff at Tanquary Fiord, which takes one to two hours. De-register within 24 hours of finishing. A detailed itinerary is required for hiking or skiing from Tanquary Fiord in May to August."
          },
          {
            "label": "Rescue",
            "text": "Parks Canada says rescue capabilities are limited and could take a week or more, so parties must be self-sufficient and capable of self-rescue."
          },
          {
            "label": "Rules",
            "text": "Fires are not permitted, so carry white gas or naphtha and portable stoves. Camp anywhere except at archaeological sites, special preservation areas, rockfall areas and wildlife habitat such as sedge meadows. Sport fishing is prohibited, pets are not allowed, and recreational drones are banned. Do not build cairns. Pack out garbage, and keep feces and dish water 100 m from camps, routes and water."
          },
          {
            "label": "Getting there",
            "text": "Resolute Bay is the launch point: Canadian North flies Iqaluit–Resolute Bay (via Ottawa, Montreal or Yellowknife to Iqaluit). A chartered Twin Otter from Resolute Bay to Tanquary Fiord costs about $70,000 return, depending on fuel, and carries 8 to 9 people and up to 1,200 kg. Kenn Borek Air charters from Resolute Bay, and charter companies are very busy in summer. Be flexible, because weather can cause lengthy delays."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00 (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Resolute office 1-867-252-3000, toll free 1-888-773-8888, nunavut.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round. The Iqaluit office takes registrations Monday to Friday, 8:30 to 12 and 1 to 5."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking",
          "url": "https://parks.canada.ca/pn-np/nu/quttinirpaaq/activ/randonnees-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Tanquary Fiord Short Trips",
      "status": {
        "label": "Off season",
        "level": "caution",
        "until": "2027-05-01"
      },
      "length": "Several routes",
      "time": "3–5 days",
      "area": "Tanquary Fiord",
      "difficulty": "Self-reliant",
      "level": "caution",
      "details": {
        "lead": "Multiple 3 to 5 day trips start from Tanquary Fiord, according to Parks Canada. They suit hikers who want a shorter trip than the full loop, but there are still no established trails.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Several options",
                "text": "Parks Canada does not list individual short routes on its hiking page."
              },
              {
                "title": "Kettle Lake walk",
                "text": "Parks Canada links a Kettle Lake Walking Tour PDF (3.8 MB)."
              },
              {
                "title": "Gull Glacier",
                "text": "Gull Glacier is named on Parks Canada’s glacier travel page, viewed from Tanquary Fiord."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Stay at the station",
                "text": "Tanquary Fiord has a Weatherhaven shelter and visitor kitchen tent, plus a small museum of 1960s research artifacts."
              },
              {
                "title": "Tell the station",
                "text": "Register at the station and give your itinerary before setting out."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "Parks Canada gives about May to August as the season when the Tanquary Fiord station operates. It does not state a hiking season, so the badge date of May 1, 2027 is an estimate."
          },
          {
            "label": "Weatherhaven",
            "text": "One unit with four double bedrooms, for up to 2 people per room. Reservations are required, at $37.25 a night for single occupancy or $31.00 for double occupancy. No cooking or smoking inside."
          },
          {
            "label": "Not found",
            "text": "Names, distances and difficulty of the short trips are not stated on the pages read."
          },
          {
            "label": "Polar bears",
            "text": "Encounters are low in frequency, but bears may be met at any time of year and in any area of the park, even on glaciers. The more people in your party, the less likely you are to meet one. Distances and deterrent rules are on pages not read."
          },
          {
            "label": "Registration",
            "text": "It is mandatory to register all trips before entering and de-register afterwards. Before May, book at the Parks Canada office in Iqaluit at least 48 hours ahead. During the operating season (about May to August), register at the station in the park by asking your charter company to contact park staff at Tanquary Fiord, which takes one to two hours. De-register within 24 hours of finishing. A detailed itinerary is required for hiking or skiing from Tanquary Fiord in May to August."
          },
          {
            "label": "Rescue",
            "text": "Parks Canada says rescue capabilities are limited and could take a week or more, so parties must be self-sufficient and capable of self-rescue."
          },
          {
            "label": "Rules",
            "text": "Fires are not permitted, so carry white gas or naphtha and portable stoves. Camp anywhere except at archaeological sites, special preservation areas, rockfall areas and wildlife habitat such as sedge meadows. Sport fishing is prohibited, pets are not allowed, and recreational drones are banned. Do not build cairns. Pack out garbage, and keep feces and dish water 100 m from camps, routes and water."
          },
          {
            "label": "Getting there",
            "text": "Resolute Bay is the launch point: Canadian North flies Iqaluit–Resolute Bay (via Ottawa, Montreal or Yellowknife to Iqaluit). A chartered Twin Otter from Resolute Bay to Tanquary Fiord costs about $70,000 return, depending on fuel, and carries 8 to 9 people and up to 1,200 kg. Kenn Borek Air charters from Resolute Bay, and charter companies are very busy in summer. Be flexible, because weather can cause lengthy delays."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00 (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Resolute office 1-867-252-3000, toll free 1-888-773-8888, nunavut.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round. The Iqaluit office takes registrations Monday to Friday, 8:30 to 12 and 1 to 5."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking",
          "url": "https://parks.canada.ca/pn-np/nu/quttinirpaaq/activ/randonnees-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Tanquary Fiord To Lake Hazen",
      "status": {
        "label": "Off season",
        "level": "caution",
        "until": "2027-05-01"
      },
      "length": "About 100 km",
      "time": "Multi-day",
      "area": "Pass between Tanquary and Hazen",
      "difficulty": "Expert",
      "level": "danger",
      "details": {
        "lead": "Wikipedia describes a backpacking route of about 100 km between Tanquary Fiord and Lake Hazen, over a pass that shows use by Arctic peoples since about 5,000 years ago. Parks Canada’s pages read here do not describe it.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Thermal oasis",
                "text": "Lake Hazen is described by Parks Canada as a thermal oasis with higher wildlife densities than the rest of the park."
              },
              {
                "title": "Arctic hares",
                "text": "Hares congregate in groups of hundreds in thermal oases like this one."
              },
              {
                "title": "Ancient pass",
                "text": "The pass shows signs of Arctic peoples using it for about 5,000 years, according to Wikipedia."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Long distance",
                "text": "The Tanquary Fiord station is about 70 km southwest of the lake, according to Wikipedia."
              },
              {
                "title": "Plan with the park",
                "text": "Ask the Resolute office for current route information, since Parks Canada does not publish this route on the pages read."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "Parks Canada gives about May to August as the season when the Tanquary Fiord station operates. It does not state a hiking season, so the badge date of May 1, 2027 is an estimate."
          },
          {
            "label": "Not found",
            "text": "Route description, duration, difficulty and campsites are not stated by Parks Canada on the pages read."
          },
          {
            "label": "Conditions",
            "text": "Parks Canada lists extreme and rapidly changing weather, unpredictable river crossings, high winds and polar bear country. You must be self-reliant and responsible for your own safety."
          },
          {
            "label": "Polar bears",
            "text": "Encounters are low in frequency, but bears may be met at any time of year and in any area of the park, even on glaciers. The more people in your party, the less likely you are to meet one. Distances and deterrent rules are on pages not read."
          },
          {
            "label": "Registration",
            "text": "It is mandatory to register all trips before entering and de-register afterwards. Before May, book at the Parks Canada office in Iqaluit at least 48 hours ahead. During the operating season (about May to August), register at the station in the park by asking your charter company to contact park staff at Tanquary Fiord, which takes one to two hours. De-register within 24 hours of finishing. A detailed itinerary is required for hiking or skiing from Tanquary Fiord in May to August."
          },
          {
            "label": "Rescue",
            "text": "Parks Canada says rescue capabilities are limited and could take a week or more, so parties must be self-sufficient and capable of self-rescue."
          },
          {
            "label": "Rules",
            "text": "Fires are not permitted, so carry white gas or naphtha and portable stoves. Camp anywhere except at archaeological sites, special preservation areas, rockfall areas and wildlife habitat such as sedge meadows. Sport fishing is prohibited, pets are not allowed, and recreational drones are banned. Do not build cairns. Pack out garbage, and keep feces and dish water 100 m from camps, routes and water."
          },
          {
            "label": "Getting there",
            "text": "Resolute Bay is the launch point: Canadian North flies Iqaluit–Resolute Bay (via Ottawa, Montreal or Yellowknife to Iqaluit). A chartered Twin Otter from Resolute Bay to Tanquary Fiord costs about $70,000 return, depending on fuel, and carries 8 to 9 people and up to 1,200 kg. Kenn Borek Air charters from Resolute Bay, and charter companies are very busy in summer. Be flexible, because weather can cause lengthy delays."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00 (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Resolute office 1-867-252-3000, toll free 1-888-773-8888, nunavut.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round. The Iqaluit office takes registrations Monday to Friday, 8:30 to 12 and 1 to 5."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking",
          "url": "https://parks.canada.ca/pn-np/nu/quttinirpaaq/activ/randonnees-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Spring Ski Touring",
      "status": {
        "label": "Season over",
        "level": "caution",
        "until": "2027-04-01"
      },
      "length": "Multi-day",
      "time": "April – May",
      "area": "Glaciers & valleys",
      "difficulty": "Expert",
      "level": "danger",
      "details": {
        "lead": "Parks Canada says spring, in April and May, is an excellent time to ski tour thanks to relatively stable weather. Parties must be totally self-sufficient and prepared to support themselves for several days in a rescue.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Stable weather",
                "text": "Relatively stable weather is the reason Parks Canada gives for April and May."
              },
              {
                "title": "Barbeau Peak",
                "text": "One party was among the few to reach the summit of Barbeau Peak."
              },
              {
                "title": "Big glaciers",
                "text": "Glaciers and ice caps cover 36% of the park."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Not for beginners",
                "text": "Strong ski touring, glacier travel and avalanche safety skills are expected."
              },
              {
                "title": "Register in Iqaluit",
                "text": "Before May, trips are registered at the Parks Canada office in Iqaluit, at least 48 hours ahead."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "The badge date of April 1, 2027 is an estimate based on Parks Canada’s April and May window."
          },
          {
            "label": "Not found",
            "text": "Ski routes, distances and durations are not stated on the pages read."
          },
          {
            "label": "Conditions",
            "text": "Parks Canada lists extreme and rapidly changing weather, unpredictable river crossings, high winds and polar bear country. You must be self-reliant and responsible for your own safety."
          },
          {
            "label": "Polar bears",
            "text": "Encounters are low in frequency, but bears may be met at any time of year and in any area of the park, even on glaciers. The more people in your party, the less likely you are to meet one. Distances and deterrent rules are on pages not read."
          },
          {
            "label": "Registration",
            "text": "It is mandatory to register all trips before entering and de-register afterwards. Before May, book at the Parks Canada office in Iqaluit at least 48 hours ahead. During the operating season (about May to August), register at the station in the park by asking your charter company to contact park staff at Tanquary Fiord, which takes one to two hours. De-register within 24 hours of finishing. A detailed itinerary is required for hiking or skiing from Tanquary Fiord in May to August."
          },
          {
            "label": "Rescue",
            "text": "Parks Canada says rescue capabilities are limited and could take a week or more, so parties must be self-sufficient and capable of self-rescue."
          },
          {
            "label": "Rules",
            "text": "Fires are not permitted, so carry white gas or naphtha and portable stoves. Camp anywhere except at archaeological sites, special preservation areas, rockfall areas and wildlife habitat such as sedge meadows. Sport fishing is prohibited, pets are not allowed, and recreational drones are banned. Do not build cairns. Pack out garbage, and keep feces and dish water 100 m from camps, routes and water."
          },
          {
            "label": "Getting there",
            "text": "Resolute Bay is the launch point: Canadian North flies Iqaluit–Resolute Bay (via Ottawa, Montreal or Yellowknife to Iqaluit). A chartered Twin Otter from Resolute Bay to Tanquary Fiord costs about $70,000 return, depending on fuel, and carries 8 to 9 people and up to 1,200 kg. Kenn Borek Air charters from Resolute Bay, and charter companies are very busy in summer. Be flexible, because weather can cause lengthy delays."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00 (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Resolute office 1-867-252-3000, toll free 1-888-773-8888, nunavut.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round. The Iqaluit office takes registrations Monday to Friday, 8:30 to 12 and 1 to 5."
          }
        ],
        "link": {
          "label": "Parks Canada: skiing",
          "url": "https://parks.canada.ca/pn-np/nu/quttinirpaaq/activ/ski"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Glacier Travel & Mountaineering",
      "length": "Expeditions",
      "area": "Ad Astra, Viking & Gull glaciers",
      "difficulty": "Experts only",
      "level": "danger",
      "details": {
        "lead": "Parks Canada says only people experienced in glacier travel and crevasse rescue, with proper equipment, should travel on glaciers. Guides in glaciated or technical terrain need full IFMGA, IVBV, UIAGM or ACMG certification.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Named ice",
                "text": "Gull Glacier, the Ad Astra Ice Cap and the Viking Ice Cap are named on the glacier travel page."
              },
              {
                "title": "Ice fields",
                "text": "Ice fields are up to 900 m thick, with nunatak peaks over 2,500 m."
              },
              {
                "title": "Barbeau Peak",
                "text": "At 2,616 m, it is the highest peak in the park and in eastern North America, per Parks Canada."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Certified guides",
                "text": "Hiring a guide? They must hold the full certification as an Alpine, Mountain or Ski guide."
              },
              {
                "title": "Rescue time",
                "text": "Rescue could take a week or more, so carry everything for self-rescue."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s glacier travel page does not name any peaks or give climbing seasons, routes or grades."
          },
          {
            "label": "Conditions",
            "text": "Parks Canada lists extreme and rapidly changing weather, unpredictable river crossings, high winds and polar bear country. You must be self-reliant and responsible for your own safety."
          },
          {
            "label": "Polar bears",
            "text": "Encounters are low in frequency, but bears may be met at any time of year and in any area of the park, even on glaciers. The more people in your party, the less likely you are to meet one. Distances and deterrent rules are on pages not read."
          },
          {
            "label": "Registration",
            "text": "It is mandatory to register all trips before entering and de-register afterwards. Before May, book at the Parks Canada office in Iqaluit at least 48 hours ahead. During the operating season (about May to August), register at the station in the park by asking your charter company to contact park staff at Tanquary Fiord, which takes one to two hours. De-register within 24 hours of finishing. A detailed itinerary is required for hiking or skiing from Tanquary Fiord in May to August."
          },
          {
            "label": "Rescue",
            "text": "Parks Canada says rescue capabilities are limited and could take a week or more, so parties must be self-sufficient and capable of self-rescue."
          },
          {
            "label": "Rules",
            "text": "Fires are not permitted, so carry white gas or naphtha and portable stoves. Camp anywhere except at archaeological sites, special preservation areas, rockfall areas and wildlife habitat such as sedge meadows. Sport fishing is prohibited, pets are not allowed, and recreational drones are banned. Do not build cairns. Pack out garbage, and keep feces and dish water 100 m from camps, routes and water."
          },
          {
            "label": "Getting there",
            "text": "Resolute Bay is the launch point: Canadian North flies Iqaluit–Resolute Bay (via Ottawa, Montreal or Yellowknife to Iqaluit). A chartered Twin Otter from Resolute Bay to Tanquary Fiord costs about $70,000 return, depending on fuel, and carries 8 to 9 people and up to 1,200 kg. Kenn Borek Air charters from Resolute Bay, and charter companies are very busy in summer. Be flexible, because weather can cause lengthy delays."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00 (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Resolute office 1-867-252-3000, toll free 1-888-773-8888, nunavut.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round. The Iqaluit office takes registrations Monday to Friday, 8:30 to 12 and 1 to 5."
          }
        ],
        "link": {
          "label": "Parks Canada: glacier travel",
          "url": "https://parks.canada.ca/pn-np/nu/quttinirpaaq/activ/escalade-climb"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Fort Conger Visit",
      "length": "By special permission",
      "area": "Lady Franklin Bay",
      "difficulty": "Escorted",
      "level": "blue",
      "details": {
        "lead": "Parks Canada says visits to historic Fort Conger are possible by special permission, and a Parks Canada staff person must accompany the group. Wikipedia says the fort was built in 1881 by the Greely expedition.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Heritage site",
                "text": "Some structures were designated Classified Federal Heritage Buildings in 1991, according to Wikipedia."
              },
              {
                "title": "Explorers’ base",
                "text": "Greely, Peary and others used it between 1881 and 1935."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Ask early",
                "text": "Contact the park office well before the trip, since access depends on a staff escort."
              },
              {
                "title": "Leave it as is",
                "text": "Archaeological sites, such as tent rings, fox traps and food caches, are not to be disturbed."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "How to apply, group size, season and the route to the fort are not stated on the pages read. Parks Canada’s own history page returned an error."
          },
          {
            "label": "Conditions",
            "text": "Parks Canada lists extreme and rapidly changing weather, unpredictable river crossings, high winds and polar bear country. You must be self-reliant and responsible for your own safety."
          },
          {
            "label": "Polar bears",
            "text": "Encounters are low in frequency, but bears may be met at any time of year and in any area of the park, even on glaciers. The more people in your party, the less likely you are to meet one. Distances and deterrent rules are on pages not read."
          },
          {
            "label": "Registration",
            "text": "It is mandatory to register all trips before entering and de-register afterwards. Before May, book at the Parks Canada office in Iqaluit at least 48 hours ahead. During the operating season (about May to August), register at the station in the park by asking your charter company to contact park staff at Tanquary Fiord, which takes one to two hours. De-register within 24 hours of finishing. A detailed itinerary is required for hiking or skiing from Tanquary Fiord in May to August."
          },
          {
            "label": "Rescue",
            "text": "Parks Canada says rescue capabilities are limited and could take a week or more, so parties must be self-sufficient and capable of self-rescue."
          },
          {
            "label": "Getting there",
            "text": "Resolute Bay is the launch point: Canadian North flies Iqaluit–Resolute Bay (via Ottawa, Montreal or Yellowknife to Iqaluit). A chartered Twin Otter from Resolute Bay to Tanquary Fiord costs about $70,000 return, depending on fuel, and carries 8 to 9 people and up to 1,200 kg. Kenn Borek Air charters from Resolute Bay, and charter companies are very busy in summer. Be flexible, because weather can cause lengthy delays."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00 (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Resolute office 1-867-252-3000, toll free 1-888-773-8888, nunavut.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round. The Iqaluit office takes registrations Monday to Friday, 8:30 to 12 and 1 to 5."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking",
          "url": "https://parks.canada.ca/pn-np/nu/quttinirpaaq/activ/randonnees-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Charter Flights From Resolute Bay",
      "length": "Fly-in only",
      "time": "Summer charters busy",
      "area": "Resolute Bay to Tanquary Fiord",
      "difficulty": "Logistics",
      "level": "blue",
      "details": {
        "lead": "Resolute Bay is the closest commercial airline access point and the launch point for trips. Parks Canada says a chartered Twin Otter to Tanquary Fiord costs about $70,000 return, depending on the price of fuel.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Twin Otter",
                "text": "Carries 8 to 9 people and up to 1,200 kg."
              },
              {
                "title": "Kenn Borek Air",
                "text": "Charters directly from Resolute Bay, and also flies Resolute Bay–Grise Fiord."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Book early",
                "text": "Charter companies are very busy during the summer."
              },
              {
                "title": "Other locations",
                "text": "Other landing places have additional fees."
              },
              {
                "title": "Allow slack",
                "text": "Be flexible enough to allow for lengthy delays, and allow 4 to 6 extra weeks for supplies shipped from abroad."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Permit",
            "text": "A Restricted Activity Permit is needed to take off or land in the park. Contact permits.nunavut.permis@pc.gc.ca or 867-975-4673, and apply early, as some permits take 90 days or more."
          },
          {
            "label": "Not found",
            "text": "Flight times and the charter booking process are not stated on the pages read."
          },
          {
            "label": "Registration",
            "text": "It is mandatory to register all trips before entering and de-register afterwards. Before May, book at the Parks Canada office in Iqaluit at least 48 hours ahead. During the operating season (about May to August), register at the station in the park by asking your charter company to contact park staff at Tanquary Fiord, which takes one to two hours. De-register within 24 hours of finishing. A detailed itinerary is required for hiking or skiing from Tanquary Fiord in May to August."
          },
          {
            "label": "Getting there",
            "text": "Resolute Bay is the launch point: Canadian North flies Iqaluit–Resolute Bay (via Ottawa, Montreal or Yellowknife to Iqaluit). A chartered Twin Otter from Resolute Bay to Tanquary Fiord costs about $70,000 return, depending on fuel, and carries 8 to 9 people and up to 1,200 kg. Kenn Borek Air charters from Resolute Bay, and charter companies are very busy in summer. Be flexible, because weather can cause lengthy delays."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00 (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Resolute office 1-867-252-3000, toll free 1-888-773-8888, nunavut.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round. The Iqaluit office takes registrations Monday to Friday, 8:30 to 12 and 1 to 5."
          }
        ],
        "link": {
          "label": "Parks Canada: how to get here",
          "url": "https://parks.canada.ca/pn-np/nu/quttinirpaaq/visit/directions"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Tour Companies & Lodging",
      "length": "Guided trips",
      "time": "Resolute Bay & Grise Fiord",
      "area": "Communities",
      "difficulty": "Guided",
      "level": "blue",
      "details": {
        "lead": "Parks Canada says local outfitters in Resolute and Grise Fiord are too far to transport visitors into the park, though they may guide on land near the communities. Tour companies licensed for the park can arrange trips.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Tour companies",
                "text": "Black Feather Wilderness Adventure Company (1-888-849-7668) and Northwinds Arctic Adventures, Iqaluit (867-223-0551)."
              },
              {
                "title": "Resolute lodging",
                "text": "South Camp Inn & North Camp at the Airport, 867-252-3737."
              },
              {
                "title": "Grise Fiord",
                "text": "About 360 km northeast of Resolute Bay, with around 150 people. Grise Fiord Lodge, 867-980-9913, and the Grise Fiord Inuit Co-operative, 867-980-9917, for accommodation and outfitting."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Check the licence",
                "text": "Operators need a current national park business licence. Check with park staff before booking."
              },
              {
                "title": "First aid",
                "text": "A group needs wilderness first aid skills."
              },
              {
                "title": "Cruise ships",
                "text": "Cruise ships sometimes stop briefly. Contact the Parks Canada Iqaluit office."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Prices, trip dates and the services of each tour company are not stated on the pages read. No local outfitters are named for guiding in the park."
          },
          {
            "label": "Getting there",
            "text": "Resolute Bay is the launch point: Canadian North flies Iqaluit–Resolute Bay (via Ottawa, Montreal or Yellowknife to Iqaluit). A chartered Twin Otter from Resolute Bay to Tanquary Fiord costs about $70,000 return, depending on fuel, and carries 8 to 9 people and up to 1,200 kg. Kenn Borek Air charters from Resolute Bay, and charter companies are very busy in summer. Be flexible, because weather can cause lengthy delays."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00 (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Resolute office 1-867-252-3000, toll free 1-888-773-8888, nunavut.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round. The Iqaluit office takes registrations Monday to Friday, 8:30 to 12 and 1 to 5."
          }
        ],
        "link": {
          "label": "Parks Canada: guides and outfitters",
          "url": "https://parks.canada.ca/pn-np/nu/quttinirpaaq/visit/guides"
        },
        "checked": "December 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '🏘️',
      title: 'Resolute Bay',
      text: 'The Parks Canada office for the park is in Resolute. Guides, outfitters, and accommodation are available in Resolute Bay and Grise Fiord.',
      time: 'Office: 1-867-252-3000',
    },
    {
      icon: '🛩️',
      title: 'Fly Into The Park',
      text: 'The main access points are the gravel airstrips at Tanquary Fiord and Lake Hazen.',
      time: 'Charter flight',
    },
    {
      icon: '📋',
      title: 'Plan Ahead',
      text: 'Contact Parks Canada well in advance about fees, safety, and trip planning.',
      time: 'Before you go',
    },
  ],

  entryPass: {
    title: 'Fees',
    text: 'Daily visitor fees, overnight camping fees, and annual backcountry passes apply.',
    buyText: 'Contact the Resolute office to plan your trip.',
    url: 'https://parks.canada.ca/pn-np/nu/quttinirpaaq',
  },

  stay: [
    {
      icon: '🏕️',
      title: 'Backcountry Camping',
      text: 'Camp in the polar desert as part of a self-sufficient expedition.',
      links: [{ label: 'Parks Canada', url: 'https://parks.canada.ca/pn-np/nu/quttinirpaaq', level: 'safe' }],
    },
    {
      icon: '🏘️',
      title: 'Resolute Bay & Grise Fiord',
      text: 'Accommodation and outfitters in the communities before and after your trip.',
      links: [{ label: 'Parks Canada', url: 'https://parks.canada.ca/pn-np/nu/quttinirpaaq', level: 'safe' }],
    },
  ],

  practical: [
    {
      icon: '📞',
      title: 'Emergency',
      lines: ['In the park:', '1-780-852-3100'],
    },
    {
      icon: 'ℹ️',
      title: 'Resolute Office',
      lines: ['1-867-252-3000', '1-888-773-8888', 'nunavut.info@pc.gc.ca'],
    },
    {
      icon: '🌑',
      title: 'Polar Night',
      text: 'From November to February the sun does not rise.',
    },
    {
      icon: '🏜️',
      title: 'Polar Desert',
      text: 'Very little precipitation, very cold winters, and short, cool summers.',
    },
    {
      icon: '🐻‍❄️',
      iconSrc: '/icons/attractions/ph_paw-print-thin.svg',
      title: 'Polar Bear Safety',
      text: 'Read Parks Canada’s polar bear safety guidance before your trip.',
    },
    {
      icon: '🪶',
      title: 'Inuit Co-Management',
      text: 'The park is managed cooperatively with Inuit.',
    },
  ],

  gallery: [],
};

export default QUTTINIRPAAQ;
