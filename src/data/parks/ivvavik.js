// Ivvavik National Park — данные страницы /park/ivvavik
//
// Фото: снимок от пользователя (/yt/parks/ivvavik.jpg) — широкая река в
// долине на закате, внизу посёлок. ВНИМАНИЕ: по виду это скорее долина реки
// Юкон у Доусона, а не Ivvavik (там безлесная арктическая тундра); место не
// подтверждено — сказано пользователю. Галереи нет.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, Ivvavik (главная): «Ivvavik» на инувиалуктун — «место,
//   где рождаются, ясли»; первый нацпарк Канады, созданный по соглашению о
//   земельных претензиях коренного народа — Inuvialuit Final Agreement
//   (1984); охраняет часть мест отёла стада карибу Porcupine; Ivvavik Base
//   Camp — истории и культура хозяев-инувиалуитов; походы по открытой
//   местности; Firth River — река мирового класса для сплава; дроны
//   запрещены, штраф до $25,000; офис: 81 Kingmingya Street, Inuvik NT
//   X0E 0T0; infoinuvik-inuvikinfo@pc.gc.ca; офис открыт 6 мая — 13 сент.
// - Parks Canada, Base Camp / How to get there (через поиск): обязательный
//   инструктаж в Инувике, чартер Twin Otter над дельтой Маккензи и
//   Британскими горами; лагерь Imnairvik (Sheep Creek) — палатки,
//   кухня, ограждение от медведей; хозяин-инувиалуит и сотрудники Parks
//   Canada; поездки 4-5 дней в июне-июле; даты 2026 — не объявлены на
//   момент проверки.
// - Wikipedia: 10,168 км² (на карточке Юкона было 9,750 → исправлено);
//   до 1992 — Northern Yukon National Park; граничит с Vuntut на юге;
//   Британские горы переходят в хребет Брукса на Аляске; Firth River —
//   «одна из старейших рек Канады», начинается у наледей; сплав — конец
//   июня — начало августа; волки, гризли и чёрные медведи, лоси, толстороги
//   Далла (Sheep Creek — самая северная точка их ареала в Канаде), овцебыки,
//   росомахи, кречеты; мальма (Dolly Varden); ~200 км от Инувика, лучше
//   всего чартером; размеченных троп нет; 179 посетителей в 2022-23.
// - НЕ использовано: цены, телефон (на странице не указан), даты 2026.

const IMAGE = '/yt/parks/ivvavik.jpg';

