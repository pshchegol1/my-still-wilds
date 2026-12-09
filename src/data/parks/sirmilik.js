// Sirmilik National Park — данные страницы /park/sirmilik
//
// Фото: по просьбе — заснеженная равнина с замёрзшими протоками и трещинами льда,
// вдали столовая гора под ледяной шапкой на фоне синего неба
// (/nu/parks/sirmilik.jpg). Место съёмки не указано и по снимку не
// определяется — не подтверждено, что это парк. Старый /nu/parks/sirmilik.png
// остаётся: его использует страница провинции (src/data/provinces/nu.js).
// Галереи нет.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, Sirmilik (главная): ледники, долины, красные скальные
//   «худу»; морские птицы на утёсах острова Байлот; нарвалы и белухи;
//   инуиты живут здесь тысячи лет; совместное управление инуитов и Parks
//   Canada; гиды и аутфиттеры; жильё в Pond Inlet и Arctic Bay;
//   бэккантри-кемпинг; походы и лыжи по Байлоту и полуострову Борден;
//   сафари у кромки льда (floe edge) — белые медведи, киты, тюлени, птицы;
//   каяки; открыт круглый год; Pond Inlet office 1-867-899-8092,
//   1-888-773-8888, sirmilik.info@pc.gc.ca; ЧП 1-780-852-3100; P.O. Box 300,
//   Pond Inlet NU X0A 0S0.
// - Wikipedia: основан в 2001 (в лиде есть 1999 → взяли 2001, как в
//   инфобоксе и на карточке); 22,200 км²; «Sirmilik» на инуктитуте —
//   «место ледников»; большая часть острова Байлот, Oliver Sound и
//   полуостров Борден с заливом Baillarge; Байлот ~11,067 км² — один из
//   крупнейших необитаемых островов мира; высшая точка — Angilaaq 1,951 м;
//   ледник Kaparoqtalik; северный берег — пролив Ланкастер, берлоги белых
//   медведиц; птичий заказник с 1965; ~300,000 толстоклювых кайр и ~80,000
//   моевок; большая колония больших белых гусей; >70 видов птиц, ~40
//   гнездятся; нарвалы мигрируют у Байлота; белухи, песцы, тюлени, моржи,
//   карибу Пири, белые медведи, волки; летом в среднем до ~10 °C, январь
//   ~−30 °C.
// - НЕ использовано: число посетителей (в Wikipedia «6» — похоже на ошибку),
//   цены, даты сезона кромки льда.

const IMAGE = '/nu/parks/sirmilik.jpg';

