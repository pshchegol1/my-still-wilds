// Forillon National Park — данные страницы /park/forillon
//
// Фото: снимок пользователя (/qc/parks/forillon.jpg) — обрывистые скалы над
// заливом, смотровая площадка и синее море.
// Достопримечательности с иконками, галереи нет.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, Forillon (главная): почти 245 км² между морем, скалами и
//   лесом; киты видны с берега; ископаемые; Grande-Grave; кормить животных
//   строго запрещено; 122 boul. de Gaspé, Gaspé QC G4X 0B1; администрация
//   418-368-5505; информация 1-888-773-8888; бронь 1-877-737-3783;
//   Dispatch (ЧП) 1-800-762-1422; экстренно 911.
// - Parks Canada, Hiking: Les Graves от Grande-Grave 15.2 км т/о, 4-5 ч;
//   от L'Anse-aux-Amérindiens 8 км т/о, 2-3 ч, маяк Cap-Gaspé на скале 95 м,
//   «Land's End»; Mont-Saint-Alban — смотровая башня на 285 м, от
//   Cap-Bon-Ami 3.6 км т/о до башни, первый км крутой; La Chute — 1 км петля,
//   водопад 17 м; Du Banc 4 км т/о — вид на маяк Cap-des-Rosiers, Irish
//   Memorial; Le Castor 2.9 км — бобры; Les Crêtes 33.2 км т/о, 13 ч,
//   бэккантри; собаки только на поводке.
// - Parks Canada, Frontcountry camping: три кемпинга (Petit-Gaspé — юг,
//   лес; Des-Rosiers — север, у моря; Cap-Bon-Ami); oTENTik в Petit-Gaspé и
//   Des-Rosiers; micrOcube в Des-Rosiers. Cap-Bon-Ami — только палатки
//   (Hipcamp / Lonely Planet).
// - Wikipedia: основан 8 июня 1970 — первый нацпарк Канады в Квебеке;
//   244 км²; восточная оконечность полуострова Гаспе, конец Аппалачей;
//   изъятие земель у 225 семей; Mi'kmaq; Fort Péninsule (ВМВ) у Penouille;
//   International Appalachian Trail заканчивается у Cap Gaspé; черные
//   медведи, лоси, рыси, лисы, бобры; колонии морских птиц, киты, тюлени;
//   164,130 посетителей в 2022-23.
// - Сезон кемпингов «конец мая — середина октября» — Hipcamp, на странице
//   с «check dates». Виды китов не перечислены — источники не проверены.
// - НЕ ЗАБЫТЬ: площадь в qc.js 240 км², в all-parks 244 — сказано
//   пользователю.

const IMAGE = '/qc/parks/forillon.jpg';

