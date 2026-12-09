// Wapusk National Park — данные страницы /park/wapusk
//
// Фото: снимок от пользователя (/mb/parks/wapusk.jpg) — белый медведь у воды
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, Wapusk (главная): 11,475 км² на границе бореального леса
//   и арктической тундры; одно из крупнейших в мире мест, где белые
//   медведицы роют родильные берлоги; территория Договора № 5, земли кри,
//   дене, инуитов и метисов Red River; все посещения — только с
//   лицензированным туроператором из Черчилла; наблюдение за медведями —
//   февраль и март; авиатуры, вертолёты; Visitor Centre Parks Canada в
//   Черчилле; веб-камера; доступ ограничен круглый год; 1-888-773-8888,
//   204-675-8863, manitoba@pc.gc.ca; ЧП 1-877-852-3100 / 1-780-852-6155;
//   P.O. Box 127, Churchill MB R0B 0E0; молодёжь бесплатно.
// - Wikipedia: основан в 1996 — 37-й нацпарк Канады; ~45 км к югу от
//   Черчилла, на берегу Гудзонова залива; «wapusk» — «белый медведь» на
//   языке кри; медведицы роют берлоги в торфяниках и выходят в марте;
//   Cape Churchill — только вертолёт или Tundra Buggy, «лучшее место в мире»
//   для наблюдения медведей, ~1000 медведей проходят зимой; карибу, волки,
//   >250 видов птиц — бородатая неясыть, белые гуси, сапсаны; сырая
//   субарктика, торфяники (~27%), вечная мерзлота; Hudson Bay Lowlands;
//   82 посетителя в 2022-23; York Factory First Nation, Fox Lake First
//   Nation, Sayisi Dene, инуиты.
// - Площадь: Parks Canada и Wikipedia — 11,475 (на карточке MB было 11,067
//   → исправлено).
// - НЕ использовано: цены туров, названия операторов, точные даты, троп
//   в парке нет — секция троп показывает способы посещения.

const IMAGE = '/mb/parks/wapusk.jpg';