export const IVVAVIK = {
  slug: 'ivvavik',
  name: 'Ivvavik National Park',
  shortName: 'Ivvavik',
  province: 'Yukon',
  tag: 'Arctic Nursery · Est. 1984',
  heroImage: IMAGE,
  heroCaption: 'Ivvavik National Park · YT',
  description:
    'Ivvavik means “a place for giving birth” in Inuvialuktun. In the far north of the Yukon, this roadless Arctic park protects calving grounds of the Porcupine caribou herd, the wild Firth River, and the British Mountains — reached only by charter plane from Inuvik.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1984' },
    { label: 'Area', value: '10,168 km²' },
    { label: 'Rating', value: '4.6 ★' },
    { label: 'Visitors', value: '179 In 2022–23' },
    { label: 'Marked Trails', value: 'None' },
    { label: 'Access', value: 'Charter Plane' },
  ],

  badges: ['Caribou Calving', 'Firth River', 'Inuvialuit Culture'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 1 },
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 1 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 2 },
  ],

  spotlight: {
    tag: 'A Land Claim Park',
    emoji: '🦌',
    title: 'The First Park Born From A Land Claim',
    text: 'In 1984, the Inuvialuit Final Agreement created Ivvavik — the first national park in Canada established through an Indigenous land claim agreement. The park protects part of the calving grounds of the Porcupine caribou herd, which gives it its name. Today Inuvialuit hosts welcome visitors at the park’s base camp and share the stories of this land.',
    stats: [
      { value: '1984', label: 'Inuvialuit Final Agreement', level: 'gold' },
      { value: '10,168 km²', label: 'Of Arctic wilderness', level: 'blue' },
      { value: '179', label: 'Visitors in 2022–23', level: 'danger' },
      { value: '0', label: 'Roads or marked trails', level: 'olive' },
    ],
  },

  attractions: [
    {
      name: 'Imnairvik Base Camp',
      icon: '⛺',
      tag: 'Iconic',
      tagLevel: 'gold',
      meta: 'Seven-day independent trip from Inuvik · Prospector tents inside an electrified bear fence · Inuvialuit cultural host',
      status: {label:'No 2027 dates yet',level:'caution',until:'2027-02-20'},
      details: {
        "lead": "Imnairvik (Sheep Creek Base Camp) is Parks Canada’s Independent Visitor trip: a seven-day stay in a prospector tent inside an electrified bear fence, reached by Twin Otter from Inuvik, with an Inuvialuit cultural host on site.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Camp facilities",
                "text": "Prospector tents with bunk beds or a queen bed, a full kitchen with fridge, freezer, stove and oven, treated drinking water, flushing toilets and a shower, a charging station and bear-safe storage."
              },
              {
                "title": "Cultural host",
                "text": "A host is on site to share Inuvialuit knowledge and context, and Parks Canada staff handle on-site maintenance."
              },
              {
                "title": "Flight in",
                "text": "You board a Twin Otter bush plane in Inuvik. The charter is reserved and its cost is shared by all participants."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Orientation",
                "text": "A mandatory orientation and safety briefing with Parks Canada staff is held at 3:00 p.m. the day before departure."
              },
              {
                "title": "Hike at your own risk",
                "text": "Parks Canada does not guide hikes: visitors leave the bear fence and hike at their own risk. Bear-safe canisters are not required on these trips."
              },
              {
                "title": "Bring your meals",
                "text": "Meals, an itinerary and flights are not included."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Dates",
            "text": "The 2026 trip ran June 20 to 26 and registration opened February 20, 2026, first come, first served, with a waitlist. The page says to stay tuned and email to be notified when next year’s dates are announced, so 2027 dates are not stated. The badge date of February 20, 2027 is an estimate based on this year’s opening."
          },
          {
            "label": "2026 cost",
            "text": "Per person: Parks Canada remote facility use $3,582.25, Northern Backcountry Camping and Excursion Permit $166.50 and accommodation $223.50, a total of $3,972.25 to Parks Canada, plus a flight of about $2,000 that depends on charter cost and participation. 2027 prices are not stated. Parks Canada refunds in full more than 90 days out, 50% from 90 to 14 days, nothing under 14 days."
          },
          {
            "label": "Conflict",
            "text": "The camp page lists the permit at $166.50 for the trip while the fee page gives $37.00 per night, and the two cannot be reconciled. The camp is called Imnairvik on its own page and Ivvavik Base Camp on the home page. This site said “Imnairvik”."
          },
          {
            "label": "Registration",
            "text": "Every visitor must register and de-register in Inuvik and attend a mandatory orientation before entering the park. Parks Canada says charter aircraft from Inuvik, about 200 km east of the park, is presently the most common and practical way in."
          },
          {
            "label": "Drones",
            "text": "Recreational drones are prohibited. Operating one in the park may bring law enforcement action and a fine of up to $25,000."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion or camping permit: $37.00 per person per night or $259.00 annual. Youth 17 and under have free admission, but this permit and backcountry overnight use still carry fees (fee page dated April 2026)."
          },
          {
            "label": "Office season",
            "text": "The Inuvik office is open May 6 to September 13, Monday to Friday, 9 am to 12 noon and 12:30 pm to 4:30 pm (2026 season, so it is closed now and the 2027 dates are not stated)."
          },
          {
            "label": "Contact",
            "text": "Western Arctic Field Unit, 81 Kingmingya Road (the home page says Street), Inuvik NT X0E 0T0, infoinuvik-inuvikinfo@pc.gc.ca. No office phone number is stated."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada Duty Officer, 24 hours a day from May to September: 867-678-0705. Dispatch: 1-877-852-3100. Parks Canada says satellite devices are the only communications that work in the park."
          }
        ],
        "link": {
          "label": "Parks Canada: Imnairvik (Sheep Creek Base Camp)",
          "url": "https://parks.canada.ca/pn-np/yt/ivvavik/activ/camp"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Firth River',
      icon: '🛶',
      tag: 'Whitewater',
      tagLevel: 'blue',
      meta: 'Class IV rapids and canyons · 132 km from Margaret Lake to Nunaluk Spit · One or two weeks',
      details: {
        "lead": "Parks Canada says rafting the Firth River offers challenging Class IV rapids, epic canyons and breathtaking hikes. Trips typically begin at Margaret Lake and end at Nunaluk Spit on the Arctic Ocean coast.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "132 km to the sea",
                "text": "The route runs 132 km from Margaret Lake, 106 km of it entirely in the British Mountains, with a drop of about 460 m."
              },
              {
                "title": "Canyons and hikes",
                "text": "Parks Canada lists epic canyons and hikes along the river."
              },
              {
                "title": "Research trip",
                "text": "Once a year Parks Canada raft with staff and expert guides on a research trip."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Guided",
                "text": "Plan a guided trip with a licensed commercial operator. Parks Canada lists Canadian River Expeditions and Nahanni River Adventures, 1-800-297-6927."
              },
              {
                "title": "Self-guided",
                "text": "For experienced rafters only. Email infoinuvik-inuvikinfo@pc.gc.ca for dates, permits and safety requirements."
              },
              {
                "title": "Length of trip",
                "text": "The river can be run over one or two weeks."
              },
              {
                "title": "Bear country",
                "text": "Store and prepare food at least 50 m from camp, set tents in a line with 5 m between them, and never approach a bear for a closer look. Report an aggressive bear to the Duty Officer."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Solo travel",
            "text": "Parks Canada’s bulletins page lists a “Firth River prohibition on solo travel” dated May 29, 2025, alongside notices on dogs, special fishing restrictions and a ban on wood fires. Their texts were not read, so check them before you plan."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no rafting season dates, no trip costs and no river-level information. This site said late June to early August, which was not confirmed. A 51 MB river guide PDF is linked from the page."
          },
          {
            "label": "Registration",
            "text": "Every visitor must register and de-register in Inuvik and attend a mandatory orientation before entering the park. Parks Canada says charter aircraft from Inuvik, about 200 km east of the park, is presently the most common and practical way in."
          },
          {
            "label": "Drones",
            "text": "Recreational drones are prohibited. Operating one in the park may bring law enforcement action and a fine of up to $25,000."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion or camping permit: $37.00 per person per night or $259.00 annual. Youth 17 and under have free admission, but this permit and backcountry overnight use still carry fees (fee page dated April 2026)."
          },
          {
            "label": "Office season",
            "text": "The Inuvik office is open May 6 to September 13, Monday to Friday, 9 am to 12 noon and 12:30 pm to 4:30 pm (2026 season, so it is closed now and the 2027 dates are not stated)."
          },
          {
            "label": "Contact",
            "text": "Western Arctic Field Unit, 81 Kingmingya Road (the home page says Street), Inuvik NT X0E 0T0, infoinuvik-inuvikinfo@pc.gc.ca. No office phone number is stated."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada Duty Officer, 24 hours a day from May to September: 867-678-0705. Dispatch: 1-877-852-3100. Parks Canada says satellite devices are the only communications that work in the park."
          }
        ],
        "link": {
          "label": "Parks Canada: rafting the Firth River",
          "url": "https://parks.canada.ca/pn-np/yt/ivvavik/activ/rafting"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Porcupine Caribou',
      icon: '🦌',
      tag: 'Wildlife',
      tagLevel: 'safe',
      meta: 'Part of the herd’s calving grounds · Ivvavik means “a place for giving birth, a nursery” · Migration passes in late June',
      details: {
        "lead": "Parks Canada says the park protects a portion of the calving grounds of the Porcupine caribou herd. The herd migrates every year from the forested valleys of north-central Yukon to calving grounds on the Beaufort coast.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "A nursery",
                "text": "In Inuvialuktun, the language of the Inuvialuit, Ivvavik means “a place for giving birth, a nursery”."
              },
              {
                "title": "Migration",
                "text": "Caribou are migrating through the park around the end of June and early July, according to the hiking page."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Keep a distance",
                "text": "Parks Canada says to keep a safe distance from all wildlife and not to approach muskox or moose. It gives no distance in metres."
              },
              {
                "title": "Hiking window",
                "text": "Hiking runs from mid-June to mid-August and can extend into the third week of August."
              },
              {
                "title": "Bear country",
                "text": "Store and prepare food at least 50 m from camp, set tents in a line with 5 m between them, and never approach a bear for a closer look. Report an aggressive bear to the Duty Officer."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no herd size, no calving dates and no viewing spots. Whether caribou will be seen on a given trip is not guaranteed."
          },
          {
            "label": "Registration",
            "text": "Every visitor must register and de-register in Inuvik and attend a mandatory orientation before entering the park. Parks Canada says charter aircraft from Inuvik, about 200 km east of the park, is presently the most common and practical way in."
          },
          {
            "label": "Drones",
            "text": "Recreational drones are prohibited. Operating one in the park may bring law enforcement action and a fine of up to $25,000."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion or camping permit: $37.00 per person per night or $259.00 annual. Youth 17 and under have free admission, but this permit and backcountry overnight use still carry fees (fee page dated April 2026)."
          },
          {
            "label": "Office season",
            "text": "The Inuvik office is open May 6 to September 13, Monday to Friday, 9 am to 12 noon and 12:30 pm to 4:30 pm (2026 season, so it is closed now and the 2027 dates are not stated)."
          },
          {
            "label": "Contact",
            "text": "Western Arctic Field Unit, 81 Kingmingya Road (the home page says Street), Inuvik NT X0E 0T0, infoinuvik-inuvikinfo@pc.gc.ca. No office phone number is stated."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada Duty Officer, 24 hours a day from May to September: 867-678-0705. Dispatch: 1-877-852-3100. Parks Canada says satellite devices are the only communications that work in the park."
          }
        ],
        "link": {
          "label": "Parks Canada: nature",
          "url": "https://parks.canada.ca/pn-np/yt/ivvavik/nature"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'British Mountains',
      icon: '⛰️',
      tag: 'Arctic Peaks',
      tagLevel: 'olive',
      meta: 'About two-thirds of the park · Peaks to 1,680 m · No designated trails or campsites',
      details: {
        "lead": "The British Mountains dominate Ivvavik, accounting for about two-thirds of the park’s area, with ridges and peaks from 860 to 1,680 metres above sea level. Parks Canada calls it an ideal setting for an Arctic hiking experience.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Beringia",
                "text": "The mountains were not glaciated but formed part of a vast ice-free land mass called Beringia."
              },
              {
                "title": "Neighbours",
                "text": "The Alaska Brooks Range lies to the west, the Old Crow Flats to the south and the Barn Range to the east."
              },
              {
                "title": "Ancient rock",
                "text": "The Firth River canyon rocks were deposited between 580 and 380 million years ago."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "No trails",
                "text": "There are no designated trails or designated campsites. You may camp anywhere except at archaeological sites."
              },
              {
                "title": "Season",
                "text": "Hiking runs mid-June to mid-August. Snow and ice arrive by early October and do not melt until late May."
              },
              {
                "title": "Pack out everything",
                "text": "All garbage must be packed out with you."
              },
              {
                "title": "Bear country",
                "text": "Store and prepare food at least 50 m from camp, set tents in a line with 5 m between them, and never approach a bear for a closer look. Report an aggressive bear to the Duty Officer."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no hiking routes, distances or elevation gains. The 94,500 km² figure on the nature page covers Ivvavik, the Arctic National Wildlife Refuge and Vuntut together, not Ivvavik alone."
          },
          {
            "label": "Registration",
            "text": "Every visitor must register and de-register in Inuvik and attend a mandatory orientation before entering the park. Parks Canada says charter aircraft from Inuvik, about 200 km east of the park, is presently the most common and practical way in."
          },
          {
            "label": "Drones",
            "text": "Recreational drones are prohibited. Operating one in the park may bring law enforcement action and a fine of up to $25,000."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion or camping permit: $37.00 per person per night or $259.00 annual. Youth 17 and under have free admission, but this permit and backcountry overnight use still carry fees (fee page dated April 2026)."
          },
          {
            "label": "Office season",
            "text": "The Inuvik office is open May 6 to September 13, Monday to Friday, 9 am to 12 noon and 12:30 pm to 4:30 pm (2026 season, so it is closed now and the 2027 dates are not stated)."
          },
          {
            "label": "Contact",
            "text": "Western Arctic Field Unit, 81 Kingmingya Road (the home page says Street), Inuvik NT X0E 0T0, infoinuvik-inuvikinfo@pc.gc.ca. No office phone number is stated."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada Duty Officer, 24 hours a day from May to September: 867-678-0705. Dispatch: 1-877-852-3100. Parks Canada says satellite devices are the only communications that work in the park."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking",
          "url": "https://parks.canada.ca/pn-np/yt/ivvavik/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Dall Sheep At Sheep Creek',
      icon: '🐏',
      tag: 'Northern Limit',
      tagLevel: 'danger',
      meta: 'Dall’s sheep at the northern limit of their range · British Mountains · Sheep Creek air access point',
      details: {
        "lead": "Parks Canada says Dall’s sheep are at the northern limit of their range in the British Mountains. Sheep Creek is a popular air access point and the site of the base camp.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Northern limit",
                "text": "The British Mountains mark the northern limit of the Dall’s sheep range."
              },
              {
                "title": "Sheep Creek",
                "text": "The hiking page lists Sheep Creek as a popular air access point, and the base camp carries its name."
              },
              {
                "title": "Gold rush history",
                "text": "A placer mine at Sheep Creek operated from 1979 until 1986, after a mini gold rush in the late 1940s."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Keep away",
                "text": "Keep a safe distance from all wildlife and do not approach."
              },
              {
                "title": "Plan a charter",
                "text": "Parks Canada says charter aircraft from Inuvik is presently the most common and practical way into the park."
              },
              {
                "title": "Bear country",
                "text": "Store and prepare food at least 50 m from camp, set tents in a line with 5 m between them, and never approach a bear for a closer look. Report an aggressive bear to the Duty Officer."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "This site said “the northernmost Dall sheep habitat in Canada”. Parks Canada’s wording is “at the northern limit of their range”, and none of its pages tie the sheep specifically to Sheep Creek, so the card was reworded."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no sheep counts, no viewing spots and no distance in metres."
          },
          {
            "label": "Registration",
            "text": "Every visitor must register and de-register in Inuvik and attend a mandatory orientation before entering the park. Parks Canada says charter aircraft from Inuvik, about 200 km east of the park, is presently the most common and practical way in."
          },
          {
            "label": "Drones",
            "text": "Recreational drones are prohibited. Operating one in the park may bring law enforcement action and a fine of up to $25,000."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion or camping permit: $37.00 per person per night or $259.00 annual. Youth 17 and under have free admission, but this permit and backcountry overnight use still carry fees (fee page dated April 2026)."
          },
          {
            "label": "Office season",
            "text": "The Inuvik office is open May 6 to September 13, Monday to Friday, 9 am to 12 noon and 12:30 pm to 4:30 pm (2026 season, so it is closed now and the 2027 dates are not stated)."
          },
          {
            "label": "Contact",
            "text": "Western Arctic Field Unit, 81 Kingmingya Road (the home page says Street), Inuvik NT X0E 0T0, infoinuvik-inuvikinfo@pc.gc.ca. No office phone number is stated."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada Duty Officer, 24 hours a day from May to September: 867-678-0705. Dispatch: 1-877-852-3100. Parks Canada says satellite devices are the only communications that work in the park."
          }
        ],
        "link": {
          "label": "Parks Canada: nature",
          "url": "https://parks.canada.ca/pn-np/yt/ivvavik/nature"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Inuvialuit Stories',
      icon: '🪶',
      tag: 'Culture',
      tagLevel: 'purple',
      meta: 'First national park created through an Indigenous land claim agreement (1984) · Cultural host at the base camp',
      details: {
        "lead": "Ivvavik is the first national park in Canada created as a result of an Indigenous land claim agreement, the Inuvialuit Final Agreement of 1984. Parks Canada says it will respect the vision that “the land will support the people who protect the land”.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Cultural host",
                "text": "At the base camp an Inuvialuit cultural host shares knowledge and context through stories."
              },
              {
                "title": "Inuvialuit (Mackenzie Inuit)",
                "text": "The first records of the Inuvialuit were taken by Alexander Mackenzie in 1789. Hunting, trapping, fishing and whaling continue."
              },
              {
                "title": "Places named",
                "text": "Parks Canada names Qaininqvik (Clarence Lagoon), Nunaluk Spit, Qirqialuq (Ptarmigan Bay), Iqpiqyuuq (Stokes Point) and Niaqulik (Head Point)."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Camp trip",
                "text": "The cultural host is included in the seven-day base camp trip from Inuvik."
              },
              {
                "title": "Leave sites alone",
                "text": "You may camp anywhere except at archaeological sites."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no list of cultural programs beyond the camp host, and no dates for 2027. The culture page was last modified in April 2024, and the Inuvialuit Final Agreement page was not read."
          },
          {
            "label": "Registration",
            "text": "Every visitor must register and de-register in Inuvik and attend a mandatory orientation before entering the park. Parks Canada says charter aircraft from Inuvik, about 200 km east of the park, is presently the most common and practical way in."
          },
          {
            "label": "Drones",
            "text": "Recreational drones are prohibited. Operating one in the park may bring law enforcement action and a fine of up to $25,000."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion or camping permit: $37.00 per person per night or $259.00 annual. Youth 17 and under have free admission, but this permit and backcountry overnight use still carry fees (fee page dated April 2026)."
          },
          {
            "label": "Office season",
            "text": "The Inuvik office is open May 6 to September 13, Monday to Friday, 9 am to 12 noon and 12:30 pm to 4:30 pm (2026 season, so it is closed now and the 2027 dates are not stated)."
          },
          {
            "label": "Contact",
            "text": "Western Arctic Field Unit, 81 Kingmingya Road (the home page says Street), Inuvik NT X0E 0T0, infoinuvik-inuvikinfo@pc.gc.ca. No office phone number is stated."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada Duty Officer, 24 hours a day from May to September: 867-678-0705. Dispatch: 1-877-852-3100. Parks Canada says satellite devices are the only communications that work in the park."
          }
        ],
        "link": {
          "label": "Parks Canada: culture",
          "url": "https://parks.canada.ca/pn-np/yt/ivvavik/culture"
        },
        "checked": "December 2026"
      },
    },
  ],

  wildlifeWarning:
    'Grizzly bears, black bears, and wolves live in Ivvavik. You are far from help: travel in groups, carry bear spray, store food properly, and follow your guide or Parks Canada orientation. Help can take a long time to arrive in the Arctic.',
  wildlife: [
    { name: 'Caribou', level: 'safe', chance: '★★★☆☆ Calving season' },
    { name: 'Grizzly Bear', level: 'danger', chance: '★★☆☆☆ River valleys' },
    { name: 'Dall Sheep', level: 'safe', chance: '★★★☆☆ Sheep Creek' },
    { name: 'Muskox', level: 'safe', chance: '★☆☆☆☆ Rare' },
    { name: 'Gyrfalcon', level: 'safe', chance: '★☆☆☆☆ Cliffs' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'June — August',
      level: 'safe',
      text: 'The only practical season. Base camp trips run in June and July; Firth River rafting from late June to early August. Midnight sun.',
      rating: 5,
      note: 'Visiting season',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September',
      level: 'danger',
      text: 'A very short Arctic autumn. The Parks Canada office in Inuvik closes in mid-September.',
      rating: 1,
      note: 'Season ends',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'October — April',
      level: 'caution',
      text: 'Long Arctic winter. Winter travel is possible only for highly experienced, self-sufficient parties.',
      rating: 1,
      note: 'Experts only',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'May',
      level: 'olive',
      text: 'The Inuvik office reopens in May. Snow and ice still cover much of the park.',
      rating: 2,
      note: 'Planning time',
    },
  ],

  trailsNote: {
    title: 'No Marked Trails — Orientation Required',
    text: 'Ivvavik has no designated trails, and Parks Canada does not rank these trips by popularity, so this list starts with the base camp trip and the Firth River, then the base camp hikes from easy to difficult. Visitors attend a mandatory orientation in Inuvik before flying in, and the park’s hiking season runs mid-June to mid-August. Gordon’s Food Cache (2.8 km, easy) is also listed. Bring everything you need and a satellite device.',
  },

  trailsUrl: 'https://parks.canada.ca/pn-np/yt/ivvavik/activ/camp',
  trailsLinkLabel: 'Base Camp On Parks Canada',
  trailsTag: 'Ways To Visit',
  trailsTitle: { lead: 'How To', highlight: 'Explore Ivvavik' },
  trails: [
    {
      "name": "Base Camp Trip",
      "status": {
        "label": "No 2027 dates yet",
        "level": "caution",
        "until": "2027-02-20"
      },
      "length": "7-day trip",
      "time": "June 20–26 (2026)",
      "area": "Imnairvik (Sheep Creek)",
      "difficulty": "Independent",
      "level": "blue",
      "details": {
        "lead": "Parks Canada’s Independent Visitor trip: seven days at Imnairvik (Sheep Creek Base Camp), reached by Twin Otter from Inuvik. Parks Canada does not guide hikes, and most of the park’s listed day hikes start here.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Seven hikes from camp",
                "text": "Parks Canada lists three easy, two moderate and two difficult round-trip hikes from the base camp."
              },
              {
                "title": "Camp comforts",
                "text": "Prospector tents inside an electrified bear fence, a full kitchen, treated drinking water, flushing toilets and a shower."
              },
              {
                "title": "Cultural host",
                "text": "An Inuvialuit cultural host is on site."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Orientation",
                "text": "A mandatory orientation and safety briefing is held at 3:00 p.m. the day before departure."
              },
              {
                "title": "No dogs",
                "text": "Dogs are prohibited at the base camp."
              },
              {
                "title": "Hike at your own risk",
                "text": "Visitors leave the bear fence and hike at their own risk. Bring your own meals."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "2026 cost",
            "text": "Per person $3,972.25 to Parks Canada plus a flight of about $2,000 that depends on charter cost and participation. 2027 dates and prices are not stated, and the badge date is an estimate based on this year’s February 20 registration opening. This replaces the earlier “4–5 days” wording."
          },
          {
            "label": "Conflict",
            "text": "The camp page lists the permit at $166.50 for the trip while the fee page gives $37.00 per night."
          },
          {
            "label": "Registration",
            "text": "Every visitor must register and de-register in Inuvik and attend a mandatory orientation before entering the park. Charter aircraft from Inuvik, about 200 km east, is presently the most common and practical way in. The restricted-activities bulletin (May 29, 2025) also says a permit is required for all travel, which the hiking and rafting pages do not mention, so confirm with Parks Canada."
          },
          {
            "label": "Drones",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion or camping permit: $37.00 per person per night or $259.00 annual (fee page dated April 2026)."
          },
          {
            "label": "Contact",
            "text": "Western Arctic Field Unit, 81 Kingmingya Road (the home page says Street), Inuvik NT X0E 0T0, infoinuvik-inuvikinfo@pc.gc.ca. No office phone number is stated."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada Duty Officer, 24 hours a day from May to September: 867-678-0705. Dispatch: 1-877-852-3100. Parks Canada says satellite devices are the only communications that work in the park."
          }
        ],
        "link": {
          "label": "Parks Canada: Imnairvik (Sheep Creek Base Camp)",
          "url": "https://parks.canada.ca/pn-np/yt/ivvavik/activ/camp"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Firth River Rafting",
      "length": "132 km",
      "time": "1–2 weeks",
      "area": "Margaret Lake to Nunaluk Spit",
      "difficulty": "Class IV",
      "level": "danger",
      "details": {
        "lead": "Challenging Class IV rapids, epic canyons and breathtaking hikes on the way to the Arctic Ocean. Trips typically begin at Margaret Lake and end at Nunaluk Spit.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "British Mountains",
                "text": "106 km of the route runs entirely in the British Mountains, with a drop of about 460 m."
              },
              {
                "title": "Research trip",
                "text": "Once a year Parks Canada raft with staff and expert guides."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Two boats minimum",
                "text": "A May 29, 2025 order says all parties on the Firth River must travel with at least two watercraft in use. Rescue teams come from southern parks, so help may be delayed."
              },
              {
                "title": "Guided or self-guided",
                "text": "Guided with a licensed operator (Canadian River Expeditions / Nahanni River Adventures, 1-800-297-6927), or self-guided for experienced rafters only."
              },
              {
                "title": "Bear country",
                "text": "Store and prepare food at least 50 m from camp, set tents in a line with 5 m between them, and never approach a bear for a closer look. Report an aggressive bear to the Duty Officer."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Fishing and fires",
            "text": "Dolly Varden daily limit is 1 fish, and 3 fish in total. Some waters are closed to angling. Wood fires are allowed only at Nunaluk Spit, in Parks Canada fire pits or a portable firebox, burning driftwood only."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no season dates, no costs and no river-level information. The earlier “late June to early August” was not confirmed."
          },
          {
            "label": "Registration",
            "text": "Every visitor must register and de-register in Inuvik and attend a mandatory orientation before entering the park. Charter aircraft from Inuvik, about 200 km east, is presently the most common and practical way in. The restricted-activities bulletin (May 29, 2025) also says a permit is required for all travel, which the hiking and rafting pages do not mention, so confirm with Parks Canada."
          },
          {
            "label": "Drones",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion or camping permit: $37.00 per person per night or $259.00 annual (fee page dated April 2026)."
          },
          {
            "label": "Contact",
            "text": "Western Arctic Field Unit, 81 Kingmingya Road (the home page says Street), Inuvik NT X0E 0T0, infoinuvik-inuvikinfo@pc.gc.ca. No office phone number is stated."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada Duty Officer, 24 hours a day from May to September: 867-678-0705. Dispatch: 1-877-852-3100. Parks Canada says satellite devices are the only communications that work in the park."
          }
        ],
        "link": {
          "label": "Parks Canada: rafting the Firth River",
          "url": "https://parks.canada.ca/pn-np/yt/ivvavik/activ/rafting"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Sheep Slot",
      "length": "3.5 km round trip",
      "time": "1.5 hours",
      "area": "From Imnairvik Base Camp",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "The shortest of the base camp hikes: 3.5 km round trip with a 16 m climb, rated easy.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Easy walk",
                "text": "Only 16 m of climb over 3.5 km."
              },
              {
                "title": "Near camp",
                "text": "Parks Canada lists it first among the easy hikes from the base camp."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Season",
                "text": "Hiking runs mid-June to mid-August, with late June and early July especially good."
              },
              {
                "title": "Approximate route",
                "text": "Parks Canada says routes are approximate. Carry topographic maps and know the landmarks."
              },
              {
                "title": "Bear country",
                "text": "Store and prepare food at least 50 m from camp, set tents in a line with 5 m between them, and never approach a bear for a closer look. Report an aggressive bear to the Duty Officer."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada lists this hike only with its time, distance, climb and difficulty, with no description, route markers or hazards. It starts at the base camp and is a round trip."
          },
          {
            "label": "Season",
            "text": "Hiking season runs mid-June to mid-August. Late June and early July are especially good, and hikes can extend into the third week of August with winter-like conditions and heavy-fog delays. Parks Canada says the park’s hiking follows approximate routes, so use topographic maps and, if possible, air photos."
          },
          {
            "label": "Registration",
            "text": "Every visitor must register and de-register in Inuvik and attend a mandatory orientation before entering the park. Charter aircraft from Inuvik, about 200 km east, is presently the most common and practical way in. The restricted-activities bulletin (May 29, 2025) also says a permit is required for all travel, which the hiking and rafting pages do not mention, so confirm with Parks Canada."
          },
          {
            "label": "Drones",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion or camping permit: $37.00 per person per night or $259.00 annual (fee page dated April 2026)."
          },
          {
            "label": "Contact",
            "text": "Western Arctic Field Unit, 81 Kingmingya Road (the home page says Street), Inuvik NT X0E 0T0, infoinuvik-inuvikinfo@pc.gc.ca. No office phone number is stated."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada Duty Officer, 24 hours a day from May to September: 867-678-0705. Dispatch: 1-877-852-3100. Parks Canada says satellite devices are the only communications that work in the park."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking",
          "url": "https://parks.canada.ca/pn-np/yt/ivvavik/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Sheep Creek",
      "length": "5.5 km round trip",
      "time": "4–6 hours",
      "area": "From Imnairvik Base Camp",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "Follows an old mining trail up the creek for 5.5 km round trip with a 16 m climb, rated easy.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Old mining trail",
                "text": "The route follows an old mining trail up Sheep Creek. A placer mine here operated from 1979 until 1986."
              },
              {
                "title": "Flat going",
                "text": "The climb is only 16 m, but Parks Canada gives 4 to 6 hours."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Season",
                "text": "Hiking runs mid-June to mid-August, with late June and early July especially good."
              },
              {
                "title": "Approximate route",
                "text": "Parks Canada says routes are approximate. Carry topographic maps and know the landmarks."
              },
              {
                "title": "Bear country",
                "text": "Store and prepare food at least 50 m from camp, set tents in a line with 5 m between them, and never approach a bear for a closer look. Report an aggressive bear to the Duty Officer."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada lists this hike only with its time, distance, climb and difficulty, with no description, route markers or hazards. It starts at the base camp and is a round trip."
          },
          {
            "label": "Season",
            "text": "Hiking season runs mid-June to mid-August. Late June and early July are especially good, and hikes can extend into the third week of August with winter-like conditions and heavy-fog delays. Parks Canada says the park’s hiking follows approximate routes, so use topographic maps and, if possible, air photos."
          },
          {
            "label": "Registration",
            "text": "Every visitor must register and de-register in Inuvik and attend a mandatory orientation before entering the park. Charter aircraft from Inuvik, about 200 km east, is presently the most common and practical way in. The restricted-activities bulletin (May 29, 2025) also says a permit is required for all travel, which the hiking and rafting pages do not mention, so confirm with Parks Canada."
          },
          {
            "label": "Drones",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion or camping permit: $37.00 per person per night or $259.00 annual (fee page dated April 2026)."
          },
          {
            "label": "Contact",
            "text": "Western Arctic Field Unit, 81 Kingmingya Road (the home page says Street), Inuvik NT X0E 0T0, infoinuvik-inuvikinfo@pc.gc.ca. No office phone number is stated."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada Duty Officer, 24 hours a day from May to September: 867-678-0705. Dispatch: 1-877-852-3100. Parks Canada says satellite devices are the only communications that work in the park."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking",
          "url": "https://parks.canada.ca/pn-np/yt/ivvavik/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Inspiration Point",
      "length": "3.8 km round trip",
      "time": "5 hours",
      "area": "From Imnairvik Base Camp",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "A moderate 3.8 km round trip with a 368 m climb.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Steady climb",
                "text": "368 m of climb in 3.8 km makes it steep for its length."
              },
              {
                "title": "Named viewpoint",
                "text": "Parks Canada gives only its name, distance and climb."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Season",
                "text": "Hiking runs mid-June to mid-August, with late June and early July especially good."
              },
              {
                "title": "Approximate route",
                "text": "Parks Canada says routes are approximate. Carry topographic maps and know the landmarks."
              },
              {
                "title": "Bear country",
                "text": "Store and prepare food at least 50 m from camp, set tents in a line with 5 m between them, and never approach a bear for a closer look. Report an aggressive bear to the Duty Officer."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada lists this hike only with its time, distance, climb and difficulty, with no description, route markers or hazards. It starts at the base camp and is a round trip."
          },
          {
            "label": "Season",
            "text": "Hiking season runs mid-June to mid-August. Late June and early July are especially good, and hikes can extend into the third week of August with winter-like conditions and heavy-fog delays. Parks Canada says the park’s hiking follows approximate routes, so use topographic maps and, if possible, air photos."
          },
          {
            "label": "Registration",
            "text": "Every visitor must register and de-register in Inuvik and attend a mandatory orientation before entering the park. Charter aircraft from Inuvik, about 200 km east, is presently the most common and practical way in. The restricted-activities bulletin (May 29, 2025) also says a permit is required for all travel, which the hiking and rafting pages do not mention, so confirm with Parks Canada."
          },
          {
            "label": "Drones",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion or camping permit: $37.00 per person per night or $259.00 annual (fee page dated April 2026)."
          },
          {
            "label": "Contact",
            "text": "Western Arctic Field Unit, 81 Kingmingya Road (the home page says Street), Inuvik NT X0E 0T0, infoinuvik-inuvikinfo@pc.gc.ca. No office phone number is stated."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada Duty Officer, 24 hours a day from May to September: 867-678-0705. Dispatch: 1-877-852-3100. Parks Canada says satellite devices are the only communications that work in the park."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking",
          "url": "https://parks.canada.ca/pn-np/yt/ivvavik/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Ridge Walk",
      "length": "5.2 km round trip",
      "time": "6 hours",
      "area": "From Imnairvik Base Camp",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "A moderate 5.2 km round trip to the Trapper’s Campsite with a 555 m climb.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Trapper’s Campsite",
                "text": "The route is listed as Ridge Walk (Trapper’s Campsite)."
              },
              {
                "title": "Big climb",
                "text": "555 m of climb, the largest of the moderate hikes."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Season",
                "text": "Hiking runs mid-June to mid-August, with late June and early July especially good."
              },
              {
                "title": "Approximate route",
                "text": "Parks Canada says routes are approximate. Carry topographic maps and know the landmarks."
              },
              {
                "title": "Bear country",
                "text": "Store and prepare food at least 50 m from camp, set tents in a line with 5 m between them, and never approach a bear for a closer look. Report an aggressive bear to the Duty Officer."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada lists this hike only with its time, distance, climb and difficulty, with no description, route markers or hazards. It starts at the base camp and is a round trip."
          },
          {
            "label": "Season",
            "text": "Hiking season runs mid-June to mid-August. Late June and early July are especially good, and hikes can extend into the third week of August with winter-like conditions and heavy-fog delays. Parks Canada says the park’s hiking follows approximate routes, so use topographic maps and, if possible, air photos."
          },
          {
            "label": "Registration",
            "text": "Every visitor must register and de-register in Inuvik and attend a mandatory orientation before entering the park. Charter aircraft from Inuvik, about 200 km east, is presently the most common and practical way in. The restricted-activities bulletin (May 29, 2025) also says a permit is required for all travel, which the hiking and rafting pages do not mention, so confirm with Parks Canada."
          },
          {
            "label": "Drones",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion or camping permit: $37.00 per person per night or $259.00 annual (fee page dated April 2026)."
          },
          {
            "label": "Contact",
            "text": "Western Arctic Field Unit, 81 Kingmingya Road (the home page says Street), Inuvik NT X0E 0T0, infoinuvik-inuvikinfo@pc.gc.ca. No office phone number is stated."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada Duty Officer, 24 hours a day from May to September: 867-678-0705. Dispatch: 1-877-852-3100. Parks Canada says satellite devices are the only communications that work in the park."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking",
          "url": "https://parks.canada.ca/pn-np/yt/ivvavik/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Wolf Tors",
      "length": "14.4 km round trip",
      "time": "6–10 hours",
      "area": "From Imnairvik Base Camp",
      "difficulty": "Difficult",
      "level": "danger",
      "details": {
        "lead": "A difficult 14.4 km round trip with a 422 m climb, the longest of the listed base camp hikes.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Longest hike",
                "text": "14.4 km round trip, listed at 6 to 10 hours."
              },
              {
                "title": "Day-long outing",
                "text": "Plan for a full day and carry food, water and a satellite device."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Season",
                "text": "Hiking runs mid-June to mid-August, with late June and early July especially good."
              },
              {
                "title": "Approximate route",
                "text": "Parks Canada says routes are approximate. Carry topographic maps and know the landmarks."
              },
              {
                "title": "Bear country",
                "text": "Store and prepare food at least 50 m from camp, set tents in a line with 5 m between them, and never approach a bear for a closer look. Report an aggressive bear to the Duty Officer."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada lists this hike only with its time, distance, climb and difficulty, with no description, route markers or hazards. It starts at the base camp and is a round trip."
          },
          {
            "label": "Season",
            "text": "Hiking season runs mid-June to mid-August. Late June and early July are especially good, and hikes can extend into the third week of August with winter-like conditions and heavy-fog delays. Parks Canada says the park’s hiking follows approximate routes, so use topographic maps and, if possible, air photos."
          },
          {
            "label": "Registration",
            "text": "Every visitor must register and de-register in Inuvik and attend a mandatory orientation before entering the park. Charter aircraft from Inuvik, about 200 km east, is presently the most common and practical way in. The restricted-activities bulletin (May 29, 2025) also says a permit is required for all travel, which the hiking and rafting pages do not mention, so confirm with Parks Canada."
          },
          {
            "label": "Drones",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion or camping permit: $37.00 per person per night or $259.00 annual (fee page dated April 2026)."
          },
          {
            "label": "Contact",
            "text": "Western Arctic Field Unit, 81 Kingmingya Road (the home page says Street), Inuvik NT X0E 0T0, infoinuvik-inuvikinfo@pc.gc.ca. No office phone number is stated."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada Duty Officer, 24 hours a day from May to September: 867-678-0705. Dispatch: 1-877-852-3100. Parks Canada says satellite devices are the only communications that work in the park."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking",
          "url": "https://parks.canada.ca/pn-np/yt/ivvavik/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Halfway to Heaven",
      "length": "11.4 km round trip",
      "time": "6–12 hours",
      "area": "From Imnairvik Base Camp",
      "difficulty": "Difficult",
      "level": "danger",
      "details": {
        "lead": "A difficult 11.4 km round trip with a 594 m climb, the biggest climb of the listed base camp hikes.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Biggest climb",
                "text": "594 m of climb in 11.4 km."
              },
              {
                "title": "Long window",
                "text": "Parks Canada gives 6 to 12 hours, so allow a long day."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Season",
                "text": "Hiking runs mid-June to mid-August, with late June and early July especially good."
              },
              {
                "title": "Approximate route",
                "text": "Parks Canada says routes are approximate. Carry topographic maps and know the landmarks."
              },
              {
                "title": "Bear country",
                "text": "Store and prepare food at least 50 m from camp, set tents in a line with 5 m between them, and never approach a bear for a closer look. Report an aggressive bear to the Duty Officer."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada lists this hike only with its time, distance, climb and difficulty, with no description, route markers or hazards. It starts at the base camp and is a round trip."
          },
          {
            "label": "Season",
            "text": "Hiking season runs mid-June to mid-August. Late June and early July are especially good, and hikes can extend into the third week of August with winter-like conditions and heavy-fog delays. Parks Canada says the park’s hiking follows approximate routes, so use topographic maps and, if possible, air photos."
          },
          {
            "label": "Registration",
            "text": "Every visitor must register and de-register in Inuvik and attend a mandatory orientation before entering the park. Charter aircraft from Inuvik, about 200 km east, is presently the most common and practical way in. The restricted-activities bulletin (May 29, 2025) also says a permit is required for all travel, which the hiking and rafting pages do not mention, so confirm with Parks Canada."
          },
          {
            "label": "Drones",
            "text": "Recreational drones are prohibited, with a fine of up to $25,000."
          },
          {
            "label": "Fees",
            "text": "Northern park backcountry excursion or camping permit: $37.00 per person per night or $259.00 annual (fee page dated April 2026)."
          },
          {
            "label": "Contact",
            "text": "Western Arctic Field Unit, 81 Kingmingya Road (the home page says Street), Inuvik NT X0E 0T0, infoinuvik-inuvikinfo@pc.gc.ca. No office phone number is stated."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada Duty Officer, 24 hours a day from May to September: 867-678-0705. Dispatch: 1-877-852-3100. Parks Canada says satellite devices are the only communications that work in the park."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking",
          "url": "https://parks.canada.ca/pn-np/yt/ivvavik/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '✈️',
      title: 'Fly To Inuvik',
      text: 'Inuvik, NT, is the gateway town and home of the Parks Canada office.',
      time: '81 Kingmingya Street',
    },
    {
      icon: '🛩️',
      title: 'Charter Into The Park',
      text: 'The park is about 200 km from Inuvik. A Twin Otter charter flies over the Mackenzie Delta and British Mountains to the base camp airstrip.',
      time: 'Included in base camp packages',
    },
    {
      icon: '📋',
      title: 'Orientation',
      text: 'All visitors attend a mandatory orientation in Inuvik before heading into the park.',
      time: 'Before your flight',
    },
  ],

  entryPass: {
    title: 'Fees & Base Camp',
    text: 'Park fees apply. Base camp packages include the charter flight; independent trips arrange their own.',
    buyText: 'Check Parks Canada for the 2026 base camp dates and booking.',
    url: 'https://parks.canada.ca/pn-np/yt/ivvavik/activ/camp',
  },

  stay: [
    {
      icon: '⛺',
      title: 'Imnairvik Base Camp',
      text: 'Furnished prospector tents, a camp kitchen, and a bear-proof fence at Sheep Creek.',
      links: [{ label: 'Parks Canada', url: 'https://parks.canada.ca/pn-np/yt/ivvavik/activ/camp', level: 'safe' }],
    },
    {
      icon: '🏘️',
      title: 'Inuvik, NT',
      text: 'Stay in Inuvik before and after your trip.',
      links: [{ label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Inuvik', level: 'blue' }],
    },
  ],

  practical: [
    {
      icon: '📧',
      title: 'Contact',
      lines: ['infoinuvik-inuvikinfo@pc.gc.ca', 'Office: May 6 — Sept 13', 'Mon–Fri'],
    },
    {
      icon: '📍',
      title: 'Parks Canada Office',
      text: '81 Kingmingya Street, Inuvik, NT X0E 0T0',
    },
    {
      icon: '🚁',
      title: 'No Drones',
      text: 'Recreational drones are prohibited — fines up to $25,000.',
    },
    {
      icon: '🐻',
      title: 'Bear Country',
      text: 'Grizzly and black bears live here. Carry bear spray and store food properly.',
    },
    {
      icon: '🎣',
      title: 'Fishing',
      text: 'A park fishing permit is required. Strict limits protect the Firth River’s Dolly Varden char.',
    },
    {
      icon: '🏺',
      title: 'Cultural Sites',
      text: 'Do not camp at archaeological sites — many remain important to local Indigenous people.',
    },
  ],

  gallery: [],
};

export default IVVAVIK;