export const SIRMILIK = {
  slug: 'sirmilik',
  name: 'Sirmilik National Park',
  shortName: 'Sirmilik',
  province: 'Nunavut',
  tag: 'Place Of Glaciers · Est. 2001',
  heroImage: IMAGE,
  heroCaption: 'Sirmilik National Park · NU',
  description:
    'Sirmilik means “the place of glaciers” in Inuktitut. At the top of Baffin Island, glaciers spill off Bylot Island, red hoodoos rise from the valleys, hundreds of thousands of seabirds crowd the cliffs, and narwhals and belugas swim in the icy waters.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '2001' },
    { label: 'Area', value: '22,200 km²' },
    { label: 'Rating', value: '4.5 ★' },
    { label: 'Highest Peak', value: '1,951 m' },
    { label: 'Bird Sanctuary', value: 'Since 1965' },
    { label: 'Gateway', value: 'Pond Inlet' },
  ],

  badges: ['Glaciers', 'Seabird Cliffs', 'Floe Edge'],

  bestSeasons: [
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 5 },
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 1 },
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 1 },
  ],

  spotlight: {
    tag: 'Bylot Island',
    emoji: '🐦',
    title: 'An Island Of Ice And Birds',
    text: 'Bylot Island — about 11,000 km² and one of the largest uninhabited islands in the world — is covered in glaciers and ice caps. Its cliffs hold some 300,000 thick-billed murres and 80,000 black-legged kittiwakes, and a large colony of greater snow geese nests on the island, which has been a migratory bird sanctuary since 1965. Narwhals pass along its shores, and polar bears den on the north coast facing Lancaster Sound.',
    stats: [
      { value: '~300,000', label: 'Thick-billed murres', level: 'blue' },
      { value: '~80,000', label: 'Black-legged kittiwakes', level: 'safe' },
      { value: '1,951 m', label: 'Angilaaq Mountain', level: 'gold' },
      { value: '70+', label: 'Bird species recorded', level: 'olive' },
    ],
  },

  attractions: [
    {
      name: 'Floe Edge Safari',
      icon: '🐋',
      tag: 'Iconic',
      tagLevel: 'gold',
      meta: 'Where land-fast ice meets open water · Guided trips late April to early June · Polar bears, whales, seals and birds',
      status: {label:'Season over',level:'caution',until:'2027-04-25'},
      details: {
        "lead": "Parks Canada says the most popular way to view wildlife here is a guided trip to the floe edge, where land-fast ice meets open water, in spring from late April to early June. A wide variety of marine animals and birds gather there to feed, rest and socialize.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Marine life",
                "text": "Polar bears, whales, seals and birds are advertised on the park’s floe edge safari page."
              },
              {
                "title": "Named species",
                "text": "Polar bears, caribou, Arctic foxes, Arctic wolves, narwhals, belugas and seals are listed for the park, with 70+ bird species."
              },
              {
                "title": "Go independently or guided",
                "text": "Visitors can travel independently or book a local guide or tour operator."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Bear season",
                "text": "Take extra care in March and April, when females with cubs leave their dens."
              },
              {
                "title": "Local operators",
                "text": "Pond Inlet: Tagak Outfitting Services, 867-899-8932. Arctic Bay: Arctic Bay Adventures, 1-844-347-4822."
              },
              {
                "title": "Plan for delays",
                "text": "Flights and travel can be delayed by weather, so be flexible."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "The badge date of April 25, 2027 is an estimate based on Parks Canada’s “late April to early June” window. No specific trip dates were found."
          },
          {
            "label": "Not found",
            "text": "How visitors reach the floe edge (snowmobile, qamutik), trip length, price and which operators run floe edge trips are not stated on the pages read. The “guides” page lists outfitters for transport only."
          },
          {
            "label": "Outfitters",
            "text": "Pond Inlet: Tagak Outfitting Services, 867-899-8932. Arctic Bay: Arctic Bay Adventures, 1-844-347-4822. Both provide transport only. Tour companies listed by Parks Canada include Adventure Canada, Arctic Kingdom Polar Expeditions, Black Feather and Quark Expeditions. All need a national park business licence."
          },
          {
            "label": "Polar bears",
            "text": "Bears are most active along the Borden Peninsula coast and the north, west and east coasts of Bylot Island, and may occur elsewhere, even on glaciers. Be extra careful in March and April (females with cubs leave dens) and from July to October (sea ice gone, bears forced ashore). Avoid camping near food caches or harvesting areas, especially seal. The more people in a group, the better the chance of deterring a bear. Distances and deterrent rules are on pages not read."
          },
          {
            "label": "Registration",
            "text": "Parks Canada’s bulletin list includes “Designation of hazardous activity and mandatory visitor registration” (April 1, 2019), whose text was not read. No current closures are listed on that page."
          },
          {
            "label": "Getting there",
            "text": "Canadian North (1-800-267-1247) flies to Pond Inlet and Arctic Bay via Iqaluit from Montreal, Ottawa and Yellowknife, and Air Nunavut (1-866-388-5888) quotes charters. Local outfitters licensed in the park take visitors by boat or snowmobile depending on the season, and Pond Inlet is 25 km south of Bylot Island across Eclipse Sound. In Arctic Bay, call the Hamlet Office at 867-439-9917. Be flexible, because weather can cause lengthy delays."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day for a commercial group. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00, valid at 11 northern parks (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Pond Inlet office 1-867-899-8092, P.O. Box 300, Pond Inlet NU X0A 0S0. Toll free 1-888-773-8888, sirmilik.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round, and office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: wildlife viewing",
          "url": "https://parks.canada.ca/pn-np/nu/sirmilik/activ/faune-wildlife"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Bylot Island Glaciers',
      icon: '🧊',
      tag: 'Glaciers',
      tagLevel: 'blue',
      meta: '16 glaciers on Bylot Island · Sermilik Glacier day trips from Pond Inlet · Ski touring late March to early June',
      details: {
        "lead": "Parks Canada says Bylot Island alone has 16 glaciers, and most Bylot hikes approach ancient glaciers. Bylot Island is visible from Pond Inlet, and visitors with a day or two can hire a local outfitter for a short hike to Sermilik Glacier.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Sermilik Glacier",
                "text": "A short day hike or visit by boat or snow machine, depending on the season."
              },
              {
                "title": "Named glaciers",
                "text": "Sermilik Glacier and Aktineq glacier appear on Parks Canada’s hiking page. Wikipedia names the Kaparoqtalik Glacier."
              },
              {
                "title": "Big island",
                "text": "Wikipedia gives Bylot Island 11,067 km², with its highest peak, Angilaaq Mountain, at 1,951 m."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Ski season",
                "text": "Spring (late March to early June) is ideal for ski touring and mountaineering, especially on Bylot Island."
              },
              {
                "title": "Glacier travel",
                "text": "Groups need an experienced leader and thorough knowledge of glacier travel, including crevasse rescue."
              },
              {
                "title": "No set routes",
                "text": "There are no designated travel routes. Park staff can help with trip planning."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "Wikipedia’s Sirmilik article gives Bylot Island 11,067 km² and its Bylot Island article 11,057.96 km². The earlier text said Bylot is one of the world’s largest uninhabited islands, which Wikipedia supports (70th largest island overall) but Parks Canada’s pages read here do not."
          },
          {
            "label": "Not found",
            "text": "Parks Canada gives no distances, durations or difficulty, no ice cap size and no glacier hazard details beyond the leader requirement."
          },
          {
            "label": "Outfitters",
            "text": "Pond Inlet: Tagak Outfitting Services, 867-899-8932. Arctic Bay: Arctic Bay Adventures, 1-844-347-4822. Both provide transport only. Tour companies listed by Parks Canada include Adventure Canada, Arctic Kingdom Polar Expeditions, Black Feather and Quark Expeditions. All need a national park business licence."
          },
          {
            "label": "Polar bears",
            "text": "Bears are most active along the Borden Peninsula coast and the north, west and east coasts of Bylot Island, and may occur elsewhere, even on glaciers. Be extra careful in March and April (females with cubs leave dens) and from July to October (sea ice gone, bears forced ashore). Avoid camping near food caches or harvesting areas, especially seal. The more people in a group, the better the chance of deterring a bear. Distances and deterrent rules are on pages not read."
          },
          {
            "label": "Registration",
            "text": "Parks Canada’s bulletin list includes “Designation of hazardous activity and mandatory visitor registration” (April 1, 2019), whose text was not read. No current closures are listed on that page."
          },
          {
            "label": "Permits",
            "text": "Permits are required for guiding or outfitting, commercial filming, drones, research, aircraft landings, and caches or base camps. Some applications take 90 days or more (contact permits.nunavut.permis@pc.gc.ca or 867-899-8092). Travel on Inuit-owned land needs permission from the Qikiqtani Inuit Association."
          },
          {
            "label": "Getting there",
            "text": "Canadian North (1-800-267-1247) flies to Pond Inlet and Arctic Bay via Iqaluit from Montreal, Ottawa and Yellowknife, and Air Nunavut (1-866-388-5888) quotes charters. Local outfitters licensed in the park take visitors by boat or snowmobile depending on the season, and Pond Inlet is 25 km south of Bylot Island across Eclipse Sound. In Arctic Bay, call the Hamlet Office at 867-439-9917. Be flexible, because weather can cause lengthy delays."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day for a commercial group. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00, valid at 11 northern parks (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Pond Inlet office 1-867-899-8092, P.O. Box 300, Pond Inlet NU X0A 0S0. Toll free 1-888-773-8888, sirmilik.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round, and office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking and skiing",
          "url": "https://parks.canada.ca/pn-np/nu/sirmilik/activ/randonnees-hiking"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Seabird Cliffs',
      icon: '🐦',
      tag: 'Birds',
      tagLevel: 'safe',
      meta: 'Seabirds crowd Bylot Island’s cliffs · Thousands of murres and kittiwakes at Baillarge Bay · Best seen by boat',
      details: {
        "lead": "Parks Canada says nesting seabirds crowd the cliffs of Bylot Island. At the Baillarge Bay cliffs, near Arctic Bay, there are thousands of thick-billed murres and black-legged kittiwakes, best seen by boat or expedition cruise ship.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Baillarge Bay",
                "text": "Thousands of thick-billed murres and black-legged kittiwakes nest on the cliffs."
              },
              {
                "title": "Bylot cliffs",
                "text": "Seabirds crowd the cliffs of Bylot Island. Wikipedia gives 300,000 murres and 80,000 kittiwakes on some of its cliffs, citing a 2006 magazine."
              },
              {
                "title": "Other birds",
                "text": "Peregrine falcon, ptarmigan and the endangered red knot are named by Parks Canada."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "View from the water",
                "text": "Baillarge Bay is best seen by boat or expedition cruise ship."
              },
              {
                "title": "Boat operators",
                "text": "Boat operators and guides are in Pond Inlet or Arctic Bay."
              },
              {
                "title": "Report sightings",
                "text": "Parks Canada encourages visitors to submit sightings to citizen science programs."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The earlier text said hundreds of thousands of murres and kittiwakes. Parks Canada says only thousands at Baillarge Bay and gives no count for Bylot. The 300,000 and 80,000 figures are Wikipedia’s, from a 2006 magazine source, so they are not shown as fact."
          },
          {
            "label": "Not found",
            "text": "Nesting dates, the best time to visit and viewing spots on Bylot are not stated on the pages read."
          },
          {
            "label": "Outfitters",
            "text": "Pond Inlet: Tagak Outfitting Services, 867-899-8932. Arctic Bay: Arctic Bay Adventures, 1-844-347-4822. Both provide transport only. Tour companies listed by Parks Canada include Adventure Canada, Arctic Kingdom Polar Expeditions, Black Feather and Quark Expeditions. All need a national park business licence."
          },
          {
            "label": "Polar bears",
            "text": "Bears are most active along the Borden Peninsula coast and the north, west and east coasts of Bylot Island, and may occur elsewhere, even on glaciers. Be extra careful in March and April (females with cubs leave dens) and from July to October (sea ice gone, bears forced ashore). Avoid camping near food caches or harvesting areas, especially seal. The more people in a group, the better the chance of deterring a bear. Distances and deterrent rules are on pages not read."
          },
          {
            "label": "Getting there",
            "text": "Canadian North (1-800-267-1247) flies to Pond Inlet and Arctic Bay via Iqaluit from Montreal, Ottawa and Yellowknife, and Air Nunavut (1-866-388-5888) quotes charters. Local outfitters licensed in the park take visitors by boat or snowmobile depending on the season, and Pond Inlet is 25 km south of Bylot Island across Eclipse Sound. In Arctic Bay, call the Hamlet Office at 867-439-9917. Be flexible, because weather can cause lengthy delays."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day for a commercial group. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00, valid at 11 northern parks (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Pond Inlet office 1-867-899-8092, P.O. Box 300, Pond Inlet NU X0A 0S0. Toll free 1-888-773-8888, sirmilik.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round, and office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: wildlife viewing",
          "url": "https://parks.canada.ca/pn-np/nu/sirmilik/activ/faune-wildlife"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Red Hoodoos',
      icon: '🪨',
      tag: 'Geology',
      tagLevel: 'danger',
      meta: 'Red-rock hoodoo spires on Bylot Island and the Borden Peninsula · Parks Canada gives no location details',
      details: {
        "lead": "Parks Canada’s main page invites visitors to explore glaciers and “red-rock hoodoo spires”. Wikipedia says hoodoos are unique eroded formations on Bylot Island and the Borden Peninsula.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Two areas",
                "text": "Hoodoos occur on Bylot Island and the Borden Peninsula, according to Wikipedia."
              },
              {
                "title": "Borden Peninsula",
                "text": "A high plateau and broad river valleys, a prime hiking area according to Parks Canada."
              },
              {
                "title": "Hartz Mountains",
                "text": "Wikipedia says the northern Borden Peninsula, including the Hartz Mountains, is flat, dissected rock rising to over 914 m."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "No routes",
                "text": "There are no designated routes, and park staff can help with trip planning."
              },
              {
                "title": "Hire a local",
                "text": "Pond Inlet and Arctic Bay outfitters provide boat or snowmobile transport."
              },
              {
                "title": "Bear coast",
                "text": "Polar bears are most active along the Borden Peninsula coast."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The earlier text said the spires rise from the park’s valleys. Parks Canada does not say where they are, and Wikipedia places them on Bylot Island and the Borden Peninsula. Neither Wikipedia nor the Canadian Encyclopedia mentions red rock."
          },
          {
            "label": "Not found",
            "text": "Heights, exact locations, access routes and safety guidance for the hoodoos are not stated on the pages read."
          },
          {
            "label": "Outfitters",
            "text": "Pond Inlet: Tagak Outfitting Services, 867-899-8932. Arctic Bay: Arctic Bay Adventures, 1-844-347-4822. Both provide transport only. Tour companies listed by Parks Canada include Adventure Canada, Arctic Kingdom Polar Expeditions, Black Feather and Quark Expeditions. All need a national park business licence."
          },
          {
            "label": "Polar bears",
            "text": "Bears are most active along the Borden Peninsula coast and the north, west and east coasts of Bylot Island, and may occur elsewhere, even on glaciers. Be extra careful in March and April (females with cubs leave dens) and from July to October (sea ice gone, bears forced ashore). Avoid camping near food caches or harvesting areas, especially seal. The more people in a group, the better the chance of deterring a bear. Distances and deterrent rules are on pages not read."
          },
          {
            "label": "Registration",
            "text": "Parks Canada’s bulletin list includes “Designation of hazardous activity and mandatory visitor registration” (April 1, 2019), whose text was not read. No current closures are listed on that page."
          },
          {
            "label": "Getting there",
            "text": "Canadian North (1-800-267-1247) flies to Pond Inlet and Arctic Bay via Iqaluit from Montreal, Ottawa and Yellowknife, and Air Nunavut (1-866-388-5888) quotes charters. Local outfitters licensed in the park take visitors by boat or snowmobile depending on the season, and Pond Inlet is 25 km south of Bylot Island across Eclipse Sound. In Arctic Bay, call the Hamlet Office at 867-439-9917. Be flexible, because weather can cause lengthy delays."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day for a commercial group. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00, valid at 11 northern parks (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Pond Inlet office 1-867-899-8092, P.O. Box 300, Pond Inlet NU X0A 0S0. Toll free 1-888-773-8888, sirmilik.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round, and office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: Sirmilik National Park",
          "url": "https://parks.canada.ca/pn-np/nu/sirmilik"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Oliver Sound',
      icon: '🛶',
      tag: 'Kayaking',
      tagLevel: 'purple',
      meta: 'Kangiqłuruluk · Cliffs and valley glaciers · Sheltered, ice-free early · Sea kayaking for very experienced paddlers',
      status: {label:'Boating season over',level:'caution',until:'2027-07-25'},
      details: {
        "lead": "Parks Canada describes Oliver Sound (Kangiqłuruluk), south of Pond Inlet, as a fiord with excellent boating, sea kayaking and camping. It has steep cliffs and valley glaciers, and its sheltered waters are ice-free relatively early.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Alpine glaciers",
                "text": "Several large alpine glaciers lie near the sound."
              },
              {
                "title": "Camping",
                "text": "Several good camping areas lie along the shore, with day hikes into the adjacent uplands."
              },
              {
                "title": "Boat or kayak",
                "text": "Parks Canada lists it as one of the park’s best marine areas."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Experienced paddlers only",
                "text": "Sea kayaking is only for very experienced paddlers, and in certain areas only. Winds, weather, floating ice and tides are hazards, and Parks Canada advises boat drop-off and pick-up."
              },
              {
                "title": "Dry suit",
                "text": "A dry suit is described as essential for kayak travel, because cold water kills quickly."
              },
              {
                "title": "Skills",
                "text": "Bracing, self-rescue, marine charts, tide tables, fog navigation and current estimation."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "Parks Canada says in summer (late July to early September) the park is accessible only by water. The badge date of July 25, 2027 is an estimate based on that window."
          },
          {
            "label": "Not found",
            "text": "The fiord’s length and depth, named campsites and kayak routes are not stated on the pages read. Rental equipment may be available in Pond Inlet."
          },
          {
            "label": "Outfitters",
            "text": "Pond Inlet: Tagak Outfitting Services, 867-899-8932. Arctic Bay: Arctic Bay Adventures, 1-844-347-4822. Both provide transport only. Tour companies listed by Parks Canada include Adventure Canada, Arctic Kingdom Polar Expeditions, Black Feather and Quark Expeditions. All need a national park business licence."
          },
          {
            "label": "Polar bears",
            "text": "Bears are most active along the Borden Peninsula coast and the north, west and east coasts of Bylot Island, and may occur elsewhere, even on glaciers. Be extra careful in March and April (females with cubs leave dens) and from July to October (sea ice gone, bears forced ashore). Avoid camping near food caches or harvesting areas, especially seal. The more people in a group, the better the chance of deterring a bear. Distances and deterrent rules are on pages not read."
          },
          {
            "label": "Registration",
            "text": "Parks Canada’s bulletin list includes “Designation of hazardous activity and mandatory visitor registration” (April 1, 2019), whose text was not read. No current closures are listed on that page."
          },
          {
            "label": "Getting there",
            "text": "Canadian North (1-800-267-1247) flies to Pond Inlet and Arctic Bay via Iqaluit from Montreal, Ottawa and Yellowknife, and Air Nunavut (1-866-388-5888) quotes charters. Local outfitters licensed in the park take visitors by boat or snowmobile depending on the season, and Pond Inlet is 25 km south of Bylot Island across Eclipse Sound. In Arctic Bay, call the Hamlet Office at 867-439-9917. Be flexible, because weather can cause lengthy delays."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day for a commercial group. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00, valid at 11 northern parks (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Pond Inlet office 1-867-899-8092, P.O. Box 300, Pond Inlet NU X0A 0S0. Toll free 1-888-773-8888, sirmilik.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round, and office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: boating and sea kayaking",
          "url": "https://parks.canada.ca/pn-np/nu/sirmilik/activ/plaisance-boating"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Greater Snow Geese',
      icon: '🪿',
      tag: 'Nesting',
      tagLevel: 'olive',
      meta: 'Southwest Bylot · Over 50,000 visit the wetlands annually · Bylot Island Migratory Bird Sanctuary',
      details: {
        "lead": "Parks Canada says the southwest corner of Bylot Island hosts the largest colony of greater snow geese in the world, with over 50,000 visiting Sirmilik’s wetlands annually. Bylot is a nesting site for over 40 migratory bird species.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Bird sanctuary",
                "text": "The Bylot Island Migratory Bird Sanctuary is in the park and managed jointly with the Canadian Wildlife Service. Wikipedia says it was first established in 1965."
              },
              {
                "title": "Wildlife in the southwest",
                "text": "The southwest corner of Bylot is also described as good for wildlife viewing, from foxes to geese."
              },
              {
                "title": "Bird count",
                "text": "Over 70 bird species are recorded in the park."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Hire a local",
                "text": "Bylot Island is 25 km across Eclipse Sound from Pond Inlet, reached by outfitters’ boats in summer."
              },
              {
                "title": "Report sightings",
                "text": "Parks Canada encourages visitors to submit sightings to citizen science programs."
              },
              {
                "title": "Boating season",
                "text": "In late July to early September the park is accessible only by water."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The earlier text called this a large colony that nests each summer. Parks Canada says the largest in the world with over 50,000 visiting annually, and does not give nesting dates. Wikipedia calls it only a large colony."
          },
          {
            "label": "Not found",
            "text": "Nesting and viewing dates, and where on southwest Bylot to watch, are not stated on the pages read."
          },
          {
            "label": "Outfitters",
            "text": "Pond Inlet: Tagak Outfitting Services, 867-899-8932. Arctic Bay: Arctic Bay Adventures, 1-844-347-4822. Both provide transport only. Tour companies listed by Parks Canada include Adventure Canada, Arctic Kingdom Polar Expeditions, Black Feather and Quark Expeditions. All need a national park business licence."
          },
          {
            "label": "Polar bears",
            "text": "Bears are most active along the Borden Peninsula coast and the north, west and east coasts of Bylot Island, and may occur elsewhere, even on glaciers. Be extra careful in March and April (females with cubs leave dens) and from July to October (sea ice gone, bears forced ashore). Avoid camping near food caches or harvesting areas, especially seal. The more people in a group, the better the chance of deterring a bear. Distances and deterrent rules are on pages not read."
          },
          {
            "label": "Getting there",
            "text": "Canadian North (1-800-267-1247) flies to Pond Inlet and Arctic Bay via Iqaluit from Montreal, Ottawa and Yellowknife, and Air Nunavut (1-866-388-5888) quotes charters. Local outfitters licensed in the park take visitors by boat or snowmobile depending on the season, and Pond Inlet is 25 km south of Bylot Island across Eclipse Sound. In Arctic Bay, call the Hamlet Office at 867-439-9917. Be flexible, because weather can cause lengthy delays."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day for a commercial group. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00, valid at 11 northern parks (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Pond Inlet office 1-867-899-8092, P.O. Box 300, Pond Inlet NU X0A 0S0. Toll free 1-888-773-8888, sirmilik.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round, and office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: wildlife viewing",
          "url": "https://parks.canada.ca/pn-np/nu/sirmilik/activ/faune-wildlife"
        },
        "checked": "December 2026"
      },
    },
  ],

  wildlifeWarning:
    'Polar bears live here and den on the north coast of Bylot Island. Learn polar bear safety before your trip and travel with experienced local guides. Respect seabird colonies and keep your distance from walruses and whales.',
  wildlife: [
    { name: 'Narwhal', level: 'safe', chance: '★★★☆☆ Floe edge & coast' },
    { name: 'Polar Bear', level: 'danger', chance: '★★☆☆☆ Coast & ice' },
    { name: 'Thick-billed Murre', level: 'safe', chance: '★★★★★ Cliffs' },
    { name: 'Beluga', level: 'safe', chance: '★★☆☆☆ Icy waters' },
    { name: 'Arctic Fox', level: 'safe', chance: '★★☆☆☆ Tundra' },
  ],

  seasons: [
    {
      icon: '🌸',
      name: 'Spring',
      months: 'Spring',
      level: 'olive',
      text: 'Snow and sea ice — the time for ski trips and guided floe edge tours. Ask outfitters for current dates.',
      rating: 5,
      note: 'Floe edge',
    },
    {
      icon: '☀️',
      name: 'Summer',
      months: 'July — August',
      level: 'safe',
      text: 'The warmest weeks — highs around 10 °C. Hiking, kayaking, and seabirds on the cliffs.',
      rating: 5,
      note: 'Hiking & kayaking',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September — October',
      level: 'danger',
      text: 'Short autumn and fast freeze-up. Travel becomes difficult.',
      rating: 1,
      note: 'Freeze-up',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'November — April',
      level: 'caution',
      text: 'Long, dark, and very cold — January highs average around −30 °C.',
      rating: 1,
      note: 'Polar night',
    },
  ],

  trailsNote: {
    title: 'Go With Local Guides',
    text: 'Sirmilik is remote High Arctic wilderness. Local guides and outfitters in Pond Inlet and Arctic Bay provide transport and guided trips, and Parks Canada does not rank these experiences by popularity, so this list starts with the floe edge and Bylot Island trips, then hiking, skiing, boating, seabirds and local guides. Polar bears can be met anywhere in the park, and the park is accessible only by water in summer.',
  },

  trailsUrl: 'https://parks.canada.ca/pn-np/nu/sirmilik',
  trailsLinkLabel: 'Plan Your Trip On Parks Canada',
  trailsTag: 'Ways To Visit',
  trailsTitle: { lead: 'How To', highlight: 'Explore Sirmilik' },
  trails: [
    {
      "name": "Floe Edge Trip",
      "status": {
        "label": "Season over",
        "level": "caution",
        "until": "2027-04-25"
      },
      "length": "Guided trip",
      "time": "Late April – early June",
      "area": "Sea ice edge",
      "difficulty": "Guided",
      "level": "blue",
      "details": {
        "lead": "Parks Canada says guided trips to the floe edge, where land-fast ice meets open water, are the most popular way to view wildlife. A wide variety of marine animals and birds gather there to feed, rest and socialize.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Wildlife in one place",
                "text": "Polar bears, whales, seals and birds, as the park’s floe edge safari page puts it."
              },
              {
                "title": "Named species",
                "text": "Polar bears, narwhals, belugas, seals, Arctic foxes and Arctic wolves, among 70+ bird species."
              },
              {
                "title": "Guided or independent",
                "text": "Visitors can travel independently or book a local guide or tour operator."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Book a local",
                "text": "Pond Inlet and Arctic Bay outfitters take visitors by boat or snowmobile, depending on the season."
              },
              {
                "title": "Bear season",
                "text": "Take extra care in March and April, when females with cubs leave their dens."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "The badge date of April 25, 2027 is an estimate based on Parks Canada’s “late April to early June” window."
          },
          {
            "label": "Not found",
            "text": "How visitors reach the floe edge, trip length, price and which operators run floe edge trips are not stated on the pages read."
          },
          {
            "label": "Outfitters",
            "text": "Pond Inlet: Tagak Outfitting Services, 867-899-8932. Arctic Bay: Arctic Bay Adventures, 1-844-347-4822. Both provide transport only. All guides, outfitters and tour companies need a national park business licence."
          },
          {
            "label": "Polar bears",
            "text": "Bears are most active along the Borden Peninsula coast and the north, west and east coasts of Bylot Island, and may occur elsewhere, even on glaciers. Be extra careful in March and April (females with cubs leave dens) and from July to October (sea ice gone, bears forced ashore). Avoid camping near food caches or harvesting areas, especially seal. The more people in a group, the better the chance of deterring a bear."
          },
          {
            "label": "Registration",
            "text": "Parks Canada’s bulletin list includes “Designation of hazardous activity and mandatory visitor registration” (April 1, 2019), whose text was not read. No current closures are listed on that page."
          },
          {
            "label": "Getting there",
            "text": "Canadian North (1-800-267-1247) flies to Pond Inlet and Arctic Bay via Iqaluit from Montreal, Ottawa and Yellowknife, and Air Nunavut (1-866-388-5888) quotes charters. Local outfitters licensed in the park take visitors by boat or snowmobile depending on the season, and Pond Inlet is 25 km south of Bylot Island across Eclipse Sound. In Arctic Bay, call the Hamlet Office at 867-439-9917. Be flexible, because weather can cause lengthy delays."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day for a commercial group. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00, valid at 11 northern parks (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Pond Inlet office 1-867-899-8092, P.O. Box 300, Pond Inlet NU X0A 0S0. Toll free 1-888-773-8888, sirmilik.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round, and office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: wildlife viewing",
          "url": "https://parks.canada.ca/pn-np/nu/sirmilik/activ/faune-wildlife"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Sermilik Glacier Day Trip",
      "length": "Day trip",
      "time": "A day or two",
      "area": "Bylot Island",
      "difficulty": "Guided",
      "level": "blue",
      "details": {
        "lead": "Bylot Island is visible from Pond Inlet. Parks Canada says visitors with a day or two can hire a local outfitter for a short day hike or visit to Sermilik Glacier, by boat or snow machine depending on the season.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Easy to reach",
                "text": "Pond Inlet is 25 km south of Bylot Island across Eclipse Sound."
              },
              {
                "title": "Ancient glaciers",
                "text": "Bylot Island has 16 glaciers, and most hikes approach ancient glaciers."
              },
              {
                "title": "Year-round access",
                "text": "Outfitters go by boat or snow machine, so the trip is possible in more than one season."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Short on time",
                "text": "This is the park’s suggestion for visitors who only have a day or two."
              },
              {
                "title": "Glacier travel",
                "text": "Going onto a glacier needs an experienced leader and thorough glacier knowledge, including crevasse rescue."
              },
              {
                "title": "Plan with staff",
                "text": "Park staff can help with trip planning."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Trip length, price and which outfitters run this trip are not stated on the pages read."
          },
          {
            "label": "Outfitters",
            "text": "Pond Inlet: Tagak Outfitting Services, 867-899-8932. Arctic Bay: Arctic Bay Adventures, 1-844-347-4822. Both provide transport only. All guides, outfitters and tour companies need a national park business licence."
          },
          {
            "label": "Polar bears",
            "text": "Bears are most active along the Borden Peninsula coast and the north, west and east coasts of Bylot Island, and may occur elsewhere, even on glaciers. Be extra careful in March and April (females with cubs leave dens) and from July to October (sea ice gone, bears forced ashore). Avoid camping near food caches or harvesting areas, especially seal. The more people in a group, the better the chance of deterring a bear."
          },
          {
            "label": "Registration",
            "text": "Parks Canada’s bulletin list includes “Designation of hazardous activity and mandatory visitor registration” (April 1, 2019), whose text was not read. No current closures are listed on that page."
          },
          {
            "label": "Getting there",
            "text": "Canadian North (1-800-267-1247) flies to Pond Inlet and Arctic Bay via Iqaluit from Montreal, Ottawa and Yellowknife, and Air Nunavut (1-866-388-5888) quotes charters. Local outfitters licensed in the park take visitors by boat or snowmobile depending on the season, and Pond Inlet is 25 km south of Bylot Island across Eclipse Sound. In Arctic Bay, call the Hamlet Office at 867-439-9917. Be flexible, because weather can cause lengthy delays."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day for a commercial group. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00, valid at 11 northern parks (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Pond Inlet office 1-867-899-8092, P.O. Box 300, Pond Inlet NU X0A 0S0. Toll free 1-888-773-8888, sirmilik.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round, and office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking and skiing",
          "url": "https://parks.canada.ca/pn-np/nu/sirmilik/activ/randonnees-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Bylot Island & Borden Hiking",
      "length": "No designated routes",
      "time": "Summer",
      "area": "Bylot Island & Borden Peninsula",
      "difficulty": "Self-reliant",
      "level": "caution",
      "details": {
        "lead": "Parks Canada names the Borden Peninsula, with a high plateau and broad river valleys, and Bylot Island, with varied terrain, as prime hiking areas. There are no designated travel routes.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Borden Peninsula",
                "text": "A high plateau cut by broad river valleys."
              },
              {
                "title": "Southwest Bylot",
                "text": "Wildlife viewing, from foxes to geese. Over 50,000 greater snow geese visit the wetlands annually."
              },
              {
                "title": "Glaciers and hoodoos",
                "text": "The main page invites visitors to explore glaciers and red-rock hoodoo spires."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Ask the park",
                "text": "Park staff can help with trip planning, since no routes are set."
              },
              {
                "title": "Boat in",
                "text": "In late July to early September the park is accessible only by water, so book a boat."
              },
              {
                "title": "Bear coast",
                "text": "Polar bears are most active along the Borden coast and Bylot’s north, west and east coasts."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Hiking season dates, distances, durations, difficulty, river-crossing advice and camping rules are not stated on the pages read. The backcountry camping page was not read."
          },
          {
            "label": "Outfitters",
            "text": "Pond Inlet: Tagak Outfitting Services, 867-899-8932. Arctic Bay: Arctic Bay Adventures, 1-844-347-4822. Both provide transport only. All guides, outfitters and tour companies need a national park business licence."
          },
          {
            "label": "Polar bears",
            "text": "Bears are most active along the Borden Peninsula coast and the north, west and east coasts of Bylot Island, and may occur elsewhere, even on glaciers. Be extra careful in March and April (females with cubs leave dens) and from July to October (sea ice gone, bears forced ashore). Avoid camping near food caches or harvesting areas, especially seal. The more people in a group, the better the chance of deterring a bear."
          },
          {
            "label": "Registration",
            "text": "Parks Canada’s bulletin list includes “Designation of hazardous activity and mandatory visitor registration” (April 1, 2019), whose text was not read. No current closures are listed on that page."
          },
          {
            "label": "Permits",
            "text": "Permits are required for guiding or outfitting, commercial filming, drones, research, aircraft landings, and caches or base camps. Some applications take 90 days or more (contact permits.nunavut.permis@pc.gc.ca or 867-899-8092). Travel on Inuit-owned land needs permission from the Qikiqtani Inuit Association."
          },
          {
            "label": "Getting there",
            "text": "Canadian North (1-800-267-1247) flies to Pond Inlet and Arctic Bay via Iqaluit from Montreal, Ottawa and Yellowknife, and Air Nunavut (1-866-388-5888) quotes charters. Local outfitters licensed in the park take visitors by boat or snowmobile depending on the season, and Pond Inlet is 25 km south of Bylot Island across Eclipse Sound. In Arctic Bay, call the Hamlet Office at 867-439-9917. Be flexible, because weather can cause lengthy delays."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day for a commercial group. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00, valid at 11 northern parks (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Pond Inlet office 1-867-899-8092, P.O. Box 300, Pond Inlet NU X0A 0S0. Toll free 1-888-773-8888, sirmilik.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round, and office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking and skiing",
          "url": "https://parks.canada.ca/pn-np/nu/sirmilik/activ/randonnees-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Ski Touring & Mountaineering",
      "status": {
        "label": "Season over",
        "level": "caution",
        "until": "2027-03-25"
      },
      "length": "Multi-day",
      "time": "Late March – early June",
      "area": "Bylot Island",
      "difficulty": "Expert",
      "level": "danger",
      "details": {
        "lead": "Parks Canada says spring, from late March to early June, is the ideal time for ski touring and mountaineering, especially on Bylot Island. The main page also invites visitors to hike or ski the diverse terrain of Bylot Island and the Borden Peninsula.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Spring window",
                "text": "About two and a half months, from late March to early June."
              },
              {
                "title": "Glaciers",
                "text": "Bylot Island has 16 glaciers, with Aktineq glacier shown in skiing photos."
              },
              {
                "title": "Mount Mitima",
                "text": "Named in a Parks Canada photo caption, with no further detail."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Experienced leader",
                "text": "Groups need an experienced leader with thorough knowledge of glacier travel, including crevasse rescue."
              },
              {
                "title": "Polar bear watch",
                "text": "March and April are when females emerge from dens with cubs, so take extra care."
              },
              {
                "title": "Get help",
                "text": "Park staff can help with trip planning."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "The badge date of March 25, 2027 is an estimate based on Parks Canada’s “late March” start."
          },
          {
            "label": "Not found",
            "text": "Named ski routes, distances, avalanche advice and shelters are not stated on the pages read."
          },
          {
            "label": "Polar bears",
            "text": "Bears are most active along the Borden Peninsula coast and the north, west and east coasts of Bylot Island, and may occur elsewhere, even on glaciers. Be extra careful in March and April (females with cubs leave dens) and from July to October (sea ice gone, bears forced ashore). Avoid camping near food caches or harvesting areas, especially seal. The more people in a group, the better the chance of deterring a bear."
          },
          {
            "label": "Registration",
            "text": "Parks Canada’s bulletin list includes “Designation of hazardous activity and mandatory visitor registration” (April 1, 2019), whose text was not read. No current closures are listed on that page."
          },
          {
            "label": "Permits",
            "text": "Permits are required for guiding or outfitting, commercial filming, drones, research, aircraft landings, and caches or base camps. Some applications take 90 days or more (contact permits.nunavut.permis@pc.gc.ca or 867-899-8092). Travel on Inuit-owned land needs permission from the Qikiqtani Inuit Association."
          },
          {
            "label": "Getting there",
            "text": "Canadian North (1-800-267-1247) flies to Pond Inlet and Arctic Bay via Iqaluit from Montreal, Ottawa and Yellowknife, and Air Nunavut (1-866-388-5888) quotes charters. Local outfitters licensed in the park take visitors by boat or snowmobile depending on the season, and Pond Inlet is 25 km south of Bylot Island across Eclipse Sound. In Arctic Bay, call the Hamlet Office at 867-439-9917. Be flexible, because weather can cause lengthy delays."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day for a commercial group. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00, valid at 11 northern parks (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Pond Inlet office 1-867-899-8092, P.O. Box 300, Pond Inlet NU X0A 0S0. Toll free 1-888-773-8888, sirmilik.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round, and office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking and skiing",
          "url": "https://parks.canada.ca/pn-np/nu/sirmilik/activ/randonnees-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Sea Kayaking & Boating",
      "status": {
        "label": "Boating season over",
        "level": "caution",
        "until": "2027-07-25"
      },
      "length": "Marine routes",
      "time": "Late July – early September",
      "area": "Oliver, Eclipse & Navy Board",
      "difficulty": "Very experienced",
      "level": "danger",
      "details": {
        "lead": "Parks Canada says that in summer, from late July to early September, the park is accessible only by water, with its sections connected by the sea. Sea kayaking is only for very experienced paddlers and only in certain areas.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Oliver Sound",
                "text": "South of Pond Inlet: a fiord with excellent boating, sea kayaking and camping, steep cliffs, valley glaciers and sheltered waters that are ice-free relatively early."
              },
              {
                "title": "Eclipse Sound",
                "text": "The main marine route to Bylot Island, Navy Board Inlet and the Borden Peninsula. Narwhals and polar bears are found here."
              },
              {
                "title": "Navy Board Inlet",
                "text": "The main access corridor to the Borden Peninsula, Cape Hay and Lancaster Sound, with several glaciers reaching the shore north of Low Point."
              },
              {
                "title": "Lancaster Sound",
                "text": "Seabirds, walrus, polar bears, seals and whales, at the eastern entrance to the Northwest Passage."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Drop-off and pick-up",
                "text": "Parks Canada advises arranging boat drop-off and pick-up for kayakers."
              },
              {
                "title": "Dry suit",
                "text": "A dry suit is described as essential for kayak travel, because cold water kills quickly."
              },
              {
                "title": "Ice and wind",
                "text": "Eclipse Sound often has pack ice until mid-summer, with dangerous wind, currents and high waves. Icebergs can ground for years."
              },
              {
                "title": "Skills",
                "text": "Bracing, self-rescue, marine charts, tide tables, fog navigation and current estimation."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "The badge date of July 25, 2027 is an estimate based on Parks Canada’s “late July to early September” window."
          },
          {
            "label": "Gear",
            "text": "Equipment rentals may be available in Pond Inlet. Boat operators and guides are in Pond Inlet or Arctic Bay."
          },
          {
            "label": "Not found",
            "text": "Distances, named kayak routes and campsites are not stated on the pages read."
          },
          {
            "label": "Outfitters",
            "text": "Pond Inlet: Tagak Outfitting Services, 867-899-8932. Arctic Bay: Arctic Bay Adventures, 1-844-347-4822. Both provide transport only. All guides, outfitters and tour companies need a national park business licence."
          },
          {
            "label": "Polar bears",
            "text": "Bears are most active along the Borden Peninsula coast and the north, west and east coasts of Bylot Island, and may occur elsewhere, even on glaciers. Be extra careful in March and April (females with cubs leave dens) and from July to October (sea ice gone, bears forced ashore). Avoid camping near food caches or harvesting areas, especially seal. The more people in a group, the better the chance of deterring a bear."
          },
          {
            "label": "Registration",
            "text": "Parks Canada’s bulletin list includes “Designation of hazardous activity and mandatory visitor registration” (April 1, 2019), whose text was not read. No current closures are listed on that page."
          },
          {
            "label": "Getting there",
            "text": "Canadian North (1-800-267-1247) flies to Pond Inlet and Arctic Bay via Iqaluit from Montreal, Ottawa and Yellowknife, and Air Nunavut (1-866-388-5888) quotes charters. Local outfitters licensed in the park take visitors by boat or snowmobile depending on the season, and Pond Inlet is 25 km south of Bylot Island across Eclipse Sound. In Arctic Bay, call the Hamlet Office at 867-439-9917. Be flexible, because weather can cause lengthy delays."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day for a commercial group. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00, valid at 11 northern parks (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Pond Inlet office 1-867-899-8092, P.O. Box 300, Pond Inlet NU X0A 0S0. Toll free 1-888-773-8888, sirmilik.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round, and office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: boating and sea kayaking",
          "url": "https://parks.canada.ca/pn-np/nu/sirmilik/activ/plaisance-boating"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Baillarge Bay Seabird Cliffs",
      "status": {
        "label": "Boating season over",
        "level": "caution",
        "until": "2027-07-25"
      },
      "length": "Boat or cruise ship",
      "time": "Summer",
      "area": "Near Arctic Bay",
      "difficulty": "Guided",
      "level": "blue",
      "details": {
        "lead": "The Baillarge Bay cliffs, near Arctic Bay, hold thousands of thick-billed murres and black-legged kittiwakes. Parks Canada says they are best seen by boat or expedition cruise ship.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Cliff colonies",
                "text": "Thousands of thick-billed murres and black-legged kittiwakes nest on the cliffs."
              },
              {
                "title": "Bylot cliffs too",
                "text": "Nesting seabirds also crowd the cliffs of Bylot Island."
              },
              {
                "title": "Citizen science",
                "text": "Parks Canada encourages visitors to submit sightings to citizen science programs."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Go by boat",
                "text": "Boat operators and guides are in Pond Inlet or Arctic Bay."
              },
              {
                "title": "Cruise option",
                "text": "Expedition cruise ships also visit. Tour companies listed by Parks Canada include Adventure Canada, Arctic Kingdom, Black Feather and Quark Expeditions."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "Parks Canada gives late July to early September as the water-access window. The badge date of July 25, 2027 is an estimate."
          },
          {
            "label": "Not found",
            "text": "Nesting dates, the best viewing time, trip length and prices are not stated on the pages read."
          },
          {
            "label": "Outfitters",
            "text": "Pond Inlet: Tagak Outfitting Services, 867-899-8932. Arctic Bay: Arctic Bay Adventures, 1-844-347-4822. Both provide transport only. All guides, outfitters and tour companies need a national park business licence."
          },
          {
            "label": "Polar bears",
            "text": "Bears are most active along the Borden Peninsula coast and the north, west and east coasts of Bylot Island, and may occur elsewhere, even on glaciers. Be extra careful in March and April (females with cubs leave dens) and from July to October (sea ice gone, bears forced ashore). Avoid camping near food caches or harvesting areas, especially seal. The more people in a group, the better the chance of deterring a bear."
          },
          {
            "label": "Getting there",
            "text": "Canadian North (1-800-267-1247) flies to Pond Inlet and Arctic Bay via Iqaluit from Montreal, Ottawa and Yellowknife, and Air Nunavut (1-866-388-5888) quotes charters. Local outfitters licensed in the park take visitors by boat or snowmobile depending on the season, and Pond Inlet is 25 km south of Bylot Island across Eclipse Sound. In Arctic Bay, call the Hamlet Office at 867-439-9917. Be flexible, because weather can cause lengthy delays."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day for a commercial group. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00, valid at 11 northern parks (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Pond Inlet office 1-867-899-8092, P.O. Box 300, Pond Inlet NU X0A 0S0. Toll free 1-888-773-8888, sirmilik.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round, and office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: wildlife viewing",
          "url": "https://parks.canada.ca/pn-np/nu/sirmilik/activ/faune-wildlife"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Guides & Outfitters",
      "length": "Boat transport & tours",
      "time": "Year round",
      "area": "Pond Inlet & Arctic Bay",
      "difficulty": "Guided",
      "level": "blue",
      "details": {
        "lead": "Guides, outfitters and tour companies must hold a current national park business licence. Parks Canada says local outfitters typically provide transport only, while tour companies often arrange flights, accommodation, ground transport and meals.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Pond Inlet",
                "text": "Tagak Outfitting Services, 867-899-8932. Park staff help arrange outfitters."
              },
              {
                "title": "Arctic Bay",
                "text": "Arctic Bay Adventures, 1-844-347-4822, info@arcticbayadventures.com."
              },
              {
                "title": "Tour companies",
                "text": "Adventure Canada (1-800-363-7566), Arctic Kingdom Polar Expeditions (1-888-737-6818), Black Feather (1-888-849-7668) and Quark Expeditions (1-888-332-0008)."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Boat or snowmobile",
                "text": "Outfitters take you into the park by boat or snowmobile, depending on the season."
              },
              {
                "title": "Shipping gear",
                "text": "Shipped supplies from abroad need at least 4 to 6 extra weeks for customs."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Prices, trip dates and the services of each operator are not stated on the pages read."
          },
          {
            "label": "Getting there",
            "text": "Canadian North (1-800-267-1247) flies to Pond Inlet and Arctic Bay via Iqaluit from Montreal, Ottawa and Yellowknife, and Air Nunavut (1-866-388-5888) quotes charters. Local outfitters licensed in the park take visitors by boat or snowmobile depending on the season, and Pond Inlet is 25 km south of Bylot Island across Eclipse Sound. In Arctic Bay, call the Hamlet Office at 867-439-9917. Be flexible, because weather can cause lengthy delays."
          },
          {
            "label": "Fees",
            "text": "Northern Park backcountry excursion: $17.75 per person per day for a commercial group. Nightly backcountry excursion/camping: $37.00. Annual permit: $259.00, valid at 11 northern parks (fee page modified June 2025). Free admission for youth 17 and under does not cover the backcountry permit."
          },
          {
            "label": "Contact",
            "text": "Pond Inlet office 1-867-899-8092, P.O. Box 300, Pond Inlet NU X0A 0S0. Toll free 1-888-773-8888, sirmilik.info@pc.gc.ca. Emergencies in the park: 1-780-852-3100. The park is open year round, and office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: guides and outfitters",
          "url": "https://parks.canada.ca/pn-np/nu/sirmilik/visit/guides"
        },
        "checked": "December 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '✈️',
      title: 'Fly To Pond Inlet',
      text: 'Pond Inlet (Mittimatalik) is the main gateway and home of the Parks Canada office. Arctic Bay is another nearby community.',
      time: 'Gateway: Pond Inlet',
    },
    {
      icon: '🚤',
      title: 'Into The Park',
      text: 'Local guides and outfitters can arrange transportation to and from the park, or book you on a guided group trip.',
      time: 'Book with outfitters',
    },
    {
      icon: '📋',
      title: 'Plan Ahead',
      text: 'Contact the Pond Inlet office about fees, safety, and trip planning before you go.',
      time: 'Before you go',
    },
  ],

  entryPass: {
    title: 'Fees',
    text: 'Daily visitor fees, overnight camping fees, and annual backcountry passes apply.',
    buyText: 'Contact the Pond Inlet office for fees and planning.',
    url: 'https://parks.canada.ca/pn-np/nu/sirmilik',
  },

  stay: [
    {
      icon: '🏕️',
      title: 'Backcountry Camping',
      text: 'Backcountry camping in the park, with Parks Canada fees.',
      links: [{ label: 'Parks Canada', url: 'https://parks.canada.ca/pn-np/nu/sirmilik', level: 'safe' }],
    },
    {
      icon: '🏘️',
      title: 'Pond Inlet & Arctic Bay',
      text: 'Accommodation is available in both nearby communities.',
      links: [{ label: 'Parks Canada', url: 'https://parks.canada.ca/pn-np/nu/sirmilik', level: 'safe' }],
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
      title: 'Pond Inlet Office',
      lines: ['1-867-899-8092', '1-888-773-8888', 'sirmilik.info@pc.gc.ca'],
    },
    {
      icon: '📍',
      title: 'Address',
      text: 'P.O. Box 300, Pond Inlet, NU X0A 0S0',
    },
    {
      icon: '🐻‍❄️',
      iconSrc: '/icons/attractions/ph_paw-print-thin.svg',
      title: 'Polar Bear Safety',
      text: 'Read Parks Canada’s polar bear safety guidance before your trip.',
    },
    {
      icon: '🥶',
      title: 'Cold Even In Summer',
      text: 'Summer highs average only around 10 °C. Bring full cold-weather gear.',
    },
    {
      icon: '🪶',
      title: 'Inuit Co-Management',
      text: 'Inuit and Parks Canada manage the park cooperatively. Inuit continue to hunt and fish here.',
    },
  ],

  gallery: [],
};

export default SIRMILIK;
