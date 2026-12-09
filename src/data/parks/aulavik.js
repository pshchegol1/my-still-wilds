// Aulavik National Park — данные страницы /park/aulavik
//
// Фото: по просьбе — пейзаж с каменистым ручьём между оранжевыми склонами
// долины (/nt/parks/aulavik.jpg). Место съёмки не указано; по виду снимка
// (горная долина) он не похож на безлесные низменности Аулавика — не
// подтверждено, что это парк. Галереи нет.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, Aulavik (главная): «Aulavik» на инувиалуктун — «место,
//   где путешествуют люди»; >12,000 км² арктических низменностей на севере
//   острова Банкс; плодородные речные долины, полярная пустыня, бэдленды,
//   холмы, морской берег; один из самых изолированных парков Северной
//   Америки; спасатели Parks Canada в Инувике — помощь может идти 1-2 дня
//   и дольше; дроны запрещены (до $25,000); Thomsen River — спокойная река
//   через весь парк; некоммерческим группам — минимум 2 лодки, спутниковое
//   средство связи; всем нужен permit и регистрация; при остановке в Sachs
//   Harbour — связаться с хамлетом; infoinuvik-inuvikinfo@pc.gc.ca;
//   Box 29, Sachs Harbour NT X0E 0Z0; офис — по запросу; HMS Investigator
//   и McClure's Cache.
// - Wikipedia: основан в 1992; 12,274 км²; безлесный, полярная пустыня,
//   плато до 450 м; только самолётом, чартер — 4 места посадки; Thomsen —
//   «одна из самых северных судоходных рек Северной Америки»; самая высокая
//   плотность овцебыков на Земле (на острове 68-80 тыс., ~20% в парке);
//   карибу Пири (под угрозой), песцы, лемминги, зайцы, волки; белые
//   медведи, нерпы, белухи и гренландские киты у северного берега; ~150
//   видов цветковых; 34 посетителя в 2022-23; пре-дорсет, туле,
//   инувиалуиты с XVII века; McClure зимовал в Mercy Bay в 1850-53,
//   экипаж бросил HMS Investigator; Sachs Harbour — единственный посёлок
//   острова.
// - НЕ использовано: расстояние до Инувика, цены, даты сезона.

const IMAGE = '/nt/parks/aulavik.jpg';