export const FORILLON = {
  slug: 'forillon',
  name: 'Forillon National Park',
  shortName: 'Forillon',
  province: 'Quebec',
  tag: 'Land’s End Of The Gaspé · Est. 1970',
  heroImage: IMAGE,
  heroCaption: 'Forillon National Park · QC',
  description:
    'Where the Appalachian Mountains end and drop into the sea. Limestone cliffs, pebble beaches, and a lighthouse at the tip of the Gaspé Peninsula — with whales and seals offshore and black bears and moose in the forest.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1970' },
    { label: 'Area', value: '244 km²' },
    { label: 'Rating', value: '4.7 ★' },
    { label: 'Cap-Gaspé Cliff', value: '95 m' },
    { label: 'Campgrounds', value: '3' },
    { label: 'Quebec', value: 'First National Park' },
  ],

  badges: ['Land’s End', 'Whale Watching', 'Appalachian Trail'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 4 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 2 },
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 1 },
  ],

  spotlight: {
    tag: 'End Of The Land',
    emoji: '🗻',
    title: 'Where The Appalachians Meet The Sea',
    text: 'The Appalachian Mountains run for thousands of kilometres — and Forillon is where they finally end, dropping into the Gulf of St. Lawrence. The International Appalachian Trail finishes at Cap Gaspé, where a lighthouse stands on a 95-metre cliff. Created in 1970, Forillon was Quebec’s first national park. Its creation also has a painful side: 225 families were expropriated from their land to make it.',
    stats: [
      { value: '95 m', label: 'Cliff under Cap-Gaspé lighthouse', level: 'gold' },
      { value: '1970', label: 'Quebec’s first national park', level: 'safe' },
      { value: '225', label: 'Families expropriated', level: 'danger' },
      { value: '285 m', label: 'Mont-Saint-Alban tower', level: 'blue' },
    ],
  },

  attractions: [
    {
      name: 'Cap-Gaspé & Land’s End',
      icon: '🗼',
      iconSrc: '/icons/attractions/lighthouse-thin.svg',
      tag: 'Iconic',
      tagLevel: 'gold',
      meta: 'Lighthouse on a 95 m cliff · Les Graves trail from Grande-Grave or L’Anse-aux-Amérindiens · Land’s End at the cliff base',
      status: {label:'Off-season',level:'caution',until:'2027-05-30'},
      details: {
        "lead": "The Cap-Gaspé lighthouse sits on a 95 m cliff. It is solar powered and fully automated, and Land’s End lies at the base of the cliff, reached by trail.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "From Grande-Grave",
                "text": "Les Graves: 15.2 km return, 4 to 5 hours, 532 m of elevation gain."
              },
              {
                "title": "From L’Anse-aux-Amérindiens",
                "text": "The trail is 8 km return, 2 to 3 hours, 310 m gain. The gravel road is 6.4 km return, 1.5 to 2.5 hours, 172 m gain."
              },
              {
                "title": "Lighthouse and Land’s End",
                "text": "The lighthouse stands above the cliff, and the trail continues down to Land’s End at its base."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "By bike",
                "text": "Cyclists may use only the gravel road between L’Anse-aux-Amérindiens and Cap-Gaspé."
              },
              {
                "title": "Water hazards",
                "text": "Parks Canada warns of strong wind and currents near Cap-Gaspé, and reefs and shoals. Shore travel is prohibited between Cap-Gaspé and the south-east end of Cap-Bon-Ami beach."
              },
              {
                "title": "Off-season",
                "text": "Parks Canada says trails and infrastructure are not maintained once the season ends in mid-October."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "The 2026 operating season ended October 15. The park stays accessible year-round, but trails and infrastructure are not maintained off-season, and the north and south gates close after the first snow."
          },
          {
            "label": "Admission",
            "text": "2026 daily rates: adult $10.00, senior $8.75, family or group $19.50 from June 25 to September 1. Adult $7.25 in the shoulder seasons. Youth 17 and under are free. 2027 rates are not yet posted."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s hiking page says several trails belong to the International Appalachian Trail but does not name them, so it is not confirmed for Les Graves. The lighthouse has no dedicated page."
          },
          {
            "label": "Contact",
            "text": "122 boul. de Gaspé, Gaspé QC. Administration 418-368-5505, information line 1-888-773-8888, reservations 1-877-737-3783."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada’s pages list the 24-hour dispatch line as 1-888-762-1422 on the home page and 1-800-762-1422 on the winter page, so confirm which is current."
          }
        ],
        "link": {
          "label": "Parks Canada: Hiking",
          "url": "https://parks.canada.ca/pn-np/qc/forillon/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Mont-Saint-Alban Tower',
      icon: '🔭',
      tag: 'Viewpoint',
      tagLevel: 'blue',
      meta: 'Observation tower at 285 m · 3.6 km return from Cap-Bon-Ami, 1.5 to 2 hours · First kilometre is steep',
      status: {label:'Off-season',level:'caution',until:'2027-05-30'},
      details: {
        "lead": "The tower stands at 285 m altitude. The shortest route starts at Cap-Bon-Ami and is 3.6 km return, 1.5 to 2 hours, with 325 m of elevation gain.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "From Cap-Bon-Ami",
                "text": "Tower and back is 3.6 km. A loop is 7.9 km, 3 to 4 hours, with 421 m of gain."
              },
              {
                "title": "From Petit-Gaspé",
                "text": "Tower and back is 5.3 km, 1 to 2 hours, 282 m of gain."
              },
              {
                "title": "From Grande-Grave",
                "text": "Tower and back is 5 km, 1 to 2 hours."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Steep start",
                "text": "The first kilometre from Cap-Bon-Ami is steep."
              },
              {
                "title": "Dogs and bikes",
                "text": "Dogs must be on a leash at all times. Cycling is banned on hiking trails."
              },
              {
                "title": "Off-season",
                "text": "Parks Canada says trails and infrastructure are not maintained once the season ends in mid-October."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "The 2026 operating season ended October 15. The park stays accessible year-round, but trails and infrastructure are not maintained off-season, and the north and south gates close after the first snow."
          },
          {
            "label": "Admission",
            "text": "2026 daily rates: adult $10.00, senior $8.75, family or group $19.50 from June 25 to September 1. Adult $7.25 in the shoulder seasons. Youth 17 and under are free. 2027 rates are not yet posted."
          },
          {
            "label": "Not found",
            "text": "Parks Canada gives the altitude of the site but not the height of the tower itself, and no description of the view."
          },
          {
            "label": "Contact",
            "text": "122 boul. de Gaspé, Gaspé QC. Administration 418-368-5505, information line 1-888-773-8888, reservations 1-877-737-3783."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada’s pages list the 24-hour dispatch line as 1-888-762-1422 on the home page and 1-800-762-1422 on the winter page, so confirm which is current."
          }
        ],
        "link": {
          "label": "Parks Canada: Hiking",
          "url": "https://parks.canada.ca/pn-np/qc/forillon/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Grande-Grave',
      icon: '🏚️',
      tag: 'Heritage',
      tagLevel: 'purple',
      meta: 'Hyman & Sons store in an 1864 house · Start of the Les Graves trail · Gavey-Bartlett houses area closed',
      status: {label:'Closed for season',level:'caution',until:'2027-05-30'},
      details: {
        "lead": "The Hyman & Sons store is on the ground floor of the house William Hyman built in 1864, at the start of the Les Graves trail.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Company store",
                "text": "The store sells “company store” goods in the Hyman house."
              },
              {
                "title": "Screening room",
                "text": "The video “Time and Tide Remembered” is shown in a screening room."
              },
              {
                "title": "Warehouse exhibit",
                "text": "An exhibit covers the early 20th-century cod trade."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Les Parages",
                "text": "A 2 km loop, 1 hour, 148 m of gain, starts in Grande-Grave. Parks Canada says the sites come alive in summer."
              },
              {
                "title": "Closed area",
                "text": "The Gavey-Bartlett heritage houses area is closed until further notice for visitor safety."
              },
              {
                "title": "Whale cruise",
                "text": "Whale cruises leave from Grande-Grave harbour in season."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "The Hyman store is closed for the 2026 season. No 2026 hours were published."
          },
          {
            "label": "Admission",
            "text": "2026 daily rates: adult $10.00, senior $8.75, family or group $19.50 from June 25 to September 1. Adult $7.25 in the shoulder seasons. Youth 17 and under are free. 2027 rates are not yet posted."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages give no interpretation programme schedule for Grande-Grave."
          },
          {
            "label": "Contact",
            "text": "122 boul. de Gaspé, Gaspé QC. Administration 418-368-5505, information line 1-888-773-8888, reservations 1-877-737-3783."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada’s pages list the 24-hour dispatch line as 1-888-762-1422 on the home page and 1-800-762-1422 on the winter page, so confirm which is current."
          }
        ],
        "link": {
          "label": "Parks Canada: Hyman & Sons store",
          "url": "https://parks.canada.ca/pn-np/qc/forillon/activ/sites/hyman"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Whales From Shore',
      icon: '🐋',
      iconSrc: '/icons/attractions/whale-thin.svg',
      tag: 'Wildlife',
      tagLevel: 'safe',
      meta: 'Six regular cetacean species · Seals year-round · Cruises from Grande-Grave ran June 1 to October 23, 2026',
      status: {label:'Off-season',level:'caution',until:'2027-05-30'},
      details: {
        "lead": "Parks Canada lists six regular cetacean species: minke whale, Atlantic white-sided dolphin, humpback whale, harbour porpoise, fin whale and blue whale.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Endangered whales",
                "text": "Harbour porpoise, fin whale and blue whale are listed as endangered."
              },
              {
                "title": "Seals",
                "text": "Harbour seals stay year-round, while grey seals arrive in spring and leave in fall. Parks Canada says there are over 1,000 of each in the waters around Forillon."
              },
              {
                "title": "Whale cruise",
                "text": "Croisières Baie de Gaspé runs 2.5 hour trips from Grande-Grave. The page names dolphins, humpback and blue whales, and sometimes basking shark or sunfish."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Keep 100 m from seals",
                "text": "It is illegal to feed, swim with or disturb marine mammals. Avoid the seal haul-outs at the foot of the cliffs."
              },
              {
                "title": "Beached pups",
                "text": "Keep your distance and do not put a pup back in the water."
              },
              {
                "title": "Report sightings",
                "text": "Whales, dolphins and seals must be reported to park authorities or the Sûreté du Québec."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Cruise season",
            "text": "Departures ran daily from June 1 to October 23, 2026. Only the boat tours were still running after October 15, so cruises are over until 2027. Prices are on the operator’s site."
          },
          {
            "label": "Water safety",
            "text": "No park beach has lifeguards. Parks Canada notes cold water, strong currents at times and a white shark sighting in the Gulf and the park’s marine strip."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages do not give a best month for whales or name specific shore viewing spots."
          },
          {
            "label": "Contact",
            "text": "122 boul. de Gaspé, Gaspé QC. Administration 418-368-5505, information line 1-888-773-8888, reservations 1-877-737-3783."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada’s pages list the 24-hour dispatch line as 1-888-762-1422 on the home page and 1-800-762-1422 on the winter page, so confirm which is current."
          }
        ],
        "link": {
          "label": "Parks Canada: Whale watching cruise",
          "url": "https://parks.canada.ca/pn-np/qc/forillon/activ/croisiere-baleine-whale-cruise"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'La Chute Waterfall',
      icon: '💧',
      iconSrc: '/icons/attractions/waterfall-thin.svg',
      tag: 'Short Walk',
      tagLevel: 'olive',
      meta: '1 km loop, 30 to 45 minutes · 17 m waterfall · Steep slopes and stairs',
      status: {label:'Off-season',level:'caution',until:'2027-05-30'},
      details: {
        "lead": "La Chute is a 1 km loop of 30 to 45 minutes with 90 m of elevation gain, ending at a 17 m waterfall.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The waterfall",
                "text": "A 17 m waterfall in the forest."
              },
              {
                "title": "Short loop",
                "text": "A maple and cedar grove on the way, and a red chair at the foot of the falls."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Steep sections",
                "text": "Parks Canada notes some steep slopes and stairs."
              },
              {
                "title": "No bikes",
                "text": "Bicycles are not permitted on the trail."
              },
              {
                "title": "Off-season",
                "text": "Parks Canada says trails and infrastructure are not maintained once the season ends in mid-October."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "The 2026 operating season ended October 15. The park stays accessible year-round, but trails and infrastructure are not maintained off-season, and the north and south gates close after the first snow."
          },
          {
            "label": "Admission",
            "text": "2026 daily rates: adult $10.00, senior $8.75, family or group $19.50 from June 25 to September 1. Adult $7.25 in the shoulder seasons. Youth 17 and under are free. 2027 rates are not yet posted."
          },
          {
            "label": "Not found",
            "text": "Parks Canada does not give the number of stairs or the trailhead."
          },
          {
            "label": "Contact",
            "text": "122 boul. de Gaspé, Gaspé QC. Administration 418-368-5505, information line 1-888-773-8888, reservations 1-877-737-3783."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada’s pages list the 24-hour dispatch line as 1-888-762-1422 on the home page and 1-800-762-1422 on the winter page, so confirm which is current."
          }
        ],
        "link": {
          "label": "Parks Canada: Hiking",
          "url": "https://parks.canada.ca/pn-np/qc/forillon/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Fort Péninsule',
      icon: '🏰',
      tag: 'History',
      tagLevel: 'danger',
      meta: 'Only preserved WWII shore battery open to the public in Quebec · Underground tunnels and big guns · Route 132 near Penouille',
      details: {
        "lead": "Fort Péninsule is the only preserved Second World War shore battery open to the public in Quebec, on Route 132 near Penouille.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Tunnels and storage rooms",
                "text": "Parks Canada says you can walk along the underground tunnels and through the storage rooms."
              },
              {
                "title": "Big guns",
                "text": "You can look over the big guns. No cannon count or calibre is given."
              },
              {
                "title": "Gaspé naval base",
                "text": "The fort was one of three coastal batteries, with Fort Prével and Fort Haldimand, defending the Gaspé naval base that opened on May 1, 1942."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Facilities",
                "text": "A picnic area and a toilet are on site."
              },
              {
                "title": "Winter parking",
                "text": "Parks Canada lists Penouille among the cleared winter parking points, but not Fort Péninsule itself."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages give no opening dates, hours, fees or walking route from Penouille for the fort. Confirm before you go."
          },
          {
            "label": "Winter",
            "text": "From mid-October to the end of May the park is not officially operating, and access is at your own risk. Parks Canada lists cleared parking at Penouille, Cap-des-Rosiers Beach and other points."
          },
          {
            "label": "Contact",
            "text": "122 boul. de Gaspé, Gaspé QC. Administration 418-368-5505, information line 1-888-773-8888, reservations 1-877-737-3783."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada’s pages list the 24-hour dispatch line as 1-888-762-1422 on the home page and 1-800-762-1422 on the winter page, so confirm which is current."
          }
        ],
        "link": {
          "label": "Parks Canada: Fort Péninsule",
          "url": "https://parks.canada.ca/pn-np/qc/forillon/activ/sites/fort-peninsule-peninsula"
        },
        "checked": "December 2026"
      },
    },
  ],

  wildlifeWarning:
    'Black bears and moose live in Forillon. Make noise on the trails, keep your distance, and never leave food out. Feeding wildlife is strictly prohibited. Watch seals and whales from shore without approaching, and stay back from the undercut cliff edges.',
  wildlife: [
    { name: 'Whales', level: 'safe', chance: '★★★☆☆ From the cliffs' },
    { name: 'Seals', level: 'safe', chance: '★★★☆☆ Rocks & beaches' },
    { name: 'Seabird Colonies', level: 'safe', chance: '★★★★☆ Cliffs' },
    { name: 'Black Bear', level: 'danger', chance: '★★☆☆☆ Forest trails' },
    { name: 'Moose', level: 'caution', chance: '★★☆☆☆ Forest & roads' },
    { name: 'Beaver', level: 'safe', chance: '★★★☆☆ Le Castor trail' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'June — August',
      level: 'safe',
      text: 'The busiest season. Book campsites early, especially for July and August. Bring layers — fog and wind roll in from the Gulf.',
      rating: 5,
      note: 'Main season',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September — October',
      level: 'danger',
      text: 'Fall colours on the Appalachian slopes and quieter trails. Services wind down — check dates before you go.',
      rating: 4,
      note: 'Fall colours',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'May',
      level: 'olive',
      text: 'Cool and quiet. Campgrounds usually open from late May or early June — check Parks Canada for exact dates.',
      rating: 2,
      note: 'Season starts',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'November — April',
      level: 'caution',
      text: 'Snowy and largely closed. Check Parks Canada for winter conditions and services.',
      rating: 1,
      note: 'Off season',
    },
  ],

  trailsNote: {
    title: 'Cliffs Are Undercut And Not Always Fenced',
    text: 'Stay on the marked trails near Cap-Gaspé and other cliffs. Parks Canada does not rank its trails by popularity, so this list starts with the park’s signature hikes. Trails are not maintained after mid-October, apart from the winter ski and snowshoe routes.',
  },

  trailsUrl: 'https://parks.canada.ca/pn-np/qc/forillon/activ/randonnee-hiking',
  trailsLinkLabel: 'All Trails On Parks Canada',
  trails: [
    {
      "name": "Les Graves → Cap-Gaspé",
      "status": {
        "label": "Off-season",
        "level": "caution",
        "until": "2027-05-30"
      },
      "length": "8 km return",
      "time": "2–3 hours",
      "area": "L’Anse-aux-Amérindiens",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "The trail runs to the Cap-Gaspé lighthouse, which sits atop a 95 m cliff, and down to Land’s End at the cliff base. Parks Canada lists 310 m of elevation gain.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Lighthouse",
                "text": "The Cap-Gaspé lighthouse stands on a 95 m cliff."
              },
              {
                "title": "Land’s End",
                "text": "The trail reaches Land’s End at the base of the cliff."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Shared trail",
                "text": "Hikers keep to the left, facing cyclists. Parks Canada lists this trail as multi-use."
              },
              {
                "title": "By bike",
                "text": "Cyclists may use only the gravel road between L’Anse-aux-Amérindiens and Cap-Gaspé."
              },
              {
                "title": "Dogs",
                "text": "Dogs must be on a leash at all times on trails, beaches and day areas."
              },
              {
                "title": "Off-season",
                "text": "Parks Canada says trails are not maintained once the season ends in mid-October."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Other ways in",
            "text": "Gravel road from L’Anse-aux-Amérindiens: 6.4 km return, 1.5 to 2.5 hours, 172 m of gain. Full trail from Grande-Grave: 15.2 km return, 4 to 5 hours, 532 m of gain."
          },
          {
            "label": "Trail map",
            "text": "Parks Canada offers a trail map PDF, a Google Earth file and GPX tracks on its hiking page."
          },
          {
            "label": "Season",
            "text": "The 2026 operating season ended October 15. The park stays accessible year-round, but trails and infrastructure are not maintained off-season, and the north and south gates close after the first snow."
          },
          {
            "label": "Admission",
            "text": "2026 daily rates: adult $10.00, senior $8.75, family or group $19.50 from June 25 to September 1. Adult $7.25 in the shoulder seasons. Youth 17 and under are free. 2027 rates are not yet posted."
          },
          {
            "label": "Contact",
            "text": "122 boul. de Gaspé, Gaspé QC. Administration 418-368-5505, information line 1-888-773-8888, reservations 1-877-737-3783."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada’s pages list the 24-hour dispatch line as 1-888-762-1422 on the home page and 1-800-762-1422 on the winter page, so confirm which is current."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking",
          "url": "https://parks.canada.ca/pn-np/qc/forillon/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Mont-Saint-Alban Tower",
      "status": {
        "label": "Off-season",
        "level": "caution",
        "until": "2027-05-30"
      },
      "length": "3.6 km return",
      "time": "1.5–2 hours",
      "area": "Cap-Bon-Ami",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "The tower stands at 285 m altitude. From Cap-Bon-Ami the climb is 325 m, and the first kilometre is steep.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Tower",
                "text": "An observation tower at 285 m altitude."
              },
              {
                "title": "Loop option",
                "text": "From Cap-Bon-Ami a loop is 7.9 km, 3 to 4 hours, with 421 m of gain."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Steep start",
                "text": "The first kilometre from Cap-Bon-Ami is steep."
              },
              {
                "title": "Dogs",
                "text": "Dogs must be on a leash at all times on trails, beaches and day areas."
              },
              {
                "title": "Off-season",
                "text": "Parks Canada says trails are not maintained once the season ends in mid-October."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Other ways in",
            "text": "From Petit-Gaspé beach: tower and back 5.3 km, 1 to 2 hours, 282 m of gain; loop 7.2 km, 2.5 to 3.5 hours, 472 m. From Grande-Grave: tower and back 5 km, 1 to 2 hours. Parks Canada prints the same gains as Cap-Bon-Ami for Grande-Grave, so confirm them."
          },
          {
            "label": "Trail map",
            "text": "Parks Canada offers a trail map PDF, a Google Earth file and GPX tracks on its hiking page."
          },
          {
            "label": "Season",
            "text": "The 2026 operating season ended October 15. The park stays accessible year-round, but trails and infrastructure are not maintained off-season, and the north and south gates close after the first snow."
          },
          {
            "label": "Admission",
            "text": "2026 daily rates: adult $10.00, senior $8.75, family or group $19.50 from June 25 to September 1. Adult $7.25 in the shoulder seasons. Youth 17 and under are free. 2027 rates are not yet posted."
          },
          {
            "label": "Contact",
            "text": "122 boul. de Gaspé, Gaspé QC. Administration 418-368-5505, information line 1-888-773-8888, reservations 1-877-737-3783."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada’s pages list the 24-hour dispatch line as 1-888-762-1422 on the home page and 1-800-762-1422 on the winter page, so confirm which is current."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking",
          "url": "https://parks.canada.ca/pn-np/qc/forillon/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "La Chute",
      "status": {
        "label": "Off-season",
        "level": "caution",
        "until": "2027-05-30"
      },
      "length": "1 km loop",
      "time": "30–45 min",
      "area": "Route 132",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "A short loop from the La Chute parking lot on Route 132, between the north and south areas. Parks Canada lists 90 m of elevation gain.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Waterfall",
                "text": "A 17 m waterfall, with a red chair at its foot."
              },
              {
                "title": "Forest",
                "text": "A maple and cedar grove along the way."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Steep sections",
                "text": "Parks Canada notes steep slopes and stairs."
              },
              {
                "title": "No bikes",
                "text": "Bicycles are not permitted on this trail."
              },
              {
                "title": "Off-season",
                "text": "Parks Canada says trails are not maintained once the season ends in mid-October."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trail map",
            "text": "Parks Canada offers a trail map PDF, a Google Earth file and GPX tracks on its hiking page."
          },
          {
            "label": "Season",
            "text": "The 2026 operating season ended October 15. The park stays accessible year-round, but trails and infrastructure are not maintained off-season, and the north and south gates close after the first snow."
          },
          {
            "label": "Admission",
            "text": "2026 daily rates: adult $10.00, senior $8.75, family or group $19.50 from June 25 to September 1. Adult $7.25 in the shoulder seasons. Youth 17 and under are free. 2027 rates are not yet posted."
          },
          {
            "label": "Contact",
            "text": "122 boul. de Gaspé, Gaspé QC. Administration 418-368-5505, information line 1-888-773-8888, reservations 1-877-737-3783."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada’s pages list the 24-hour dispatch line as 1-888-762-1422 on the home page and 1-800-762-1422 on the winter page, so confirm which is current."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking",
          "url": "https://parks.canada.ca/pn-np/qc/forillon/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Du Banc",
      "status": {
        "label": "Off-season",
        "level": "caution",
        "until": "2027-05-30"
      },
      "length": "4 km return",
      "time": "1–2 hours",
      "area": "Cap-des-Rosiers",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "A 4 km return trail with 44 m of elevation gain, starting from the Cap-des-Rosiers parking lot or the North Area visitor centre.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Cap-des-Rosiers lighthouse",
                "text": "The trail passes the cliffs and the lighthouse."
              },
              {
                "title": "Irish Memorial",
                "text": "The memorial honours the victims of the Carricks shipwreck."
              },
              {
                "title": "Tower",
                "text": "An observation tower is on the trail."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Shared trail",
                "text": "Hikers keep to the left, facing cyclists. Parks Canada lists this trail as multi-use."
              },
              {
                "title": "Dogs",
                "text": "Dogs must be on a leash at all times on trails, beaches and day areas."
              },
              {
                "title": "Off-season",
                "text": "Parks Canada says trails are not maintained once the season ends in mid-October."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trail map",
            "text": "Parks Canada offers a trail map PDF, a Google Earth file and GPX tracks on its hiking page."
          },
          {
            "label": "Season",
            "text": "The 2026 operating season ended October 15. The park stays accessible year-round, but trails and infrastructure are not maintained off-season, and the north and south gates close after the first snow."
          },
          {
            "label": "Admission",
            "text": "2026 daily rates: adult $10.00, senior $8.75, family or group $19.50 from June 25 to September 1. Adult $7.25 in the shoulder seasons. Youth 17 and under are free. 2027 rates are not yet posted."
          },
          {
            "label": "Contact",
            "text": "122 boul. de Gaspé, Gaspé QC. Administration 418-368-5505, information line 1-888-773-8888, reservations 1-877-737-3783."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada’s pages list the 24-hour dispatch line as 1-888-762-1422 on the home page and 1-800-762-1422 on the winter page, so confirm which is current."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking",
          "url": "https://parks.canada.ca/pn-np/qc/forillon/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Le Castor",
      "status": {
        "label": "Off-season",
        "level": "caution",
        "until": "2027-05-30"
      },
      "length": "2.9 km return",
      "time": "1.5 hours",
      "area": "North Area",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "A family trail with a stone-dust path by ponds. Parks Canada lists 35 m of elevation gain and a trailhead at the Le Castor parking lot.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Beaver platform",
                "text": "An observation platform looks over the beaver ponds."
              },
              {
                "title": "App",
                "text": "Parks Canada points to the “Sam and the Beaver” app for the trail."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Shared trail",
                "text": "Hikers keep to the left, facing cyclists. Parks Canada lists this trail as multi-use."
              },
              {
                "title": "Dogs",
                "text": "Dogs must be on a leash at all times on trails, beaches and day areas."
              },
              {
                "title": "Off-season",
                "text": "Parks Canada says trails are not maintained once the season ends in mid-October."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trail map",
            "text": "Parks Canada offers a trail map PDF, a Google Earth file and GPX tracks on its hiking page."
          },
          {
            "label": "Season",
            "text": "The 2026 operating season ended October 15. The park stays accessible year-round, but trails and infrastructure are not maintained off-season, and the north and south gates close after the first snow."
          },
          {
            "label": "Admission",
            "text": "2026 daily rates: adult $10.00, senior $8.75, family or group $19.50 from June 25 to September 1. Adult $7.25 in the shoulder seasons. Youth 17 and under are free. 2027 rates are not yet posted."
          },
          {
            "label": "Contact",
            "text": "122 boul. de Gaspé, Gaspé QC. Administration 418-368-5505, information line 1-888-773-8888, reservations 1-877-737-3783."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada’s pages list the 24-hour dispatch line as 1-888-762-1422 on the home page and 1-800-762-1422 on the winter page, so confirm which is current."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking",
          "url": "https://parks.canada.ca/pn-np/qc/forillon/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Les Parages",
      "status": {
        "label": "Partly closed",
        "level": "caution",
        "until": "2027-05-30"
      },
      "length": "2 km loop",
      "time": "1 hour",
      "area": "Grande-Grave",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "A loop from Grande-Grave through the fields and apple trees of the Dolbel-Roberts families, passing the Hyman & Sons store and Anse-Blanchette. Parks Canada lists 148 m of elevation gain.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Heritage setting",
                "text": "Fields and apple trees of the Dolbel-Roberts families."
              },
              {
                "title": "Hyman & Sons store",
                "text": "The loop passes the store at the start of the Les Graves trail."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed area",
                "text": "The Gavey-Bartlett heritage houses area in Grande-Grave is closed until further notice for visitor safety. The bulletin is dated May 1, 2024."
              },
              {
                "title": "No bikes",
                "text": "Bicycles are not permitted on this trail."
              },
              {
                "title": "Off-season",
                "text": "Parks Canada says trails are not maintained once the season ends in mid-October."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages do not say whether the whole loop or only part of it is open. Ask before you go."
          },
          {
            "label": "Trail map",
            "text": "Parks Canada offers a trail map PDF, a Google Earth file and GPX tracks on its hiking page."
          },
          {
            "label": "Season",
            "text": "The 2026 operating season ended October 15. The park stays accessible year-round, but trails and infrastructure are not maintained off-season, and the north and south gates close after the first snow."
          },
          {
            "label": "Admission",
            "text": "2026 daily rates: adult $10.00, senior $8.75, family or group $19.50 from June 25 to September 1. Adult $7.25 in the shoulder seasons. Youth 17 and under are free. 2027 rates are not yet posted."
          },
          {
            "label": "Contact",
            "text": "122 boul. de Gaspé, Gaspé QC. Administration 418-368-5505, information line 1-888-773-8888, reservations 1-877-737-3783."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada’s pages list the 24-hour dispatch line as 1-888-762-1422 on the home page and 1-800-762-1422 on the winter page, so confirm which is current."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking",
          "url": "https://parks.canada.ca/pn-np/qc/forillon/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "La Taiga",
      "status": {
        "label": "Off-season",
        "level": "caution",
        "until": "2027-05-30"
      },
      "length": "3 km return",
      "time": "1–1.5 hours",
      "area": "Penouille",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "A trail through taiga forest on the Penouille spit. The trailhead is 1 km from the Penouille parking lot, with 87 m of elevation gain.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Salt marsh hide",
                "text": "An observation hide looks over the salt marsh. Bring binoculars."
              },
              {
                "title": "Taiga",
                "text": "Boreal forest on a sand spit."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Stay on the trail",
                "text": "Trampling harms the lichen and the endangered branching grape-fern."
              },
              {
                "title": "Dogs",
                "text": "Dogs must be on a leash at all times on trails, beaches and day areas."
              },
              {
                "title": "Off-season",
                "text": "Parks Canada says trails are not maintained once the season ends in mid-October."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trail map",
            "text": "Parks Canada offers a trail map PDF, a Google Earth file and GPX tracks on its hiking page."
          },
          {
            "label": "Season",
            "text": "The 2026 operating season ended October 15. The park stays accessible year-round, but trails and infrastructure are not maintained off-season, and the north and south gates close after the first snow."
          },
          {
            "label": "Admission",
            "text": "2026 daily rates: adult $10.00, senior $8.75, family or group $19.50 from June 25 to September 1. Adult $7.25 in the shoulder seasons. Youth 17 and under are free. 2027 rates are not yet posted."
          },
          {
            "label": "Contact",
            "text": "122 boul. de Gaspé, Gaspé QC. Administration 418-368-5505, information line 1-888-773-8888, reservations 1-877-737-3783."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada’s pages list the 24-hour dispatch line as 1-888-762-1422 on the home page and 1-800-762-1422 on the winter page, so confirm which is current."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking",
          "url": "https://parks.canada.ca/pn-np/qc/forillon/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Le Pic-bois",
      "status": {
        "label": "Off-season",
        "level": "caution",
        "until": "2027-05-30"
      },
      "length": "4.8 km return",
      "time": "1.5 hours",
      "area": "La Chute lot",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "A forest trail from the La Chute parking lot with 153 m of elevation gain. From the Le Castor parking lot it is 7 km return, 2.5 hours, 130 m.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Mixed forest",
                "text": "Woodpeckers are noted along the Le Castor access."
              },
              {
                "title": "Two starts",
                "text": "Start from La Chute (4.8 km) or Le Castor (7 km)."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Mud",
                "text": "Parks Canada says the trail can be muddy depending on the season and rain."
              },
              {
                "title": "Priority",
                "text": "Hikers have priority. Cyclists must use the Le Castor access, and bikes are not permitted from La Chute."
              },
              {
                "title": "Off-season",
                "text": "Parks Canada says trails are not maintained once the season ends in mid-October."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trail map",
            "text": "Parks Canada offers a trail map PDF, a Google Earth file and GPX tracks on its hiking page."
          },
          {
            "label": "Season",
            "text": "The 2026 operating season ended October 15. The park stays accessible year-round, but trails and infrastructure are not maintained off-season, and the north and south gates close after the first snow."
          },
          {
            "label": "Admission",
            "text": "2026 daily rates: adult $10.00, senior $8.75, family or group $19.50 from June 25 to September 1. Adult $7.25 in the shoulder seasons. Youth 17 and under are free. 2027 rates are not yet posted."
          },
          {
            "label": "Contact",
            "text": "122 boul. de Gaspé, Gaspé QC. Administration 418-368-5505, information line 1-888-773-8888, reservations 1-877-737-3783."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada’s pages list the 24-hour dispatch line as 1-888-762-1422 on the home page and 1-800-762-1422 on the winter page, so confirm which is current."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking",
          "url": "https://parks.canada.ca/pn-np/qc/forillon/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Le Ruisseau",
      "status": {
        "label": "Off-season",
        "level": "caution",
        "until": "2027-05-30"
      },
      "length": "4 km return",
      "time": "2 hours",
      "area": "Le Castor",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "A forest path with a gentle gradient, reached from the Le Castor trail. Parks Canada lists 69 m of elevation gain and hiking only.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Wildlife signs",
                "text": "Moose tracks and beaver-gnawed trees along the path."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Mud",
                "text": "Parks Canada says the trail can be muddy depending on the season and rain."
              },
              {
                "title": "Dogs",
                "text": "Dogs must be on a leash at all times on trails, beaches and day areas."
              },
              {
                "title": "Off-season",
                "text": "Parks Canada says trails are not maintained once the season ends in mid-October."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trail map",
            "text": "Parks Canada offers a trail map PDF, a Google Earth file and GPX tracks on its hiking page."
          },
          {
            "label": "Season",
            "text": "The 2026 operating season ended October 15. The park stays accessible year-round, but trails and infrastructure are not maintained off-season, and the north and south gates close after the first snow."
          },
          {
            "label": "Admission",
            "text": "2026 daily rates: adult $10.00, senior $8.75, family or group $19.50 from June 25 to September 1. Adult $7.25 in the shoulder seasons. Youth 17 and under are free. 2027 rates are not yet posted."
          },
          {
            "label": "Contact",
            "text": "122 boul. de Gaspé, Gaspé QC. Administration 418-368-5505, information line 1-888-773-8888, reservations 1-877-737-3783."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada’s pages list the 24-hour dispatch line as 1-888-762-1422 on the home page and 1-800-762-1422 on the winter page, so confirm which is current."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking",
          "url": "https://parks.canada.ca/pn-np/qc/forillon/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Prélude-à-Forillon",
      "status": {
        "label": "Off-season",
        "level": "caution",
        "until": "2027-05-30"
      },
      "length": "0.5 km loop",
      "time": "15 min",
      "area": "North Area",
      "difficulty": "Accessible",
      "level": "safe",
      "details": {
        "lead": "A boardwalk loop from the Visitor information and discovery centre, with multi-sensory modules. Parks Canada lists it as accessible to reduced mobility.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Boardwalk",
                "text": "A 0.5 km boardwalk with 11 m of elevation gain."
              },
              {
                "title": "Accessible",
                "text": "A wheelchair bicycle (GRIT) can be borrowed free on this trail or Du Banc. Reserve at 418-368-5505."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Dogs",
                "text": "Dogs must be on a leash at all times on trails, beaches and day areas."
              },
              {
                "title": "Off-season",
                "text": "Parks Canada says trails are not maintained once the season ends in mid-October."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Visitor centre",
            "text": "The Visitor information and discovery centre is closed for the 2026 season."
          },
          {
            "label": "Trail map",
            "text": "Parks Canada offers a trail map PDF, a Google Earth file and GPX tracks on its hiking page."
          },
          {
            "label": "Season",
            "text": "The 2026 operating season ended October 15. The park stays accessible year-round, but trails and infrastructure are not maintained off-season, and the north and south gates close after the first snow."
          },
          {
            "label": "Admission",
            "text": "2026 daily rates: adult $10.00, senior $8.75, family or group $19.50 from June 25 to September 1. Adult $7.25 in the shoulder seasons. Youth 17 and under are free. 2027 rates are not yet posted."
          },
          {
            "label": "Contact",
            "text": "122 boul. de Gaspé, Gaspé QC. Administration 418-368-5505, information line 1-888-773-8888, reservations 1-877-737-3783."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada’s pages list the 24-hour dispatch line as 1-888-762-1422 on the home page and 1-800-762-1422 on the winter page, so confirm which is current."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking",
          "url": "https://parks.canada.ca/pn-np/qc/forillon/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "La Vallée",
      "length": "9.2 km return",
      "time": "2–3 hours",
      "area": "L’Anse-au-Griffon",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "A forest track along the L’Anse-au-Griffon River, shared with cyclists and horse riders. Parks Canada lists 160 m of elevation gain.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "River valley",
                "text": "The track follows the L’Anse-au-Griffon River, with wildlife and two picnic areas."
              },
              {
                "title": "Winter",
                "text": "In winter it is a maintained ski or snowshoe trail of 9.2 km return, or 6.6 km by fatbike."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Shared trail",
                "text": "Cyclists and horse riders use the same track."
              },
              {
                "title": "Dogs",
                "text": "Dogs must be on a leash at all times on trails, beaches and day areas."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trail map",
            "text": "Parks Canada offers a trail map PDF, a Google Earth file and GPX tracks on its hiking page."
          },
          {
            "label": "Winter",
            "text": "Parks Canada lists this trail among its maintained winter ski and snowshoe routes, run with volunteers and Centre culturel Le Griffon. The ski pass is $90 adult, daily ticket $9."
          },
          {
            "label": "Admission",
            "text": "2026 daily rates: adult $10.00, senior $8.75, family or group $19.50 from June 25 to September 1. Adult $7.25 in the shoulder seasons. Youth 17 and under are free. 2027 rates are not yet posted."
          },
          {
            "label": "Contact",
            "text": "122 boul. de Gaspé, Gaspé QC. Administration 418-368-5505, information line 1-888-773-8888, reservations 1-877-737-3783."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada’s pages list the 24-hour dispatch line as 1-888-762-1422 on the home page and 1-800-762-1422 on the winter page, so confirm which is current."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking",
          "url": "https://parks.canada.ca/pn-np/qc/forillon/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Le Portage",
      "length": "20 km return",
      "time": "5–6 hours",
      "area": "L’Anse-au-Griffon",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "The trail crosses the park from north to south. Parks Canada lists 357 m of elevation gain, and a trailhead at L’Anse-au-Griffon or near the Administrative office.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Park crossing",
                "text": "A long forest route from the north to the south of the park."
              },
              {
                "title": "Winter",
                "text": "It is one of the maintained winter trails, at 20 km return."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Cyclists",
                "text": "Parks Canada asks cyclists to take extra care, as the trail is damaged in places."
              },
              {
                "title": "Wildlife",
                "text": "Bears and small game live along the trail."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trail map",
            "text": "Parks Canada offers a trail map PDF, a Google Earth file and GPX tracks on its hiking page."
          },
          {
            "label": "Winter",
            "text": "Parks Canada lists this trail among its maintained winter ski and snowshoe routes, run with volunteers and Centre culturel Le Griffon. The ski pass is $90 adult, daily ticket $9."
          },
          {
            "label": "Admission",
            "text": "2026 daily rates: adult $10.00, senior $8.75, family or group $19.50 from June 25 to September 1. Adult $7.25 in the shoulder seasons. Youth 17 and under are free. 2027 rates are not yet posted."
          },
          {
            "label": "Contact",
            "text": "122 boul. de Gaspé, Gaspé QC. Administration 418-368-5505, information line 1-888-773-8888, reservations 1-877-737-3783."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada’s pages list the 24-hour dispatch line as 1-888-762-1422 on the home page and 1-800-762-1422 on the winter page, so confirm which is current."
          }
        ],
        "link": {
          "label": "Parks Canada: hiking",
          "url": "https://parks.canada.ca/pn-np/qc/forillon/activ/randonnee-hiking"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Les Crêtes",
      "status": {
        "label": "Off-season",
        "level": "caution",
        "until": "2027-05-30"
      },
      "length": "33.2 km return",
      "time": "13 hours",
      "area": "Backcountry",
      "difficulty": "Difficult",
      "level": "danger",
      "details": {
        "lead": "A long mountain hike from Petit-Gaspé beach or near the Administrative office, with 1,437 m of elevation gain and views over the L’Anse-au-Griffon valley, the Gulf and Gaspé Bay.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Views",
                "text": "Views over the L’Anse-au-Griffon valley, the Gulf and Gaspé Bay."
              },
              {
                "title": "Backcountry sites",
                "text": "Backcountry campsites and a lean-to are on the trail."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "No bikes",
                "text": "Bicycles are not permitted on this trail."
              },
              {
                "title": "Camping",
                "text": "Backcountry camping has pit toilets, picnic tables and a food-hanging pole. Each site takes up to three tents and twelve people."
              },
              {
                "title": "Off-season",
                "text": "Parks Canada says trails are not maintained once the season ends in mid-October."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Backcountry fees",
            "text": "$15.00 per person per night, or $18.75 for a lean-to. Book at reservation.pc.gc.ca or 1-877-737-3783."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages do not state a separate registration step for this trail."
          },
          {
            "label": "Trail map",
            "text": "Parks Canada offers a trail map PDF, a Google Earth file and GPX tracks on its hiking page."
          },
          {
            "label": "Season",
            "text": "The 2026 operating season ended October 15. The park stays accessible year-round, but trails and infrastructure are not maintained off-season, and the north and south gates close after the first snow."
          },
          {
            "label": "Admission",
            "text": "2026 daily rates: adult $10.00, senior $8.75, family or group $19.50 from June 25 to September 1. Adult $7.25 in the shoulder seasons. Youth 17 and under are free. 2027 rates are not yet posted."
          },
          {
            "label": "Contact",
            "text": "122 boul. de Gaspé, Gaspé QC. Administration 418-368-5505, information line 1-888-773-8888, reservations 1-877-737-3783."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada’s pages list the 24-hour dispatch line as 1-888-762-1422 on the home page and 1-800-762-1422 on the winter page, so confirm which is current."
          }
        ],
        "link": {
          "label": "Parks Canada: Backcountry camping",
          "url": "https://parks.canada.ca/pn-np/qc/forillon/activ/camping/arriere-backcountry"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Les Lacs",
      "status": {
        "label": "Off-season",
        "level": "caution",
        "until": "2027-05-30"
      },
      "length": "37.2 km return",
      "time": "14 hours",
      "area": "Backcountry",
      "difficulty": "Difficult",
      "level": "danger",
      "details": {
        "lead": "A string of small lakes in boreal forest, from a trailhead on Route 197 (Rivière-au-Renard) or near the Administrative office. Parks Canada lists 1,276 m of elevation gain.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Lakes",
                "text": "A string of small lakes and views over the Morris River valley."
              },
              {
                "title": "Autumn",
                "text": "Parks Canada calls the trail stunning in autumn."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Bikes",
                "text": "Parks Canada lists the trail for hikers and bikes."
              },
              {
                "title": "Camping",
                "text": "Backcountry campsites and a lean-to are on the trail. Each site takes up to three tents and twelve people."
              },
              {
                "title": "Off-season",
                "text": "Parks Canada says trails are not maintained once the season ends in mid-October."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Backcountry fees",
            "text": "$15.00 per person per night, or $18.75 for a lean-to. Book at reservation.pc.gc.ca or 1-877-737-3783."
          },
          {
            "label": "Trail map",
            "text": "Parks Canada offers a trail map PDF, a Google Earth file and GPX tracks on its hiking page."
          },
          {
            "label": "Season",
            "text": "The 2026 operating season ended October 15. The park stays accessible year-round, but trails and infrastructure are not maintained off-season, and the north and south gates close after the first snow."
          },
          {
            "label": "Admission",
            "text": "2026 daily rates: adult $10.00, senior $8.75, family or group $19.50 from June 25 to September 1. Adult $7.25 in the shoulder seasons. Youth 17 and under are free. 2027 rates are not yet posted."
          },
          {
            "label": "Contact",
            "text": "122 boul. de Gaspé, Gaspé QC. Administration 418-368-5505, information line 1-888-773-8888, reservations 1-877-737-3783."
          },
          {
            "label": "Emergency",
            "text": "Call 911. Parks Canada’s pages list the 24-hour dispatch line as 1-888-762-1422 on the home page and 1-800-762-1422 on the winter page, so confirm which is current."
          }
        ],
        "link": {
          "label": "Parks Canada: Backcountry camping",
          "url": "https://parks.canada.ca/pn-np/qc/forillon/activ/camping/arriere-backcountry"
        },
        "checked": "December 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '🚗',
      title: 'By Car',
      text: 'Forillon is at the tip of the Gaspé Peninsula, next to the town of Gaspé. From Québec City it is about 700 km along Route 132 — plan it as part of a Gaspésie road trip.',
      time: '~10.5 h from Québec City',
    },
    {
      icon: '✈️',
      title: 'By Plane',
      text: 'The town of Gaspé has a regional airport. You will need a car to reach the trails and campgrounds.',
      time: 'Then continue by car',
    },
    {
      icon: '🗺️',
      title: 'Road Trip',
      text: 'See our Québec City to Forillon route for stops along the south shore of the St. Lawrence.',
      time: '5–7 day loop',
    },
  ],

  entryPass: {
    title: 'Entry Pass Required',
    text: 'A Parks Canada daily pass or Discovery Pass is required. Youth 17 and under enter free.',
    buyText: 'Book campsites, oTENTiks, and micrOcubes through Parks Canada reservations.',
    url: 'https://reservation.pc.gc.ca',
  },

  stay: [
    {
      icon: '🌲',
      title: 'Petit-Gaspé',
      text: 'A quiet campground in the forest of the South Area, with oTENTiks.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '🌊',
      title: 'Des-Rosiers',
      text: 'A campground by the sea in the North Area, with oTENTiks and micrOcube tiny houses.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '⛺',
      title: 'Cap-Bon-Ami',
      text: 'The smallest campground, for tents only, near the cliffs and the Mont-Saint-Alban trail.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '🏘️',
      title: 'Gaspé',
      text: 'The nearest town, with hotels, restaurants, and supplies.',
      links: [
        { label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Gaspe+Quebec', level: 'blue' },
        { label: 'Airbnb', url: 'https://www.airbnb.ca/s/Gaspe--Quebec', level: 'danger' },
      ],
    },
  ],

  practical: [
    {
      icon: '📞',
      title: 'Emergency',
      lines: ['911', 'Parks Canada Dispatch:', '1-800-762-1422'],
    },
    {
      icon: 'ℹ️',
      title: 'Park Information',
      lines: ['418-368-5505', 'Parks Canada: 1-888-773-8888', 'information@pc.gc.ca'],
    },
    {
      icon: '📍',
      title: 'Address',
      text: '122 Gaspé Boulevard, Gaspé, QC G4X 0B1',
    },
    {
      icon: '🧥',
      title: 'Layers',
      text: 'Fog, wind, and big temperature swings come off the Gulf — bring warm layers even in summer.',
    },
    {
      icon: '🚫',
      title: 'Don’t Feed Wildlife',
      text: 'Feeding wildlife is strictly prohibited. Report feeding or harassment to Dispatch.',
    },
    {
      icon: '🐕',
      title: 'Pets',
      text: 'Dogs must be on a leash at all times on trails, beaches, and day-use areas.',
    },
  ],

  gallery: [],
};

export default FORILLON;
