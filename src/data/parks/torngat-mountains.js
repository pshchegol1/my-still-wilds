// Torngat Mountains National Park — данные страницы /park/torngat-mountains
//
// Фото: по просьбе — вид сверху на узкое синее озеро/фьорд между серыми
// гранитными склонами с зелёными лесными пятнами и облаками в воде
// (/nl/parks/torngat-mountains.jpg). ВНИМАНИЕ: Torngat — безлесная субарктика
// без такого леса по склонам; снимок больше похож на норвежский фьорд.
// Место съёмки не указано — не подтверждено; сказано пользователю.
// Прежний снимок фьорда Nachvak (/nl/parks/torngat-nachvak-fjord.jpg) остаётся:
// его использует страница провинции (src/data/provinces/nl.js). Галереи нет.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, Torngat Mountains (главная): субарктика — острые пики,
//   фьорды, выточенные ледниками, айсберги; белые медведи и карибу; одни из
//   древнейших пород Земли; «родина инуитов» — путешествовать по древним
//   маршрутам вместе с инуитами; сезон 2026 — с середины июля до конца
//   августа; PO Box 471, Nain NL A0P 1L0; 709-922-1290 (англ.),
//   709-458-2417 (фр.); 1-888-922-1290;
//   infopntorngats-torngatsnpinfo@pc.gc.ca.
// - Wikipedia: резерват — 1 декабря 2005 (Labrador Inuit Land Claims
//   Agreement), парк — 10 июля 2008, первый нацпарк Лабрадора; 9,700 км²;
//   крупнейший нацпарк Атлантической Канады; Торнгат — самые высокие горы
//   материковой Канады к востоку от Скалистых; «Torngat» от инуктитутского
//   Tongait — «место духов»; совместное управление с правительством
//   Nunatsiavut, роль инуитов Nunavik; <600 посетителей в год; доступ —
//   чартер, круизное судно, снегоход, пешком; Silluak на Saglek Fiord —
//   точка старта; тропы в основном не размечены, рекомендуют вооружённых
//   местных гидов из-за медведей; лесные карибу (за 38 лет −81%), чёрные и
//   белые медведи, волки, лисы, сапсаны, беркуты; летний морской лёд
//   сокращается ~30% за десятилетие.
// - Через поиск (Parks Canada brochure 2015 и др.): Base Camp and Research
//   Station на Saglek Fiord, с середины июля до начала сентября; за
//   пределами огороженного лагеря — инуитские охранники от медведей;
//   Mount Caubvick ~1,652 м (на границе с Квебеком — Mont D'Iberville).
// - НЕ использовано: цены, расписание чартеров, оператор лагеря в 2026.

const IMAGE = '/nl/parks/torngat-mountains.jpg';

