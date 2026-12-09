// Prince Edward Island National Park — данные страницы
// /park/prince-edward-island
//
// Фото: снимок пользователя (/pe/parks/pei-national-park.jpg) — закат над морем,
// тропа через дюны с травой к пляжу; точное место не подтверждено. Галереи нет.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, PEI National Park (главная): песчаные пляжи, красные
//   утёсы, дюны, береговая велодорожка, леса, бухты; доступен круглый год,
//   услуги с мая по октябрь; Cavendish, Greenwich, Ross Lane Beach;
//   кемпинг Cavendish; рыжие лисицы, водоплавающие, славки, цапли;
//   соглашение Toquktmekl (co-management) с Mi'kmaq Epekwitnewaq Kapmntemuow; работы осенью
//   2026 (Ross Lane Beach, дорога кемпинга Cavendish, Greenwich);
//   902-672-6350; pnipe-peinp@pc.gc.ca; 2 Palmers Lane, Charlottetown PE
//   C1A 5V8; рядом — Green Gables Heritage Place и Dalvay-by-the-Sea
//   (национальные исторические места).
// - Parks Canada, Trails (через поиск): Greenwich Dunes 4.6 км т/о/петля;
//   Cavendish Dunelands 2.4 км в одну сторону, лёгкая, плавучий настил —
//   велосипед вести рядом; Homestead Trail — петли MacNeill 10 км и Simpson
//   6 км; Gulf Shore Way East 12.2 км, West 8.5 км в одну сторону.
// - Tourism PEI: кемпинг Stanhope в районе Brackley-Dalvay, рядом Gulf
//   Shore Way.
// - Wikipedia: основан в 1937; 27 км² (на карточке PEI было 226 → 27);
//   ~60 км вдоль северного берега, у залива Св. Лаврентия; пляжи, дюны,
//   пресноводные болота, солёные марши; гнездовья исчезающего зуйка
//   (piping plover), Important Bird Area; дюны Greenwich переданы парку в
//   1998; сильная эрозия берега от зимних штормов; койоты, лисы, еноты,
//   бобры, норки.
// - НЕ использовано: расстояние до Charlottetown, кол-во мест в кемпингах,
//   описание опасных течений (Parks Canada лишь «быстро меняющийся океан»).

const IMAGE = '/pe/parks/pei-national-park.jpg';