export const AULAVIK = {
  slug: 'aulavik',
  name: 'Aulavik National Park',
  shortName: 'Aulavik',
  province: 'Northwest Territories',
  tag: 'Banks Island Arctic · Est. 1992',
  heroImage: IMAGE,
  heroCaption: 'Aulavik National Park · NT',
  description:
    'Aulavik means “place where people travel” in Inuvialuktun. On the north end of Banks Island, high in the Arctic, this treeless polar desert has the highest concentration of muskoxen on Earth — and only a few dozen visitors a year.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1992' },
    { label: 'Area', value: '12,274 km²' },
    { label: 'Rating', value: '4.5 ★' },
    { label: 'Visitors', value: '34 In 2022–23' },
    { label: 'Trees', value: 'None' },
    { label: 'Access', value: 'Charter Plane' },
  ],

  badges: ['Muskoxen', 'Thomsen River', 'High Arctic'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 1 },
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 1 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 1 },
  ],

  spotlight: {
    tag: 'Kingdom Of Muskoxen',
    emoji: '🦬',
    title: 'More Muskoxen Than Anywhere On Earth',
    text: 'Banks Island is home to an estimated 68,000–80,000 muskoxen, and around a fifth of them live in Aulavik — the highest concentration on the planet. The gentle Thomsen River, one of the most northerly navigable rivers in North America, runs the length of the park. People have travelled this land for thousands of years, from Pre-Dorset hunters to the Inuvialuit.',
    stats: [
      { value: '~20%', label: 'Of Banks Island’s muskoxen', level: 'gold' },
      { value: '34', label: 'Visitors in 2022–23', level: 'danger' },
      { value: '~150', label: 'Flowering plants', level: 'olive' },
      { value: '1–2 days+', label: 'Possible rescue time', level: 'blue' },
    ],
  },

  attractions: [
    {
      name: 'Thomsen River',
      icon: '🛶',
      tag: 'Iconic',
      tagLevel: 'gold',
      meta: '160 km, Class 1 with no rapids · Late June to late July · Two to three weeks · Experienced paddlers only',
      status: {label:'Paddling season over',level:'caution',until:'2027-06-15'},
      details: {
        "lead": "Parks Canada calls the Thomsen one of the most northerly navigable waterways in North America. It runs north through the park for 160 km and is rated Class 1, with no rapids or obstructions, so a canoe or kayak can handle it easily.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Broad green valley",
                "text": "The river flows through a broad, lush valley flanked by gently undulating hills."
              },
              {
                "title": "Muskoxen on the banks",
                "text": "The activities page lists muskoxen, grizzlies, Arctic wolves, foxes and dozens of bird species along the route."
              },
              {
                "title": "Arctic char",
                "text": "The river is important spawning and nursery habitat for Arctic char. The watershed holds six freshwater fish species."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Trip length",
                "text": "Two to three weeks depending on the start and end points, with spare days for bad weather. Trips usually start at the headwater lakes, the southern boundary or Green Cabin and end at Muskox River or Castel Bay."
              },
              {
                "title": "Timing",
                "text": "Late June to late July is best. The river may be iced over until mid June, and by early August the lower reaches may be too shallow to float a canoe."
              },
              {
                "title": "Wind",
                "text": "Winds can be very strong and prolonged, so a tent that can withstand fierce wind is crucial."
              },
              {
                "title": "Guide map",
                "text": "Parks Canada links a “ThomsenRiverGuide” PDF (11.7 MB) from the paddling page."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "The badge date of June 15, 2027 is an estimate based on the river being iced over until mid June."
          },
          {
            "label": "Independent or guided",
            "text": "Independent trips are for experienced paddlers only. Commercial trips go through a licensed operator, and Parks Canada gives no operator names on the pages read."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no safe viewing distance in metres for muskoxen, bears or wolves, and no names for the park’s landing sites."
          },
          {
            "label": "Getting there",
            "text": "Accessible only by air charter for a brief period each summer, most commonly from Inuvik, 750 km southwest of the park’s southern boundary. Groups stopping in Sachs Harbour must contact the Hamlet before booking. Groups leaving the park must contact the RCMP, the Inuvialuit Land Administration and the local Hunters & Trappers Committee."
          },
          {
            "label": "Permit & registration",
            "text": "All visitors need a Parks Canada permit and must register before entering the park. Non-commercial groups need at least two watercraft per party and a communication device (Garmin inReach is the example given), and must submit contact numbers before registration."
          },
          {
            "label": "Rescue",
            "text": "Parks Canada’s search and rescue team is based in Inuvik, and response could take 1 to 2 days or more. There are no developed trails and only one small service cabin."
          },
          {
            "label": "Rules",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000. Campfires are not allowed, so use a camp stove with bottled fuel (scheduled aircraft do not carry fuel; it is sold in Inuvik and some in Sachs Harbour). Pack out all garbage. Camp anywhere except at archaeological sites."
          },
          {
            "label": "Fees",
            "text": "Northern Park Backcountry Excursion/Camping permit: $37.00 per person per night or $259.00 annual (fee page modified June 2025, no effective date). Free entry for youth 17 and under does not cover this permit."
          },
          {
            "label": "Contact",
            "text": "infoinuvik-inuvikinfo@pc.gc.ca, Box 29, Sachs Harbour NT X0E 0Z0. Office hours: “open upon request”. Emergency Duty Officer, May to September: 867-678-4893 (24/7); otherwise Parks Canada Dispatch 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: paddling",
          "url": "https://parks.canada.ca/pn-np/nt/aulavik/activ/pagayer-paddling"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Muskoxen',
      icon: '🦬',
      tag: 'Wildlife',
      tagLevel: 'safe',
      meta: 'Banks Island: 68,000+ muskoxen (2001) · About 20% in the park · Highest density in the world',
      details: {
        "lead": "Parks Canada calls the muskox Banks Island’s most abundant large mammal, with a dramatic increase over the last fifty years. Around 20% of the island’s herd is thought to live in the park, which it describes as the world’s highest density of muskoxen.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Island population",
                "text": "More than 68,000 on Banks Island, according to a 2001 estimate."
              },
              {
                "title": "River valleys",
                "text": "Muskoxen are among the animals Parks Canada lists along the Thomsen River."
              },
              {
                "title": "Old kill sites",
                "text": "Head Hill, a kill-site network, has over 500 muskox skulls, 29 food caches and 17 tent rings. Lichen-covered muskox skulls can be seen at heritage sites."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Best way to see them",
                "text": "On a Thomsen River trip in late June to late July, or while hiking the valley and ridges."
              },
              {
                "title": "Other mammals",
                "text": "Arctic wolves, grizzlies in the Thomsen valley, Arctic hares, ermines and brown and collared lemmings also live here."
              },
              {
                "title": "Keep a distance",
                "text": "Treat wolves and muskoxen with respect. No distance in metres is given."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The “Kingdom Of Muskoxen” spotlight on this page says 68,000–80,000 on Banks Island, a figure not found on Parks Canada’s pages. This card uses Parks Canada’s own figure of more than 68,000 (2001). A current count is not stated."
          },
          {
            "label": "Not found",
            "text": "No density figure for the park and no safe viewing distance are given on the pages read."
          },
          {
            "label": "Getting there",
            "text": "Accessible only by air charter for a brief period each summer, most commonly from Inuvik, 750 km southwest of the park’s southern boundary. Groups stopping in Sachs Harbour must contact the Hamlet before booking. Groups leaving the park must contact the RCMP, the Inuvialuit Land Administration and the local Hunters & Trappers Committee."
          },
          {
            "label": "Permit & registration",
            "text": "All visitors need a Parks Canada permit and must register before entering the park. Non-commercial groups need at least two watercraft per party and a communication device (Garmin inReach is the example given), and must submit contact numbers before registration."
          },
          {
            "label": "Rescue",
            "text": "Parks Canada’s search and rescue team is based in Inuvik, and response could take 1 to 2 days or more. There are no developed trails and only one small service cabin."
          },
          {
            "label": "Rules",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000. Campfires are not allowed, so use a camp stove with bottled fuel (scheduled aircraft do not carry fuel; it is sold in Inuvik and some in Sachs Harbour). Pack out all garbage. Camp anywhere except at archaeological sites."
          },
          {
            "label": "Contact",
            "text": "infoinuvik-inuvikinfo@pc.gc.ca, Box 29, Sachs Harbour NT X0E 0Z0. Office hours: “open upon request”. Emergency Duty Officer, May to September: 867-678-4893 (24/7); otherwise Parks Canada Dispatch 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: natural environment",
          "url": "https://parks.canada.ca/pn-np/nt/aulavik/gestion-management/environnement-environment"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Mercy Bay & HMS Investigator',
      icon: '⚓',
      tag: 'Arctic History',
      tagLevel: 'purple',
      meta: 'Trapped in ice from 1851 · Crew rescued in 1853 · Wreck found in 2010, outside the park · McClure’s Cache and three graves inside',
      details: {
        "lead": "HMS Investigator set out in 1850 in the naval search for the Franklin Expedition and found the Northwest Passage, but not the missing ships. Captain Robert McClure and his crew sheltered in Mercy Bay when ice halted them, and stayed more than two years.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "McClure’s Cache",
                "text": "The crew cached items from the ship on the Mercy Bay shore. Inuvialuit salvaged materials from it for decades afterward."
              },
              {
                "title": "Graves",
                "text": "The park contains McClure’s Cache and the graves of three HMS Investigator crew members."
              },
              {
                "title": "What remains",
                "text": "Wooden barrel staves, a coal pile and a large piece of metal on the shore."
              },
              {
                "title": "Rediscovery",
                "text": "Parks Canada Underwater Archaeology located the ship in 2010, and a 2026 return visit checked its condition."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "The wreck is outside the park",
                "text": "Parks Canada says the wreck lies outside the park boundary, so only the shore sites are within it."
              },
              {
                "title": "Rescue story",
                "text": "A message left by the crew was found on Dealy Island in 1853 by a sledge party from HMS Resolute. The crew then walked over the ice to Melville Island."
              },
              {
                "title": "Salvage trips",
                "text": "Between 1855 and 1890, Copper Inuit from Victoria Island travelled to Mercy Bay along the Thomsen River valley to salvage materials."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The short description once said the crew spent two winters here from 1850 to 1853. Parks Canada says the ship set out in 1850 and was trapped at Mercy Bay in September 1851, and the crew stayed more than two years. The wording was corrected."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here do not say how visitors reach Mercy Bay, whether the sites are open to visitors, or whether they have a National Historic Site designation. The 2010 and 2026 Investigator pages were not read."
          },
          {
            "label": "Getting there",
            "text": "Accessible only by air charter for a brief period each summer, most commonly from Inuvik, 750 km southwest of the park’s southern boundary. Groups stopping in Sachs Harbour must contact the Hamlet before booking. Groups leaving the park must contact the RCMP, the Inuvialuit Land Administration and the local Hunters & Trappers Committee."
          },
          {
            "label": "Permit & registration",
            "text": "All visitors need a Parks Canada permit and must register before entering the park. Non-commercial groups need at least two watercraft per party and a communication device (Garmin inReach is the example given), and must submit contact numbers before registration."
          },
          {
            "label": "Rescue",
            "text": "Parks Canada’s search and rescue team is based in Inuvik, and response could take 1 to 2 days or more. There are no developed trails and only one small service cabin."
          },
          {
            "label": "Rules",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000. Campfires are not allowed, so use a camp stove with bottled fuel (scheduled aircraft do not carry fuel; it is sold in Inuvik and some in Sachs Harbour). Pack out all garbage. Camp anywhere except at archaeological sites."
          },
          {
            "label": "Contact",
            "text": "infoinuvik-inuvikinfo@pc.gc.ca, Box 29, Sachs Harbour NT X0E 0Z0. Office hours: “open upon request”. Emergency Duty Officer, May to September: 867-678-4893 (24/7); otherwise Parks Canada Dispatch 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: HMS Investigator and McClure’s Cache",
          "url": "https://parks.canada.ca/pn-np/nt/aulavik/investigator/hms-investigator"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Polar Desert',
      icon: '🏜️',
      tag: 'Landscape',
      tagLevel: 'olive',
      meta: 'Plateau up to 450 m · About 300 mm of precipitation a year · Wind almost constant · No trees',
      details: {
        "lead": "Parks Canada says the park is considered a polar desert. Its overview lists polar deserts, buttes and badlands, rolling hills and bold seacoasts, with no trees on Banks Island.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Upland plateau",
                "text": "A sparsely vegetated plateau rises to 450 m above sea level, the height of land between the Thomsen River and Prince of Wales Strait."
              },
              {
                "title": "Badlands",
                "text": "Arid, desert-like badlands predominate west of Castel Bay, and canyons lie southeast of Mercy Bay."
              },
              {
                "title": "350-million-year reef",
                "text": "Some of the oldest rock is a marine reef east of the Thomsen River, with fossils of gastropods, brachiopods, corals and crinoids."
              },
              {
                "title": "Tiny forest",
                "text": "The tallest plant, arctic willow, generally grows no higher than a shin, and more than 150 species of flowering plants are recorded."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Weather",
                "text": "Park centre in mid-June to mid-August is 1 to 20 °C, with a daily average of 10 °C. The coast is −2 to 12 °C. Snow and freezing temperatures can occur at any time."
              },
              {
                "title": "Wind",
                "text": "Wind is an almost constant presence, and severe winds are common."
              },
              {
                "title": "Light",
                "text": "The sun does not set from mid May to late July, and there is never true darkness from late April to late August."
              },
              {
                "title": "Wildflowers",
                "text": "Colour peaks in early July, and the willows turn orange in early August."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "Parks Canada’s activities page says “hundreds of species of wildflowers”, while its natural environment page says more than 150 species of flowering plants. This card uses 150."
          },
          {
            "label": "Hiking",
            "text": "There are no designated trails or routes, and hiking is possible practically anywhere. The prime season is late June to mid August. You must give a detailed route description on 1:50,000 maps before departure."
          },
          {
            "label": "Insects",
            "text": "Mosquitoes, blackflies and horseflies are present, and July is reliably buggy."
          },
          {
            "label": "Getting there",
            "text": "Accessible only by air charter for a brief period each summer, most commonly from Inuvik, 750 km southwest of the park’s southern boundary. Groups stopping in Sachs Harbour must contact the Hamlet before booking. Groups leaving the park must contact the RCMP, the Inuvialuit Land Administration and the local Hunters & Trappers Committee."
          },
          {
            "label": "Permit & registration",
            "text": "All visitors need a Parks Canada permit and must register before entering the park. Non-commercial groups need at least two watercraft per party and a communication device (Garmin inReach is the example given), and must submit contact numbers before registration."
          },
          {
            "label": "Rescue",
            "text": "Parks Canada’s search and rescue team is based in Inuvik, and response could take 1 to 2 days or more. There are no developed trails and only one small service cabin."
          },
          {
            "label": "Rules",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000. Campfires are not allowed, so use a camp stove with bottled fuel (scheduled aircraft do not carry fuel; it is sold in Inuvik and some in Sachs Harbour). Pack out all garbage. Camp anywhere except at archaeological sites."
          },
          {
            "label": "Contact",
            "text": "infoinuvik-inuvikinfo@pc.gc.ca, Box 29, Sachs Harbour NT X0E 0Z0. Office hours: “open upon request”. Emergency Duty Officer, May to September: 867-678-4893 (24/7); otherwise Parks Canada Dispatch 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: natural environment",
          "url": "https://parks.canada.ca/pn-np/nt/aulavik/gestion-management/environnement-environment"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Arctic Coast',
      icon: '🐋',
      tag: 'Marine Life',
      tagLevel: 'blue',
      meta: 'Polar bears, ringed and bearded seals, belugas and bowheads · Cliffs several hundred metres high · Mercy Bay and Castel Bay',
      details: {
        "lead": "Parks Canada lists polar bears, ringed seals, bearded seals, beluga whales and bowhead whales among the marine mammals along the park’s north coast. On the northwest coast, sheer cliffs rise several hundred metres from McClure Strait.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Deep bays",
                "text": "Mercy Bay and Castel Bay cut inland as much as 15 km."
              },
              {
                "title": "Marine mammals",
                "text": "Polar bears, ringed seals, bearded seals, beluga and bowhead whales."
              },
              {
                "title": "Birds",
                "text": "Over 57 species use the park each summer and 32 have been recorded breeding. Only ptarmigan and ravens stay all year. Two Migratory Bird Sanctuaries on Banks Island protect about 500,000 lesser snow geese."
              },
              {
                "title": "Raptors",
                "text": "Rough-legged hawks, gyrfalcons, peregrine falcons and snowy owls hunt here, and owl numbers follow the lemming cycle."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Coastal weather",
                "text": "Summer on the coast is −2 to 12 °C with a daily average of 8 °C, cooler than the park centre."
              },
              {
                "title": "Trip ending",
                "text": "Thomsen River trips usually end at Castel Bay, on the coast."
              },
              {
                "title": "Bear safety",
                "text": "Polar bears can appear anywhere along the coast, so plan for bear safety. Parks Canada names the north coast, Castel Bay and Mercy Bay as higher-risk areas and asks for food to be prepared at least 50 m from camp. It gives no viewing distance."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "No whale-watching or polar bear viewing details are given on the pages read, and the Migratory Bird Sanctuaries are described as on Banks Island, not stated to be inside the park. The regional birds page was not read."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no safe viewing distance in metres for muskoxen, bears or wolves, and no names for the park’s landing sites."
          },
          {
            "label": "Getting there",
            "text": "Accessible only by air charter for a brief period each summer, most commonly from Inuvik, 750 km southwest of the park’s southern boundary. Groups stopping in Sachs Harbour must contact the Hamlet before booking. Groups leaving the park must contact the RCMP, the Inuvialuit Land Administration and the local Hunters & Trappers Committee."
          },
          {
            "label": "Permit & registration",
            "text": "All visitors need a Parks Canada permit and must register before entering the park. Non-commercial groups need at least two watercraft per party and a communication device (Garmin inReach is the example given), and must submit contact numbers before registration."
          },
          {
            "label": "Rescue",
            "text": "Parks Canada’s search and rescue team is based in Inuvik, and response could take 1 to 2 days or more. There are no developed trails and only one small service cabin."
          },
          {
            "label": "Rules",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000. Campfires are not allowed, so use a camp stove with bottled fuel (scheduled aircraft do not carry fuel; it is sold in Inuvik and some in Sachs Harbour). Pack out all garbage. Camp anywhere except at archaeological sites."
          },
          {
            "label": "Contact",
            "text": "infoinuvik-inuvikinfo@pc.gc.ca, Box 29, Sachs Harbour NT X0E 0Z0. Office hours: “open upon request”. Emergency Duty Officer, May to September: 867-678-4893 (24/7); otherwise Parks Canada Dispatch 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: natural environment",
          "url": "https://parks.canada.ca/pn-np/nt/aulavik/gestion-management/environnement-environment"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Ancient Sites',
      icon: '🏺',
      tag: 'Heritage',
      tagLevel: 'danger',
      meta: 'Artefacts nearly 4,000 years old at hundreds of sites · Pre-Dorset, Thule and Inuvialuit',
      details: {
        "lead": "Parks Canada says visitors can see native artefacts dating back nearly 4,000 years at hundreds of sites, from ancient food caches to tent rings and lichen-covered muskox skulls.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Pre-Dorset",
                "text": "Sites near Shoran Lake date back to almost 1500 B.C., with oval dwellings outlined by stone rings, flint scrapers, bone harpoon heads and needles."
              },
              {
                "title": "Thule",
                "text": "From 1000 to 1450 A.D., Thule people used south-coast sites to harvest bowhead whales and ringed seals, and hunted muskoxen in the north."
              },
              {
                "title": "Inuvialuit",
                "text": "Mackenzie Inuit, or Inuvialuit, occasionally used Banks Island between 1650 and the 1820s. Thomsen River campsites have meat caches, tent rings, hearths and possible graves."
              },
              {
                "title": "Head Hill",
                "text": "A kill-site network with over 500 muskox skulls, 29 food caches and 17 tent rings."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Camp elsewhere",
                "text": "Camping is allowed anywhere in the park except at archaeological sites."
              },
              {
                "title": "A long gap",
                "text": "A Little Ice Age cooling probably ended most occupation of Banks Island for several hundred years."
              },
              {
                "title": "Living community",
                "text": "Sachs Harbour has about 120 people. Inuvialuit residents keep the right to hunt, trap and fish within the park."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no rules on collecting or disturbing artefacts beyond the camping ban at archaeological sites, no visitor access details, and no designations."
          },
          {
            "label": "Getting there",
            "text": "Accessible only by air charter for a brief period each summer, most commonly from Inuvik, 750 km southwest of the park’s southern boundary. Groups stopping in Sachs Harbour must contact the Hamlet before booking. Groups leaving the park must contact the RCMP, the Inuvialuit Land Administration and the local Hunters & Trappers Committee."
          },
          {
            "label": "Permit & registration",
            "text": "All visitors need a Parks Canada permit and must register before entering the park. Non-commercial groups need at least two watercraft per party and a communication device (Garmin inReach is the example given), and must submit contact numbers before registration."
          },
          {
            "label": "Rescue",
            "text": "Parks Canada’s search and rescue team is based in Inuvik, and response could take 1 to 2 days or more. There are no developed trails and only one small service cabin."
          },
          {
            "label": "Rules",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000. Campfires are not allowed, so use a camp stove with bottled fuel (scheduled aircraft do not carry fuel; it is sold in Inuvik and some in Sachs Harbour). Pack out all garbage. Camp anywhere except at archaeological sites."
          },
          {
            "label": "Contact",
            "text": "infoinuvik-inuvikinfo@pc.gc.ca, Box 29, Sachs Harbour NT X0E 0Z0. Office hours: “open upon request”. Emergency Duty Officer, May to September: 867-678-4893 (24/7); otherwise Parks Canada Dispatch 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: history and culture",
          "url": "https://parks.canada.ca/pn-np/nt/aulavik/gestion-management/autochtones-indigenous"
        },
        "checked": "December 2026"
      },
    },
  ],

  wildlifeWarning:
    'Polar bears live along the coast and can appear anywhere. Wolves and muskoxen also demand respect — keep a safe distance. Aulavik is one of the most isolated parks in North America: rescue can take one to two days or longer, so you must be fully self-reliant.',
  wildlife: [
    { name: 'Muskox', level: 'caution', chance: '★★★★★ River valleys' },
    { name: 'Polar Bear', level: 'danger', chance: '★★☆☆☆ Coast' },
    { name: 'Peary Caribou', level: 'safe', chance: '★☆☆☆☆ Endangered' },
    { name: 'Arctic Fox', level: 'safe', chance: '★★★☆☆ Tundra' },
    { name: 'Snowy Owl', level: 'safe', chance: '★★☆☆☆ Summer' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'July — August',
      level: 'safe',
      text: 'The short window for paddling the Thomsen River and hiking the tundra under the midnight sun.',
      rating: 5,
      note: 'Only season',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September',
      level: 'danger',
      text: 'Winter arrives early in the High Arctic. Trips end before the cold sets in.',
      rating: 1,
      note: 'Freeze-up',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'October — May',
      level: 'caution',
      text: 'Long polar night and extreme cold. Not a visiting season.',
      rating: 1,
      note: 'Polar night',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'June',
      level: 'olive',
      text: 'Snowmelt and ice breakup. Use this time to register, get your permit, and arrange charters.',
      rating: 1,
      note: 'Planning time',
    },
  ],

  trailsNote: {
    title: 'Permit, Registration & Self-Reliance',
    text: 'All visitors need a Parks Canada permit and must register before entering. Parks Canada does not rank these experiences by popularity, so this list starts with the Thomsen River, the park’s main route, then guided trips, hiking, wildlife watching and the flight in. There are no trails, no cell coverage and rescue may take 1–2 days or more, so a satellite device is essential.',
  },

  trailsUrl: 'https://parks.canada.ca/pn-np/nt/aulavik',
  trailsLinkLabel: 'Plan Your Trip On Parks Canada',
  trailsTag: 'Ways To Visit',
  trailsTitle: { lead: 'How To', highlight: 'Explore Aulavik' },
  trails: [
    {
      "name": "Thomsen River Paddle",
      "status": {
        "label": "Season over",
        "level": "caution",
        "until": "2027-06-15"
      },
      "length": "160 km",
      "time": "2–3 weeks",
      "area": "Headwaters to Muskox River or Castel Bay",
      "difficulty": "Class 1 · Experienced",
      "level": "caution",
      "details": {
        "lead": "The Thomsen is one of the most northerly navigable waterways in North America and the park’s main route. It runs north through the park for 160 km and is rated Class 1, with no rapids or obstructions, so a canoe or kayak can handle it.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Choose your start",
                "text": "Trips usually start at the headwater lakes, the park’s southern boundary or Green Cabin."
              },
              {
                "title": "Choose your finish",
                "text": "Trips usually end at Muskox River or Castel Bay."
              },
              {
                "title": "Wildlife on the way",
                "text": "Muskoxen, grizzlies, Arctic wolves, foxes and dozens of bird species."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Timing",
                "text": "Late June to late July is best. By early August the lower reaches may be too shallow to float a canoe."
              },
              {
                "title": "Plan for delays",
                "text": "Allow spare days for bad weather. The page says the trip needs extensive planning and backcountry experience."
              },
              {
                "title": "Cross with care",
                "text": "River crossings of the Thomsen may be difficult early in summer. Cross early in the day, wear boots, undo pack belts and use an upstream walking stick."
              },
              {
                "title": "Guide map",
                "text": "A “ThomsenRiverGuide” PDF (11.7 MB) is linked from the Parks Canada paddling page."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "The badge date of June 15, 2027 is an estimate. Parks Canada says the river may be iced over until mid June, and gives late June as the start of the best paddling and hiking time."
          },
          {
            "label": "Weather",
            "text": "Winds can be very strong and prolonged, so a tent that can withstand fierce wind is crucial. Fog is common at the north end because of sea ice in M’Clure Strait."
          },
          {
            "label": "Not found",
            "text": "The pages read give no per-day distances, campsite or portage details, and no named landing sites."
          },
          {
            "label": "Polar bears",
            "text": "Polar bears are most common on the north coast but can wander inland. Castel Bay and Mercy Bay are named as higher-risk areas. Prepare and store food at least 50 m from camp, pitch tents in a line 5 m apart, carry bear spray and an air horn, and report every sighting to the Duty Officer."
          },
          {
            "label": "Permit & registration",
            "text": "All visitors need a Parks Canada permit and must register and de-register with Parks Canada in Inuvik, with an orientation before entry. Non-commercial groups need at least two watercraft per party and must submit contact numbers."
          },
          {
            "label": "Communications",
            "text": "There is no cell or landline coverage. Satellite devices (satellite phone, inReach) are the only working method. Personal locator beacons are for emergencies only."
          },
          {
            "label": "Rescue",
            "text": "Parks Canada’s search and rescue team is based in Inuvik, and response could take 1 to 2 days or more depending on weather, aircraft or staff."
          },
          {
            "label": "Rules",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000. Campfires are not allowed, so use a camp stove with bottled fuel. Pack out all garbage and camp anywhere except at archaeological sites."
          },
          {
            "label": "Fees",
            "text": "Northern Park Backcountry Excursion/Camping permit: $37.00 per person per night or $259.00 annual (fee page modified June 2025, no effective date). Free entry for youth 17 and under does not cover this permit."
          },
          {
            "label": "Contact",
            "text": "infoinuvik-inuvikinfo@pc.gc.ca, Box 29, Sachs Harbour NT X0E 0Z0. Office hours: “open upon request”. Emergency Duty Officer, May to September: 867-678-4893 (24/7); otherwise Parks Canada Dispatch 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: paddling",
          "url": "https://parks.canada.ca/pn-np/nt/aulavik/activ/pagayer-paddling"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Guided Thomsen Trip",
      "status": {
        "label": "Season over",
        "level": "caution",
        "until": "2027-06-15"
      },
      "length": "Commercial trip",
      "time": "2–3 weeks",
      "area": "Thomsen River",
      "difficulty": "Guided",
      "level": "blue",
      "details": {
        "lead": "Parks Canada says commercial Thomsen River trips are planned with a licensed commercial operator. Organizing your own trip is for experienced paddlers only, and Parks Canada points visitors to its Inuvik office for the current list of operators.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Licensed operators",
                "text": "Parks Canada keeps the current list and gives it on request."
              },
              {
                "title": "Same river",
                "text": "A guided trip uses the same 160 km Class 1 route, usually 2 to 3 weeks depending on the start and end points."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Ask early",
                "text": "Write to infoinuvik-inuvikinfo@pc.gc.ca for operators, dates, how to get a permit and the safety requirements."
              },
              {
                "title": "Season",
                "text": "Late June to late July is the best paddling window."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "The badge date of June 15, 2027 is an estimate. Parks Canada says the river may be iced over until mid June, and gives late June as the start of the best paddling and hiking time."
          },
          {
            "label": "Not found",
            "text": "Parks Canada does not name any operator on the pages read. It also gives no prices, group sizes or trip dates."
          },
          {
            "label": "Permit & registration",
            "text": "All visitors need a Parks Canada permit and must register and de-register with Parks Canada in Inuvik, with an orientation before entry. Non-commercial groups need at least two watercraft per party and must submit contact numbers."
          },
          {
            "label": "Communications",
            "text": "There is no cell or landline coverage. Satellite devices (satellite phone, inReach) are the only working method. Personal locator beacons are for emergencies only."
          },
          {
            "label": "Rescue",
            "text": "Parks Canada’s search and rescue team is based in Inuvik, and response could take 1 to 2 days or more depending on weather, aircraft or staff."
          },
          {
            "label": "Rules",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000. Campfires are not allowed, so use a camp stove with bottled fuel. Pack out all garbage and camp anywhere except at archaeological sites."
          },
          {
            "label": "Fees",
            "text": "Northern Park Backcountry Excursion/Camping permit: $37.00 per person per night or $259.00 annual (fee page modified June 2025, no effective date). Free entry for youth 17 and under does not cover this permit."
          },
          {
            "label": "Contact",
            "text": "infoinuvik-inuvikinfo@pc.gc.ca, Box 29, Sachs Harbour NT X0E 0Z0. Office hours: “open upon request”. Emergency Duty Officer, May to September: 867-678-4893 (24/7); otherwise Parks Canada Dispatch 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: paddling",
          "url": "https://parks.canada.ca/pn-np/nt/aulavik/activ/pagayer-paddling"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Tundra Hiking",
      "status": {
        "label": "Season over",
        "level": "caution",
        "until": "2027-06-15"
      },
      "length": "No set routes",
      "time": "Late June – mid August",
      "area": "River valleys & ridges",
      "difficulty": "Self-reliant",
      "level": "caution",
      "details": {
        "lead": "There are no designated trails or routes. The terrain is gentle enough that Parks Canada says hiking is possible practically anywhere, and hikers can explore the valley and the surrounding ridges on foot.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Go anywhere",
                "text": "No trails, so the route is yours to plan across gentle tundra."
              },
              {
                "title": "Archaeological sites",
                "text": "Hikers can visit ancient sites, such as food caches and tent rings, but may not camp at them."
              },
              {
                "title": "Light all night",
                "text": "The sun does not set from mid May to late July."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "File a route",
                "text": "Study topographic maps and give Parks Canada a detailed route description on 1:50,000 maps before departure. The Inuvik office can suggest routes."
              },
              {
                "title": "Gear",
                "text": "Boots with ankle support, a map, compass and GPS, bear spray, an air horn, first aid and extra layers."
              },
              {
                "title": "Go in a group",
                "text": "Hike in groups and tell Parks Canada your plans."
              },
              {
                "title": "Terrain hazards",
                "text": "Badlands, canyons, cliffs and steep slopes can bring stone, mud and snow slides."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "The badge date of June 15, 2027 is an estimate. Parks Canada says the river may be iced over until mid June, and gives late June as the start of the best paddling and hiking time."
          },
          {
            "label": "Insects",
            "text": "Mosquitoes, blackflies and horseflies are present, and July is reliably buggy."
          },
          {
            "label": "Not found",
            "text": "No route names, distances or difficulty ratings are given on the pages read."
          },
          {
            "label": "Polar bears",
            "text": "Polar bears are most common on the north coast but can wander inland. Castel Bay and Mercy Bay are named as higher-risk areas. Prepare and store food at least 50 m from camp, pitch tents in a line 5 m apart, carry bear spray and an air horn, and report every sighting to the Duty Officer."
          },
          {
            "label": "Permit & registration",
            "text": "All visitors need a Parks Canada permit and must register and de-register with Parks Canada in Inuvik, with an orientation before entry. Non-commercial groups need at least two watercraft per party and must submit contact numbers."
          },
          {
            "label": "Communications",
            "text": "There is no cell or landline coverage. Satellite devices (satellite phone, inReach) are the only working method. Personal locator beacons are for emergencies only."
          },
          {
            "label": "Rescue",
            "text": "Parks Canada’s search and rescue team is based in Inuvik, and response could take 1 to 2 days or more depending on weather, aircraft or staff."
          },
          {
            "label": "Rules",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000. Campfires are not allowed, so use a camp stove with bottled fuel. Pack out all garbage and camp anywhere except at archaeological sites."
          },
          {
            "label": "Fees",
            "text": "Northern Park Backcountry Excursion/Camping permit: $37.00 per person per night or $259.00 annual (fee page modified June 2025, no effective date). Free entry for youth 17 and under does not cover this permit."
          },
          {
            "label": "Contact",
            "text": "infoinuvik-inuvikinfo@pc.gc.ca, Box 29, Sachs Harbour NT X0E 0Z0. Office hours: “open upon request”. Emergency Duty Officer, May to September: 867-678-4893 (24/7); otherwise Parks Canada Dispatch 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: things to do",
          "url": "https://parks.canada.ca/pn-np/nt/aulavik/activ"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Muskox & Wildlife Watching",
      "length": "Throughout the park",
      "time": "Summer",
      "area": "River valleys & coast",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "Parks Canada’s things-to-do list includes animal watching, bird watching and photography. It says muskoxen live throughout the park, which has the highest concentration of muskoxen in the world.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Muskoxen",
                "text": "Seen throughout the park, with grizzlies, Arctic wolves and foxes also listed."
              },
              {
                "title": "Birds",
                "text": "Dozens of bird species. Over 57 species use the park, and snowy owl numbers follow the lemming cycle."
              },
              {
                "title": "Photography",
                "text": "Listed as an activity, with wildlife photo opportunities."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Muskox rut",
                "text": "Muskoxen may charge if threatened, especially as bulls enter the rut toward late July. Do not approach them, and keep a barrier such as a ravine, pond or creek between you."
              },
              {
                "title": "Wolves",
                "text": "Wolves are an extremely rare threat. Travel in groups and defend with noise, bear spray or an air horn."
              },
              {
                "title": "Keep your distance",
                "text": "Parks Canada says to keep away from all wildlife because of rabies."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "No viewing distance in metres, best times of day or guided viewing options are given on the pages read."
          },
          {
            "label": "Polar bears",
            "text": "Polar bears are most common on the north coast but can wander inland. Castel Bay and Mercy Bay are named as higher-risk areas. Prepare and store food at least 50 m from camp, pitch tents in a line 5 m apart, carry bear spray and an air horn, and report every sighting to the Duty Officer."
          },
          {
            "label": "Permit & registration",
            "text": "All visitors need a Parks Canada permit and must register and de-register with Parks Canada in Inuvik, with an orientation before entry. Non-commercial groups need at least two watercraft per party and must submit contact numbers."
          },
          {
            "label": "Communications",
            "text": "There is no cell or landline coverage. Satellite devices (satellite phone, inReach) are the only working method. Personal locator beacons are for emergencies only."
          },
          {
            "label": "Rescue",
            "text": "Parks Canada’s search and rescue team is based in Inuvik, and response could take 1 to 2 days or more depending on weather, aircraft or staff."
          },
          {
            "label": "Rules",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000. Campfires are not allowed, so use a camp stove with bottled fuel. Pack out all garbage and camp anywhere except at archaeological sites."
          },
          {
            "label": "Fees",
            "text": "Northern Park Backcountry Excursion/Camping permit: $37.00 per person per night or $259.00 annual (fee page modified June 2025, no effective date). Free entry for youth 17 and under does not cover this permit."
          },
          {
            "label": "Contact",
            "text": "infoinuvik-inuvikinfo@pc.gc.ca, Box 29, Sachs Harbour NT X0E 0Z0. Office hours: “open upon request”. Emergency Duty Officer, May to September: 867-678-4893 (24/7); otherwise Parks Canada Dispatch 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: safety",
          "url": "https://parks.canada.ca/pn-np/nt/aulavik/securite-safety"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Charter Flight From Inuvik",
      "length": "Fly-in only",
      "time": "Brief summer season",
      "area": "Inuvik to the park",
      "difficulty": "Logistics",
      "level": "blue",
      "details": {
        "lead": "Parks Canada says chartering an aircraft is presently the most common and practical way into the park. Charters leave from Inuvik, which is 750 km southwest of the park’s southern boundary.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Fixed-wing",
                "text": "Aklak Air, Box 1190, Inuvik NT, (867) 777-3555 or 777-3777."
              },
              {
                "title": "Helicopters",
                "text": "Gwich’in Helicopters Ltd., Inuvik, (867) 678-2270, and Horizon Helicopters, Whitehorse YT, (867) 633-6044."
              },
              {
                "title": "Share a flight",
                "text": "Flight-sharing is possible."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Landing permit",
                "text": "A free Parks Canada Aircraft Landing Permit is required, and no aircraft may land without one. Charter companies need a current National Parks Business License."
              },
              {
                "title": "Build in slack",
                "text": "You are on your own until the plane returns, so plan at least two extra days for delays."
              },
              {
                "title": "Sachs Harbour",
                "text": "If you stop in Sachs Harbour, contact the Hamlet before booking."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Flight times, prices and the names of the park’s landing sites are not stated on the pages read. Parks Canada’s pages also give different directions for the park’s position relative to Inuvik (750 km northeast of Inuvik, and Inuvik 750 km southwest of the southern boundary)."
          },
          {
            "label": "Leaving the park",
            "text": "Groups leaving the park boundaries must contact the RCMP, the Inuvialuit Land Administration and the local Hunters & Trappers Committee."
          },
          {
            "label": "Permit & registration",
            "text": "All visitors need a Parks Canada permit and must register and de-register with Parks Canada in Inuvik, with an orientation before entry. Non-commercial groups need at least two watercraft per party and must submit contact numbers."
          },
          {
            "label": "Communications",
            "text": "There is no cell or landline coverage. Satellite devices (satellite phone, inReach) are the only working method. Personal locator beacons are for emergencies only."
          },
          {
            "label": "Rescue",
            "text": "Parks Canada’s search and rescue team is based in Inuvik, and response could take 1 to 2 days or more depending on weather, aircraft or staff."
          },
          {
            "label": "Rules",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000. Campfires are not allowed, so use a camp stove with bottled fuel. Pack out all garbage and camp anywhere except at archaeological sites."
          },
          {
            "label": "Fees",
            "text": "Northern Park Backcountry Excursion/Camping permit: $37.00 per person per night or $259.00 annual (fee page modified June 2025, no effective date). Free entry for youth 17 and under does not cover this permit."
          },
          {
            "label": "Contact",
            "text": "infoinuvik-inuvikinfo@pc.gc.ca, Box 29, Sachs Harbour NT X0E 0Z0. Office hours: “open upon request”. Emergency Duty Officer, May to September: 867-678-4893 (24/7); otherwise Parks Canada Dispatch 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: how to get there",
          "url": "https://parks.canada.ca/pn-np/nt/aulavik/visit/visit1"
        },
        "checked": "December 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '🛩️',
      title: 'Charter Flight',
      text: 'Aulavik is a fly-in park. A charter plane is the most practical way in, with four landing sites in the park.',
      time: 'Fly-in only',
    },
    {
      icon: '🏘️',
      title: 'Sachs Harbour',
      text: 'The only community on Banks Island. If your group stops here, contact the Hamlet of Sachs Harbour before booking.',
      time: 'Box 29, Sachs Harbour',
    },
    {
      icon: '📋',
      title: 'Register First',
      text: 'Get a Parks Canada permit and register before entering. Plan with the Parks Canada team in Inuvik.',
      time: 'Before you go',
    },
  ],

  entryPass: {
    title: 'Permit & Registration Required',
    text: 'All visitors need a Parks Canada permit and must register before entering the park.',
    buyText: 'Email the Parks Canada Western Arctic office to start planning.',
    url: 'https://parks.canada.ca/pn-np/nt/aulavik',
  },

  stay: [
    {
      icon: '🏕️',
      title: 'Wilderness Camping',
      text: 'Camp on the tundra or along the Thomsen River — there are no facilities.',
      links: [{ label: 'Parks Canada', url: 'https://parks.canada.ca/pn-np/nt/aulavik', level: 'safe' }],
    },
  ],

  practical: [
    {
      icon: '📧',
      title: 'Contact',
      lines: ['infoinuvik-inuvikinfo@pc.gc.ca', 'Office: open upon request'],
    },
    {
      icon: '📍',
      title: 'Mailing Address',
      text: 'Box 29, Sachs Harbour, NT X0E 0Z0',
    },
    {
      icon: '🚁',
      title: 'No Drones',
      text: 'Recreational drones are prohibited — fines up to $25,000.',
    },
    {
      icon: '📡',
      title: 'Satellite Device',
      text: 'Carry a satellite communication device such as an inReach.',
    },
    {
      icon: '🐻‍❄️',
      iconSrc: '/icons/attractions/ph_paw-print-thin.svg',
      title: 'Polar Bears',
      text: 'Polar bears can appear anywhere along the coast. Plan for bear safety.',
    },
    {
      icon: '🪶',
      title: 'Inuvialuit Land',
      text: 'Leaving the park? Contact the RCMP, the Inuvialuit Land Administration, and the local Hunters & Trappers Committee.',
    },
  ],

  gallery: [],
};

export default AULAVIK;
