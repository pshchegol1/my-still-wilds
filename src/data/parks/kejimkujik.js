// Kejimkujik National Park and National Historic Site — данные страницы
// /park/kejimkujik
//
// Фото: снимок пользователя (/ns/parks/kejimkujik.jpg) — синее озеро с
// каменистым берегом и хвойным лесом под ясным небом. Галереи нет.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, Kejimkujik (главная): юго-запад Новой Шотландии; культура
//   мигмак, воды, по которым мигмак плавали тысячи лет; единственный в NS
//   dark-sky preserve; Seaside — Port Joli, атлантический берег, белый песок;
//   петроглифы мигмак; кемпинг Jeremy's Bay, крытое жильё, бэккантри;
//   с 1 ноября до выходных Victoria Day — вход бесплатный, большинство
//   услуг закрыто, тропы не обслуживаются и не патрулируются; полный
//   сервис — июль-август; 3005 Main Parkway, Maitland Bridge NS B0T 1B0;
//   Seaside — 1188 St Catherines River Road, Port Joli; Visitor Centre
//   902-682-2772 (май-окт.), администрация 902-682-2770,
//   kejimkujik@pc.gc.ca; ЧП в парке 1-800-565-2224; 911.
// - Parks Canada, Hiking: Mill Falls 2 км т/о; Hemlocks and Hardwoods 5 км
//   петля, хемлоки ~300 лет; Peter Point 1.9 км; Merrymakedge 2.7 км;
//   Slapfoot 3.7 км, смотровая вышка; Channel Lake 24 км петля (бэккантри);
//   Liberty Lake 56 км; Seaside: Harbour Rocks 2.8 км в одну сторону, тюлени,
//   пляж закрыт в сезон гнездования зуйков; Port Joli Head 4.4 км петля,
//   сложная, «волны-убийцы» — держаться от кромки воды.
// - Wikipedia: внутренняя часть 404 км², Seaside 22 км² (на карточке NS —
//   381 → взяли 404); национальный парк и одновременно национальное
//   историческое место по всей территории — единственный такой в Канаде;
//   ~500 петроглифов, в основном 1700-1800-х, одна площадка — только с
//   гидом летом; ~46 озёр, Kejimkujik Lake 26 км²; река Mersey — путь мигмак
//   к Атлантике; черепаха Бландинга, восточный ленточный уж; зуёк (piping
//   plover) на Seaside, тюлени; куница возвращена в 1986; хемлоковый
//   хермес угрожает хемлокам с 2018; Jeremy's Bay — 355 мест; Seaside
//   ~93 км от основной части; 75,284 посетителя 2022-23.
// - Год основания: 1969 (решение) / 1974 (официально, Canadian
//   Encyclopedia) → на странице 1974, как на карточке.
// - НЕ использовано: год Dark Sky и год статуса Historic Site (источники
//   расходятся/не найдены), длительность походов.

const IMAGE = '/ns/parks/kejimkujik.jpg';