export const PRINCE_EDWARD_ISLAND = {
  slug: 'prince-edward-island',
  name: 'Prince Edward Island National Park',
  shortName: 'PEI National Park',
  province: 'Prince Edward Island',
  tag: 'Beaches & Dunes · Est. 1937',
  heroImage: IMAGE,
  heroCaption: 'Prince Edward Island National Park · PEI',
  description:
    'About 60 km of PEI’s north shore — broad sandy beaches, red cliffs, wind-sculpted dunes, and a seaside cycling path. Swim in the Gulf of St. Lawrence, explore the Greenwich dunes, and visit the farm that inspired Anne of Green Gables nearby.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1937' },
    { label: 'Area', value: '27 km²' },
    { label: 'Rating', value: '4.6 ★' },
    { label: 'Coastline', value: '~60 km' },
    { label: 'Visitor Services', value: 'May — Oct' },
    { label: 'Open', value: 'Year-Round' },
  ],

  badges: ['Beaches', 'Red Cliffs', 'Cycling'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 4 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 3 },
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 1 },
  ],

  spotlight: {
    tag: 'Shifting Shores',
    emoji: '🏖️',
    title: 'A Coast Made Of Sand',
    text: 'The park is a narrow ribbon along PEI’s north shore — in places just a few hundred metres wide. Its beaches, dunes, saltmarshes, and wetlands are constantly reshaped by wind, waves, and winter storms, which erode the coast every year. The dunes shelter nesting piping plovers, an endangered shorebird, and the Greenwich dune system — added to the park in 1998 — is one of its wildest corners.',
    stats: [
      { value: '~60 km', label: 'Of north shore', level: 'blue' },
      { value: '1937', label: 'Park created', level: 'gold' },
      { value: '1998', label: 'Greenwich dunes added', level: 'olive' },
      { value: '20+ km', label: 'Gulf Shore Way bike path', level: 'safe' },
    ],
  },

  attractions: [
    {
      name: 'Greenwich Dunes',
      icon: '🏜️',
      tag: 'Iconic',
      tagLevel: 'gold',
      meta: '4.6 km trail over a floating boardwalk to the dunes · Moderate · Greenwich Beach 300 m boardwalk',
      status: {label:'Road closed',level:'closed',until:'2027-05-15'},
      details: {
        "lead": "The Greenwich Dunes Trail crosses homestead fields and a forest, then Bowley Pond on a floating boardwalk, before reaching the dunes. Parks Canada rates it moderate.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Floating boardwalk",
                "text": "The route crosses Bowley Pond on a floating boardwalk on its way to the first view of the dunes."
              },
              {
                "title": "Quieter beach",
                "text": "Greenwich Beach is typically quieter than other park beaches, and a flat boardwalk of about 300 m with handrails leads toward it."
              },
              {
                "title": "Visitor centre",
                "text": "The Greenwich Interpretation Centre at 29 Wild Rose Road opens daily 9 a.m. to 5 p.m., June 8 to September 7 in 2026."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Slippery matting",
                "text": "Parks Canada notes stairs and steep sections over the dune, and says the Tensar matting can be slippery."
              },
              {
                "title": "Stay off the dunes",
                "text": "Walking on the dunes is strictly prohibited. Stay on paths and boardwalks, because dune closures carry a minimum fine of $150."
              },
              {
                "title": "Bikes part way",
                "text": "Only part of the trail can be biked, as far as the junction with the Tlaqatik Trail, then continue on foot."
              },
              {
                "title": "Dogs",
                "text": "Dogs are welcome on trails on a leash no longer than 3 m, but prohibited on all park beaches from April 1 to October 15."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Road work",
            "text": "From October 19, 2026, road and parking work runs between the Greenwich Visitor Information Centre and the trailhead, expected to last until about December 2026. The bulletin says Wild Rose Road is closed until spring 2027. The badge date is an estimate."
          },
          {
            "label": "Conflict",
            "text": "The trail page says 4.6 km one way, while the trails index says “4.6 km return/loop”. Time to complete is not stated."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no dune-ecology or Mi’kmaw content for Greenwich, and no ramp from the Greenwich Beach boardwalk to the sand, only stairs."
          },
          {
            "label": "Season",
            "text": "The park is accessible year-round. Visitor services and most facilities run from mid-May to early autumn, with full services in July and August, and are closed from mid-October to mid-May."
          },
          {
            "label": "Winter",
            "text": "Trails and other facilities are not maintained between Thanksgiving and Victoria Day, and emergency service is limited."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. The shoulder-season rate is adult $5.00, senior $4.25, family or group $10.00, with no dates stated. Parks Canada’s fee table is dated 2022 and carries no year label."
          },
          {
            "label": "Contact",
            "text": "PEI National Park: 902-672-6350, pnipe-peinp@pc.gc.ca, 2 Palmers Lane, Charlottetown PE C1A 5V8."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada Dispatch is 1-877-852-3100. Cell phones do not work in certain areas of the park."
          }
        ],
        "link": {
          "label": "Parks Canada: Greenwich Dunes",
          "url": "https://parks.canada.ca/pn-np/pe/pei-ipe/activ/sentiers-trails/greenwich-dune"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Cavendish Beach',
      icon: '🏖️',
      tag: 'Beaches',
      tagLevel: 'safe',
      meta: 'Main beach with surfguards in summer · Boardwalk, canteen, mobility mats · Cavendish Grove trails closed',
      status: {label:'Off-season',level:'caution',until:'2027-05-15'},
      details: {
        "lead": "Cavendish Beach reaches the sand by a long, flat boardwalk to washrooms, a canteen and picnic areas, then stairs or a multi-level ramp. Surfguards are on duty from early July to early September.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Accessible beach",
                "text": "There is a ramp, accessible washrooms and designated parking. Mobility mats lie at the base of the boardwalk in peak season."
              },
              {
                "title": "Beach wheelchairs",
                "text": "Reserve one at least 2 days ahead on 902-566-7050 or pnipe-peinp@pc.gc.ca."
              },
              {
                "title": "Red cliffs and dunelands",
                "text": "The Cavendish Dunelands trailhead is near the boardwalk, and the Gulf Shore Way West passes the red sandstone cliffs."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Rip currents",
                "text": "Parks Canada says not to fight a rip current: swim out of it, then to shore. Check the flags: red means dangerous surf, purple means jellyfish."
              },
              {
                "title": "No pool floaties",
                "text": "Loungers, inner tubes and blow-up furniture are banned in the water. Watch the rising tide along the cliffs."
              },
              {
                "title": "Check surf online",
                "text": "PEINow posts surf conditions and parking availability in peak season."
              },
              {
                "title": "Dogs",
                "text": "Dogs are welcome on trails on a leash no longer than 3 m, but prohibited on all park beaches from April 1 to October 15."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Closures",
            "text": "From October 14, 2026 through spring 2027 the Cavendish Grove parking lot and parts of the trail network off the Route 6 entrance are closed. Some trails stay reachable from the Cavendish Beach access point. Campground road resurfacing runs until about December 2026."
          },
          {
            "label": "Season",
            "text": "The 2026 day-use season for Cavendish Beach was May 15 to September 30, and the canteen ran from mid-June to early September. Cavendish Campground ran June 9 to September 21, though one section of its page says September 30."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no lifeguard dates beyond “early July to early September”, no beach fee, and no text for the Oceanview cliff closure notice, which is linked but was not read."
          },
          {
            "label": "Season",
            "text": "The park is accessible year-round. Visitor services and most facilities run from mid-May to early autumn, with full services in July and August, and are closed from mid-October to mid-May."
          },
          {
            "label": "Winter",
            "text": "Trails and other facilities are not maintained between Thanksgiving and Victoria Day, and emergency service is limited."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. The shoulder-season rate is adult $5.00, senior $4.25, family or group $10.00, with no dates stated. Parks Canada’s fee table is dated 2022 and carries no year label."
          },
          {
            "label": "Contact",
            "text": "PEI National Park: 902-672-6350, pnipe-peinp@pc.gc.ca, 2 Palmers Lane, Charlottetown PE C1A 5V8."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada Dispatch is 1-877-852-3100. Cell phones do not work in certain areas of the park."
          }
        ],
        "link": {
          "label": "Parks Canada: Cavendish Beach",
          "url": "https://parks.canada.ca/pn-np/pe/pei-ipe/activ/natation-swim/cavendish-main"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Gulf Shore Way',
      icon: '🚲',
      tag: 'Cycling',
      tagLevel: 'blue',
      meta: 'Paved two-way path · West 8.5 km, East 12.2 km, each one way · Helmets mandatory',
      details: {
        "lead": "The Gulf Shore Way is a paved, two-way trail beside the Gulf Shore Parkway, with flat stretches and gentle rolling slopes. Parks Canada rates both sections easy.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "West: Oceanview to North Rustico",
                "text": "8.5 km one way along the top of the red sandstone cliffs, with wheelchair access."
              },
              {
                "title": "East: Dalvay to Brackley",
                "text": "12.2 km one way along the coast from Dalvay Gate to Brackley Beach, with a view over sea birds."
              },
              {
                "title": "Beaches and lighthouse",
                "text": "The route passes the red cliffs of Cavendish, the dunes of Brackley, the Covehead lighthouse and four supervised beaches."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Helmets required",
                "text": "Helmets are mandatory in PEI National Park. Do not race on the trails."
              },
              {
                "title": "Gravel and sand",
                "text": "Parks Canada notes that gravel or sand may be present on the pavement."
              },
              {
                "title": "Dunelands link",
                "text": "Cavendish Dunelands links to the Gulf Shore Way West. Walk your bike across its floating boardwalk."
              },
              {
                "title": "Dogs on leash",
                "text": "Dogs are allowed on the trails on a leash."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailheads",
            "text": "West: 100 Terre Rouge Lane, Cavendish, and 216 Church Hill Road, North Rustico (the trail table says Churchill Road). East: 48 Gulf Shore Parkway, Dalvay, and 4021 Brackley Point Road."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no bike rental vendors or prices, no parking details and no dates for the path itself. The trail-condition table carries old 2023 comments."
          },
          {
            "label": "Length",
            "text": "The sections add up to 20.7 km, and the park’s activities page quotes 20 km of paved multi-use trail."
          },
          {
            "label": "Season",
            "text": "The park is accessible year-round. Visitor services and most facilities run from mid-May to early autumn, with full services in July and August, and are closed from mid-October to mid-May."
          },
          {
            "label": "Winter",
            "text": "Trails and other facilities are not maintained between Thanksgiving and Victoria Day, and emergency service is limited."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. The shoulder-season rate is adult $5.00, senior $4.25, family or group $10.00, with no dates stated. Parks Canada’s fee table is dated 2022 and carries no year label."
          },
          {
            "label": "Contact",
            "text": "PEI National Park: 902-672-6350, pnipe-peinp@pc.gc.ca, 2 Palmers Lane, Charlottetown PE C1A 5V8."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada Dispatch is 1-877-852-3100. Cell phones do not work in certain areas of the park."
          }
        ],
        "link": {
          "label": "Parks Canada: cycling",
          "url": "https://parks.canada.ca/pn-np/pe/pei-ipe/activ/cycl"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Covehead Lighthouse',
      icon: '🗼',
      tag: 'Lighthouse',
      tagLevel: 'danger',
      meta: 'On the Gulf Shore Parkway at Covehead Harbour · Must-see stop between Brackley and Dalvay',
      details: {
        "lead": "Parks Canada lists Covehead Harbour and Covehead Lighthouse among the must-see stops along the Brackley-Dalvay coast, and names the lighthouse on the Gulf Shore Way route.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "On the bike route",
                "text": "The cycling page calls it the “iconic Covehead lighthouse”, one of the sights along the Gulf Shore Way."
              },
              {
                "title": "Harbour and bay",
                "text": "It stands at Covehead Harbour, 1530 Gulf Shore Parkway, Stanhope."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "No bridge jumping",
                "text": "Jumping from the Covehead bridge is prohibited, with a minimum fine of $175."
              },
              {
                "title": "Strong outflow",
                "text": "Parks Canada cautions about strong outflow currents at Robinsons Island and Covehead Bay, and says children should not play in outflow streams."
              },
              {
                "title": "Watercraft",
                "text": "Boats must stay 200 m from designated swimming areas and may not beach in plover closure areas."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no opening hours, no word on whether you can go inside, no date or history for the lighthouse and no parking details."
          },
          {
            "label": "Season",
            "text": "The park is accessible year-round. Visitor services and most facilities run from mid-May to early autumn, with full services in July and August, and are closed from mid-October to mid-May."
          },
          {
            "label": "Winter",
            "text": "Trails and other facilities are not maintained between Thanksgiving and Victoria Day, and emergency service is limited."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. The shoulder-season rate is adult $5.00, senior $4.25, family or group $10.00, with no dates stated. Parks Canada’s fee table is dated 2022 and carries no year label."
          },
          {
            "label": "Contact",
            "text": "PEI National Park: 902-672-6350, pnipe-peinp@pc.gc.ca, 2 Palmers Lane, Charlottetown PE C1A 5V8."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada Dispatch is 1-877-852-3100. Cell phones do not work in certain areas of the park."
          }
        ],
        "link": {
          "label": "Parks Canada: Brackley-Dalvay",
          "url": "https://parks.canada.ca/pn-np/pe/pei-ipe/visit/brackley-dalvay"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Green Gables Heritage Place',
      icon: '🏡',
      tag: 'Nearby History',
      tagLevel: 'purple',
      meta: 'National historic site in Cavendish · Haunted Wood Trail 900 m · Open May 1 to October 31 in 2026',
      status: {label:'Off-season',level:'caution',until:'2027-05-01'},
      details: {
        "lead": "Green Gables Heritage Place is a national historic site beside the park. Parks Canada says L.M. Montgomery drew inspiration for the 1908 novel Anne of Green Gables from the farmstead and its red woodland pathways.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Green Gables House",
                "text": "Rooms where the page says images from the novel blend with Montgomery’s real life experiences."
              },
              {
                "title": "Haunted Wood Trail",
                "text": "A 900 m easy loop of packed gravel, named for the spruce grove in the novel, with exposed roots and a couple of staircases."
              },
              {
                "title": "Balsam Hollow and Lovers Lane",
                "text": "800 m return, easy, with a large stairway near the end. You may turn around before it."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Separate home site",
                "text": "The Haunted Wood Trail can connect to the Cavendish home site, which is run by the Macneill family and has its own admission."
              },
              {
                "title": "Off-season visits",
                "text": "In 2026 the site opened by special appointment April 15 to 30 and November 1 to 30, booked by email, with heritage presentation fees."
              },
              {
                "title": "Busy year",
                "text": "Parks Canada warned to expect very high visitation in 2026."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Hours",
            "text": "In 2026 the site was open daily 9 a.m. to 5 p.m. from May 1 to October 31. Hours for 2027 are not posted yet, so the badge date repeats the 2026 opening."
          },
          {
            "label": "Fees",
            "text": "Daily admission from July 1 to Labour Day: adult $10.00, senior $8.50. Shoulder season: adult $8.25, senior $6.75. Off-season, November 1 to April 30: adult $5.00, senior $4.25. Youth free. The fee page is dated June 2025."
          },
          {
            "label": "Contact",
            "text": "8619 Route 6, Cavendish PE C0A 1M0. Phone 902-963-7874, toll free 1-888-773-8888, greengables@pc.gc.ca."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no builder or construction date for the house, no accessibility details and no dog rules."
          },
          {
            "label": "Winter",
            "text": "Trails and other facilities are not maintained between Thanksgiving and Victoria Day, and emergency service is limited."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada Dispatch is 1-877-852-3100. Cell phones do not work in certain areas of the park."
          }
        ],
        "link": {
          "label": "Parks Canada: Green Gables Heritage Place",
          "url": "https://parks.canada.ca/lhn-nhs/pe/greengables"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Dalvay-by-the-Sea',
      icon: '🏰',
      tag: 'Nearby History',
      tagLevel: 'olive',
      meta: 'Queen Anne Revival estate on the Brackley-Dalvay coast · Seasonal resort · Grounds open year-round',
      status: {label:'Off-season',level:'caution',until:'2027-05-01'},
      details: {
        "lead": "Dalvay-by-the-Sea National Historic Site is an exquisite Queen Anne Revival-style estate, once a summer home owned by a wealthy oil tycoon. It stands inside the park, overlooking Dalvay Lake and the ocean.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Architecture",
                "text": "Parks Canada calls it a fine example of Queen Anne Revival architecture."
              },
              {
                "title": "On screen",
                "text": "It is the fictional White Sands Hotel in the Anne of Green Gables movies and the TV series Road to Avonlea."
              },
              {
                "title": "Grounds and trails",
                "text": "Stroll the grounds, rent bicycles, explore the park trails and beaches, or dine in the restaurant."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Resort in season",
                "text": "It runs as a seasonal resort under a lease with Parks Canada. From June to the end of September its interior is open to overnight guests and day visitors who dine there."
              },
              {
                "title": "Grounds open",
                "text": "Parks Canada says the grounds are open year-round."
              },
              {
                "title": "Gulf Shore Way",
                "text": "The Gulf Shore Way East starts at Dalvay, 48 Gulf Shore Parkway."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The hours page says “May to mid October” and the visit page says the resort runs from June to the end of September. The badge uses May 1, 2027 as an estimate."
          },
          {
            "label": "Contact",
            "text": "16 Cottage Crescent, Dalvay PE C0A 1P0. Resort reservations and restaurant 902-672-2048 or 1-888-366-2955. Parks Canada 902-672-6350."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here do not name the oil tycoon or give a construction date, and give no accessibility details, dog rules or Dalvay admission prices. Youth are free."
          },
          {
            "label": "Winter",
            "text": "Trails and other facilities are not maintained between Thanksgiving and Victoria Day, and emergency service is limited."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada Dispatch is 1-877-852-3100. Cell phones do not work in certain areas of the park."
          }
        ],
        "link": {
          "label": "Parks Canada: Dalvay-by-the-Sea",
          "url": "https://parks.canada.ca/lhn-nhs/pe/dalvay"
        },
        "checked": "December 2026"
      },
    },
  ],

  wildlifeWarning:
    'Red foxes live in the park — never feed them or leave food out; wildlife that gets used to human food becomes a danger to itself and to people. Endangered piping plovers nest on the beaches: respect closed areas and keep dogs on a leash.',
  wildlife: [
    { name: 'Red Fox', level: 'caution', chance: '★★★★☆ Common' },
    { name: 'Great Blue Heron', level: 'safe', chance: '★★★☆☆ Coastal bays' },
    { name: 'Piping Plover', level: 'safe', chance: '★☆☆☆☆ Endangered' },
    { name: 'Waterfowl', level: 'safe', chance: '★★★☆☆ Wetlands' },
    { name: 'Beaver', level: 'safe', chance: '★★☆☆☆ Ponds' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'June — August',
      level: 'safe',
      text: 'Beach season — swimming, sandcastles, cycling, and camping. Reserve Cavendish and Stanhope campsites early.',
      rating: 5,
      note: 'Beach season',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September — October',
      level: 'danger',
      text: 'Quiet beaches and great cycling weather. In fall 2026, roadwork affects parts of Cavendish, Greenwich, and Ross Lane Beach.',
      rating: 4,
      note: 'Quiet season',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'May',
      level: 'olive',
      text: 'Visitor services begin in May. Cool weather and empty beaches.',
      rating: 3,
      note: 'Services open',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'November — April',
      level: 'caution',
      text: 'The park is accessible year-round, but visitor services are closed. Winter storms reshape the coast.',
      rating: 1,
      note: 'No services',
    },
  ],

  trailsNote: {
    title: 'Water Safety On The Gulf',
    text: 'Parks Canada does not rank its trails by popularity, so this list starts with the Cavendish dune trail, the Greenwich dunes and the two Gulf Shore Way sections. The ocean here changes quickly: check conditions before swimming, stay on boardwalks and marked trails to protect the dunes, and walk your bike across the floating boardwalk at Cavendish. Trails are not maintained between Thanksgiving and Victoria Day.',
  },

  trailsUrl: 'https://www.parks.canada.ca/pn-np/pe/pei-ipe/activ/sentiers-trails',
  trailsLinkLabel: 'All Trails On Parks Canada',
  trails: [
    {
      "name": "Cavendish Dunelands",
      "length": "2.4 km one way",
      "area": "Cavendish dunes & ponds",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "A flat to gently rolling path with views of sand dunes and freshwater ponds, linking to the Homestead trails and the Gulf Shore Way West.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Dunes and ponds",
                "text": "Parks Canada promises stunning views of sand dunes and freshwater ponds."
              },
              {
                "title": "Links",
                "text": "It connects to the Homestead trails and to the Gulf Shore Way West."
              },
              {
                "title": "Bike friendly",
                "text": "Suitable for most bikes. Hybrid or mountain bikes are recommended."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Floating boardwalk",
                "text": "Walk your bike across the floating boardwalk."
              },
              {
                "title": "Dogs on leash",
                "text": "Dogs are welcome on trails on a leash no longer than 3 m, but prohibited on all park beaches from April 1 to October 15."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "590 Grahams Lane, Cavendish. Surface is paved gravel. A notice closes the Cavendish Grove lot and part of the trail network through spring 2027, but it does not say whether Dunelands is affected."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no walking time for this trail."
          },
          {
            "label": "Conditions",
            "text": "Trails are not maintained between Thanksgiving and Victoria Day, and emergency service is limited. The trail pages date from 2024, and road work notices from October 2026 may affect access."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. The shoulder-season rate is adult $5.00, senior $4.25, family or group $10.00, with no dates stated. Parks Canada’s fee table is dated 2022 and carries no year label."
          },
          {
            "label": "Contact",
            "text": "PEI National Park: 902-672-6350, pnipe-peinp@pc.gc.ca, 2 Palmers Lane, Charlottetown PE C1A 5V8."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada Dispatch is 1-877-852-3100. Cell phones do not work in certain areas of the park."
          }
        ],
        "link": {
          "label": "Parks Canada: Cavendish Dunelands",
          "url": "https://parks.canada.ca/pn-np/pe/pei-ipe/activ/sentiers-trails/cavendish-dune"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Greenwich Dunes",
      "status": {
        "label": "Road closed",
        "level": "closed",
        "until": "2027-05-15"
      },
      "length": "4.6 km",
      "area": "Greenwich",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "The route crosses homestead fields, a forest stand and Bowley Pond on a floating boardwalk, toward the first view of the Greenwich dunes.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Floating boardwalk",
                "text": "The trail crosses Bowley Pond on a floating boardwalk."
              },
              {
                "title": "Dune views",
                "text": "It builds to the first sight of the majestic Greenwich dunes."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Slippery matting",
                "text": "There are stairs and steep sections over the dune, and Parks Canada says Tensar matting can be slippery."
              },
              {
                "title": "Bikes part way",
                "text": "Bikes can go as far as the junction with the Tlaqatik Trail, then continue on foot."
              },
              {
                "title": "Stay off the dunes",
                "text": "Walking on the dunes is strictly prohibited, with a minimum fine of $150 for entering closed dune areas."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Road work",
            "text": "From October 19, 2026, road and parking work runs between the Greenwich Visitor Information Centre and the trailhead, expected until about December 2026. The bulletin says Wild Rose Road is closed until spring 2027. The badge date is an estimate."
          },
          {
            "label": "Conflict",
            "text": "The trail page says 4.6 km one way, the trails index says “4.6 km return/loop”. Time is not stated."
          },
          {
            "label": "Trailhead",
            "text": "61 Greenwich Road, Route 313, Greenwich. Packed gravel, flat to gently rolling."
          },
          {
            "label": "Conditions",
            "text": "Trails are not maintained between Thanksgiving and Victoria Day, and emergency service is limited. The trail pages date from 2024, and road work notices from October 2026 may affect access."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. The shoulder-season rate is adult $5.00, senior $4.25, family or group $10.00, with no dates stated. Parks Canada’s fee table is dated 2022 and carries no year label."
          },
          {
            "label": "Contact",
            "text": "PEI National Park: 902-672-6350, pnipe-peinp@pc.gc.ca, 2 Palmers Lane, Charlottetown PE C1A 5V8."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada Dispatch is 1-877-852-3100. Cell phones do not work in certain areas of the park."
          }
        ],
        "link": {
          "label": "Parks Canada: Greenwich Dunes",
          "url": "https://parks.canada.ca/pn-np/pe/pei-ipe/activ/sentiers-trails/greenwich-dune"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Gulf Shore Way West",
      "length": "8.5 km one way",
      "area": "Oceanview to North Rustico",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "A paved, multi-use trail along the top of the red sandstone cliffs, for walking, jogging, cycling or rollerblading. Parks Canada lists wheelchair access.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Red sandstone cliffs",
                "text": "The path skirts the top of the cliffs."
              },
              {
                "title": "Suits most riders",
                "text": "Parks Canada says it is suitable for all bikes and most skill levels."
              },
              {
                "title": "Lookout and sea birds",
                "text": "The trail page lists a lookout and sea birds."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Helmets required",
                "text": "Helmets are mandatory in PEI National Park. Do not race on the trails."
              },
              {
                "title": "Dogs on leash",
                "text": "Dogs are welcome on trails on a leash no longer than 3 m, but prohibited on all park beaches from April 1 to October 15."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailheads",
            "text": "Oceanview, 100 Terre Rouge Lane, Cavendish, and 216 Church Hill Road, North Rustico. The trail table writes Churchill Road."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no walking time and no bike rental details."
          },
          {
            "label": "Conditions",
            "text": "Trails are not maintained between Thanksgiving and Victoria Day, and emergency service is limited. The trail pages date from 2024, and road work notices from October 2026 may affect access."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. The shoulder-season rate is adult $5.00, senior $4.25, family or group $10.00, with no dates stated. Parks Canada’s fee table is dated 2022 and carries no year label."
          },
          {
            "label": "Contact",
            "text": "PEI National Park: 902-672-6350, pnipe-peinp@pc.gc.ca, 2 Palmers Lane, Charlottetown PE C1A 5V8."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada Dispatch is 1-877-852-3100. Cell phones do not work in certain areas of the park."
          }
        ],
        "link": {
          "label": "Parks Canada: Gulf Shore Way West",
          "url": "https://parks.canada.ca/pn-np/pe/pei-ipe/activ/sentiers-trails/gulf-shore"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Gulf Shore Way East",
      "length": "12.2 km one way",
      "area": "Dalvay to Brackley",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "A paved, multi-use trail along the coast from Dalvay Gate all the way to Brackley Beach, for walking, jogging, cycling or rollerblading.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Coastal route",
                "text": "The path follows the coast between Dalvay and Brackley Beach."
              },
              {
                "title": "Flat asphalt",
                "text": "Parks Canada lists asphalt, flat, suitable for all bikes."
              },
              {
                "title": "Restrooms and lookout",
                "text": "The trail page lists restrooms, accessible facilities, a lookout and sea birds."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Gravel and sand",
                "text": "Gravel or sand may be present on the pavement."
              },
              {
                "title": "Helmets required",
                "text": "Helmets are mandatory in PEI National Park."
              },
              {
                "title": "Dogs on leash",
                "text": "Dogs are welcome on trails on a leash no longer than 3 m, but prohibited on all park beaches from April 1 to October 15."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailheads",
            "text": "Dalvay, 48 Gulf Shore Parkway, and Brackley, 4021 Brackley Point Road."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no walking time and no bike rental details."
          },
          {
            "label": "Conditions",
            "text": "Trails are not maintained between Thanksgiving and Victoria Day, and emergency service is limited. The trail pages date from 2024, and road work notices from October 2026 may affect access."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. The shoulder-season rate is adult $5.00, senior $4.25, family or group $10.00, with no dates stated. Parks Canada’s fee table is dated 2022 and carries no year label."
          },
          {
            "label": "Contact",
            "text": "PEI National Park: 902-672-6350, pnipe-peinp@pc.gc.ca, 2 Palmers Lane, Charlottetown PE C1A 5V8."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada Dispatch is 1-877-852-3100. Cell phones do not work in certain areas of the park."
          }
        ],
        "link": {
          "label": "Parks Canada: Gulf Shore Way East",
          "url": "https://parks.canada.ca/pn-np/pe/pei-ipe/activ/sentiers-trails/gulf-east-est"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Cavendish Grove",
      "status": {
        "label": "Partly closed",
        "level": "caution",
        "until": "2027-05-15"
      },
      "length": "12 km loop",
      "area": "Sugar maple stand",
      "difficulty": "Mixed trails",
      "level": "safe",
      "details": {
        "lead": "A day-use area opened in summer 2007, named for a large stand of sugar maples, a rarity on Prince Edward Island. Its trails serve cycling and hiking, with views of beaches, dunes, ponds and salt marshes.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Sugar maples",
                "text": "Parks Canada calls the large sugar maple stand a rarity on the island."
              },
              {
                "title": "Short links",
                "text": "Clark’s Lane (1.2 km one way) and the Cavendish Beach Trail (1.1 km one way) start here and connect to Cavendish Dunelands."
              },
              {
                "title": "Varied views",
                "text": "Over 12 km of trails look out over beaches, dunes, freshwater ponds and salt marshes."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Access via the beach",
                "text": "Some sections of the trail network stay reachable from the Cavendish Beach access point on the north side."
              },
              {
                "title": "Dogs on leash",
                "text": "Dogs are welcome on trails on a leash no longer than 3 m, but prohibited on all park beaches from April 1 to October 15."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Closure",
            "text": "From October 14, 2026 through spring 2027, the Cavendish Grove parking lot and parts of the trail network off the Route 6 entrance are closed. The badge date is an estimate."
          },
          {
            "label": "Conflict",
            "text": "The Grove page says it is not maintained from September 30 to Victoria Day, with washrooms and the kitchen shelter closed. The trail index says Thanksgiving."
          },
          {
            "label": "Not found",
            "text": "The Grove page gives no loop length, difficulty or surface. The index lists 12 km, loop, 8780 Route 6."
          },
          {
            "label": "Conditions",
            "text": "Trails are not maintained between Thanksgiving and Victoria Day, and emergency service is limited. The trail pages date from 2024, and road work notices from October 2026 may affect access."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. The shoulder-season rate is adult $5.00, senior $4.25, family or group $10.00, with no dates stated. Parks Canada’s fee table is dated 2022 and carries no year label."
          },
          {
            "label": "Contact",
            "text": "PEI National Park: 902-672-6350, pnipe-peinp@pc.gc.ca, 2 Palmers Lane, Charlottetown PE C1A 5V8."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada Dispatch is 1-877-852-3100. Cell phones do not work in certain areas of the park."
          }
        ],
        "link": {
          "label": "Parks Canada: Cavendish Grove",
          "url": "https://parks.canada.ca/pn-np/pe/pei-ipe/activ/sentiers-trails/boise-grove"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Homestead – MacNeill Loop",
      "length": "10 km stacked loop",
      "area": "Cavendish",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "The longer of two stacked Homestead loops, on packed gravel with gently rolling sections and some exposed roots.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Hike or ride",
                "text": "Parks Canada recommends hybrid or mountain bikes if you cycle."
              },
              {
                "title": "Lookout",
                "text": "The trail page lists restrooms, accessible facilities and a lookout."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Exposed roots",
                "text": "The surface is packed gravel, flat with gently rolling sections and some exposed roots."
              },
              {
                "title": "Dogs on leash",
                "text": "Dogs are welcome on trails on a leash no longer than 3 m, but prohibited on all park beaches from April 1 to October 15."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "355 Grahams Lane, Cavendish."
          },
          {
            "label": "Conflict",
            "text": "The trail-condition table on the index carries a 2023 note that the Homestead loops are “closed, bridge(s) out”. The loop pages mention no closure, and the 2023 comment may be out of date."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no walking time."
          },
          {
            "label": "Conditions",
            "text": "Trails are not maintained between Thanksgiving and Victoria Day, and emergency service is limited. The trail pages date from 2024, and road work notices from October 2026 may affect access."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. The shoulder-season rate is adult $5.00, senior $4.25, family or group $10.00, with no dates stated. Parks Canada’s fee table is dated 2022 and carries no year label."
          },
          {
            "label": "Contact",
            "text": "PEI National Park: 902-672-6350, pnipe-peinp@pc.gc.ca, 2 Palmers Lane, Charlottetown PE C1A 5V8."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada Dispatch is 1-877-852-3100. Cell phones do not work in certain areas of the park."
          }
        ],
        "link": {
          "label": "Parks Canada: Homestead – MacNeill",
          "url": "https://parks.canada.ca/pn-np/pe/pei-ipe/activ/sentiers-trails/homestead-macneill"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Homestead – Simpson Loop",
      "length": "6 km stacked loop",
      "area": "Cavendish",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "The shorter of the two stacked Homestead loops, from the same trailhead, with the same packed gravel and some exposed roots.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Shorter option",
                "text": "It shares its trailhead with the 10 km MacNeill Loop."
              },
              {
                "title": "Hike or ride",
                "text": "Parks Canada recommends hybrid or mountain bikes if you cycle."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Exposed roots",
                "text": "The surface is packed gravel, flat with gently rolling sections and some exposed roots."
              },
              {
                "title": "Dogs on leash",
                "text": "Dogs are welcome on trails on a leash no longer than 3 m, but prohibited on all park beaches from April 1 to October 15."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "355 Grahams Lane, Cavendish."
          },
          {
            "label": "Conflict",
            "text": "A 2023 note in the trail-condition table says “bridge(s) out”. The loop page mentions no closure, so the status is unverified."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no walking time."
          },
          {
            "label": "Conditions",
            "text": "Trails are not maintained between Thanksgiving and Victoria Day, and emergency service is limited. The trail pages date from 2024, and road work notices from October 2026 may affect access."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. The shoulder-season rate is adult $5.00, senior $4.25, family or group $10.00, with no dates stated. Parks Canada’s fee table is dated 2022 and carries no year label."
          },
          {
            "label": "Contact",
            "text": "PEI National Park: 902-672-6350, pnipe-peinp@pc.gc.ca, 2 Palmers Lane, Charlottetown PE C1A 5V8."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada Dispatch is 1-877-852-3100. Cell phones do not work in certain areas of the park."
          }
        ],
        "link": {
          "label": "Parks Canada: Homestead – Simpson",
          "url": "https://parks.canada.ca/pn-np/pe/pei-ipe/activ/sentiers-trails/homestead-simpson"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Bubbling Springs",
      "length": "2.5 km loop",
      "area": "Stanhope · Long Pond",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "A favourite among birdwatchers, with lookouts that give great views of waterfowl at Long Pond.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Waterfowl lookouts",
                "text": "Lookouts overlook the waterfowl at Long Pond."
              },
              {
                "title": "Easy surface",
                "text": "Grass and packed gravel, flat with gently rolling sections."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Exposed roots",
                "text": "Watch for exposed roots. Parks Canada recommends hybrid or mountain bikes if you cycle."
              },
              {
                "title": "Same trailhead as Farmlands",
                "text": "The 2.8 km Farmlands loop starts at the same lot and passes near an archaeological dig site."
              },
              {
                "title": "Dogs on leash",
                "text": "Dogs are welcome on trails on a leash no longer than 3 m, but prohibited on all park beaches from April 1 to October 15."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "735 Gulf Shore Parkway, Stanhope."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no walking time."
          },
          {
            "label": "Conditions",
            "text": "Trails are not maintained between Thanksgiving and Victoria Day, and emergency service is limited. The trail pages date from 2024, and road work notices from October 2026 may affect access."
          },
          {
            "label": "Admission",
            "text": "Daily admission: adult $10.00, senior $8.75, family or group $19.50, youth 17 and under free. The shoulder-season rate is adult $5.00, senior $4.25, family or group $10.00, with no dates stated. Parks Canada’s fee table is dated 2022 and carries no year label."
          },
          {
            "label": "Contact",
            "text": "PEI National Park: 902-672-6350, pnipe-peinp@pc.gc.ca, 2 Palmers Lane, Charlottetown PE C1A 5V8."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada Dispatch is 1-877-852-3100. Cell phones do not work in certain areas of the park."
          }
        ],
        "link": {
          "label": "Parks Canada: Bubbling Springs",
          "url": "https://parks.canada.ca/pn-np/pe/pei-ipe/activ/sentiers-trails/bubbling"
        },
        "checked": "December 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '🌉',
      title: 'By Car',
      text: 'Cross the Confederation Bridge from New Brunswick or take the ferry from Nova Scotia, then drive to the north shore.',
      time: 'Cavendish, Brackley-Dalvay, Greenwich',
    },
    {
      icon: '✈️',
      title: 'By Plane',
      text: 'Fly into Charlottetown, then drive north to the park’s beaches.',
      time: 'Then continue by car',
    },
    {
      icon: '🚲',
      title: 'By Bike',
      text: 'The Gulf Shore Way links beaches and campgrounds along the coast.',
      time: 'Bring your bike',
    },
  ],

  entryPass: {
    title: 'Entry Pass Required',
    text: 'Daily visitor fees apply in season, or use a Parks Canada Discovery Pass. Youth 17 and under enter free.',
    buyText: 'Reserve campsites at Cavendish and Stanhope through Parks Canada reservations.',
    url: 'https://reservation.pc.gc.ca',
  },

  stay: [
    {
      icon: '🏕️',
      title: 'Cavendish Campground',
      text: 'The park’s campground in the Cavendish area, near the beach.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '⛺',
      title: 'Stanhope Campground',
      text: 'A full-service campground in the Brackley-Dalvay area, with easy access to the Gulf Shore Way.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '🏘️',
      title: 'Cavendish & Charlottetown',
      text: 'Cottages, inns, and hotels near the park and in PEI’s capital.',
      links: [
        { label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Cavendish+PEI', level: 'blue' },
        { label: 'Airbnb', url: 'https://www.airbnb.ca/s/Cavendish--Prince-Edward-Island', level: 'danger' },
      ],
    },
  ],

  practical: [
    {
      icon: '📞',
      title: 'Emergency',
      lines: ['911', 'Park office:', '902-672-6350'],
    },
    {
      icon: 'ℹ️',
      title: 'Park Information',
      lines: ['902-672-6350', 'pnipe-peinp@pc.gc.ca'],
    },
    {
      icon: '📍',
      title: 'Mailing Address',
      text: '2 Palmers Lane, Charlottetown, PE C1A 5V8',
    },
    {
      icon: '🦊',
      title: 'Don’t Feed Foxes',
      text: 'Feeding foxes harms them. Keep food packed away at beaches and campsites.',
    },
    {
      icon: '🚧',
      title: 'Fall 2026 Work',
      text: 'Ross Lane Beach coastal access is closed until spring 2027; roadwork at Cavendish and Greenwich until about December 2026.',
    },
    {
      icon: '🪶',
      title: 'Mi’kmaq Partnership',
      text: 'Parks Canada and the Mi’kmaq of Epekwitk (PEI) work together under a co-management agreement.',
    },
  ],

  gallery: [],
};

export default PRINCE_EDWARD_ISLAND;