export const TORNGAT_MOUNTAINS = {
  slug: 'torngat-mountains',
  name: 'Torngat Mountains National Park',
  shortName: 'Torngat Mountains',
  province: 'Newfoundland and Labrador',
  tag: 'Place Of Spirits · Est. 2005',
  heroImage: IMAGE,
  heroCaption: 'Nachvak Fjord · Photo: Paul Gierszewski (public domain)',
  description:
    'Torngat comes from the Inuktitut Tongait — “place of spirits.” At the northern tip of Labrador, the highest mountains in mainland Canada east of the Rockies rise above glacier-carved fjords and iceberg-dotted seas — an Inuit homeland you explore with Inuit guides.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '2005' },
    { label: 'Area', value: '9,700 km²' },
    { label: 'Rating', value: '4.7 ★' },
    { label: 'Mount Caubvick', value: '~1,652 m' },
    { label: 'Visitors', value: 'Under 600 / Year' },
    { label: '2026 Season', value: 'Mid-July — Aug' },
  ],

  badges: ['Fjords', 'Inuit Homeland', 'Polar Bears'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 1 },
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 1 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 1 },
  ],

  spotlight: {
    tag: 'Inuit Homeland',
    emoji: '🏔️',
    title: 'Mountains Of The Spirits',
    text: 'Set aside in 2005 through the Labrador Inuit Land Claims Agreement and made Labrador’s first national park in 2008, Torngat is co-managed with the Nunatsiavut Government. It is the largest national park in Atlantic Canada, with some of the oldest rocks on Earth. Polar bears roam the coast, and you follow ancient Inuit travel routes with Inuit guides.',
    stats: [
      { value: '9,700 km²', label: 'Largest park in Atlantic Canada', level: 'blue' },
      { value: '~1,652 m', label: 'Mount Caubvick', level: 'gold' },
      { value: '<600', label: 'Visitors per year', level: 'danger' },
      { value: '2008', label: 'Labrador’s first national park', level: 'purple' },
    ],
  },

  attractions: [
    {
      name: 'Base Camp On Saglek Fiord',
      icon: '⛺',
      tag: 'Iconic',
      tagLevel: 'gold',
      meta: 'Torngat Mountains Base Camp and Research Station · Bear-fenced camp at Saglek Bay · Mid July to late August in 2026',
      status: {label:'Season over',level:'caution',until:'2027-07-15'},
      details: {
        "lead": "The Torngat Mountains Base Camp and Research Station sits adjacent to the southern boundary of the park, at St. John’s Harbour in Saglek Bay. Parks Canada’s activities page says it offers daily excursions from the camp into the park, and its stewardship page calls it bear-fence-enclosed.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Packages",
                "text": "Packages include round-trip air transport from Goose Bay to Saglek, boat and/or helicopter transfer, and all meals, tent accommodation and guided excursions, depending on the package."
              },
              {
                "title": "Inuit elders and youth",
                "text": "Inuit elders and youth from Nunatsiavut and Nunavik stay with visitors, researchers and Parks Canada staff each summer."
              },
              {
                "title": "Daily excursions",
                "text": "Guided day or multi-day cultural and natural excursions with Inuit guides."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Book direct",
                "text": "The booking contact is thetorngats@airborealis.ca or 1-709-635-4336, at thetorngats.com."
              },
              {
                "title": "Season",
                "text": "Parks Canada says the 2026 visitor season ran from mid July to late August."
              },
              {
                "title": "Research permits",
                "text": "Research permit applications are due before March 1, 2027."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "No 2027 dates are stated, so the badge date of July 15, 2027 is an estimate based on the 2026 season."
          },
          {
            "label": "Not found",
            "text": "The camp operator is not named on the Parks Canada pages read (the booking address belongs to Air Borealis), and costs and capacity are not stated."
          },
          {
            "label": "Out of date",
            "text": "Some Parks Canada pages mix old and new content: the visit page still says the Base Camp “will be open to visitors in 2025”, and the safety and bulletins pages date from 2022. Confirm with Parks Canada or the Base Camp before relying on them."
          },
          {
            "label": "Bears",
            "text": "Parks Canada says the chance of meeting a polar bear or a black bear is extremely high. It is safest to travel with an experienced Inuit polar bear guard who is permitted to carry a firearm in the park. Carry approved bear deterrents (crackers, screamers, air horns), and a lightweight alarmed electric fence around your campsite at night is recommended. It gives no distances in metres."
          },
          {
            "label": "Emergency",
            "text": "Carry a satellite phone (Iridium is the most reliable; SPOT or inReach are also recommended). Parks Canada Emergency Dispatch is 24 hours at 1-877-852-3100 or 1-780-852-3100, and the first number may not work with satellite phones. The RCMP in Nain is 1-709-922-2862."
          },
          {
            "label": "Getting there",
            "text": "Access is only by boat, charter plane or helicopter during the summer. PAL Airlines flies to Goose Bay daily from St. John’s, Gander and Deer Lake, and on selected days from Montréal and Halifax. Air or boat charters run from Nain in summer, and aircraft charters from Goose Bay and Kuujjuaq. Boat charters with Inuit guides may be arranged through the Nunatsiavut Government, 1-709-922-2942."
          },
          {
            "label": "Fees",
            "text": "No park fees, registration or orientation requirements are stated on the pages read. Base Camp package prices are not stated either."
          },
          {
            "label": "Contact",
            "text": "709-922-1290 (English), 709-458-2417 (French), toll free 1-888-922-1290, PO Box 471, Nain NL A0P 1L0. Email infopntorngats-torngatsnpinfo@pc.gc.ca (the visit page lists torngats.info@pc.gc.ca). Office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: plan your visit",
          "url": "https://parks.canada.ca/pn-np/nl/torngats/visit"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Nachvak Fjord',
      icon: '🌊',
      tag: 'Fjords',
      tagLevel: 'blue',
      meta: 'Cliffs rise straight from the sea · Some over 900 m high in Nachvak and Saglek fiords · Boat trips among whales and icebergs',
      details: {
        "lead": "Parks Canada says that deep within Nachvak and Saglek fiords, cliffs rise abruptly out of the sea, and some are more than 900 m high. Outer coastline cliffs sometimes reach 600 m.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Fiord cliffs",
                "text": "Some cliffs in Nachvak and Saglek fiords are over 900 m high."
              },
              {
                "title": "Boat trips",
                "text": "Parks Canada lists boat trips through fiords amid whales and icebergs, to Inuit grave sites and a Moravian mission."
              },
              {
                "title": "Icebergs",
                "text": "Icebergs dot the ocean all summer, and pack ice may persist along the coast well into July."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Charter with Inuit guides",
                "text": "Boat charters with Inuit guides may be arranged through the Nunatsiavut Government, 1-709-922-2942, and boat charters run from Nain in summer."
              },
              {
                "title": "Kayaking",
                "text": "Kayaking is on Parks Canada’s activities list."
              },
              {
                "title": "Weather",
                "text": "Near sea level it can often be 10 °C cooler than inland valleys."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "The fiord’s depth and length, and which operators run boat trips into it, are not stated on the pages read. The earlier text called the walls “steep, treeless mountains”, while Parks Canada notes dwarf spruce only near the Quebec border."
          },
          {
            "label": "Out of date",
            "text": "Some Parks Canada pages mix old and new content: the visit page still says the Base Camp “will be open to visitors in 2025”, and the safety and bulletins pages date from 2022. Confirm with Parks Canada or the Base Camp before relying on them."
          },
          {
            "label": "Bears",
            "text": "Parks Canada says the chance of meeting a polar bear or a black bear is extremely high. It is safest to travel with an experienced Inuit polar bear guard who is permitted to carry a firearm in the park. Carry approved bear deterrents (crackers, screamers, air horns), and a lightweight alarmed electric fence around your campsite at night is recommended. It gives no distances in metres."
          },
          {
            "label": "Emergency",
            "text": "Carry a satellite phone (Iridium is the most reliable; SPOT or inReach are also recommended). Parks Canada Emergency Dispatch is 24 hours at 1-877-852-3100 or 1-780-852-3100, and the first number may not work with satellite phones. The RCMP in Nain is 1-709-922-2862."
          },
          {
            "label": "Getting there",
            "text": "Access is only by boat, charter plane or helicopter during the summer. PAL Airlines flies to Goose Bay daily from St. John’s, Gander and Deer Lake, and on selected days from Montréal and Halifax. Air or boat charters run from Nain in summer, and aircraft charters from Goose Bay and Kuujjuaq. Boat charters with Inuit guides may be arranged through the Nunatsiavut Government, 1-709-922-2942."
          },
          {
            "label": "Fees",
            "text": "No park fees, registration or orientation requirements are stated on the pages read. Base Camp package prices are not stated either."
          },
          {
            "label": "Contact",
            "text": "709-922-1290 (English), 709-458-2417 (French), toll free 1-888-922-1290, PO Box 471, Nain NL A0P 1L0. Email infopntorngats-torngatsnpinfo@pc.gc.ca (the visit page lists torngats.info@pc.gc.ca). Office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: nature and science",
          "url": "https://parks.canada.ca/pn-np/nl/torngats/nature"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Mount Caubvick',
      icon: '🏔️',
      tag: 'Highest Peak',
      tagLevel: 'danger',
      meta: '1,652 m · Highest mountain in the park · Also called D’Iberville · Highest in Canada east of the Rockies',
      details: {
        "lead": "Parks Canada gives Mount Caubvick (also D’Iberville) as 1,652 m, the highest mountain in the park. It says the highest mountains in Canada east of the Rockies are found in this land.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Highest peak",
                "text": "At 1,652 m, the high point of the Torngat Mountains."
              },
              {
                "title": "Other peaks",
                "text": "Some peaks reach over 1,538 m (5,000 ft), and the southern interior peaks reach up to 1,500 m."
              },
              {
                "title": "Glaciers",
                "text": "Over 40 small glaciers remain in cirque valleys, the only glaciers left in eastern continental North America, according to Parks Canada."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Technical climbing",
                "text": "Technical rock-climbing excursions are listed among the park’s activities."
              },
              {
                "title": "Mountain weather",
                "text": "Calm mid-summer days in the mountains can reach the high twenties (Celsius), and cold air can sit at the coast."
              },
              {
                "title": "Check conditions",
                "text": "Parks Canada points to weather and avalanche conditions as a section to check before going, with no details given."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The earlier text said the peak lies on the Labrador–Quebec border and is called Mont D’Iberville on the Quebec side. Parks Canada gives “Mt Caubvick/D’Iberville” as one name and states no location. Another Parks Canada line spells it “Caubvik”."
          },
          {
            "label": "Not found",
            "text": "Climbing routes, grades, access and season for the peak are not stated on the pages read."
          },
          {
            "label": "Out of date",
            "text": "Some Parks Canada pages mix old and new content: the visit page still says the Base Camp “will be open to visitors in 2025”, and the safety and bulletins pages date from 2022. Confirm with Parks Canada or the Base Camp before relying on them."
          },
          {
            "label": "Bears",
            "text": "Parks Canada says the chance of meeting a polar bear or a black bear is extremely high. It is safest to travel with an experienced Inuit polar bear guard who is permitted to carry a firearm in the park. Carry approved bear deterrents (crackers, screamers, air horns), and a lightweight alarmed electric fence around your campsite at night is recommended. It gives no distances in metres."
          },
          {
            "label": "Emergency",
            "text": "Carry a satellite phone (Iridium is the most reliable; SPOT or inReach are also recommended). Parks Canada Emergency Dispatch is 24 hours at 1-877-852-3100 or 1-780-852-3100, and the first number may not work with satellite phones. The RCMP in Nain is 1-709-922-2862."
          },
          {
            "label": "Getting there",
            "text": "Access is only by boat, charter plane or helicopter during the summer. PAL Airlines flies to Goose Bay daily from St. John’s, Gander and Deer Lake, and on selected days from Montréal and Halifax. Air or boat charters run from Nain in summer, and aircraft charters from Goose Bay and Kuujjuaq. Boat charters with Inuit guides may be arranged through the Nunatsiavut Government, 1-709-922-2942."
          },
          {
            "label": "Fees",
            "text": "No park fees, registration or orientation requirements are stated on the pages read. Base Camp package prices are not stated either."
          },
          {
            "label": "Contact",
            "text": "709-922-1290 (English), 709-458-2417 (French), toll free 1-888-922-1290, PO Box 471, Nain NL A0P 1L0. Email infopntorngats-torngatsnpinfo@pc.gc.ca (the visit page lists torngats.info@pc.gc.ca). Office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: nature and science",
          "url": "https://parks.canada.ca/pn-np/nl/torngats/nature"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Ancient Rocks',
      icon: '🪨',
      tag: 'Geology',
      tagLevel: 'olive',
      meta: 'Nanok gneiss 3.9 billion years old · Rocks span 80% of Earth’s geologic history · Only two places have older rocks',
      details: {
        "lead": "Parks Canada says the park’s rocks span eighty percent of the earth’s geologic history. The Nanok gneiss in Saglek Bay is dated at 3.9 billion years, and only two places in the world have older rocks, in the Northwest Territories and Australia.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Nanok gneiss",
                "text": "Dated at 3.9 Ga and found in Saglek Bay."
              },
              {
                "title": "Ramah Group",
                "text": "Sedimentary rocks of about 1.9 Ga, with ripple marks and cross bedding."
              },
              {
                "title": "Five mountain-building events",
                "text": "At least five over 3.9 billion years: three in the Archean, one in the early Proterozoic and one from the late Jurassic to Tertiary. Younger dykes cut the older rocks."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Tools from the rocks",
                "text": "Chert, soapstone, quartzite, slate, steatite, nephrite, mica, graphite and labradorite are named as rocks and minerals used or found here."
              },
              {
                "title": "Glacier remnants",
                "text": "Over 40 small glaciers in cirque valleys are remnants of the last ice age."
              },
              {
                "title": "Rock climbing",
                "text": "Technical rock-climbing excursions are listed among the park’s activities."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Where visitors can see the oldest rocks, and guided geology trips, are not stated on the pages read."
          },
          {
            "label": "Out of date",
            "text": "Some Parks Canada pages mix old and new content: the visit page still says the Base Camp “will be open to visitors in 2025”, and the safety and bulletins pages date from 2022. Confirm with Parks Canada or the Base Camp before relying on them."
          },
          {
            "label": "Bears",
            "text": "Parks Canada says the chance of meeting a polar bear or a black bear is extremely high. It is safest to travel with an experienced Inuit polar bear guard who is permitted to carry a firearm in the park. Carry approved bear deterrents (crackers, screamers, air horns), and a lightweight alarmed electric fence around your campsite at night is recommended. It gives no distances in metres."
          },
          {
            "label": "Emergency",
            "text": "Carry a satellite phone (Iridium is the most reliable; SPOT or inReach are also recommended). Parks Canada Emergency Dispatch is 24 hours at 1-877-852-3100 or 1-780-852-3100, and the first number may not work with satellite phones. The RCMP in Nain is 1-709-922-2862."
          },
          {
            "label": "Getting there",
            "text": "Access is only by boat, charter plane or helicopter during the summer. PAL Airlines flies to Goose Bay daily from St. John’s, Gander and Deer Lake, and on selected days from Montréal and Halifax. Air or boat charters run from Nain in summer, and aircraft charters from Goose Bay and Kuujjuaq. Boat charters with Inuit guides may be arranged through the Nunatsiavut Government, 1-709-922-2942."
          },
          {
            "label": "Fees",
            "text": "No park fees, registration or orientation requirements are stated on the pages read. Base Camp package prices are not stated either."
          },
          {
            "label": "Contact",
            "text": "709-922-1290 (English), 709-458-2417 (French), toll free 1-888-922-1290, PO Box 471, Nain NL A0P 1L0. Email infopntorngats-torngatsnpinfo@pc.gc.ca (the visit page lists torngats.info@pc.gc.ca). Office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: nature and science",
          "url": "https://parks.canada.ca/pn-np/nl/torngats/nature"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Inuit Travel Routes',
      icon: '🪶',
      tag: 'Culture',
      tagLevel: 'purple',
      meta: 'Traditional routes marked by inuksuit · Multi-day treks along ancient paths · Inuit guides · Grave sites and a Moravian mission',
      details: {
        "lead": "Parks Canada says the park has unmarked hiking routes and traditional Inuit travel routes marked by inuksuit, with no roads, trails or signs. Multi-day backpacking excursions follow ancient paths marked by inukshuks.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Inuit guides",
                "text": "Day or multi-day cultural and natural excursions with Inuit guides, which Parks Canada says follow the migratory paths of whale, polar bear and caribou."
              },
              {
                "title": "Places to see",
                "text": "Inuit grave sites, spiritual places and a Moravian mission by boat, and tea at the Old Village in Ramah."
              },
              {
                "title": "Homeland",
                "text": "The park is the traditional homeland of the Inuit of Labrador and Nunavik, and Inuit have thrived here for centuries."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Guided or not",
                "text": "Parks Canada lists guided and unguided day hikes, interpretive walks, overnight camping trips and multi-day backpacking treks."
              },
              {
                "title": "Nunatsiavut contact",
                "text": "For boat charters with Inuit guides, call the Nunatsiavut Government at 1-709-922-2942."
              },
              {
                "title": "Subpages",
                "text": "Parks Canada has “The Inuit Story” and “Walk in the Footsteps of Inuit Ancestors” pages, which were not read."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Named routes, distances, durations, difficulty, the meaning of “Torngat”, and the park’s establishment date and co-management bodies are not stated on the pages read. The earlier text’s “place of spirits” meaning came from Wikipedia."
          },
          {
            "label": "Out of date",
            "text": "Some Parks Canada pages mix old and new content: the visit page still says the Base Camp “will be open to visitors in 2025”, and the safety and bulletins pages date from 2022. Confirm with Parks Canada or the Base Camp before relying on them."
          },
          {
            "label": "Bears",
            "text": "Parks Canada says the chance of meeting a polar bear or a black bear is extremely high. It is safest to travel with an experienced Inuit polar bear guard who is permitted to carry a firearm in the park. Carry approved bear deterrents (crackers, screamers, air horns), and a lightweight alarmed electric fence around your campsite at night is recommended. It gives no distances in metres."
          },
          {
            "label": "Emergency",
            "text": "Carry a satellite phone (Iridium is the most reliable; SPOT or inReach are also recommended). Parks Canada Emergency Dispatch is 24 hours at 1-877-852-3100 or 1-780-852-3100, and the first number may not work with satellite phones. The RCMP in Nain is 1-709-922-2862."
          },
          {
            "label": "Getting there",
            "text": "Access is only by boat, charter plane or helicopter during the summer. PAL Airlines flies to Goose Bay daily from St. John’s, Gander and Deer Lake, and on selected days from Montréal and Halifax. Air or boat charters run from Nain in summer, and aircraft charters from Goose Bay and Kuujjuaq. Boat charters with Inuit guides may be arranged through the Nunatsiavut Government, 1-709-922-2942."
          },
          {
            "label": "Fees",
            "text": "No park fees, registration or orientation requirements are stated on the pages read. Base Camp package prices are not stated either."
          },
          {
            "label": "Contact",
            "text": "709-922-1290 (English), 709-458-2417 (French), toll free 1-888-922-1290, PO Box 471, Nain NL A0P 1L0. Email infopntorngats-torngatsnpinfo@pc.gc.ca (the visit page lists torngats.info@pc.gc.ca). Office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: activities and experiences",
          "url": "https://parks.canada.ca/pn-np/nl/torngats/activ"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Icebergs & Polar Bears',
      icon: '🐻‍❄️',
      iconSrc: '/icons/attractions/iceberg-thin.svg',
      tag: 'Wildlife',
      tagLevel: 'safe',
      meta: 'Polar and black bears · Icebergs all summer · Safest with an Inuit polar bear guard · Bear fences and deterrents',
      details: {
        "lead": "Parks Canada says the chance of meeting a polar bear or a black bear is extremely high in the Torngat Mountains. Icebergs dot the ocean all summer, and pack ice may persist along the coast well into July.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Polar bears",
                "text": "They hunt ringed seals along the ice edge in winter."
              },
              {
                "title": "Black bears",
                "text": "Barren-ground black bears emerge from dens after a six-month hibernation and graze on berries in late summer."
              },
              {
                "title": "Caribou and wolves",
                "text": "Torngat Mountain caribou return to calve on the upper mountain barrens, wolves follow them, and George River caribou may wander in after calving in June."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Inuit polar bear guard",
                "text": "It is safest to travel with an experienced Inuit guard permitted to carry a firearm in the park."
              },
              {
                "title": "Deterrents",
                "text": "Carry approved bear deterrents, such as crackers, screamers and air horns."
              },
              {
                "title": "Electric fence",
                "text": "A lightweight alarmed electric fence is recommended for your campsite at night."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The earlier text said bears are “viewed only with experienced guards”. Parks Canada says it is safest to travel with a guard, and does not say that viewing is limited to guards."
          },
          {
            "label": "Not found",
            "text": "Polar bear and caribou numbers, safe distances in metres, and the bear-guard booking process are not stated on the pages read."
          },
          {
            "label": "Out of date",
            "text": "Some Parks Canada pages mix old and new content: the visit page still says the Base Camp “will be open to visitors in 2025”, and the safety and bulletins pages date from 2022. Confirm with Parks Canada or the Base Camp before relying on them."
          },
          {
            "label": "Emergency",
            "text": "Carry a satellite phone (Iridium is the most reliable; SPOT or inReach are also recommended). Parks Canada Emergency Dispatch is 24 hours at 1-877-852-3100 or 1-780-852-3100, and the first number may not work with satellite phones. The RCMP in Nain is 1-709-922-2862."
          },
          {
            "label": "Getting there",
            "text": "Access is only by boat, charter plane or helicopter during the summer. PAL Airlines flies to Goose Bay daily from St. John’s, Gander and Deer Lake, and on selected days from Montréal and Halifax. Air or boat charters run from Nain in summer, and aircraft charters from Goose Bay and Kuujjuaq. Boat charters with Inuit guides may be arranged through the Nunatsiavut Government, 1-709-922-2942."
          },
          {
            "label": "Fees",
            "text": "No park fees, registration or orientation requirements are stated on the pages read. Base Camp package prices are not stated either."
          },
          {
            "label": "Contact",
            "text": "709-922-1290 (English), 709-458-2417 (French), toll free 1-888-922-1290, PO Box 471, Nain NL A0P 1L0. Email infopntorngats-torngatsnpinfo@pc.gc.ca (the visit page lists torngats.info@pc.gc.ca). Office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: safety and guidelines",
          "url": "https://parks.canada.ca/pn-np/nl/torngats/securite-safety"
        },
        "checked": "December 2026"
      },
    },
  ],

  wildlifeWarning:
    'Polar bears are common along the coast and can appear anywhere. Outside the fenced base camp, travel with trained Inuit bear guards — Parks Canada strongly recommends them for all backcountry travel. Black bears and wolves also live here.',
  wildlife: [
    { name: 'Polar Bear', level: 'danger', chance: '★★★☆☆ Coast' },
    { name: 'Caribou', level: 'safe', chance: '★★☆☆☆ Declining' },
    { name: 'Black Bear', level: 'danger', chance: '★★☆☆☆ Valleys' },
    { name: 'Arctic Fox', level: 'safe', chance: '★★☆☆☆ Tundra' },
    { name: 'Golden Eagle', level: 'safe', chance: '★☆☆☆☆ Mountains' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'Mid-July — August',
      level: 'safe',
      text: 'The visitor season in 2026 ran from mid-July to late August — the only time the base camp is open.',
      rating: 5,
      note: 'Visitor season',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September — October',
      level: 'danger',
      text: 'The base camp closes and winter comes quickly.',
      rating: 1,
      note: 'Closed',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'November — April',
      level: 'caution',
      text: 'Long Arctic winter. The park can be reached by snowmobile, but only experienced, well-prepared parties should travel in this season.',
      rating: 1,
      note: 'Experts only',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'May — June',
      level: 'olive',
      text: 'Ice and snow linger. Time to plan your trip and book flights or cruises.',
      rating: 1,
      note: 'Planning time',
    },
  ],

  trailsNote: {
    title: 'Unmarked Routes, Inuit Bear Guards',
    text: 'Parks Canada says there are no roads, trails or signs in the Torngats. It does not rank experiences by popularity, so this list starts with its three named backcountry routes, then the guided day trips from Base Camp. The chance of meeting a polar or black bear is extremely high, so travel with an Inuit bear guard and register before you enter.',
  },

  trailsUrl: 'https://parks.canada.ca/pn-np/nl/torngats',
  trailsLinkLabel: 'Plan Your Trip On Parks Canada',
  trailsTag: 'Ways To Visit',
  trailsTitle: { lead: 'How To', highlight: 'Explore The Torngats' },
  trails: [
    {
      "name": "Nakvak Brook Trek",
      "status": {
        "label": "Season over",
        "level": "caution",
        "until": "2027-07-15"
      },
      "length": "68 km",
      "time": "5–6 days",
      "area": "Saglek Fiord",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "Parks Canada rates this a moderate multi-day hike of about 68 km (42 miles), allowing 5 to 6 days, with 335 m (1,000 ft) of elevation gain. It starts at the mouth of Nakvak Brook in Saglek Fiord.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Brook valley",
                "text": "The route follows Nakvak Brook up from the fiord, through dense alder, willow and birch."
              },
              {
                "title": "Birds",
                "text": "Parks Canada mentions golden eagle or rough-legged hawk nests, a peregrine falcon nest and short-eared owls, a species at risk."
              },
              {
                "title": "Caribou and bears",
                "text": "Caribou and black bears are noted along the route."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "River crossing",
                "text": "The crossing at about KM 26 or 27 is described as challenging, and upstream the brook is fast-flowing and steep."
              },
              {
                "title": "Early summer",
                "text": "Snow bridges may still be present in early summer."
              },
              {
                "title": "Ways in",
                "text": "Boat from Nain (about 3 days), boat from Base Camp (3 hours), or helicopter from Base Camp (15 minutes) or from Nain or Kuujjuaq (about 1.5 hours)."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "Parks Canada says Base Camp operates from mid July until early September, and the 2026 season ran mid July to late August. No 2027 dates are stated, so the badge date of July 15, 2027 is an estimate."
          },
          {
            "label": "Border",
            "text": "An alternate drop-off is in the Mount Haywood area of Parc national Kuururjuaq. Beyond the border you must register with Nunavik Parks beforehand, 1-819-964-2961 ext. 2411."
          },
          {
            "label": "Source",
            "text": "The route is based on a July 2010 trip log. The page was modified November 17, 2025. Base Camp contact for this route: Nunatsiavut Group of Companies 1-855-TORNGAT ext. 26."
          },
          {
            "label": "Bears",
            "text": "Parks Canada says the chance of meeting a polar bear or a black bear is extremely high, and it is safest to travel with an experienced Inuit polar bear guard. Visitors may not carry firearms in the park. Carry approved deterrents (crackers, screamers, air horns). Distances in metres are not given."
          },
          {
            "label": "Registration",
            "text": "All visitors must register before entering and de-register on leaving, through the Nain park office. The directions page adds that every visitor must attend a briefing and orientation before entering. You give group members, emergency contacts, which operator you are with, your experience with polar and black bears, and a safety plan with itinerary and communications."
          },
          {
            "label": "Emergency",
            "text": "Carry a satellite phone (Iridium is the most reliable). Parks Canada Emergency Dispatch is 24 hours at 1-877-852-3100 or 1-780-852-3100, and the RCMP in Nain is 1-709-922-2862."
          },
          {
            "label": "Out of date",
            "text": "The visit page still says the Base Camp “will be open to visitors in 2025”, the safety and experiences pages date from 2022, and the route pages describe trips from 2010 and 2011. Confirm current conditions with Parks Canada before going."
          },
          {
            "label": "Getting there",
            "text": "Base Camp packages include air travel from Goose Bay to Saglek (via Nain), tent accommodation and guided excursions. PAL Airlines serves Goose Bay daily from St. John’s, Gander and Deer Lake. Boat charters with guides may be arranged, and personal boats are allowed. The visit page lists aircraft charters from Nain, Goose Bay and Kuujjuaq, but the directions page says fixed-wing aircraft and helicopters are permitted only under special circumstances. Nunatsiavut Government 1-709-922-2942."
          },
          {
            "label": "Fees",
            "text": "Park fees, permit prices and Base Camp package prices are not stated on the pages read."
          },
          {
            "label": "Contact",
            "text": "Park office in Nain 1-709-922-1290, toll free 1-888-922-1290, PO Box 471, Nain NL A0P 1L0, infopntorngats-torngatsnpinfo@pc.gc.ca (the visit page also lists torngats.info@pc.gc.ca). Office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: Nakvak Brook Trek",
          "url": "https://parks.canada.ca/pn-np/nl/torngats/activ/randonee-hiking1/nakvak"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Bears Gut To Branagin Island Valley",
      "status": {
        "label": "Season over",
        "level": "caution",
        "until": "2027-07-15"
      },
      "length": "40 km",
      "time": "3–5 days",
      "area": "Bears Gut",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "Parks Canada calls this a moderate multi-day hike of about 40 km (25 miles), allowing 3 to 5 days. It starts at Bears Gut and finishes with a pickup at the mouth of Branagin Island Valley.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Boat or helicopter in",
                "text": "Bears Gut is 1.5 to 2 hours from Base Camp by boat, or 15 minutes by helicopter."
              },
              {
                "title": "Polar bears at the start",
                "text": "Polar bears are often encountered at Bears Gut. Black bears and caribou are also mentioned."
              },
              {
                "title": "Rough terrain",
                "text": "Scree slopes and boulder fields in Section 2, and Section 3 is called the most technical and dangerous section."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Hire a guard",
                "text": "Parks Canada strongly encourages hiring an Inuit bear guard for this route."
              },
              {
                "title": "Arrange the pickup",
                "text": "The finish is a pickup at the mouth of Branagin Island Valley, so book it with the boat or helicopter operator in advance."
              },
              {
                "title": "Carry maps",
                "text": "You must carry your own map, compass and GPS. Parks Canada recommends 1:50,000 NTS maps."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "Parks Canada says Base Camp operates from mid July until early September, and the 2026 season ran mid July to late August. No 2027 dates are stated, so the badge date of July 15, 2027 is an estimate."
          },
          {
            "label": "Conflict",
            "text": "The page gives an elevation gain of 1,225 m (4,000 ft) but a maximum elevation of 700 m (2,300 ft), which cannot both be right. Check with Parks Canada before planning."
          },
          {
            "label": "Source",
            "text": "The route is based on an August 2011 Parks Canada trip. The page was modified May 3, 2024."
          },
          {
            "label": "Bears",
            "text": "Parks Canada says the chance of meeting a polar bear or a black bear is extremely high, and it is safest to travel with an experienced Inuit polar bear guard. Visitors may not carry firearms in the park. Carry approved deterrents (crackers, screamers, air horns). Distances in metres are not given."
          },
          {
            "label": "Registration",
            "text": "All visitors must register before entering and de-register on leaving, through the Nain park office. The directions page adds that every visitor must attend a briefing and orientation before entering. You give group members, emergency contacts, which operator you are with, your experience with polar and black bears, and a safety plan with itinerary and communications."
          },
          {
            "label": "Emergency",
            "text": "Carry a satellite phone (Iridium is the most reliable). Parks Canada Emergency Dispatch is 24 hours at 1-877-852-3100 or 1-780-852-3100, and the RCMP in Nain is 1-709-922-2862."
          },
          {
            "label": "Out of date",
            "text": "The visit page still says the Base Camp “will be open to visitors in 2025”, the safety and experiences pages date from 2022, and the route pages describe trips from 2010 and 2011. Confirm current conditions with Parks Canada before going."
          },
          {
            "label": "Getting there",
            "text": "Base Camp packages include air travel from Goose Bay to Saglek (via Nain), tent accommodation and guided excursions. PAL Airlines serves Goose Bay daily from St. John’s, Gander and Deer Lake. Boat charters with guides may be arranged, and personal boats are allowed. The visit page lists aircraft charters from Nain, Goose Bay and Kuujjuaq, but the directions page says fixed-wing aircraft and helicopters are permitted only under special circumstances. Nunatsiavut Government 1-709-922-2942."
          },
          {
            "label": "Fees",
            "text": "Park fees, permit prices and Base Camp package prices are not stated on the pages read."
          },
          {
            "label": "Contact",
            "text": "Park office in Nain 1-709-922-1290, toll free 1-888-922-1290, PO Box 471, Nain NL A0P 1L0, infopntorngats-torngatsnpinfo@pc.gc.ca (the visit page also lists torngats.info@pc.gc.ca). Office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: Bears Gut route",
          "url": "https://parks.canada.ca/pn-np/nl/torngats/activ/randonee-hiking1/bears"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Koroc River – Palmer River Loop",
      "status": {
        "label": "Season over",
        "level": "caution",
        "until": "2027-07-15"
      },
      "length": "90 km",
      "time": "7–8 days",
      "area": "Koroc River valley",
      "difficulty": "Challenging",
      "level": "danger",
      "details": {
        "lead": "The longest named route: Parks Canada describes a challenging trek of about 90 km (56 miles), allowing 7 to 8 days, with about 1,050 m (3,500 ft) of elevation gain and a high point of 1,128 m (3,700 ft).",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Loop from an airstrip",
                "text": "It starts and ends at a gravel airstrip in the Koroc River valley, Quebec, with an alternate start at Tallek Arm on Nachvak Fjord."
              },
              {
                "title": "Wildlife",
                "text": "Parks Canada notes an abundance of wolf, black bear and caribou, and the odd peregrine falcon."
              },
              {
                "title": "Two parks",
                "text": "The route crosses into Parc national Kuururjuaq, so both parks apply."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Stream crossings",
                "text": "Be particularly wary about stream crossings during spring runoff."
              },
              {
                "title": "Fly in",
                "text": "Helicopter or Twin Otter from Base Camp takes about 45 minutes, or about 1.5 hours from Kuujjuaq."
              },
              {
                "title": "Terrain",
                "text": "Willows and shrubs cover much of the valley."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "Parks Canada says Base Camp operates from mid July until early September, and the 2026 season ran mid July to late August. No 2027 dates are stated, so the badge date of July 15, 2027 is an estimate."
          },
          {
            "label": "Registration",
            "text": "Register with both Torngat Mountains National Park and Parc national Kuururjuaq before the visit. Kuururjuaq: 1-819-337-5454, info@nunavikparks.ca."
          },
          {
            "label": "Page error",
            "text": "The Route Summary on this page is headed “Nakvak Brook Trek”, which looks like a copy error. The figures above come from the page text as read and could not be cross-checked."
          },
          {
            "label": "Source",
            "text": "The page was modified May 3, 2024. Base Camp contact for this route: Nunatsiavut Group of Companies 1-855-TORNGAT ext. 26, basecamp@ngc-ng.ca."
          },
          {
            "label": "Bears",
            "text": "Parks Canada says the chance of meeting a polar bear or a black bear is extremely high, and it is safest to travel with an experienced Inuit polar bear guard. Visitors may not carry firearms in the park. Carry approved deterrents (crackers, screamers, air horns). Distances in metres are not given."
          },
          {
            "label": "Emergency",
            "text": "Carry a satellite phone (Iridium is the most reliable). Parks Canada Emergency Dispatch is 24 hours at 1-877-852-3100 or 1-780-852-3100, and the RCMP in Nain is 1-709-922-2862."
          },
          {
            "label": "Out of date",
            "text": "The visit page still says the Base Camp “will be open to visitors in 2025”, the safety and experiences pages date from 2022, and the route pages describe trips from 2010 and 2011. Confirm current conditions with Parks Canada before going."
          },
          {
            "label": "Getting there",
            "text": "Base Camp packages include air travel from Goose Bay to Saglek (via Nain), tent accommodation and guided excursions. PAL Airlines serves Goose Bay daily from St. John’s, Gander and Deer Lake. Boat charters with guides may be arranged, and personal boats are allowed. The visit page lists aircraft charters from Nain, Goose Bay and Kuujjuaq, but the directions page says fixed-wing aircraft and helicopters are permitted only under special circumstances. Nunatsiavut Government 1-709-922-2942."
          },
          {
            "label": "Fees",
            "text": "Park fees, permit prices and Base Camp package prices are not stated on the pages read."
          },
          {
            "label": "Contact",
            "text": "Park office in Nain 1-709-922-1290, toll free 1-888-922-1290, PO Box 471, Nain NL A0P 1L0, infopntorngats-torngatsnpinfo@pc.gc.ca (the visit page also lists torngats.info@pc.gc.ca). Office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: Koroc – Palmer loop",
          "url": "https://parks.canada.ca/pn-np/nl/torngats/activ/randonee-hiking1/koroc"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Bears And Bergs By Boat",
      "status": {
        "label": "Season over",
        "level": "caution",
        "until": "2027-07-15"
      },
      "length": "Half day",
      "time": "Zodiac",
      "area": "From Base Camp",
      "difficulty": "Guided",
      "level": "blue",
      "details": {
        "lead": "A half-day zodiac tour with Parks Canada staff and an Inuit bear guard. Parks Canada says to expect polar bears, seabirds, seals, whales and icebergs.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Icebergs",
                "text": "Icebergs dot the ocean all summer, and pack ice may persist along the coast well into July."
              },
              {
                "title": "Wildlife from the water",
                "text": "Polar bears, seabirds, seals and whales are the sights Parks Canada lists."
              },
              {
                "title": "Guided",
                "text": "Parks Canada staff and an Inuit bear guard go with the group."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Dress for the sea",
                "text": "Near sea level it can often be 10 °C cooler than inland valleys."
              },
              {
                "title": "Book with the camp",
                "text": "The experience runs from Torngat Mountains Base Camp, so book through the camp."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "Parks Canada says Base Camp operates from mid July until early September, and the 2026 season ran mid July to late August. No 2027 dates are stated, so the badge date of July 15, 2027 is an estimate."
          },
          {
            "label": "Not found",
            "text": "Departure times, group size, price and the exact route are not stated. The experiences page was modified November 17, 2025, and the “land-terre” page where this trip is described dates from November 19, 2022."
          },
          {
            "label": "Base Camp contact",
            "text": "The visit and hiking pages give Air Borealis, thetorngats@airborealis.ca or 1-709-635-4336. Two route pages give the Nunatsiavut Group of Companies instead, 1-855-TORNGAT (867-6428) ext. 26, basecamp@ngc-ng.ca. The pages disagree, so confirm which one is current."
          },
          {
            "label": "Bears",
            "text": "Parks Canada says the chance of meeting a polar bear or a black bear is extremely high, and it is safest to travel with an experienced Inuit polar bear guard. Visitors may not carry firearms in the park. Carry approved deterrents (crackers, screamers, air horns). Distances in metres are not given."
          },
          {
            "label": "Emergency",
            "text": "Carry a satellite phone (Iridium is the most reliable). Parks Canada Emergency Dispatch is 24 hours at 1-877-852-3100 or 1-780-852-3100, and the RCMP in Nain is 1-709-922-2862."
          },
          {
            "label": "Out of date",
            "text": "The visit page still says the Base Camp “will be open to visitors in 2025”, the safety and experiences pages date from 2022, and the route pages describe trips from 2010 and 2011. Confirm current conditions with Parks Canada before going."
          },
          {
            "label": "Getting there",
            "text": "Base Camp packages include air travel from Goose Bay to Saglek (via Nain), tent accommodation and guided excursions. PAL Airlines serves Goose Bay daily from St. John’s, Gander and Deer Lake. Boat charters with guides may be arranged, and personal boats are allowed. The visit page lists aircraft charters from Nain, Goose Bay and Kuujjuaq, but the directions page says fixed-wing aircraft and helicopters are permitted only under special circumstances. Nunatsiavut Government 1-709-922-2942."
          },
          {
            "label": "Fees",
            "text": "Park fees, permit prices and Base Camp package prices are not stated on the pages read."
          },
          {
            "label": "Contact",
            "text": "Park office in Nain 1-709-922-1290, toll free 1-888-922-1290, PO Box 471, Nain NL A0P 1L0, infopntorngats-torngatsnpinfo@pc.gc.ca (the visit page also lists torngats.info@pc.gc.ca). Office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: Perspectives of the Land",
          "url": "https://parks.canada.ca/pn-np/nl/torngats/activ/experiences/land-terre"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Oldest Rocks By Zodiac",
      "status": {
        "label": "Season over",
        "level": "caution",
        "until": "2027-07-15"
      },
      "length": "Half day",
      "time": "Zodiac",
      "area": "From Base Camp",
      "difficulty": "Guided",
      "level": "blue",
      "details": {
        "lead": "A half-day zodiac excursion to walk on ancient pieces of the Earth’s mantle. Parks Canada says some areas have been recorded as over 3.9 billion years old, and the trip includes an Arctic char shore lunch.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "3.9 billion years",
                "text": "The Nanok gneiss in Saglek Bay is dated at 3.9 billion years, and only two other places in the world have older rocks."
              },
              {
                "title": "Shore lunch",
                "text": "The excursion includes Arctic char on the shore."
              },
              {
                "title": "Mantle rock",
                "text": "Visitors walk on pieces of the Earth’s mantle."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Rock hounds",
                "text": "Parks Canada’s nature page names chert, soapstone, quartzite, slate, steatite, nephrite, mica, graphite and labradorite as rocks and minerals used or found here."
              },
              {
                "title": "Combine trips",
                "text": "It pairs well with a boat day, since both run from Base Camp."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "Parks Canada says Base Camp operates from mid July until early September, and the 2026 season ran mid July to late August. No 2027 dates are stated, so the badge date of July 15, 2027 is an estimate."
          },
          {
            "label": "Not found",
            "text": "The exact site, length of the boat ride, price and group size are not stated."
          },
          {
            "label": "Base Camp contact",
            "text": "The visit and hiking pages give Air Borealis, thetorngats@airborealis.ca or 1-709-635-4336. Two route pages give the Nunatsiavut Group of Companies instead, 1-855-TORNGAT (867-6428) ext. 26, basecamp@ngc-ng.ca. The pages disagree, so confirm which one is current."
          },
          {
            "label": "Bears",
            "text": "Parks Canada says the chance of meeting a polar bear or a black bear is extremely high, and it is safest to travel with an experienced Inuit polar bear guard. Visitors may not carry firearms in the park. Carry approved deterrents (crackers, screamers, air horns). Distances in metres are not given."
          },
          {
            "label": "Emergency",
            "text": "Carry a satellite phone (Iridium is the most reliable). Parks Canada Emergency Dispatch is 24 hours at 1-877-852-3100 or 1-780-852-3100, and the RCMP in Nain is 1-709-922-2862."
          },
          {
            "label": "Out of date",
            "text": "The visit page still says the Base Camp “will be open to visitors in 2025”, the safety and experiences pages date from 2022, and the route pages describe trips from 2010 and 2011. Confirm current conditions with Parks Canada before going."
          },
          {
            "label": "Getting there",
            "text": "Base Camp packages include air travel from Goose Bay to Saglek (via Nain), tent accommodation and guided excursions. PAL Airlines serves Goose Bay daily from St. John’s, Gander and Deer Lake. Boat charters with guides may be arranged, and personal boats are allowed. The visit page lists aircraft charters from Nain, Goose Bay and Kuujjuaq, but the directions page says fixed-wing aircraft and helicopters are permitted only under special circumstances. Nunatsiavut Government 1-709-922-2942."
          },
          {
            "label": "Fees",
            "text": "Park fees, permit prices and Base Camp package prices are not stated on the pages read."
          },
          {
            "label": "Contact",
            "text": "Park office in Nain 1-709-922-1290, toll free 1-888-922-1290, PO Box 471, Nain NL A0P 1L0, infopntorngats-torngatsnpinfo@pc.gc.ca (the visit page also lists torngats.info@pc.gc.ca). Office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: Perspectives of the Land",
          "url": "https://parks.canada.ca/pn-np/nl/torngats/activ/experiences/land-terre"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "“Micro” Torngats Plants Hike",
      "status": {
        "label": "Season over",
        "level": "caution",
        "until": "2027-07-15"
      },
      "length": "Half day",
      "time": "Moderate",
      "area": "Near Base Camp",
      "difficulty": "Guided",
      "level": "blue",
      "details": {
        "lead": "Parks Canada lists a half-day moderate hike near the Torngat Mountains Base Camp, focused on small plants and insects. It runs rain or shine and is offered in English and Inuttitut.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Plants and insects",
                "text": "The hike looks at the tiny life of the tundra rather than the big peaks."
              },
              {
                "title": "Two languages",
                "text": "The experience is offered in English and Inuttitut."
              },
              {
                "title": "Close to camp",
                "text": "It stays near Base Camp, unlike the boat trips."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Rain or shine",
                "text": "The hike goes ahead in any weather, so pack rain layers."
              },
              {
                "title": "Bear guard",
                "text": "Parks Canada says day hikes are ideally done in the company of an Inuit bear guard."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "Parks Canada says Base Camp operates from mid July until early September, and the 2026 season ran mid July to late August. No 2027 dates are stated, so the badge date of July 15, 2027 is an estimate."
          },
          {
            "label": "Not found",
            "text": "Distance, price, group size and start times are not stated on the page read."
          },
          {
            "label": "Base Camp contact",
            "text": "The visit and hiking pages give Air Borealis, thetorngats@airborealis.ca or 1-709-635-4336. Two route pages give the Nunatsiavut Group of Companies instead, 1-855-TORNGAT (867-6428) ext. 26, basecamp@ngc-ng.ca. The pages disagree, so confirm which one is current."
          },
          {
            "label": "Bears",
            "text": "Parks Canada says the chance of meeting a polar bear or a black bear is extremely high, and it is safest to travel with an experienced Inuit polar bear guard. Visitors may not carry firearms in the park. Carry approved deterrents (crackers, screamers, air horns). Distances in metres are not given."
          },
          {
            "label": "Emergency",
            "text": "Carry a satellite phone (Iridium is the most reliable). Parks Canada Emergency Dispatch is 24 hours at 1-877-852-3100 or 1-780-852-3100, and the RCMP in Nain is 1-709-922-2862."
          },
          {
            "label": "Out of date",
            "text": "The visit page still says the Base Camp “will be open to visitors in 2025”, the safety and experiences pages date from 2022, and the route pages describe trips from 2010 and 2011. Confirm current conditions with Parks Canada before going."
          },
          {
            "label": "Getting there",
            "text": "Base Camp packages include air travel from Goose Bay to Saglek (via Nain), tent accommodation and guided excursions. PAL Airlines serves Goose Bay daily from St. John’s, Gander and Deer Lake. Boat charters with guides may be arranged, and personal boats are allowed. The visit page lists aircraft charters from Nain, Goose Bay and Kuujjuaq, but the directions page says fixed-wing aircraft and helicopters are permitted only under special circumstances. Nunatsiavut Government 1-709-922-2942."
          },
          {
            "label": "Fees",
            "text": "Park fees, permit prices and Base Camp package prices are not stated on the pages read."
          },
          {
            "label": "Contact",
            "text": "Park office in Nain 1-709-922-1290, toll free 1-888-922-1290, PO Box 471, Nain NL A0P 1L0, infopntorngats-torngatsnpinfo@pc.gc.ca (the visit page also lists torngats.info@pc.gc.ca). Office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: Perspectives of the Land",
          "url": "https://parks.canada.ca/pn-np/nl/torngats/activ/experiences/land-terre"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Inuit Heritage Day Trips",
      "status": {
        "label": "Season over",
        "level": "caution",
        "until": "2027-07-15"
      },
      "length": "Full day",
      "time": "By boat",
      "area": "Sallikuluk · Silluak · Ramah",
      "difficulty": "Guided",
      "level": "blue",
      "details": {
        "lead": "Parks Canada lists three Inuit Story excursions from Base Camp: the Spirits of Sallikuluk (Rose Island), a picnic, hike and swim at Silluak (North Arm), and tea at the Old Village in Ramah.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Rose Island",
                "text": "The island is home to over 600 traditional Inuit graves, cairns and burial mounds, on a full-day excursion from Base Camp."
              },
              {
                "title": "Silluak",
                "text": "A full-day boat trip under fiord walls of about 900 m, with Arctic char cooked over an open fire, an easy hike to waterfalls and a swim in a mountain lake."
              },
              {
                "title": "Ramah",
                "text": "Tea by a fire at the Old Village in Ramah, where a Moravian mission stood from 1871 until 1908, with a stroll along the shore and a walk to a waterfall."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Respect the graves",
                "text": "These are Inuit burial sites, so follow your guide’s direction on where to walk."
              },
              {
                "title": "Multi-day alternative",
                "text": "Multi-day backpacking excursions follow ancient paths marked by inuksuit, as described on the “Walk in the Footsteps of Inuit Ancestors” page."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "Parks Canada says Base Camp operates from mid July until early September, and the 2026 season ran mid July to late August. No 2027 dates are stated, so the badge date of July 15, 2027 is an estimate."
          },
          {
            "label": "Not found",
            "text": "Prices, group sizes, which trips run each week and the number of days are not stated. The experiences pages date from November 2022."
          },
          {
            "label": "Base Camp contact",
            "text": "The visit and hiking pages give Air Borealis, thetorngats@airborealis.ca or 1-709-635-4336. Two route pages give the Nunatsiavut Group of Companies instead, 1-855-TORNGAT (867-6428) ext. 26, basecamp@ngc-ng.ca. The pages disagree, so confirm which one is current."
          },
          {
            "label": "Bears",
            "text": "Parks Canada says the chance of meeting a polar bear or a black bear is extremely high, and it is safest to travel with an experienced Inuit polar bear guard. Visitors may not carry firearms in the park. Carry approved deterrents (crackers, screamers, air horns). Distances in metres are not given."
          },
          {
            "label": "Emergency",
            "text": "Carry a satellite phone (Iridium is the most reliable). Parks Canada Emergency Dispatch is 24 hours at 1-877-852-3100 or 1-780-852-3100, and the RCMP in Nain is 1-709-922-2862."
          },
          {
            "label": "Out of date",
            "text": "The visit page still says the Base Camp “will be open to visitors in 2025”, the safety and experiences pages date from 2022, and the route pages describe trips from 2010 and 2011. Confirm current conditions with Parks Canada before going."
          },
          {
            "label": "Getting there",
            "text": "Base Camp packages include air travel from Goose Bay to Saglek (via Nain), tent accommodation and guided excursions. PAL Airlines serves Goose Bay daily from St. John’s, Gander and Deer Lake. Boat charters with guides may be arranged, and personal boats are allowed. The visit page lists aircraft charters from Nain, Goose Bay and Kuujjuaq, but the directions page says fixed-wing aircraft and helicopters are permitted only under special circumstances. Nunatsiavut Government 1-709-922-2942."
          },
          {
            "label": "Fees",
            "text": "Park fees, permit prices and Base Camp package prices are not stated on the pages read."
          },
          {
            "label": "Contact",
            "text": "Park office in Nain 1-709-922-1290, toll free 1-888-922-1290, PO Box 471, Nain NL A0P 1L0, infopntorngats-torngatsnpinfo@pc.gc.ca (the visit page also lists torngats.info@pc.gc.ca). Office hours are not stated on the pages read."
          }
        ],
        "link": {
          "label": "Parks Canada: The Inuit Story",
          "url": "https://parks.canada.ca/pn-np/nl/torngats/activ/experiences/stories-histoires"
        },
        "checked": "December 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '🛩️',
      title: 'Charter Flight',
      text: 'Charter flights are one of the main ways into the park.',
      time: 'Summer only',
    },
    {
      icon: '🚢',
      title: 'Cruise Ship',
      text: 'Expedition cruises along the Labrador coast also stop in the park.',
      time: 'Summer',
    },
    {
      icon: '🏘️',
      title: 'Nain',
      text: 'The nearest community and home of the Parks Canada office.',
      time: 'PO Box 471, Nain',
    },
  ],

  entryPass: {
    title: 'Plan With Parks Canada',
    text: 'Park fees and permits apply. Contact the Nain office about base camp packages, guides, and bear guards.',
    buyText: 'Call 1-888-922-1290 or email the park office.',
    url: 'https://parks.canada.ca/pn-np/nl/torngats',
  },

  stay: [
    {
      icon: '⛺',
      title: 'Base Camp & Research Station',
      text: 'A fenced camp on Saglek Fiord, open in summer — the main place to stay in the park.',
      links: [{ label: 'Parks Canada', url: 'https://parks.canada.ca/pn-np/nl/torngats', level: 'safe' }],
    },
    {
      icon: '🏕️',
      title: 'Backcountry Camping',
      text: 'Wilderness camping on guided trips with bear guards.',
      links: [{ label: 'Parks Canada', url: 'https://parks.canada.ca/pn-np/nl/torngats', level: 'safe' }],
    },
  ],

  practical: [
    {
      icon: '📞',
      title: 'Park Office',
      lines: ['709-922-1290', 'Toll-free: 1-888-922-1290', 'infopntorngats-torngatsnpinfo@pc.gc.ca'],
    },
    {
      icon: '📍',
      title: 'Address',
      text: 'PO Box 471, Nain, NL A0P 1L0',
    },
    {
      icon: '🐻‍❄️',
      iconSrc: '/icons/attractions/ph_paw-print-thin.svg',
      title: 'Bear Guards',
      text: 'Trained Inuit bear guards are strongly recommended for all backcountry travel.',
    },
    {
      icon: '🏔️',
      title: 'Avalanche Conditions',
      text: 'Check avalanche and trail conditions with Parks Canada before hiking.',
    },
    {
      icon: '🌡️',
      title: 'Changing Climate',
      text: 'Summer sea ice is shrinking fast — about 30% per decade.',
    },
    {
      icon: '🪶',
      title: 'Inuit Co-Management',
      text: 'Co-managed with the Nunatsiavut Government, with a role for Nunavik Inuit.',
    },
  ],

  gallery: [],
};

export default TORNGAT_MOUNTAINS;