export const KEJIMKUJIK = {
  slug: 'kejimkujik',
  name: 'Kejimkujik National Park',
  shortName: 'Kejimkujik',
  province: 'Nova Scotia',
  tag: 'Mi’kmaw Waters & Dark Skies · Est. 1974',
  heroImage: IMAGE,
  heroCaption: 'Kejimkujik National Park · NS',
  description:
    'Quiet lakes and rivers that the Mi’kmaq have paddled for thousands of years, old hemlock forests, rock carvings, and Nova Scotia’s only dark-sky preserve — plus a wild Atlantic coastline at Kejimkujik Seaside.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1974' },
    { label: 'Area', value: '404 km²' },
    { label: 'Rating', value: '4.6 ★' },
    { label: 'Lakes', value: '~46' },
    { label: 'Petroglyphs', value: '~500' },
    { label: 'Dark Sky', value: 'Only One In NS' },
  ],

  badges: ['Canoeing', 'Mi’kmaw Petroglyphs', 'Dark-Sky Preserve'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 4 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 2 },
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 2 },
  ],

  spotlight: {
    tag: 'Living Culture',
    emoji: '🪶',
    title: 'A Park And A National Historic Site',
    text: 'Kejimkujik is the only place in Canada where the whole landscape is both a national park and a national historic site. For thousands of years the Mi’kmaq travelled these lakes and the Mersey River to the Atlantic. Around 500 petroglyphs — figures carved into slate on the shores of Kejimkujik Lake, mostly from the 1700s and 1800s — record their life here. Only one petroglyph site is open to the public, on a guided tour in summer.',
    stats: [
      { value: '~500', label: 'Mi’kmaw petroglyphs', level: 'purple' },
      { value: '~46', label: 'Lakes in the park', level: 'blue' },
      { value: '300 yrs', label: 'Old hemlock trees', level: 'olive' },
      { value: '22 km²', label: 'Kejimkujik Seaside', level: 'safe' },
    ],
  },

  attractions: [
    {
      name: 'Petroglyph Tour',
      icon: '🪨',
      tag: 'Mi’kmaw Heritage',
      tagLevel: 'purple',
      meta: 'Mi’kmaw rock carvings in a restricted area · Guided access only · Tours July to September',
      status: {label:'Off-season',level:'caution',until:'2027-07-01'},
      details: {
        "lead": "The petroglyphs are in a restricted area, and Parks Canada’s guided tours are the only way to see them. Tours run July, August and September.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Experience the Petroglyphs",
                "text": "A guided hike from the Mi’kmaw Cultural Landscape Monument at Merrymakedge. The 2026 dates were October 3, 4 and 10."
              },
              {
                "title": "Petroglyph Paddle",
                "text": "A guided canoe programme at $16.25 per person. Registration is required."
              },
              {
                "title": "Heritage",
                "text": "Parks Canada’s home page highlights Mi’kmaw culture and the waters Mi’kmaw people travelled for thousands of years."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Register ahead",
                "text": "Register at the Visitor Centre or on 902-682-2772, at least one hour before the start. Cancellation is fully refundable up to 24 hours before."
              },
              {
                "title": "Do not enter alone",
                "text": "A notice signed April 29, 2026 prohibits entry to the petroglyph sites at Fairy Bay, Peter Point and Eel Weir without authorization."
              },
              {
                "title": "Winter conditions",
                "text": "Trails are not maintained or patrolled from November 1 to Victoria Day weekend. Expect washouts, flooding and downed trees."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "Guided experiences run in July and August, with fall programmes in September and October. The hours page says July to September, so check the calendar."
          },
          {
            "label": "Admission",
            "text": "From November 1 to Victoria Day weekend there are no entry fees. In the 2026 season daily admission was adult $7.25, senior $6.25, family or group $15.00, and youth free."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no group size or duration for the July to September tours, and the 2027 dates are not posted yet."
          },
          {
            "label": "Contact",
            "text": "3005 Main Parkway, Maitland Bridge NS. Administration 902-682-2770 (Monday to Friday, 8:30 a.m. to 4:30 p.m. in winter), kejimkujik@pc.gc.ca. Visitor Centre 902-682-2772, mid-May to October. National information line 1-888-773-8888."
          },
          {
            "label": "Emergency",
            "text": "Call 911. For wildfire, boating accident, lost person, injury or wildlife emergency, Parks Canada lists 1-800-565-2224. Seaside is remote, so expect a long wait."
          }
        ],
        "link": {
          "label": "Parks Canada: Mi’kmaw culture",
          "url": "https://parks.canada.ca/pn-np/ns/kejimkujik/activ/decouverte-tours/culture"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Paddling The Lakes',
      icon: '🛶',
      tag: 'Iconic',
      tagLevel: 'gold',
      meta: 'Canoe, kayak and paddle board · Jake’s Landing rentals · Portages of 200 and 400 m · Registered campers only in the backcountry',
      status: {label:'Off-season',level:'caution',until:'2027-05-21'},
      details: {
        "lead": "Parks Canada lists self-guided trips from Jake’s Landing of 1 to 2 hours, from the Visitor Centre dock of 90 minutes and to Eel Weir Bridge of 2 to 4 hours.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Rentals and tours",
                "text": "Whynot Adventure (The Keji Outfitters) rents canoes and runs guided tours, with pickup at Jake’s Landing. Book 24 hours ahead."
              },
              {
                "title": "Portages",
                "text": "A 200 m portage from Eel Weir to George Lake, and 400 m from the Big Dam parking lot to Big Dam Lake."
              },
              {
                "title": "Backcountry",
                "text": "Backcountry campsites are for registered campers only."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Gear",
                "text": "Each person needs a properly fitting PFD. Each boat needs a bailer, a whistle and a 15 m buoyant rope."
              },
              {
                "title": "Wind",
                "text": "Wind on Kejimkujik Lake is often strongest at mid-day, so paddle early morning or late afternoon."
              },
              {
                "title": "No buoys",
                "text": "Navigation buoys will no longer be on Kejimkujik Lake. Carry a map, compass or GPS."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "Camping and overnight stays are not permitted from October 31 to Victoria Day, and the Visitor Centre is closed. Rentals follow the outfitter’s schedule."
          },
          {
            "label": "Admission",
            "text": "From November 1 to Victoria Day weekend there are no entry fees. In the 2026 season daily admission was adult $7.25, senior $6.25, family or group $15.00, and youth free."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no day-paddling permit rules and no rental prices."
          },
          {
            "label": "Contact",
            "text": "3005 Main Parkway, Maitland Bridge NS. Administration 902-682-2770 (Monday to Friday, 8:30 a.m. to 4:30 p.m. in winter), kejimkujik@pc.gc.ca. Visitor Centre 902-682-2772, mid-May to October. National information line 1-888-773-8888."
          },
          {
            "label": "Emergency",
            "text": "Call 911. For wildfire, boating accident, lost person, injury or wildlife emergency, Parks Canada lists 1-800-565-2224. Seaside is remote, so expect a long wait."
          }
        ],
        "link": {
          "label": "Parks Canada: Canoe, kayak and SUP",
          "url": "https://parks.canada.ca/pn-np/ns/kejimkujik/activ/cano-kayak"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Dark-Sky Preserve',
      icon: '🌌',
      tag: 'Stargazing',
      tagLevel: 'blue',
      meta: 'Designated in 2010 · Sky Circle and Merrymakedge Beach · Red light only at night programmes',
      details: {
        "lead": "Parks Canada says Kejimkujik is Nova Scotia’s only dark-sky preserve. Its dark-sky page gives the designation date as 2010, by the Royal Astronomical Society of Canada.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Sky Circle",
                "text": "A stargazing spot reached on foot or by bike."
              },
              {
                "title": "Merrymakedge Beach",
                "text": "Another stargazing spot, when the Main Parkway is clear."
              },
              {
                "title": "Programmes",
                "text": "An annual Dark Sky Weekend with the RASC, and occasional night canoe trips and night hikes."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Kit rental",
                "text": "A dark-sky kit with binoculars, a star finder and a red light rents for $12.00 per day at the Visitor Centre, June to October."
              },
              {
                "title": "Icy roads",
                "text": "Parks Canada suggests the Visitor Centre when roads are icy or snowy."
              },
              {
                "title": "Red light",
                "text": "Use red light only, at night programmes."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Winter",
            "text": "The Main Parkway is gated beyond Mill Falls Road when there is snow, and trails are not maintained from November 1 to Victoria Day weekend."
          },
          {
            "label": "Admission",
            "text": "From November 1 to Victoria Day weekend there are no entry fees. In the 2026 season daily admission was adult $7.25, senior $6.25, family or group $15.00, and youth free."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s page does not give the date of the next Dark Sky Weekend, and the kit rental is only offered June to October."
          },
          {
            "label": "Contact",
            "text": "3005 Main Parkway, Maitland Bridge NS. Administration 902-682-2770 (Monday to Friday, 8:30 a.m. to 4:30 p.m. in winter), kejimkujik@pc.gc.ca. Visitor Centre 902-682-2772, mid-May to October. National information line 1-888-773-8888."
          },
          {
            "label": "Emergency",
            "text": "Call 911. For wildfire, boating accident, lost person, injury or wildlife emergency, Parks Canada lists 1-800-565-2224. Seaside is remote, so expect a long wait."
          }
        ],
        "link": {
          "label": "Parks Canada: Dark-sky preserve",
          "url": "https://parks.canada.ca/pn-np/ns/kejimkujik/activ/reserve-etoile-sky-preserve"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Hemlocks & Hardwoods',
      icon: '🌲',
      tag: 'Old Forest',
      tagLevel: 'olive',
      meta: '5 km loop, easy · Hemlocks about 300 years old · Boardwalk over sensitive roots · No bikes',
      details: {
        "lead": "Parks Canada lists Hemlocks and Hardwoods as an easy 5 km loop. It passes 300-year-old hemlocks, among Nova Scotia’s oldest trees.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Old hemlocks",
                "text": "Hemlocks about 300 years old."
              },
              {
                "title": "Boardwalk",
                "text": "A hemlock boardwalk crosses sensitive roots."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "No bikes",
                "text": "Bicycles and e-bikes are banned on this trail under a notice signed April 13, 2026."
              },
              {
                "title": "Winter conditions",
                "text": "Trails are not maintained or patrolled from November 1 to Victoria Day weekend. Expect washouts, flooding and downed trees."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Winter",
            "text": "From November 1 to Victoria Day weekend most services are closed and trails are not maintained or patrolled. They may be washed out, flooded or have downed trees. The Visitor Centre and washrooms are closed."
          },
          {
            "label": "Admission",
            "text": "From November 1 to Victoria Day weekend there are no entry fees. In the 2026 season daily admission was adult $7.25, senior $6.25, family or group $15.00, and youth free."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no time for the loop and do not mention the hemlock woolly adelgid."
          },
          {
            "label": "Contact",
            "text": "3005 Main Parkway, Maitland Bridge NS. Administration 902-682-2770 (Monday to Friday, 8:30 a.m. to 4:30 p.m. in winter), kejimkujik@pc.gc.ca. Visitor Centre 902-682-2772, mid-May to October. National information line 1-888-773-8888."
          },
          {
            "label": "Emergency",
            "text": "Call 911. For wildfire, boating accident, lost person, injury or wildlife emergency, Parks Canada lists 1-800-565-2224. Seaside is remote, so expect a long wait."
          }
        ],
        "link": {
          "label": "Parks Canada: Hiking",
          "url": "https://parks.canada.ca/pn-np/ns/kejimkujik/activ/rando-hiking"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Mill Falls',
      icon: '💧',
      iconSrc: '/icons/attractions/waterfall-thin.svg',
      tag: 'Easy Walk',
      tagLevel: 'safe',
      meta: '1.3 km one way, about 20 minutes · Easy · Falls in spring · Behind the Visitor Centre',
      details: {
        "lead": "Parks Canada’s Mill Falls trail page lists 1.3 km one way, about 20 minutes, rated easy, with 31 m of elevation gain. The hiking list says 2 km return.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Mill Falls",
                "text": "The falls run in spring. A picnic shelter stays open year-round."
              },
              {
                "title": "Mersey River",
                "text": "The trail follows the Mersey River downstream from behind the Visitor Centre."
              },
              {
                "title": "Links",
                "text": "A pedestrian bridge leads to the Beech Grove and Ukme’k trails."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Shared with bikes",
                "text": "The trail is shared with bicycles. Dogs must be on a leash."
              },
              {
                "title": "Firewood",
                "text": "Firewood at the Mill Falls shelter is by donation to Friends of Keji. No kindling is provided."
              },
              {
                "title": "Winter conditions",
                "text": "Trails are not maintained or patrolled from November 1 to Victoria Day weekend. Expect washouts, flooding and downed trees."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailheads",
            "text": "Behind the Visitor Centre at 3005 Main Parkway, at the picnic shelter via the first gravel road on the right, or down a 28-step staircase."
          },
          {
            "label": "Winter",
            "text": "From November 1 to Victoria Day weekend most services are closed and trails are not maintained or patrolled. They may be washed out, flooded or have downed trees. The Visitor Centre and washrooms are closed."
          },
          {
            "label": "Admission",
            "text": "From November 1 to Victoria Day weekend there are no entry fees. In the 2026 season daily admission was adult $7.25, senior $6.25, family or group $15.00, and youth free."
          },
          {
            "label": "Contact",
            "text": "3005 Main Parkway, Maitland Bridge NS. Administration 902-682-2770 (Monday to Friday, 8:30 a.m. to 4:30 p.m. in winter), kejimkujik@pc.gc.ca. Visitor Centre 902-682-2772, mid-May to October. National information line 1-888-773-8888."
          },
          {
            "label": "Emergency",
            "text": "Call 911. For wildfire, boating accident, lost person, injury or wildlife emergency, Parks Canada lists 1-800-565-2224. Seaside is remote, so expect a long wait."
          }
        ],
        "link": {
          "label": "Parks Canada: Mill Falls Trail",
          "url": "https://parks.canada.ca/pn-np/ns/kejimkujik/activ/rando-hiking/mill-falls"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Kejimkujik Seaside',
      icon: '🏖️',
      tag: 'Atlantic Coast',
      tagLevel: 'danger',
      meta: 'Port Joli, 93 km from the inland park · Harbour Rocks 2.8 km · Seals · Beach closed in plover nesting season',
      status: {label:'Winter access',level:'caution',until:'2027-05-21'},
      details: {
        "lead": "Seaside is a day-use area at Port Joli with free admission. Parks Canada gives its distance from the inland park as 93 km on one page and 99 km on another.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Harbour Rocks",
                "text": "An easy 2.8 km one-way trail to St. Catherine’s River Beach, with a viewing scope for grey and harbour seals."
              },
              {
                "title": "Port Joli Head",
                "text": "A difficult 4.4 km loop."
              },
              {
                "title": "Piping plovers",
                "text": "Staff close St. Catherine’s River Beach to the public during the nesting season. No dates are given."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Rogue waves",
                "text": "Rogue waves can wash across the headlands, so keep back from the water’s edge."
              },
              {
                "title": "Leash and rules",
                "text": "Dogs must be on a leash. Bicycles, drones, smoking and soft-shell clam harvest are prohibited under notices signed in 2026."
              },
              {
                "title": "Winter access",
                "text": "The access road and parking are not plowed in winter, and seasonal gates may add distance to the trailheads."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Address",
            "text": "1188 St Catherines River Road, Port Joli NS. Camping is at Thomas Raddall Provincial Park nearby."
          },
          {
            "label": "Admission",
            "text": "Parks Canada lists Seaside admission as free."
          },
          {
            "label": "Contact",
            "text": "3005 Main Parkway, Maitland Bridge NS. Administration 902-682-2770 (Monday to Friday, 8:30 a.m. to 4:30 p.m. in winter), kejimkujik@pc.gc.ca. Visitor Centre 902-682-2772, mid-May to October. National information line 1-888-773-8888."
          },
          {
            "label": "Emergency",
            "text": "Call 911. For wildfire, boating accident, lost person, injury or wildlife emergency, Parks Canada lists 1-800-565-2224. Seaside is remote, so expect a long wait."
          }
        ],
        "link": {
          "label": "Parks Canada: Seaside",
          "url": "https://parks.canada.ca/pn-np/ns/kejimkujik/visit/seaside-bord-de-mer"
        },
        "checked": "December 2026"
      },
    },
  ],

  wildlifeWarning:
    'Blanding’s turtles and eastern ribbonsnakes — both species at risk — live here: drive slowly on park roads and never move or handle them. At Kejimkujik Seaside, parts of the beach close while endangered piping plovers nest; keep dogs on a leash and watch seals from a distance.',
  wildlife: [
    { name: 'Blanding’s Turtle', level: 'safe', chance: '★★☆☆☆ Lakes & roads' },
    { name: 'Eastern Ribbonsnake', level: 'safe', chance: '★☆☆☆☆ Wetlands, at risk' },
    { name: 'Harbour & Grey Seals', level: 'safe', chance: '★★★☆☆ Seaside' },
    { name: 'Piping Plover', level: 'safe', chance: '★☆☆☆☆ Seaside, endangered' },
    { name: 'American Marten', level: 'safe', chance: '★☆☆☆☆ Forest, reintroduced' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'July — August',
      level: 'safe',
      text: 'Full services, paddling, swimming beaches, and guided petroglyph tours. Book Jeremy’s Bay campsites early.',
      rating: 5,
      note: 'Full services',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September — October',
      level: 'danger',
      text: 'Fall colours on the lakes and fewer bugs. Limited services; the Visitor Centre and camping close on October 31.',
      rating: 4,
      note: 'Quiet & colourful',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'May — June',
      level: 'olive',
      text: 'Facilities open on the Victoria Day weekend with limited services in May and June.',
      rating: 2,
      note: 'Season opens',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'November — mid-May',
      level: 'caution',
      text: 'Free entry, self-guided visits, and stargazing. Most facilities are closed, and trails are not maintained or patrolled.',
      rating: 2,
      note: 'Self-guided',
    },
  ],

  trailsNote: {
    title: 'Off-Season: Trails Are Not Patrolled',
    text: 'Parks Canada does not rank its trails by popularity, so this list starts with the park’s best-known walks, then the Seaside coast and the backcountry loops. From November 1 to the Victoria Day weekend trails are not maintained or patrolled and you are responsible for your own safety. At Seaside, keep back from the water’s edge on Port Joli Head, where rogue waves can surge onto the rocks.',
  },

  trailsUrl: 'https://parks.canada.ca/pn-np/ns/kejimkujik/activ/rando-hiking',
  trailsLinkLabel: 'All Trails On Parks Canada',
  trails: [
    {
      "name": "Hemlocks and Hardwoods",
      "length": "5 km loop",
      "area": "Old-growth forest",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "Parks Canada lists Hemlocks and Hardwoods as an easy, self-guided 5 km loop through hemlocks about 300 years old.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "300-year-old hemlocks",
                "text": "Some of the oldest trees in Nova Scotia, according to Parks Canada."
              },
              {
                "title": "Hemlock boardwalk",
                "text": "A boardwalk crosses the sensitive roots of the old hemlocks."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "No bikes",
                "text": "A superintendent’s notice signed April 13, 2026 prohibits bicycles and pedal-assist e-bikes on this trail until further notice."
              },
              {
                "title": "Winter conditions",
                "text": "Trails are open but not maintained or patrolled from November 1 to Victoria Day weekend. Expect washouts, flooding and downed trees."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s hiking list gives no walking time or trailhead directions for this trail."
          },
          {
            "label": "Winter",
            "text": "From November 1 to Victoria Day weekend trails are not maintained or patrolled. Expect washed-out or flooded sections and downed trees. The Big Dam and Eel Weir roads are gated from early November, which lengthens the walk to some trailheads."
          },
          {
            "label": "Admission",
            "text": "From November 1 to Victoria Day weekend there are no entry fees. In the 2026 season daily admission was adult $7.25, senior $6.25, family or group $15.00, and youth free."
          },
          {
            "label": "Contact",
            "text": "3005 Main Parkway, Maitland Bridge NS. Administration 902-682-2770 (Monday to Friday, 8:30 a.m. to 4:30 p.m.), kejimkujik@pc.gc.ca. Visitor Centre 902-682-2772, mid-May to October."
          },
          {
            "label": "Emergency",
            "text": "Call 911 and be prepared to wait for help. For wildfire, boating accident, lost person, injury or wildlife emergency, Parks Canada also lists 1-800-565-2224."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking",
          "url": "https://parks.canada.ca/pn-np/ns/kejimkujik/activ/rando-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Mill Falls",
      "length": "1.3 km one way",
      "time": "20 min one way",
      "area": "Mersey River",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "The trail starts behind the Visitor Centre and follows the Mersey River downstream to a viewing area by a picnic shelter. The falls are best seen in spring.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Spring falls",
                "text": "Parks Canada says Mill Falls is viewed in spring from a viewing area beside a picnic shelter."
              },
              {
                "title": "Short and easy",
                "text": "The trail page lists 1.3 km one way, about 20 minutes, rated easy."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Shared trail",
                "text": "The hiking list marks this as a shared-use trail, so watch for bikers."
              },
              {
                "title": "Two lengths",
                "text": "The trail page says 1.3 km one way; the hiking list says 2 km return."
              },
              {
                "title": "Winter conditions",
                "text": "Trails are open but not maintained or patrolled from November 1 to Victoria Day weekend. Expect washouts, flooding and downed trees."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Winter",
            "text": "From November 1 to Victoria Day weekend trails are not maintained or patrolled. Expect washed-out or flooded sections and downed trees. The Big Dam and Eel Weir roads are gated from early November, which lengthens the walk to some trailheads."
          },
          {
            "label": "Admission",
            "text": "From November 1 to Victoria Day weekend there are no entry fees. In the 2026 season daily admission was adult $7.25, senior $6.25, family or group $15.00, and youth free."
          },
          {
            "label": "Contact",
            "text": "3005 Main Parkway, Maitland Bridge NS. Administration 902-682-2770 (Monday to Friday, 8:30 a.m. to 4:30 p.m.), kejimkujik@pc.gc.ca. Visitor Centre 902-682-2772, mid-May to October."
          },
          {
            "label": "Emergency",
            "text": "Call 911 and be prepared to wait for help. For wildfire, boating accident, lost person, injury or wildlife emergency, Parks Canada also lists 1-800-565-2224."
          }
        ],
        "link": {
          "label": "Parks Canada: Mill Falls Trail",
          "url": "https://parks.canada.ca/pn-np/ns/kejimkujik/activ/rando-hiking/mill-falls"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Ukme’k Trail",
      "length": "6.3 km one way",
      "time": "1.5–2 hours one way",
      "area": "Mersey River",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "Parks Canada calls Ukme’k its newest trail. It winds along the forested banks of the Mersey River and can be walked in either direction.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Along the Mersey",
                "text": "The trail runs from flat ground to gently rolling terrain with short steep sections, between 92 m and 116 m elevation."
              },
              {
                "title": "Linked trails",
                "text": "It connects the Mill Falls, Beech Grove and Mersey River trails, using the new Mill Falls Bridge."
              },
              {
                "title": "Name",
                "text": "Parks Canada says Ukme’k means “twisted” in Mi’kmaq."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Several trailheads",
                "text": "Start at Mill Falls, the Flowing Waters Trail parking lot or the Mersey River Trail parking lot."
              },
              {
                "title": "Bike features",
                "text": "Optional technical features such as rock crossings and berms are marked, and an easy route is always shown. Ride to your ability."
              },
              {
                "title": "Winter conditions",
                "text": "Trails are open but not maintained or patrolled from November 1 to Victoria Day weekend. Expect washouts, flooding and downed trees."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Length conflict",
            "text": "The table lists 6.3 km one way, while the intro says 13.5 km from Mill Falls to Merrymakedge “almost entirely on trails”. The page does not explain the difference."
          },
          {
            "label": "Not found",
            "text": "The page gives no surface description beyond a dirt trail bed and no bike rules of its own."
          },
          {
            "label": "Winter",
            "text": "From November 1 to Victoria Day weekend trails are not maintained or patrolled. Expect washed-out or flooded sections and downed trees. The Big Dam and Eel Weir roads are gated from early November, which lengthens the walk to some trailheads."
          },
          {
            "label": "Admission",
            "text": "From November 1 to Victoria Day weekend there are no entry fees. In the 2026 season daily admission was adult $7.25, senior $6.25, family or group $15.00, and youth free."
          },
          {
            "label": "Contact",
            "text": "3005 Main Parkway, Maitland Bridge NS. Administration 902-682-2770 (Monday to Friday, 8:30 a.m. to 4:30 p.m.), kejimkujik@pc.gc.ca. Visitor Centre 902-682-2772, mid-May to October."
          },
          {
            "label": "Emergency",
            "text": "Call 911 and be prepared to wait for help. For wildfire, boating accident, lost person, injury or wildlife emergency, Parks Canada also lists 1-800-565-2224."
          }
        ],
        "link": {
          "label": "Parks Canada: Ukme’k Trail",
          "url": "https://parks.canada.ca/pn-np/ns/kejimkujik/activ/rando-hiking/ukmek"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Slapfoot Trail",
      "length": "3.7 km one way",
      "area": "Kejimkujik Lake shore",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "Parks Canada describes Slapfoot as a busy shared-use trail along the forested shore of Kejimkujik Lake.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Lake shoreline",
                "text": "The trail skirts the forested shore of Kejimkujik Lake."
              },
              {
                "title": "Merrymakedge tower",
                "text": "A viewing tower and picnic area stand at Merrymakedge P1."
              },
              {
                "title": "Granite boulders",
                "text": "Near Jakes Landing the trail climbs steeply through granite boulders."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Five access points",
                "text": "Reach it from Meadow Beach, Jeremy’s Bay Campground, Jim Charles Point, Jakes Landing or Merrymakedge."
              },
              {
                "title": "Busy trail",
                "text": "Parks Canada asks you to watch for other trail users."
              },
              {
                "title": "No smoking on trails",
                "text": "A notice signed May 15, 2026 prohibits smoking on or within 9 m of a trail, and on beaches."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s hiking list gives no walking time for this trail and no page of its own."
          },
          {
            "label": "Winter",
            "text": "From November 1 to Victoria Day weekend trails are not maintained or patrolled. Expect washed-out or flooded sections and downed trees. The Big Dam and Eel Weir roads are gated from early November, which lengthens the walk to some trailheads."
          },
          {
            "label": "Admission",
            "text": "From November 1 to Victoria Day weekend there are no entry fees. In the 2026 season daily admission was adult $7.25, senior $6.25, family or group $15.00, and youth free."
          },
          {
            "label": "Contact",
            "text": "3005 Main Parkway, Maitland Bridge NS. Administration 902-682-2770 (Monday to Friday, 8:30 a.m. to 4:30 p.m.), kejimkujik@pc.gc.ca. Visitor Centre 902-682-2772, mid-May to October."
          },
          {
            "label": "Emergency",
            "text": "Call 911 and be prepared to wait for help. For wildfire, boating accident, lost person, injury or wildlife emergency, Parks Canada also lists 1-800-565-2224."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking",
          "url": "https://parks.canada.ca/pn-np/ns/kejimkujik/activ/rando-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Harbour Rocks",
      "status": {
        "label": "Winter access",
        "level": "caution",
        "until": "2027-05-21"
      },
      "length": "2.8 km one way",
      "area": "Kejimkujik Seaside",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "The trail crosses coastal forest, bogs and barrens to St. Catherine’s River Beach and Harbour Rocks, with a viewing platform and a scope for seals and seabirds.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Seals and seabirds",
                "text": "A viewing platform and viewing scope look over the coast."
              },
              {
                "title": "Coastal barrens",
                "text": "The route passes through forest and bog before opening onto coastal barrens."
              },
              {
                "title": "Piping plovers",
                "text": "The page mentions piping plovers nesting on the beach."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Beach closures",
                "text": "Park staff close the beach to public access during the plover nesting season."
              },
              {
                "title": "No bikes",
                "text": "A superintendent’s notice signed April 13, 2026 prohibits bicycles and pedal-assist e-bikes on this trail until further notice."
              },
              {
                "title": "No clam harvest",
                "text": "Harvesting soft-shell clams in the lagoons at Little Port Joli Basin and St. Catherine’s River is prohibited."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Remote",
            "text": "Seaside is about 93–99 km by road from the main park (Parks Canada pages disagree), and help may take a long time."
          },
          {
            "label": "Not found",
            "text": "The hiking list gives no walking time for this trail."
          },
          {
            "label": "Winter",
            "text": "From November 1 to Victoria Day weekend trails are not maintained or patrolled. Expect washed-out or flooded sections and downed trees. The Big Dam and Eel Weir roads are gated from early November, which lengthens the walk to some trailheads."
          },
          {
            "label": "Admission",
            "text": "From November 1 to Victoria Day weekend there are no entry fees. In the 2026 season daily admission was adult $7.25, senior $6.25, family or group $15.00, and youth free."
          },
          {
            "label": "Contact",
            "text": "3005 Main Parkway, Maitland Bridge NS. Administration 902-682-2770 (Monday to Friday, 8:30 a.m. to 4:30 p.m.), kejimkujik@pc.gc.ca. Visitor Centre 902-682-2772, mid-May to October."
          },
          {
            "label": "Emergency",
            "text": "Call 911 and be prepared to wait for help. For wildfire, boating accident, lost person, injury or wildlife emergency, Parks Canada also lists 1-800-565-2224."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking",
          "url": "https://parks.canada.ca/pn-np/ns/kejimkujik/activ/rando-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Port Joli Head",
      "status": {
        "label": "Winter access",
        "level": "caution",
        "until": "2027-05-21"
      },
      "length": "4.4 km loop",
      "area": "Kejimkujik Seaside",
      "difficulty": "Difficult",
      "level": "danger",
      "details": {
        "lead": "The loop branches from the Harbour Rocks trail, crosses a bog to a viewing platform over Boyds Cove and follows the coast out to Port Joli Head.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Boyds Cove",
                "text": "A viewing platform looks over the cove after the bog crossing."
              },
              {
                "title": "Rocky headland",
                "text": "The route follows the coast to Port Joli Head."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Rogue waves",
                "text": "Keep back from the water’s edge. Parks Canada warns that rogue waves can wash across the rocks."
              },
              {
                "title": "No bikes",
                "text": "A superintendent’s notice signed April 13, 2026 prohibits bicycles and pedal-assist e-bikes on this trail until further notice."
              },
              {
                "title": "Dogs on leash",
                "text": "Parks Canada says dogs must be kept on a leash."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s hiking list gives no walking time or elevation for this loop."
          },
          {
            "label": "Winter",
            "text": "From November 1 to Victoria Day weekend trails are not maintained or patrolled. Expect washed-out or flooded sections and downed trees. The Big Dam and Eel Weir roads are gated from early November, which lengthens the walk to some trailheads."
          },
          {
            "label": "Admission",
            "text": "From November 1 to Victoria Day weekend there are no entry fees. In the 2026 season daily admission was adult $7.25, senior $6.25, family or group $15.00, and youth free."
          },
          {
            "label": "Contact",
            "text": "3005 Main Parkway, Maitland Bridge NS. Administration 902-682-2770 (Monday to Friday, 8:30 a.m. to 4:30 p.m.), kejimkujik@pc.gc.ca. Visitor Centre 902-682-2772, mid-May to October."
          },
          {
            "label": "Emergency",
            "text": "Call 911 and be prepared to wait for help. For wildfire, boating accident, lost person, injury or wildlife emergency, Parks Canada also lists 1-800-565-2224."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking",
          "url": "https://parks.canada.ca/pn-np/ns/kejimkujik/activ/rando-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Channel Lake",
      "length": "24 km loop",
      "time": "Overnight",
      "area": "Backcountry",
      "difficulty": "Difficult",
      "level": "danger",
      "details": {
        "lead": "An overnight backcountry loop from the Big Dam Lake parking lot: 5 km to Campsite 17, 10.5 km to Campsite 5, then 11 km back.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Esker ridge",
                "text": "The route crosses a high esker ridge."
              },
              {
                "title": "Two campsites",
                "text": "Campsites 17 and 5 sit along the loop."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Still Brook crossing",
                "text": "You must wade Still Brook, about 2 m wide, just before Campsite 5. In spring flood and other high water it is impassable, so ask park staff about water levels first."
              },
              {
                "title": "Register first",
                "text": "Register for backcountry camping at the Visitor Centre. Reservations are recommended."
              },
              {
                "title": "No bikes",
                "text": "A superintendent’s notice signed April 13, 2026 prohibits bicycles and pedal-assist e-bikes on this trail until further notice."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "The backcountry page gives no permit fee, no rating beyond “difficult” on the hiking list, and no water-treatment advice. It was last modified August 6, 2025."
          },
          {
            "label": "Gear",
            "text": "Parks Canada requires suitable footwear and the ability to read a map, use a compass and carry a heavy pack for long distances. Trails are marked with brightly coloured markers."
          },
          {
            "label": "Winter",
            "text": "From November 1 to Victoria Day weekend trails are not maintained or patrolled. Expect washed-out or flooded sections and downed trees. The Big Dam and Eel Weir roads are gated from early November, which lengthens the walk to some trailheads."
          },
          {
            "label": "Admission",
            "text": "From November 1 to Victoria Day weekend there are no entry fees. In the 2026 season daily admission was adult $7.25, senior $6.25, family or group $15.00, and youth free."
          },
          {
            "label": "Contact",
            "text": "3005 Main Parkway, Maitland Bridge NS. Administration 902-682-2770 (Monday to Friday, 8:30 a.m. to 4:30 p.m.), kejimkujik@pc.gc.ca. Visitor Centre 902-682-2772, mid-May to October."
          },
          {
            "label": "Emergency",
            "text": "Call 911 and be prepared to wait for help. For wildfire, boating accident, lost person, injury or wildlife emergency, Parks Canada also lists 1-800-565-2224."
          }
        ],
        "link": {
          "label": "Parks Canada: wilderness hiking",
          "url": "https://parks.canada.ca/pn-np/ns/kejimkujik/activ/camping/arriere-back/ap-randonee-hiking-bc"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Liberty Lake",
      "length": "60.5 km one way",
      "time": "4–5 days",
      "area": "Backcountry",
      "difficulty": "Difficult",
      "level": "danger",
      "details": {
        "lead": "A wild-country route from the Big Dam Lake parking lot to the Eel Weir on the Lower Mersey River, passing campsites 45, 42, W1 and 28.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Wild-country route",
                "text": "The trail varies from a 3 m wide woods road to a narrow path."
              },
              {
                "title": "Side trips",
                "text": "A 12.5 km return side trip follows the West River to Campsite 22, and a 15 km return trip follows Fire Tower Road."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Four to five days",
                "text": "Parks Canada says four days is ample, and experienced hikers prefer five."
              },
              {
                "title": "Best in autumn",
                "text": "The page says autumn is best. In spring, expect wet feet nearly every day."
              },
              {
                "title": "Bikes banned in part",
                "text": "Bicycles are prohibited from the Big Dam parking lot to Lucifee Brook, under the April 13, 2026 notice."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Length conflict",
            "text": "The hiking list gives 56 km one way, the backcountry page heading says 60.5 km and its five segments add up to 63 km."
          },
          {
            "label": "Not found",
            "text": "The page gives no permit fee and no water-treatment advice. It was last modified August 6, 2025."
          },
          {
            "label": "Petroglyphs",
            "text": "A notice signed April 29, 2026 prohibits entering Mi’kmaw petroglyph sites without authorization. Eel Weir is one of the named areas."
          },
          {
            "label": "Gear",
            "text": "Parks Canada requires suitable footwear and the ability to read a map, use a compass and carry a heavy pack for long distances. Watch the markers closely near the West River headwaters."
          },
          {
            "label": "Winter",
            "text": "From November 1 to Victoria Day weekend trails are not maintained or patrolled. Expect washed-out or flooded sections and downed trees. The Big Dam and Eel Weir roads are gated from early November, which lengthens the walk to some trailheads."
          },
          {
            "label": "Admission",
            "text": "From November 1 to Victoria Day weekend there are no entry fees. In the 2026 season daily admission was adult $7.25, senior $6.25, family or group $15.00, and youth free."
          },
          {
            "label": "Contact",
            "text": "3005 Main Parkway, Maitland Bridge NS. Administration 902-682-2770 (Monday to Friday, 8:30 a.m. to 4:30 p.m.), kejimkujik@pc.gc.ca. Visitor Centre 902-682-2772, mid-May to October."
          },
          {
            "label": "Emergency",
            "text": "Call 911 and be prepared to wait for help. For wildfire, boating accident, lost person, injury or wildlife emergency, Parks Canada also lists 1-800-565-2224."
          }
        ],
        "link": {
          "label": "Parks Canada: wilderness hiking",
          "url": "https://parks.canada.ca/pn-np/ns/kejimkujik/activ/camping/arriere-back/ap-randonee-hiking-bc"
        },
        "checked": "December 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '🚗',
      title: 'Inland Park',
      text: 'The main entrance is at Maitland Bridge in southwest Nova Scotia — 3005 Main Parkway.',
      time: 'From Halifax by car',
    },
    {
      icon: '🌊',
      title: 'Kejimkujik Seaside',
      text: 'A separate coastal area at Port Joli on the Atlantic shore, about 93 km from the inland park.',
      time: '1188 St Catherines River Rd',
    },
    {
      icon: '🗺️',
      title: 'Road Trip',
      text: 'See our Halifax to Kejimkujik route for the drive and stops along the way.',
      time: 'Weekend trip',
    },
  ],

  entryPass: {
    title: 'Entry Pass Required',
    text: 'Daily visitor fees apply from the Victoria Day weekend to October 31, or use a Parks Canada Discovery Pass. Youth 17 and under enter free. No entry fees from November 1 to the Victoria Day weekend.',
    buyText: 'Book Jeremy’s Bay campsites, roofed accommodation, and backcountry sites through Parks Canada reservations.',
    url: 'https://reservation.pc.gc.ca',
  },

  stay: [
    {
      icon: '🏕️',
      title: 'Jeremy’s Bay Campground',
      text: 'The park’s main campground, with about 355 sites near Kejimkujik Lake.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '⛺',
      title: 'Roofed Accommodation',
      text: 'Ready-to-camp options for a night under the dark skies without a tent.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '🛶',
      title: 'Backcountry Sites',
      text: 'Paddle-in and hike-in campsites along the lakes and backcountry trails.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
  ],

  practical: [
    {
      icon: '📞',
      title: 'Emergency',
      lines: ['911', 'Park emergencies:', '1-800-565-2224'],
    },
    {
      icon: 'ℹ️',
      title: 'Park Information',
      lines: ['Visitor Centre: 902-682-2772', 'Office: 902-682-2770', 'kejimkujik@pc.gc.ca'],
    },
    {
      icon: '📍',
      title: 'Address',
      text: '3005 Main Parkway, Maitland Bridge, NS B0T 1B0',
    },
    {
      icon: '🌌',
      title: 'Stargazing',
      text: 'Best in fall, winter, and spring on clear nights. Use a red light to keep your night vision.',
    },
    {
      icon: '🐢',
      title: 'Species At Risk',
      text: 'Drive slowly and never handle turtles or snakes — several species here are at risk.',
    },
    {
      icon: '🐕',
      title: 'Dogs',
      text: 'Keep dogs on a leash at all times. Some Seaside beach areas close during plover nesting.',
    },
  ],

  gallery: [],
};

export default KEJIMKUJIK;