export const WAPUSK = {
  slug: 'wapusk',
  name: 'Wapusk National Park',
  shortName: 'Wapusk',
  province: 'Manitoba',
  tag: 'Land Of The White Bear · Est. 1996',
  heroImage: IMAGE,
  heroCaption: 'Wapusk National Park · MB',
  description:
    'Wapusk means “white bear” in Cree. On the shore of Hudson Bay, where boreal forest meets Arctic tundra, this remote park protects one of the largest polar bear denning areas in the world. There is no road access — every visit is with a licensed operator from Churchill.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1996' },
    { label: 'Area', value: '11,475 km²' },
    { label: 'Rating', value: '4.7 ★' },
    { label: 'Visitors', value: '82 In 2022–23' },
    { label: 'Bird Species', value: '250+' },
    { label: 'Access', value: 'Licensed Tours Only' },
  ],

  badges: ['Polar Bears', 'Tundra', 'Remote'],

  bestSeasons: [
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 4 },
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 3 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 2 },
  ],

  spotlight: {
    tag: 'Polar Bear Nursery',
    emoji: '🐻‍❄️',
    title: 'Where Polar Bear Cubs Are Born',
    text: 'Pregnant polar bears dig maternity dens in the park’s peatlands and spend the winter there. In March, mothers emerge with their cubs and head for the sea ice of Hudson Bay. This makes Wapusk one of the largest polar bear denning areas on Earth — and one of Canada’s least-visited parks: only 82 people visited in 2022–23.',
    stats: [
      { value: '~1,000', label: 'Bears pass Cape Churchill', level: 'gold' },
      { value: 'March', label: 'Mothers and cubs emerge', level: 'blue' },
      { value: '82', label: 'Visitors in 2022–23', level: 'danger' },
      { value: '250+', label: 'Bird species', level: 'safe' },
    ],
  },

  attractions: [
    {
      name: 'Polar Bear Denning',
      icon: '🐻‍❄️',
      iconSrc: '/icons/attractions/polar-bear-head-thin.svg',
      tag: 'Iconic',
      tagLevel: 'gold',
      meta: 'One of the world’s largest polar bear maternity denning areas · February and March mother-and-cub viewing · Licensed operator only',
      details: {
        "lead": "Parks Canada says Wapusk protects one of the largest polar bear maternity denning areas in the world. In February and March there are polar bear viewing opportunities through Wat’Chee Expeditions.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Maternity dens",
                "text": "The park is one of the world’s largest areas where female polar bears den and give birth."
              },
              {
                "title": "Mother and cub viewing",
                "text": "Wat’chee Lodge, just outside the park, operates in February and March and takes visitors into Wapusk to view mothers and cubs."
              },
              {
                "title": "Life-sized den",
                "text": "The Churchill Visitor Centre exhibit includes a life-sized polar bear maternity den."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Book an operator",
                "text": "You cannot visit on your own. Wat’chee Expeditions: 204-675-2114, watchee.com, P.O. Box 187, Churchill MB R0B 0E0."
              },
              {
                "title": "Polar bear country",
                "text": "Never approach a bear, never feed bears and travel in daylight and in groups. Parks Canada gives no numeric safe distance: each bear has a “critical space” that may be a few metres or a hundred. If a bear is hunting you, fight back and do not run."
              },
              {
                "title": "Dress for winter",
                "text": "This is the sub-arctic in February and March, so expect extreme cold."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no count of dens or denning bears, no dates for cubs leaving the dens, no denning-specific rules and no trip prices. The polar bear species page was not read."
          },
          {
            "label": "Licensed operator",
            "text": "A licensed tour operator is required for all activities in the park. Parks Canada’s safety page says Wapusk and the other Parks Canada sites around Churchill, except the Visitor Centre, should never be visited without a licensed guide or Parks Canada staff. The directions page says only that licensed operators are strongly encouraged."
          },
          {
            "label": "Getting there",
            "text": "Churchill is the gateway, and the southern part of the park can also be reached through Gillam. There is no road to Churchill. Calm Air flies to Churchill and Gillam from Winnipeg and Thompson, and VIA Rail serves Churchill. Gillam is reached by Provincial Road 280 from Thompson."
          },
          {
            "label": "Page dates",
            "text": "The bear safety pages are dated 2022 and the bulletins page October 2025, so check current rules with Parks Canada before you go. The only bulletin listed is a restricted activity order on commercial filming and photography from October 28, 2025."
          },
          {
            "label": "Admission",
            "text": "Parks Canada lists no entry fee at this location (fee page dated June 2025). Youth 17 and under are free. Guided tours, programs and the Northern Park Backcountry Camping and Excursion Permit are not free, and their prices are not stated."
          },
          {
            "label": "Contact",
            "text": "Parks Canada 204-675-8863 or toll free 1-888-773-8888, manitoba@pc.gc.ca. Park mailing address: P.O. Box 127, Churchill (1 Mantayo Seepee Meskanow), Churchill MB R0B 0E0."
          },
          {
            "label": "Emergency",
            "text": "Injuries: call 911. Parks Canada emergency lines for the park: 1-877-852-3100 and 1-780-852-6155. The Polar Bear Alert line, 204-675-2327, is monitored 24 hours a day during the active polar bear season, which is usually mid-summer to late fall."
          }
        ],
        "link": {
          "label": "Parks Canada: polar bear viewing",
          "url": "https://parks.canada.ca/pn-np/mb/wapusk/activ/ours-bears"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Cape Churchill',
      icon: '📍',
      tag: 'Bear Viewing',
      tagLevel: 'danger',
      meta: 'Open tundra and shoreline near Cape Churchill · Polar bear webcams · Snow geese · Licensed operator only',
      details: {
        "lead": "Parks Canada mentions Cape Churchill as open tundra and shoreline where birders can come across snow geese, red-throated loons and gyrfalcons, and it runs polar bear webcams there.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Polar bear webcam",
                "text": "Parks Canada lists polar bear webcams at Cape Churchill among its activities, a way to watch from home."
              },
              {
                "title": "Birds",
                "text": "Near Cape Churchill you can come across snow geese, red-throated loons, gyrfalcons and Hudsonian godwits."
              },
              {
                "title": "Caribou",
                "text": "Parks Canada has an EduKit on the Cape Churchill caribou of Wapusk."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "High bear risk",
                "text": "Parks Canada sites around Churchill, other than the Visitor Centre, carry a high risk of polar bear encounters."
              },
              {
                "title": "Polar bear country",
                "text": "Never approach a bear, never feed bears and travel in daylight and in groups. Parks Canada gives no numeric safe distance: each bear has a “critical space” that may be a few metres or a hundred. If a bear is hunting you, fight back and do not run."
              },
              {
                "title": "Bear alert line",
                "text": "Call 204-675-2327 to report an encounter or an injured bear during the active season."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no description of Cape Churchill itself, no way to get there and no bear count. The earlier “reached only by helicopter or tundra vehicle” and “about 1,000 polar bears” wording is not on those pages and was removed. A privately owned research camp stands south of Cape Churchill."
          },
          {
            "label": "Licensed operator",
            "text": "A licensed tour operator is required for all activities in the park. Parks Canada’s safety page says Wapusk and the other Parks Canada sites around Churchill, except the Visitor Centre, should never be visited without a licensed guide or Parks Canada staff. The directions page says only that licensed operators are strongly encouraged."
          },
          {
            "label": "Getting there",
            "text": "Churchill is the gateway, and the southern part of the park can also be reached through Gillam. There is no road to Churchill. Calm Air flies to Churchill and Gillam from Winnipeg and Thompson, and VIA Rail serves Churchill. Gillam is reached by Provincial Road 280 from Thompson."
          },
          {
            "label": "Page dates",
            "text": "The bear safety pages are dated 2022 and the bulletins page October 2025, so check current rules with Parks Canada before you go. The only bulletin listed is a restricted activity order on commercial filming and photography from October 28, 2025."
          },
          {
            "label": "Admission",
            "text": "Parks Canada lists no entry fee at this location (fee page dated June 2025). Youth 17 and under are free. Guided tours, programs and the Northern Park Backcountry Camping and Excursion Permit are not free, and their prices are not stated."
          },
          {
            "label": "Contact",
            "text": "Parks Canada 204-675-8863 or toll free 1-888-773-8888, manitoba@pc.gc.ca. Park mailing address: P.O. Box 127, Churchill (1 Mantayo Seepee Meskanow), Churchill MB R0B 0E0."
          },
          {
            "label": "Emergency",
            "text": "Injuries: call 911. Parks Canada emergency lines for the park: 1-877-852-3100 and 1-780-852-6155. The Polar Bear Alert line, 204-675-2327, is monitored 24 hours a day during the active polar bear season, which is usually mid-summer to late fall."
          }
        ],
        "link": {
          "label": "Parks Canada: safety in polar bear country",
          "url": "https://parks.canada.ca/pn-np/mb/wapusk/securite-safety/ours-bear"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Aerial Tours',
      icon: '🚁',
      tag: 'From Churchill',
      tagLevel: 'blue',
      meta: 'Helicopter tours with Hudson Bay Helicopters · Over the park from Churchill',
      details: {
        "lead": "Parks Canada: “Fly in by helicopter for an adventure of a lifetime!” Hudson Bay Helicopters offers aerial tours over Wapusk National Park.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Helicopter tour",
                "text": "Parks Canada lists Hudson Bay Helicopters, also known as Prairie Helicopters, as the aerial tour operator."
              },
              {
                "title": "Seeing the park",
                "text": "Much of the park is boreal forest, tundra, peatlands and the Hudson Bay coast, with no roads."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Book direct",
                "text": "Hudson Bay Helicopters: 204-675-2576, derek@prairiehelicopters.com. Parks Canada says to contact operators directly for trip details and prices."
              },
              {
                "title": "Licensed operator",
                "text": "A licensed tour operator is required for all activities in the park."
              },
              {
                "title": "Watch from the air",
                "text": "Parks Canada’s safety pages say never to approach a bear for any reason."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no mention of small-plane flights, no tour length, season or price, no minimum altitude and no rules on drones or aircraft."
          },
          {
            "label": "Getting there",
            "text": "Churchill is the gateway, and the southern part of the park can also be reached through Gillam. There is no road to Churchill. Calm Air flies to Churchill and Gillam from Winnipeg and Thompson, and VIA Rail serves Churchill. Gillam is reached by Provincial Road 280 from Thompson."
          },
          {
            "label": "Page dates",
            "text": "The bear safety pages are dated 2022 and the bulletins page October 2025, so check current rules with Parks Canada before you go. The only bulletin listed is a restricted activity order on commercial filming and photography from October 28, 2025."
          },
          {
            "label": "Admission",
            "text": "Parks Canada lists no entry fee at this location (fee page dated June 2025). Youth 17 and under are free. Guided tours, programs and the Northern Park Backcountry Camping and Excursion Permit are not free, and their prices are not stated."
          },
          {
            "label": "Contact",
            "text": "Parks Canada 204-675-8863 or toll free 1-888-773-8888, manitoba@pc.gc.ca. Park mailing address: P.O. Box 127, Churchill (1 Mantayo Seepee Meskanow), Churchill MB R0B 0E0."
          },
          {
            "label": "Emergency",
            "text": "Injuries: call 911. Parks Canada emergency lines for the park: 1-877-852-3100 and 1-780-852-6155. The Polar Bear Alert line, 204-675-2327, is monitored 24 hours a day during the active polar bear season, which is usually mid-summer to late fall."
          }
        ],
        "link": {
          "label": "Parks Canada: aerial tours",
          "url": "https://parks.canada.ca/pn-np/mb/wapusk/activ/aerienne-aerial"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Tundra & Peatlands',
      icon: '🌿',
      tag: 'Landscape',
      tagLevel: 'olive',
      meta: '11,475 km² on the Hudson Bay Lowlands · North America’s most extensive mantle of peat · Permafrost',
      details: {
        "lead": "Wapusk covers 11,475 square kilometres in the Hudson James Lowlands, on the western shore of Hudson Bay, in the transition between boreal forest and arctic tundra.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Peat and permafrost",
                "text": "The subarctic region is topped by North America’s most extensive mantle of peat and underlain by permafrost."
              },
              {
                "title": "Half water",
                "text": "Lakes, bogs, fens, streams and rivers cover half of the land’s surface."
              },
              {
                "title": "Tundra ridges",
                "text": "West of the coast lie beach ridges, sedge meadows, peatlands and tundra ponds. Ridges run as far as 100 km inland."
              },
              {
                "title": "Taiga patch",
                "text": "In the southwest, weather-worn spruce, tamarack and willow form northern taiga forest."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Wide coast",
                "text": "Salt marshes, dunes and beaches front an intertidal zone up to 10 km wide."
              },
              {
                "title": "Over 1,000 plants",
                "text": "Parks Canada says the park has more than 1,000 species of plants."
              },
              {
                "title": "Visit with a guide",
                "text": "A licensed tour operator is required for all activities in the park."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "Two Parks Canada pages disagree on land rise from the retreating glaciers: up to one metre a century on one, about 1.3 metres per 100 years on the other. The permafrost is called continuous on one page and “continuous and discontinuous” on the other."
          },
          {
            "label": "Peat plateau",
            "text": "In the peat plateau ecotype, two to three metres of peat sit over about 70 cm of continuous permafrost."
          },
          {
            "label": "Not found",
            "text": "The pages read here give no trail or viewpoint information for the tundra. The word “treeline” is not used, only “transition zone”."
          },
          {
            "label": "Licensed operator",
            "text": "A licensed tour operator is required for all activities in the park. Parks Canada’s safety page says Wapusk and the other Parks Canada sites around Churchill, except the Visitor Centre, should never be visited without a licensed guide or Parks Canada staff. The directions page says only that licensed operators are strongly encouraged."
          },
          {
            "label": "Getting there",
            "text": "Churchill is the gateway, and the southern part of the park can also be reached through Gillam. There is no road to Churchill. Calm Air flies to Churchill and Gillam from Winnipeg and Thompson, and VIA Rail serves Churchill. Gillam is reached by Provincial Road 280 from Thompson."
          },
          {
            "label": "Admission",
            "text": "Parks Canada lists no entry fee at this location (fee page dated June 2025). Youth 17 and under are free. Guided tours, programs and the Northern Park Backcountry Camping and Excursion Permit are not free, and their prices are not stated."
          },
          {
            "label": "Contact",
            "text": "Parks Canada 204-675-8863 or toll free 1-888-773-8888, manitoba@pc.gc.ca. Park mailing address: P.O. Box 127, Churchill (1 Mantayo Seepee Meskanow), Churchill MB R0B 0E0."
          },
          {
            "label": "Emergency",
            "text": "Injuries: call 911. Parks Canada emergency lines for the park: 1-877-852-3100 and 1-780-852-6155. The Polar Bear Alert line, 204-675-2327, is monitored 24 hours a day during the active polar bear season, which is usually mid-summer to late fall."
          }
        ],
        "link": {
          "label": "Parks Canada: landscape",
          "url": "https://parks.canada.ca/pn-np/mb/wapusk/nature/environnement-environment/paysage-landscape"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Birds Of Hudson Bay',
      icon: '🦢',
      tag: 'Birding',
      tagLevel: 'safe',
      meta: 'Over 200 bird species · Habitat for hundreds of thousands of waterfowl and shorebirds · Snow geese near Cape Churchill',
      details: {
        "lead": "Parks Canada says more than 200 bird species use the park’s habitats through the year, a mosaic of boreal forest, coastal fens, salt marshes and barren tundra.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Waterfowl and shorebirds",
                "text": "The park preserves critical habitat for hundreds of thousands of waterfowl and shorebirds, which nest on the Hudson Bay coast in summer and gather to feed during spring and fall migrations."
              },
              {
                "title": "Rarer sightings",
                "text": "Near Cape Churchill you can come across snow geese, red-throated loons, gyrfalcons and Hudsonian godwits."
              },
              {
                "title": "Migrants and residents",
                "text": "Migratory birds include red knots, common eiders and arctic terns. Residents include willow ptarmigans, common ravens and Canada jays."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Tidal mudflats",
                "text": "The shoreline and mudflats are exposed in summer during daily tidal cycles."
              },
              {
                "title": "Bird watching",
                "text": "Parks Canada lists bird watching and photography among the things to do."
              },
              {
                "title": "Polar bear country",
                "text": "Never approach a bear, never feed bears and travel in daylight and in groups. Parks Canada gives no numeric safe distance: each bear has a “critical space” that may be a few metres or a hundred. If a bear is hunting you, fight back and do not run."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "This site said “more than 250 species”. Parks Canada says “more than 200”, so the card uses 200. Snow geese are listed under “Rare Birds”, although the park protects habitat for hundreds of thousands of waterfowl and shorebirds."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no best season or migration dates for birding, and no count of nesting pairs. The two bird sub-pages (migratory and resident) were not read."
          },
          {
            "label": "Licensed operator",
            "text": "A licensed tour operator is required for all activities in the park. Parks Canada’s safety page says Wapusk and the other Parks Canada sites around Churchill, except the Visitor Centre, should never be visited without a licensed guide or Parks Canada staff. The directions page says only that licensed operators are strongly encouraged."
          },
          {
            "label": "Getting there",
            "text": "Churchill is the gateway, and the southern part of the park can also be reached through Gillam. There is no road to Churchill. Calm Air flies to Churchill and Gillam from Winnipeg and Thompson, and VIA Rail serves Churchill. Gillam is reached by Provincial Road 280 from Thompson."
          },
          {
            "label": "Admission",
            "text": "Parks Canada lists no entry fee at this location (fee page dated June 2025). Youth 17 and under are free. Guided tours, programs and the Northern Park Backcountry Camping and Excursion Permit are not free, and their prices are not stated."
          },
          {
            "label": "Contact",
            "text": "Parks Canada 204-675-8863 or toll free 1-888-773-8888, manitoba@pc.gc.ca. Park mailing address: P.O. Box 127, Churchill (1 Mantayo Seepee Meskanow), Churchill MB R0B 0E0."
          },
          {
            "label": "Emergency",
            "text": "Injuries: call 911. Parks Canada emergency lines for the park: 1-877-852-3100 and 1-780-852-6155. The Polar Bear Alert line, 204-675-2327, is monitored 24 hours a day during the active polar bear season, which is usually mid-summer to late fall."
          }
        ],
        "link": {
          "label": "Parks Canada: birds",
          "url": "https://parks.canada.ca/pn-np/mb/wapusk/nature/faune-animals/oiseaux-birds"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Parks Canada Visitor Centre',
      icon: 'ℹ️',
      tag: 'In Churchill',
      tagLevel: 'purple',
      meta: 'Churchill’s historic train station · Open by request · “Our Land, Our Stories” exhibits',
      details: {
        "lead": "Parks Canada calls the Visitor Centre a cornerstone attraction in Churchill’s historic train station. It covers Wapusk National Park and the Prince of Wales Fort and York Factory national historic sites.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Our Land, Our Stories",
                "text": "Interactive exhibits on the ecology and human history of Wapusk, including a life-sized polar bear maternity den and the connection between Indigenous people and the caribou."
              },
              {
                "title": "Programs",
                "text": "Audio-visual presentations and special interpretive programs. A heritage presentation costs $10.00 per person."
              },
              {
                "title": "Polar bear webcam",
                "text": "Parks Canada links a polar bear webcam from its Visitor Centre page."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Write ahead",
                "text": "The centre is currently closed but can be opened by request. Email eric.pearson@pc.gc.ca in advance of your visit."
              },
              {
                "title": "Safe stop",
                "text": "Parks Canada says the Visitor Centre is the one Parks Canada site around Churchill without the high risk of polar bear encounters."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The centre page (November 2026) says it is currently closed, while the activities page (June 2025) lists it as a current activity and the services page (May 2026) says it is currently open. No hours or season are stated."
          },
          {
            "label": "Not found",
            "text": "The pages read give no street address for the centre. The park mailing address is below. The phone 204-675-8863 and manitoba@pc.gc.ca are the general park contacts."
          },
          {
            "label": "Getting there",
            "text": "Churchill is the gateway, and the southern part of the park can also be reached through Gillam. There is no road to Churchill. Calm Air flies to Churchill and Gillam from Winnipeg and Thompson, and VIA Rail serves Churchill. Gillam is reached by Provincial Road 280 from Thompson."
          },
          {
            "label": "Page dates",
            "text": "The bear safety pages are dated 2022 and the bulletins page October 2025, so check current rules with Parks Canada before you go. The only bulletin listed is a restricted activity order on commercial filming and photography from October 28, 2025."
          },
          {
            "label": "Admission",
            "text": "Parks Canada lists no entry fee at this location (fee page dated June 2025). Youth 17 and under are free. Guided tours, programs and the Northern Park Backcountry Camping and Excursion Permit are not free, and their prices are not stated."
          },
          {
            "label": "Contact",
            "text": "Parks Canada 204-675-8863 or toll free 1-888-773-8888, manitoba@pc.gc.ca. Park mailing address: P.O. Box 127, Churchill (1 Mantayo Seepee Meskanow), Churchill MB R0B 0E0."
          },
          {
            "label": "Emergency",
            "text": "Injuries: call 911. Parks Canada emergency lines for the park: 1-877-852-3100 and 1-780-852-6155. The Polar Bear Alert line, 204-675-2327, is monitored 24 hours a day during the active polar bear season, which is usually mid-summer to late fall."
          }
        ],
        "link": {
          "label": "Parks Canada: Visitor Centre in Churchill",
          "url": "https://parks.canada.ca/pn-np/mb/wapusk/activ/centre"
        },
        "checked": "December 2026"
      },
    },
  ],

  wildlifeWarning:
    'This is polar bear country. Polar bears are dangerous and can appear anywhere near the coast and in Churchill itself. Never walk out alone — all activities in the park require a licensed tour operator. Follow your guide’s instructions at all times.',
  wildlife: [
    { name: 'Polar Bear', level: 'danger', chance: '★★★★☆ With a guide' },
    { name: 'Caribou', level: 'safe', chance: '★★☆☆☆ Tundra' },
    { name: 'Gray Wolf', level: 'caution', chance: '★☆☆☆☆ Rarely seen' },
    { name: 'Snow Goose', level: 'safe', chance: '★★★★☆ Summer' },
    { name: 'Peregrine Falcon', level: 'safe', chance: '★★☆☆☆ Summer' },
  ],

  seasons: [
    {
      icon: '❄️',
      name: 'Winter',
      months: 'February — March',
      level: 'caution',
      text: 'Polar bear denning season — guided trips to watch mothers and cubs emerge from their dens. Extreme cold.',
      rating: 5,
      note: 'Denning season',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'October — November',
      level: 'danger',
      text: 'Peak polar bear season around Churchill (about mid-October to November), as bears wait for Hudson Bay to freeze. Tours and hotels book up early.',
      rating: 4,
      note: 'Bears on the coast',
    },
    {
      icon: '☀️',
      name: 'Summer',
      months: 'June — August',
      level: 'safe',
      text: 'Nesting birds and green tundra. Access is still by licensed operator only.',
      rating: 3,
      note: 'Birds & tundra',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'April — May',
      level: 'olive',
      text: 'A short, cold transition season with limited trips.',
      rating: 2,
      note: 'Limited trips',
    },
  ],

  trailsNote: {
    title: 'Licensed Operators Only',
    text: 'Wapusk is remote and not reachable by road. A licensed tour operator is required for all activities in the park, so book through operators in Churchill. Parks Canada does not rank these experiences by popularity, so the list starts with the ones it names first: polar bear viewing, the helicopter tour, the webcam and the Visitor Centre. Parks Canada also lists canoeing, stargazing and photography without details, and the polar bear safety pages are dated 2022.',
  },

  trailsUrl: 'https://parks.canada.ca/pn-np/mb/wapusk',
  trailsLinkLabel: 'How To Visit On Parks Canada',
  trailsTag: 'Ways To Visit',
  trailsTitle: { lead: 'How To', highlight: 'See Wapusk' },
  trails: [
    {
      "name": "Polar Bear Viewing",
      "length": "Winter trip",
      "time": "February – March",
      "area": "Wat’chee Lodge, outside the park",
      "difficulty": "Guided",
      "level": "blue",
      "details": {
        "lead": "In February and March there are polar bear viewing opportunities through Wat’Chee Expeditions. Wat’chee Lodge, just outside the park, takes visitors into Wapusk for mother and cub viewing.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Mothers and cubs",
                "text": "Wapusk protects one of the largest polar bear maternity denning areas in the world."
              },
              {
                "title": "Winter operation",
                "text": "The lodge operates only in February and March."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Book direct",
                "text": "Wat’chee Expeditions: 204-675-2114, watchee.com, P.O. Box 187, Churchill MB R0B 0E0. Parks Canada says to contact operators directly for trip details and prices."
              },
              {
                "title": "Polar bear country",
                "text": "Never approach a bear, never feed bears and travel in daylight and in groups. Parks Canada gives no numeric safe distance: each bear has a “critical space” of a few metres to a hundred. If a bear is hunting you, fight back and do not run."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no trip length, price or number of guests, and no denning-specific rules."
          },
          {
            "label": "Licensed operator",
            "text": "A licensed tour operator is required for all activities in the park. Parks Canada’s safety page says Wapusk and the other Parks Canada sites around Churchill, except the Visitor Centre, should never be visited without a licensed guide or Parks Canada staff."
          },
          {
            "label": "Getting there",
            "text": "Churchill is the gateway, and the southern part of the park can also be reached through Gillam. There is no road to Churchill. Calm Air flies to Churchill and Gillam from Winnipeg and Thompson, and VIA Rail serves Churchill."
          },
          {
            "label": "Page dates",
            "text": "The bear safety pages are dated 2022 and the bulletins page October 2025, so check current rules with Parks Canada. The only bulletin listed is a restricted activity order on commercial filming and photography from October 28, 2025."
          },
          {
            "label": "Admission",
            "text": "Parks Canada lists no entry fee at this location (fee page dated June 2025). Youth 17 and under are free. Guided tours and programs are not free, and their prices are not stated."
          },
          {
            "label": "Contact",
            "text": "Parks Canada 204-675-8863 or toll free 1-888-773-8888, manitoba@pc.gc.ca. Park mailing address: P.O. Box 127, Churchill (1 Mantayo Seepee Meskanow), Churchill MB R0B 0E0."
          },
          {
            "label": "Emergency",
            "text": "Injuries: call 911. Parks Canada emergency lines for the park: 1-877-852-3100 and 1-780-852-6155. The Polar Bear Alert line, 204-675-2327, is monitored 24 hours a day during the active polar bear season, usually mid-summer to late fall."
          }
        ],
        "link": {
          "label": "Parks Canada: polar bear viewing",
          "url": "https://parks.canada.ca/pn-np/mb/wapusk/activ/ours-bears"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Helicopter Tour",
      "length": "Aerial tour",
      "area": "From Churchill",
      "difficulty": "Guided",
      "level": "blue",
      "details": {
        "lead": "Parks Canada: “Fly in by helicopter for an adventure of a lifetime!” Hudson Bay Helicopters offers aerial tours over Wapusk National Park.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Over the park",
                "text": "Boreal forest, tundra, peatlands and the Hudson Bay coast, with no roads, are best seen from the air."
              },
              {
                "title": "Operator",
                "text": "Hudson Bay Helicopters, also known as Prairie Helicopters."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Book direct",
                "text": "204-675-2576, derek@prairiehelicopters.com. Contact the operator for trip details and prices."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no tour length, season or price, no mention of small-plane flights and no rules on drones or aircraft."
          },
          {
            "label": "Licensed operator",
            "text": "A licensed tour operator is required for all activities in the park. Parks Canada’s safety page says Wapusk and the other Parks Canada sites around Churchill, except the Visitor Centre, should never be visited without a licensed guide or Parks Canada staff."
          },
          {
            "label": "Getting there",
            "text": "Churchill is the gateway, and the southern part of the park can also be reached through Gillam. There is no road to Churchill. Calm Air flies to Churchill and Gillam from Winnipeg and Thompson, and VIA Rail serves Churchill."
          },
          {
            "label": "Page dates",
            "text": "The bear safety pages are dated 2022 and the bulletins page October 2025, so check current rules with Parks Canada. The only bulletin listed is a restricted activity order on commercial filming and photography from October 28, 2025."
          },
          {
            "label": "Admission",
            "text": "Parks Canada lists no entry fee at this location (fee page dated June 2025). Youth 17 and under are free. Guided tours and programs are not free, and their prices are not stated."
          },
          {
            "label": "Contact",
            "text": "Parks Canada 204-675-8863 or toll free 1-888-773-8888, manitoba@pc.gc.ca. Park mailing address: P.O. Box 127, Churchill (1 Mantayo Seepee Meskanow), Churchill MB R0B 0E0."
          },
          {
            "label": "Emergency",
            "text": "Injuries: call 911. Parks Canada emergency lines for the park: 1-877-852-3100 and 1-780-852-6155. The Polar Bear Alert line, 204-675-2327, is monitored 24 hours a day during the active polar bear season, usually mid-summer to late fall."
          }
        ],
        "link": {
          "label": "Parks Canada: aerial tours",
          "url": "https://parks.canada.ca/pn-np/mb/wapusk/activ/aerienne-aerial"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Polar Bear Webcam",
      "length": "Live camera",
      "area": "Cape Churchill",
      "difficulty": "From home",
      "level": "safe",
      "details": {
        "lead": "Parks Canada lists polar bear webcams at Cape Churchill among the activities in Wapusk, a way to see the park without travelling.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Cape Churchill",
                "text": "The cameras look at open tundra and shoreline, where birders also see snow geese and gyrfalcons."
              },
              {
                "title": "No trip needed",
                "text": "It needs no licensed operator and no flight to Churchill."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Check the page",
                "text": "The camera page is linked from Parks Canada’s Visitor Centre and activities pages."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "The camera page itself was not read, so season, schedule and stream availability are not stated."
          },
          {
            "label": "Getting there",
            "text": "Churchill is the gateway, and the southern part of the park can also be reached through Gillam. There is no road to Churchill. Calm Air flies to Churchill and Gillam from Winnipeg and Thompson, and VIA Rail serves Churchill."
          },
          {
            "label": "Page dates",
            "text": "The bear safety pages are dated 2022 and the bulletins page October 2025, so check current rules with Parks Canada. The only bulletin listed is a restricted activity order on commercial filming and photography from October 28, 2025."
          },
          {
            "label": "Admission",
            "text": "Parks Canada lists no entry fee at this location (fee page dated June 2025). Youth 17 and under are free. Guided tours and programs are not free, and their prices are not stated."
          },
          {
            "label": "Contact",
            "text": "Parks Canada 204-675-8863 or toll free 1-888-773-8888, manitoba@pc.gc.ca. Park mailing address: P.O. Box 127, Churchill (1 Mantayo Seepee Meskanow), Churchill MB R0B 0E0."
          },
          {
            "label": "Emergency",
            "text": "Injuries: call 911. Parks Canada emergency lines for the park: 1-877-852-3100 and 1-780-852-6155. The Polar Bear Alert line, 204-675-2327, is monitored 24 hours a day during the active polar bear season, usually mid-summer to late fall."
          }
        ],
        "link": {
          "label": "Parks Canada: Wapusk activities",
          "url": "https://parks.canada.ca/pn-np/mb/wapusk/activ"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Visitor Centre",
      "length": "In town",
      "area": "Churchill train station",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "Parks Canada’s Visitor Centre sits in Churchill’s historic train station and covers Wapusk and the Prince of Wales Fort and York Factory national historic sites.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Our Land, Our Stories",
                "text": "Interactive exhibits, including a life-sized polar bear maternity den and the connection between Indigenous people and the caribou."
              },
              {
                "title": "Programs",
                "text": "Audio-visual presentations and special interpretive programs. A heritage presentation costs $10.00 per person."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Write ahead",
                "text": "The centre is currently closed but can be opened by request. Email eric.pearson@pc.gc.ca before your visit."
              },
              {
                "title": "Safe stop",
                "text": "It is the one Parks Canada site around Churchill without the high risk of polar bear encounters."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The centre page (November 2026) says closed, the services page (May 2026) says open. No hours or season are stated."
          },
          {
            "label": "Getting there",
            "text": "Churchill is the gateway, and the southern part of the park can also be reached through Gillam. There is no road to Churchill. Calm Air flies to Churchill and Gillam from Winnipeg and Thompson, and VIA Rail serves Churchill."
          },
          {
            "label": "Page dates",
            "text": "The bear safety pages are dated 2022 and the bulletins page October 2025, so check current rules with Parks Canada. The only bulletin listed is a restricted activity order on commercial filming and photography from October 28, 2025."
          },
          {
            "label": "Admission",
            "text": "Parks Canada lists no entry fee at this location (fee page dated June 2025). Youth 17 and under are free. Guided tours and programs are not free, and their prices are not stated."
          },
          {
            "label": "Contact",
            "text": "Parks Canada 204-675-8863 or toll free 1-888-773-8888, manitoba@pc.gc.ca. Park mailing address: P.O. Box 127, Churchill (1 Mantayo Seepee Meskanow), Churchill MB R0B 0E0."
          },
          {
            "label": "Emergency",
            "text": "Injuries: call 911. Parks Canada emergency lines for the park: 1-877-852-3100 and 1-780-852-6155. The Polar Bear Alert line, 204-675-2327, is monitored 24 hours a day during the active polar bear season, usually mid-summer to late fall."
          }
        ],
        "link": {
          "label": "Parks Canada: Visitor Centre in Churchill",
          "url": "https://parks.canada.ca/pn-np/mb/wapusk/activ/centre"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Bird Watching",
      "length": "Summer habitat",
      "area": "Hudson Bay coast",
      "difficulty": "Guided",
      "level": "blue",
      "details": {
        "lead": "More than 200 bird species use the park’s habitats through the year, with hundreds of thousands of waterfowl and shorebirds nesting on the Hudson Bay coast in summer.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Rarer sightings",
                "text": "Near Cape Churchill you can come across snow geese, red-throated loons, gyrfalcons and Hudsonian godwits."
              },
              {
                "title": "Migrants and residents",
                "text": "Red knots, common eiders and arctic terns pass through. Willow ptarmigans, common ravens and Canada jays stay."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Tidal mudflats",
                "text": "The shoreline and mudflats are exposed in summer during daily tidal cycles."
              },
              {
                "title": "Polar bear country",
                "text": "Never approach a bear, never feed bears and travel in daylight and in groups. Parks Canada gives no numeric safe distance: each bear has a “critical space” of a few metres to a hundred. If a bear is hunting you, fight back and do not run."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no best season or migration dates for birding."
          },
          {
            "label": "Licensed operator",
            "text": "A licensed tour operator is required for all activities in the park. Parks Canada’s safety page says Wapusk and the other Parks Canada sites around Churchill, except the Visitor Centre, should never be visited without a licensed guide or Parks Canada staff."
          },
          {
            "label": "Getting there",
            "text": "Churchill is the gateway, and the southern part of the park can also be reached through Gillam. There is no road to Churchill. Calm Air flies to Churchill and Gillam from Winnipeg and Thompson, and VIA Rail serves Churchill."
          },
          {
            "label": "Page dates",
            "text": "The bear safety pages are dated 2022 and the bulletins page October 2025, so check current rules with Parks Canada. The only bulletin listed is a restricted activity order on commercial filming and photography from October 28, 2025."
          },
          {
            "label": "Admission",
            "text": "Parks Canada lists no entry fee at this location (fee page dated June 2025). Youth 17 and under are free. Guided tours and programs are not free, and their prices are not stated."
          },
          {
            "label": "Contact",
            "text": "Parks Canada 204-675-8863 or toll free 1-888-773-8888, manitoba@pc.gc.ca. Park mailing address: P.O. Box 127, Churchill (1 Mantayo Seepee Meskanow), Churchill MB R0B 0E0."
          },
          {
            "label": "Emergency",
            "text": "Injuries: call 911. Parks Canada emergency lines for the park: 1-877-852-3100 and 1-780-852-6155. The Polar Bear Alert line, 204-675-2327, is monitored 24 hours a day during the active polar bear season, usually mid-summer to late fall."
          }
        ],
        "link": {
          "label": "Parks Canada: birds",
          "url": "https://parks.canada.ca/pn-np/mb/wapusk/nature/faune-animals/oiseaux-birds"
        },
        "checked": "December 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '✈️',
      title: 'Fly To Churchill',
      text: 'There is no road access to Churchill. Scheduled flights run from Winnipeg and Thompson.',
      time: 'Gateway: Churchill, MB',
    },
    {
      icon: '🚆',
      title: 'Train To Churchill',
      text: 'Regular train service also reaches Churchill — a long journey across northern Manitoba.',
      time: 'Multi-day trip',
    },
    {
      icon: '🚁',
      title: 'Into The Park',
      text: 'About 45 km south of Churchill. Reach it only on a licensed tour — by helicopter, small plane, or over-snow and tundra vehicles.',
      time: 'Licensed operator required',
    },
  ],

  entryPass: {
    title: 'Fees & Licensed Tours',
    text: 'Daily visitor fees apply; youth 17 and under enter free. All activities require a licensed tour operator.',
    buyText: 'Contact Parks Canada in Churchill for the list of licensed operators.',
    url: 'https://parks.canada.ca/pn-np/mb/wapusk',
  },

  stay: [
    {
      icon: '🏘️',
      title: 'Churchill, MB',
      text: 'Visitors stay in Churchill and join licensed tours from town. Hotels book up fast in polar bear season.',
      links: [
        { label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Churchill+Manitoba', level: 'blue' },
        { label: 'Parks Canada', url: 'https://parks.canada.ca/pn-np/mb/wapusk', level: 'safe' },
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
      title: 'Information',
      lines: ['204-675-8863', '1-888-773-8888', 'manitoba@pc.gc.ca'],
    },
    {
      icon: '📍',
      title: 'Address',
      text: 'P.O. Box 127, Churchill, MB R0B 0E0',
    },
    {
      icon: '🐻‍❄️',
      iconSrc: '/icons/attractions/ph_paw-print-thin.svg',
      title: 'Polar Bear Safety',
      text: 'Never walk alone near the coast. Follow your guide and Parks Canada’s polar bear safety rules.',
    },
    {
      icon: '🥶',
      title: 'Extreme Cold',
      text: 'Winter trips mean deep cold and wind — dress in serious Arctic layers.',
    },
    {
      icon: '🪶',
      title: 'Treaty 5 Territory',
      text: 'Lands traditionally used by the Cree, Dene, Inuit, and Red River Métis peoples.',
    },
  ],

  gallery: [],
};

export default WAPUSK;
