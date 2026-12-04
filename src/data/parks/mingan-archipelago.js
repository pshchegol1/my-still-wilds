// Mingan Archipelago National Park Reserve — данные страницы
// /park/mingan-archipelago
//
// Фото: снимок пользователя (/qc/parks/mingan-archipelago.jpg) — известняковые
// скальные монолиты на берегу и синее море. Исходник 1392×768, увеличен
// вдвое (2784×1536) с шумоподавлением и резкостью.
// Достопримечательности с иконками, галереи нет.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, Mingan (главная): Северный берег Квебека; «самое большое
//   скопление монолитов в Канаде»; тысячи островов и островков;
//   арктико-альпийские растения, птичьи колонии, киты и тюлени; морские
//   экскурсии на Quarry и Niapiskau (монолиты) и на Île aux Perroquets и
//   Île Nue (монолиты, история, маяк, морские птицы); жильё — кемпинг,
//   oTENTik, Ôasis (каплевидные домики), 4-звёздочное; 1340 rue de la
//   Digue, Havre-Saint-Pierre QC G0G 1P0; 418-538-3285 / 418-949-2126;
//   1-888-773-8888; information@pc.gc.ca; дневная плата, молодёжь бесплатно.
// - Parks Canada, Backcountry camping / Hiking: попасть можно только на
//   лодке признанного Parks Canada перевозчика; более 80 км троп на более
//   чем 9 островах (названия и длины троп не даны → на странице без цифр).
// - Wikipedia: основан в 1984; 151 км²; «около тысячи островов и
//   островков»; напротив острова Антикости; ордовикские осадочные породы —
//   известняк и доломит; ~350 видов сосудистых растений, редкие — Mingan
//   thistle и др.; почти 200 видов птиц — колонии крачек и гаг, тупики,
//   гагарки, белоголовые орланы; серый, обыкновенный и гренландский
//   тюлени; горбачи, финвалы, малые полосатики; 44,017 посетителей 2022-23.
// - Наш маршрут quebec-city-mingan.js: 865 км от Квебека, Route 138;
//   лодки из Longue-Pointe-de-Mingan (западные острова, тупики) и из
//   Havre-Saint-Pierre (восточные, монолиты); Нитассинан, Innu Ekuanitshit;
//   «reserve» — из-за неурегулированных прав инну.
// - НЕ использовано: число монолитов, даты сезона, названия троп.

const IMAGE = '/qc/parks/mingan-archipelago.jpg';

export const MINGAN_ARCHIPELAGO = {
  slug: 'mingan-archipelago',
  name: 'Mingan Archipelago National Park Reserve',
  shortName: 'Mingan',
  province: 'Quebec',
  tag: 'Islands Of Stone Giants · Est. 1984',
  heroImage: IMAGE,
  heroCaption: 'Mingan Archipelago · QC',
  description:
    'A chain of about a thousand islands and islets on Quebec’s North Shore, where the sea has carved limestone into towers and mushroom-shaped monoliths. Reachable only by boat — with puffins, seals, and whales in the cold waters of the Gulf of St. Lawrence.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1984' },
    { label: 'Area', value: '151 km²' },
    { label: 'Rating', value: '4.7 ★' },
    { label: 'Islands & Islets', value: '~1,000' },
    { label: 'Hiking Trails', value: '80+ km' },
    { label: 'Access', value: 'Boat Only' },
  ],

  badges: ['Monoliths', 'Puffins', 'Boat Access'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 2 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 1 },
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 1 },
  ],

  spotlight: {
    tag: 'Carved By The Sea',
    emoji: '🗿',
    title: 'Canada’s Largest Group Of Monoliths',
    text: 'The Mingan islands are made of ancient sedimentary rock — limestone and dolomite laid down in a sea over 400 million years ago. Waves, frost, and ice have eroded the cliffs into free-standing pillars, arches, and “flowerpot” monoliths, the largest concentration in Canada. It is a park reserve because it lies in Nitassinan, the homeland of the Innu, whose land rights are still being negotiated.',
    stats: [
      { value: '~1,000', label: 'Islands and islets', level: 'blue' },
      { value: '~200', label: 'Bird species', level: 'safe' },
      { value: '~350', label: 'Plant species', level: 'olive' },
      { value: '80+ km', label: 'Island trails', level: 'gold' },
    ],
  },

  attractions: [
    {
      name: 'Niapiskau Island',
      icon: '🗿',
      tag: 'Iconic',
      tagLevel: 'gold',
      meta: 'Monoliths and 465-million-year-old fossils · Sea excursion from Havre-Saint-Pierre with a Parks Canada presenter · Climbing prohibited',
      status: {label:'Off-season',level:'caution',until:'2027-06-01'},
      details: {
        "lead": "Niapiskau is one of the islands on the Quarry and Niapiskau sea excursion from Havre-Saint-Pierre, with a Parks Canada heritage presenter on both islands.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Monoliths",
                "text": "Limestone monoliths shaped by the sea. Parks Canada calls the rock sedimentary."
              },
              {
                "title": "Fossils",
                "text": "Parks Canada describes the island’s fossils as 465 million years old."
              },
              {
                "title": "Guided visit",
                "text": "A Parks Canada presenter guides the visit. Its fee page lists $7.50 per person for Niapiskau, Quarry, Nue or Perroquets."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Do not climb",
                "text": "Parks Canada says climbing the monoliths is dangerous and prohibited, because the rock is very crumbly."
              },
              {
                "title": "Closed area",
                "text": "The Niapiskau south barrens are closed year-round, except the shoreline."
              },
              {
                "title": "Campground",
                "text": "Anse du Noroît Campground was listed as closed until July 3, 2026, which has passed. Check its status before you plan a stay."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Boat access",
            "text": "The islands are reached only by boat. From Havre-Saint-Pierre: Services Maritimes Boréale (418-538-2865) and Noryak Aventures (418-949-2707). From Longue-Pointe-de-Mingan: Excursions du Phare (418-949-2302) and Les Entreprises Touristiques Loiselle (418-949-2307). Prices are not on Parks Canada’s pages."
          },
          {
            "label": "Season",
            "text": "Both visitor centres are closed for the 2026 season. Most boat operators run from June to September, and Parks Canada says to contact them to verify, because the park does not vouch for them."
          },
          {
            "label": "Admission",
            "text": "Parks Canada’s fee page, dated June 2025 and with no year shown, lists daily adult $7.25, senior $6.25, family or group $15.00, youth free. Confirm 2026 and 2027 rates."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages give no trail length for Niapiskau, nor trip durations and prices for the Havre-Saint-Pierre tours."
          },
          {
            "label": "Contact",
            "text": "Havre-Saint-Pierre centre 418-538-3285, Longue-Pointe-de-Mingan centre 418-949-2126, toll-free 1-888-773-8888, information@pc.gc.ca. Both centres are closed for the season."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada’s safety page gives dispatch as 1-888-762-1422 and says to file a sail plan with the Coast Guard on VHF channel 16 (or *16 by cell). Water is usually 4 to 6°C."
          }
        ],
        "link": {
          "label": "Parks Canada: Sea excursions",
          "url": "https://parks.canada.ca/pn-np/qc/mingan/activ/mer-sea"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Quarry Island',
      icon: '🪨',
      tag: 'Monoliths',
      tagLevel: 'danger',
      meta: 'Monoliths on the Quarry and Niapiskau excursion · Shore and cliff trails · Part of the cliff trail closed in 2026',
      status: {label:'Off-season',level:'caution',until:'2027-06-01'},
      details: {
        "lead": "Quarry is the other stop on the Quarry and Niapiskau sea excursion from Havre-Saint-Pierre, with a Parks Canada heritage presenter on both islands.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Monoliths",
                "text": "The island is known for monoliths along the shore."
              },
              {
                "title": "Guided fee",
                "text": "Parks Canada lists $11.00 per person for a guided visit to Quarry alone, and $7.50 for the Niapiskau, Quarry, Nue or Perroquets visit."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Do not climb",
                "text": "Parks Canada says climbing the monoliths is dangerous and prohibited, because the rock is very crumbly."
              },
              {
                "title": "Cliff trail",
                "text": "A June 2026 bulletin closed part of the Sentier des Falaises on Quarry because of defoliating insects. Check whether it has reopened."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Boat access",
            "text": "The islands are reached only by boat. From Havre-Saint-Pierre: Services Maritimes Boréale (418-538-2865) and Noryak Aventures (418-949-2707). From Longue-Pointe-de-Mingan: Excursions du Phare (418-949-2302) and Les Entreprises Touristiques Loiselle (418-949-2307). Prices are not on Parks Canada’s pages."
          },
          {
            "label": "Season",
            "text": "Both visitor centres are closed for the 2026 season. Most boat operators run from June to September, and Parks Canada says to contact them to verify, because the park does not vouch for them."
          },
          {
            "label": "Admission",
            "text": "Parks Canada’s fee page, dated June 2025 and with no year shown, lists daily adult $7.25, senior $6.25, family or group $15.00, youth free. Confirm 2026 and 2027 rates."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no trail names or lengths for Quarry apart from the Sentier des Falaises, and do not say if the closure was lifted."
          },
          {
            "label": "Contact",
            "text": "Havre-Saint-Pierre centre 418-538-3285, Longue-Pointe-de-Mingan centre 418-949-2126, toll-free 1-888-773-8888, information@pc.gc.ca. Both centres are closed for the season."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada’s safety page gives dispatch as 1-888-762-1422 and says to file a sail plan with the Coast Guard on VHF channel 16 (or *16 by cell). Water is usually 4 to 6°C."
          }
        ],
        "link": {
          "label": "Parks Canada: Bulletins",
          "url": "https://parks.canada.ca/pn-np/qc/mingan/securite-safety/bulletins"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Île aux Perroquets',
      icon: '🐧',
      iconSrc: '/icons/attractions/penguin-thin.svg',
      tag: 'Seabirds',
      tagLevel: 'safe',
      meta: 'Hundreds of Atlantic puffins and razorbills · Lighthouse station · Boats from Longue-Pointe-de-Mingan',
      status: {label:'Off-season',level:'caution',until:'2027-06-01'},
      details: {
        "lead": "The Île aux Perroquets and Île Nue excursion leaves Longue-Pointe-de-Mingan. Parks Canada says Atlantic puffins and razorbills nest here in their hundreds.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Seabirds",
                "text": "Atlantic puffins and razorbills. Black guillemots and common murres are named near Petite Île au Marteau."
              },
              {
                "title": "Lighthouse",
                "text": "Parks Canada mentions lighthouse keepers from 1888 on this tour."
              },
              {
                "title": "Tour length",
                "text": "Excursions du Phare runs tours of 3 h 30 or 6 hours. Loiselle runs 3 h 30 tours. A tour with a stop on La Grande Île lasts over 5 hours."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Colony areas",
                "text": "Seabird nesting islands such as Île aux Goélands are closed May 1 to August 15, and some cormorant colonies are closed year-round."
              },
              {
                "title": "Daily expedition",
                "text": "Noryak Aventures runs a daily expedition to Île aux Perroquets and La Grande Île."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Boat access",
            "text": "The islands are reached only by boat. From Havre-Saint-Pierre: Services Maritimes Boréale (418-538-2865) and Noryak Aventures (418-949-2707). From Longue-Pointe-de-Mingan: Excursions du Phare (418-949-2302) and Les Entreprises Touristiques Loiselle (418-949-2307). Prices are not on Parks Canada’s pages."
          },
          {
            "label": "Season",
            "text": "Both visitor centres are closed for the 2026 season. Most boat operators run from June to September, and Parks Canada says to contact them to verify, because the park does not vouch for them."
          },
          {
            "label": "Admission",
            "text": "Parks Canada’s fee page, dated June 2025 and with no year shown, lists daily adult $7.25, senior $6.25, family or group $15.00, youth free. Confirm 2026 and 2027 rates."
          },
          {
            "label": "Guided fee",
            "text": "Parks Canada lists $7.50 per person for a guided visit."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no lighthouse access rules or trail details for the island."
          },
          {
            "label": "Contact",
            "text": "Havre-Saint-Pierre centre 418-538-3285, Longue-Pointe-de-Mingan centre 418-949-2126, toll-free 1-888-773-8888, information@pc.gc.ca. Both centres are closed for the season."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada’s safety page gives dispatch as 1-888-762-1422 and says to file a sail plan with the Coast Guard on VHF channel 16 (or *16 by cell). Water is usually 4 to 6°C."
          }
        ],
        "link": {
          "label": "Parks Canada: Sea excursions",
          "url": "https://parks.canada.ca/pn-np/qc/mingan/activ/mer-sea"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Île Nue',
      icon: '🏝️',
      tag: 'History',
      tagLevel: 'purple',
      meta: 'Visited on the Perroquets excursion · Seals near the boat · Centre of the island closed except trails and shoreline',
      status: {label:'Off-season',level:'caution',until:'2027-06-01'},
      details: {
        "lead": "Île Nue is the second stop on the Île aux Perroquets excursion from Longue-Pointe-de-Mingan. Parks Canada notes curious seals close to the boat near the island.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Seals",
                "text": "Seals frolic close to the boat near Île Nue."
              },
              {
                "title": "Lighthouse keepers",
                "text": "The excursion page mentions lighthouse keepers since 1888."
              },
              {
                "title": "Guided fee",
                "text": "Parks Canada lists $7.50 per person for a guided visit."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed area",
                "text": "Under the area closure issued June 11, 2026, the centre of Île Nue is closed year-round, except the trails and shoreline."
              },
              {
                "title": "Do not climb",
                "text": "Parks Canada says climbing the monoliths is dangerous and prohibited, because the rock is very crumbly."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Boat access",
            "text": "The islands are reached only by boat. From Havre-Saint-Pierre: Services Maritimes Boréale (418-538-2865) and Noryak Aventures (418-949-2707). From Longue-Pointe-de-Mingan: Excursions du Phare (418-949-2302) and Les Entreprises Touristiques Loiselle (418-949-2307). Prices are not on Parks Canada’s pages."
          },
          {
            "label": "Season",
            "text": "Both visitor centres are closed for the 2026 season. Most boat operators run from June to September, and Parks Canada says to contact them to verify, because the park does not vouch for them."
          },
          {
            "label": "Admission",
            "text": "Parks Canada’s fee page, dated June 2025 and with no year shown, lists daily adult $7.25, senior $6.25, family or group $15.00, youth free. Confirm 2026 and 2027 rates."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no history beyond the 1888 lighthouse line and no access rules apart from the closure. The island’s arctic-alpine plants are not confirmed: Parks Canada places them on Île du Fantôme."
          },
          {
            "label": "Contact",
            "text": "Havre-Saint-Pierre centre 418-538-3285, Longue-Pointe-de-Mingan centre 418-949-2126, toll-free 1-888-773-8888, information@pc.gc.ca. Both centres are closed for the season."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada’s safety page gives dispatch as 1-888-762-1422 and says to file a sail plan with the Coast Guard on VHF channel 16 (or *16 by cell). Water is usually 4 to 6°C."
          }
        ],
        "link": {
          "label": "Parks Canada: Bulletins",
          "url": "https://parks.canada.ca/pn-np/qc/mingan/securite-safety/bulletins"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Whales & Seals',
      icon: '🐋',
      iconSrc: '/icons/attractions/whale-thin.svg',
      tag: 'Marine Life',
      tagLevel: 'blue',
      meta: 'Whale and seal sightings from the excursions · Species not named by Parks Canada · Water 4 to 6°C',
      status: {label:'Off-season',level:'caution',until:'2027-06-01'},
      details: {
        "lead": "Parks Canada’s excursion page describes whales spraying a plume of water and curious seals close to the boat, but does not name species, give a season or set viewing distances.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Whales",
                "text": "Wikipedia lists humpback, fin and minke whales. Parks Canada’s pages read here do not name species."
              },
              {
                "title": "Seals",
                "text": "Wikipedia lists grey, harbour and harp seals. Parks Canada notes seals near Île Nue."
              },
              {
                "title": "Seabirds",
                "text": "Parks Canada names puffins and razorbills on Île aux Perroquets. Wikipedia adds tern and eider colonies."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Cold water",
                "text": "The water is usually between 4 and 6°C, which matters for kayakers."
              },
              {
                "title": "Kayaking",
                "text": "Avoid landing under cliffs, plan by the tides, and carry a radar reflector, as kayaks may not show on radar."
              },
              {
                "title": "Currents",
                "text": "Parks Canada points to the Mingan Atlas of Currents for hourly current checks."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Boat access",
            "text": "The islands are reached only by boat. From Havre-Saint-Pierre: Services Maritimes Boréale (418-538-2865) and Noryak Aventures (418-949-2707). From Longue-Pointe-de-Mingan: Excursions du Phare (418-949-2302) and Les Entreprises Touristiques Loiselle (418-949-2307). Prices are not on Parks Canada’s pages."
          },
          {
            "label": "Season",
            "text": "Both visitor centres are closed for the 2026 season. Most boat operators run from June to September, and Parks Canada says to contact them to verify, because the park does not vouch for them."
          },
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no whale-watching distances or best months. Parks Canada has a page on observing without disturbing that was not read."
          },
          {
            "label": "Contact",
            "text": "Havre-Saint-Pierre centre 418-538-3285, Longue-Pointe-de-Mingan centre 418-949-2126, toll-free 1-888-773-8888, information@pc.gc.ca. Both centres are closed for the season."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada’s safety page gives dispatch as 1-888-762-1422 and says to file a sail plan with the Coast Guard on VHF channel 16 (or *16 by cell). Water is usually 4 to 6°C."
          }
        ],
        "link": {
          "label": "Parks Canada: Sea excursions",
          "url": "https://parks.canada.ca/pn-np/qc/mingan/activ/mer-sea"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Ôasis Pods',
      icon: '🥚',
      tag: 'Unique Stay',
      tagLevel: 'olive',
      meta: 'Six tear-drop units on Île du Havre and La Grande Île · Mid-June to mid-September · Two adults and two children',
      status: {label:'Off-season',level:'caution',until:'2027-06-15'},
      details: {
        "lead": "Parks Canada’s Ôasis units are tear-drop “duplex” units on Île du Havre (Havre au Sauvage, 4 sites) and La Grande Île (Havre à Petit-Henri, 2 sites). The page says six.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Locations",
                "text": "Havre au Sauvage on Île du Havre and Havre à Petit-Henri on La Grande Île."
              },
              {
                "title": "Capacity",
                "text": "Two adults and two children per unit."
              },
              {
                "title": "Season",
                "text": "Open mid-June to mid-September. Call 418-538-3285 or write to mingan@pc.gc.ca for exact dates."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Bring water",
                "text": "Bring 2 L of water per person per day, plus enough for 2 extra days."
              },
              {
                "title": "Inside rules",
                "text": "No cooking, candles or smoking inside the units."
              },
              {
                "title": "Havre au Sauvage",
                "text": "The page said there was no commercial boat service for 2025. Access was by Anse des Noyés and a 2.7 km hike, but the Anse des Noyés trail was closed by the June 2026 bulletin."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Reservations",
            "text": "Book at reservation.pc.gc.ca or 1-877-737-3783. A camping permit is mandatory and sold only at the Havre-Saint-Pierre and Longue-Pointe-de-Mingan centres."
          },
          {
            "label": "Times",
            "text": "Access from 3:00 p.m., departure by 11:00 a.m., quiet hours 11 p.m. to 7 a.m."
          },
          {
            "label": "Fee",
            "text": "Parks Canada’s June 2025 fee page lists $147.50 per night for an oTENTik or an Ôasis. It does not state the year."
          },
          {
            "label": "Contact",
            "text": "Havre-Saint-Pierre centre 418-538-3285, Longue-Pointe-de-Mingan centre 418-949-2126, toll-free 1-888-773-8888, information@pc.gc.ca. Both centres are closed for the season."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada’s safety page gives dispatch as 1-888-762-1422 and says to file a sail plan with the Coast Guard on VHF channel 16 (or *16 by cell). Water is usually 4 to 6°C."
          }
        ],
        "link": {
          "label": "Parks Canada: Ôasis",
          "url": "https://parks.canada.ca/pn-np/qc/mingan/activ/camping/oasis"
        },
        "checked": "December 2026"
      },
    },
  ],

  wildlifeWarning:
    'Seabird colonies are closed to landing during nesting — follow your boat operator’s rules and keep your distance. Watch seals and whales from afar. On land, black bears and moose are occasionally seen, and both are common along Route 138 at dawn and dusk.',
  wildlife: [
    { name: 'Atlantic Puffin', level: 'safe', chance: '★★★☆☆ Île aux Perroquets' },
    { name: 'Common Eider & Terns', level: 'safe', chance: '★★★★☆ Colonies' },
    { name: 'Seals', level: 'safe', chance: '★★★★☆ On the rocks' },
    { name: 'Minke Whale', level: 'safe', chance: '★★★☆☆ From the boat' },
    { name: 'Bald Eagle', level: 'safe', chance: '★★☆☆☆ Coast' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'June — August',
      level: 'safe',
      text: 'The main season for sea excursions, camping, and puffins. Boat trips fill up — book before you make the long drive.',
      rating: 5,
      note: 'Main season',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September',
      level: 'danger',
      text: 'The season winds down and boat trips become fewer. Check the detailed schedule before you go.',
      rating: 2,
      note: 'Season ends',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'April — May',
      level: 'olive',
      text: 'Cold and quiet on the North Shore. Island services have not started yet.',
      rating: 1,
      note: 'Before season',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'November — March',
      level: 'caution',
      text: 'Ice and storms on the Gulf. No island visits — and Route 138 can close in storms.',
      rating: 1,
      note: 'Closed',
    },
  ],

  trailsNote: {
    title: 'The Park Is Islands — Book A Boat First',
    text: 'Parks Canada says there are more than 80 km of trails across more than 9 islands, and every one of them starts with a boat ride. It does not name or measure them, nor rank them by popularity, so this list starts with the best-known excursion islands. Boats run from June to September and depend on weather, so confirm with the operator.',
  },

  trailsUrl: 'https://parks.canada.ca/pn-np/qc/mingan/activ/randonnee-hiking',
  trailsLinkLabel: 'Hiking On Parks Canada',
  trailsTag: 'Island Walks',
  trailsTitle: { lead: 'Best', highlight: 'Islands To Walk' },
  trails: [
    {
      "name": "Niapiskau Island",
      "status": {
        "label": "Off-season",
        "level": "caution",
        "until": "2027-06-01"
      },
      "length": "Guided sea excursion",
      "area": "From Havre-Saint-Pierre",
      "difficulty": "By boat",
      "level": "blue",
      "details": {
        "lead": "One of two stops on the Quarry and Niapiskau excursion, with a Parks Canada heritage presenter on both islands.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Monoliths",
                "text": "Limestone monoliths shaped by the sea."
              },
              {
                "title": "Fossils",
                "text": "Parks Canada describes the island’s fossils as 465 million years old."
              },
              {
                "title": "Guided fee",
                "text": "Parks Canada lists $7.50 per person for a guided visit."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Do not climb",
                "text": "Parks Canada says climbing the monoliths is dangerous and prohibited, because the rock is very crumbly."
              },
              {
                "title": "Closed area",
                "text": "The Niapiskau south barrens are closed year-round, except the shoreline."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no trail names or lengths for this island, only “over 80 km of trails on more than 9 islands” for the park."
          },
          {
            "label": "Boat access",
            "text": "From Havre-Saint-Pierre: Services Maritimes Boréale (418-538-2865) and Noryak Aventures (418-949-2707). Prices are not on Parks Canada’s pages."
          },
          {
            "label": "Season",
            "text": "Both visitor centres are closed for the 2026 season. Most boat operators run from June to September, and Parks Canada says to contact them to verify, because the park does not vouch for them."
          },
          {
            "label": "Admission",
            "text": "Parks Canada’s fee page, dated June 2025 and with no year shown, lists daily adult $7.25, senior $6.25, family or group $15.00, youth free. Confirm 2026 and 2027 rates."
          },
          {
            "label": "Contact",
            "text": "Havre-Saint-Pierre centre 418-538-3285, Longue-Pointe-de-Mingan centre 418-949-2126, toll-free 1-888-773-8888, information@pc.gc.ca. Both centres are closed for the season."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada’s safety page gives dispatch as 1-888-762-1422 and says to file a sail plan with the Coast Guard on VHF channel 16 (or *16 by cell). Water is usually 4 to 6°C."
          }
        ],
        "link": {
          "label": "Parks Canada: sea excursions",
          "url": "https://parks.canada.ca/pn-np/qc/mingan/activ/mer-sea"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Quarry Island",
      "status": {
        "label": "Off-season",
        "level": "caution",
        "until": "2027-06-01"
      },
      "length": "Guided sea excursion",
      "area": "From Havre-Saint-Pierre",
      "difficulty": "By boat",
      "level": "blue",
      "details": {
        "lead": "The other stop on the Quarry and Niapiskau excursion, known for monoliths along the shore.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Monoliths",
                "text": "Monoliths and shoreline walking on a guided visit."
              },
              {
                "title": "Guided fee",
                "text": "Parks Canada lists $11.00 per person for Quarry alone, or $7.50 for the Niapiskau, Quarry, Nue or Perroquets visit."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Do not climb",
                "text": "Parks Canada says climbing the monoliths is dangerous and prohibited, because the rock is very crumbly."
              },
              {
                "title": "Cliff trail",
                "text": "A June 2026 bulletin closed part of the Sentier des Falaises on Quarry because of defoliating insects. Check whether it has reopened."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Boat access",
            "text": "From Havre-Saint-Pierre: Services Maritimes Boréale (418-538-2865) and Noryak Aventures (418-949-2707). Prices are not on Parks Canada’s pages."
          },
          {
            "label": "Season",
            "text": "Both visitor centres are closed for the 2026 season. Most boat operators run from June to September, and Parks Canada says to contact them to verify, because the park does not vouch for them."
          },
          {
            "label": "Admission",
            "text": "Parks Canada’s fee page, dated June 2025 and with no year shown, lists daily adult $7.25, senior $6.25, family or group $15.00, youth free. Confirm 2026 and 2027 rates."
          },
          {
            "label": "Contact",
            "text": "Havre-Saint-Pierre centre 418-538-3285, Longue-Pointe-de-Mingan centre 418-949-2126, toll-free 1-888-773-8888, information@pc.gc.ca. Both centres are closed for the season."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada’s safety page gives dispatch as 1-888-762-1422 and says to file a sail plan with the Coast Guard on VHF channel 16 (or *16 by cell). Water is usually 4 to 6°C."
          }
        ],
        "link": {
          "label": "Parks Canada: bulletins",
          "url": "https://parks.canada.ca/pn-np/qc/mingan/securite-safety/bulletins"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Île aux Perroquets",
      "status": {
        "label": "Off-season",
        "level": "caution",
        "until": "2027-06-01"
      },
      "length": "Sea excursion",
      "time": "3 h 30 to 6 hours",
      "area": "From Longue-Pointe-de-Mingan",
      "difficulty": "By boat",
      "level": "blue",
      "details": {
        "lead": "The Île aux Perroquets and Île Nue excursion leaves Longue-Pointe-de-Mingan. Parks Canada says Atlantic puffins and razorbills nest here in their hundreds.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Puffins and razorbills",
                "text": "Hundreds of Atlantic puffins and razorbills."
              },
              {
                "title": "Lighthouse",
                "text": "The excursion page mentions lighthouse keepers from 1888."
              },
              {
                "title": "Tour length",
                "text": "Excursions du Phare runs 3 h 30 or 6 hour tours, and Loiselle runs 3 h 30 tours."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Nesting areas",
                "text": "Seabird nesting islands such as Île aux Goélands are closed May 1 to August 15."
              },
              {
                "title": "Daily expedition",
                "text": "Noryak Aventures runs a daily expedition to Île aux Perroquets and La Grande Île."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no trail names or lengths for this island, only “over 80 km of trails on more than 9 islands” for the park."
          },
          {
            "label": "Boat access",
            "text": "From Longue-Pointe-de-Mingan: Excursions du Phare (418-949-2302) and Les Entreprises Touristiques Loiselle (418-949-2307). Prices are not on Parks Canada’s pages."
          },
          {
            "label": "Season",
            "text": "Both visitor centres are closed for the 2026 season. Most boat operators run from June to September, and Parks Canada says to contact them to verify, because the park does not vouch for them."
          },
          {
            "label": "Admission",
            "text": "Parks Canada’s fee page, dated June 2025 and with no year shown, lists daily adult $7.25, senior $6.25, family or group $15.00, youth free. Confirm 2026 and 2027 rates."
          },
          {
            "label": "Contact",
            "text": "Havre-Saint-Pierre centre 418-538-3285, Longue-Pointe-de-Mingan centre 418-949-2126, toll-free 1-888-773-8888, information@pc.gc.ca. Both centres are closed for the season."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada’s safety page gives dispatch as 1-888-762-1422 and says to file a sail plan with the Coast Guard on VHF channel 16 (or *16 by cell). Water is usually 4 to 6°C."
          }
        ],
        "link": {
          "label": "Parks Canada: sea excursions",
          "url": "https://parks.canada.ca/pn-np/qc/mingan/activ/mer-sea"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Île Nue",
      "status": {
        "label": "Off-season",
        "level": "caution",
        "until": "2027-06-01"
      },
      "length": "Sea excursion stop",
      "area": "From Longue-Pointe-de-Mingan",
      "difficulty": "By boat",
      "level": "blue",
      "details": {
        "lead": "The second stop on the Île aux Perroquets excursion. Parks Canada notes curious seals close to the boat near the island.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Seals",
                "text": "Seals frolic close to the boat near Île Nue."
              },
              {
                "title": "Guided fee",
                "text": "Parks Canada lists $7.50 per person for a guided visit."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed area",
                "text": "The centre of Île Nue is closed year-round under the area closure issued June 11, 2026, except the trails and shoreline."
              },
              {
                "title": "Do not climb",
                "text": "Parks Canada says climbing the monoliths is dangerous and prohibited, because the rock is very crumbly."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no trail names or lengths for this island, only “over 80 km of trails on more than 9 islands” for the park."
          },
          {
            "label": "Boat access",
            "text": "From Longue-Pointe-de-Mingan: Excursions du Phare (418-949-2302) and Les Entreprises Touristiques Loiselle (418-949-2307). Prices are not on Parks Canada’s pages."
          },
          {
            "label": "Season",
            "text": "Both visitor centres are closed for the 2026 season. Most boat operators run from June to September, and Parks Canada says to contact them to verify, because the park does not vouch for them."
          },
          {
            "label": "Admission",
            "text": "Parks Canada’s fee page, dated June 2025 and with no year shown, lists daily adult $7.25, senior $6.25, family or group $15.00, youth free. Confirm 2026 and 2027 rates."
          },
          {
            "label": "Contact",
            "text": "Havre-Saint-Pierre centre 418-538-3285, Longue-Pointe-de-Mingan centre 418-949-2126, toll-free 1-888-773-8888, information@pc.gc.ca. Both centres are closed for the season."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada’s safety page gives dispatch as 1-888-762-1422 and says to file a sail plan with the Coast Guard on VHF channel 16 (or *16 by cell). Water is usually 4 to 6°C."
          }
        ],
        "link": {
          "label": "Parks Canada: bulletins",
          "url": "https://parks.canada.ca/pn-np/qc/mingan/securite-safety/bulletins"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Île du Fantôme",
      "status": {
        "label": "Off-season",
        "level": "caution",
        "until": "2027-06-01"
      },
      "length": "Maintained trail",
      "area": "From Havre-Saint-Pierre",
      "difficulty": "By boat",
      "level": "blue",
      "details": {
        "lead": "The Île du Fantôme and Niapiskau excursion has a maintained trail with arctic-alpine plants, normally found in mountainous areas or beyond the 56th parallel.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Arctic-alpine plants",
                "text": "Plants seen on the trail are normally found in mountains or beyond the 56th parallel."
              },
              {
                "title": "Plant diversity",
                "text": "Parks Canada counts over 490 vascular plant species in the park."
              },
              {
                "title": "Guided fee",
                "text": "Parks Canada lists $4.50 per person for a guided visit to Fantôme."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Reopened",
                "text": "The June 2026 area closure bulletin lists Île du Fantôme among the areas that reopened."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada does not name the Mingan thistle on the pages read here, nor give the trail’s length."
          },
          {
            "label": "Boat access",
            "text": "From Havre-Saint-Pierre: Services Maritimes Boréale (418-538-2865) and Noryak Aventures (418-949-2707). Prices are not on Parks Canada’s pages."
          },
          {
            "label": "Season",
            "text": "Both visitor centres are closed for the 2026 season. Most boat operators run from June to September, and Parks Canada says to contact them to verify, because the park does not vouch for them."
          },
          {
            "label": "Admission",
            "text": "Parks Canada’s fee page, dated June 2025 and with no year shown, lists daily adult $7.25, senior $6.25, family or group $15.00, youth free. Confirm 2026 and 2027 rates."
          },
          {
            "label": "Contact",
            "text": "Havre-Saint-Pierre centre 418-538-3285, Longue-Pointe-de-Mingan centre 418-949-2126, toll-free 1-888-773-8888, information@pc.gc.ca. Both centres are closed for the season."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada’s safety page gives dispatch as 1-888-762-1422 and says to file a sail plan with the Coast Guard on VHF channel 16 (or *16 by cell). Water is usually 4 to 6°C."
          }
        ],
        "link": {
          "label": "Parks Canada: sea excursions",
          "url": "https://parks.canada.ca/pn-np/qc/mingan/activ/mer-sea"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "La Grande Île",
      "status": {
        "label": "Off-season",
        "level": "caution",
        "until": "2027-06-01"
      },
      "length": "Sea excursion stop",
      "area": "From Longue-Pointe-de-Mingan",
      "difficulty": "By boat",
      "level": "blue",
      "details": {
        "lead": "A tour of Île aux Perroquets with a stop on La Grande Île lasts over 5 hours. Noryak Aventures also runs a daily expedition to Île aux Perroquets and La Grande Île.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Ôasis units",
                "text": "Two Ôasis units stand at Havre à Petit-Henri on La Grande Île, bookable mid-June to mid-September."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed area",
                "text": "The La Grande Île southwest barrens are closed year-round, except the shoreline."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no trail names or lengths for this island, only “over 80 km of trails on more than 9 islands” for the park."
          },
          {
            "label": "Boat access",
            "text": "From Longue-Pointe-de-Mingan: Excursions du Phare (418-949-2302) and Les Entreprises Touristiques Loiselle (418-949-2307). Prices are not on Parks Canada’s pages."
          },
          {
            "label": "Season",
            "text": "Both visitor centres are closed for the 2026 season. Most boat operators run from June to September, and Parks Canada says to contact them to verify, because the park does not vouch for them."
          },
          {
            "label": "Admission",
            "text": "Parks Canada’s fee page, dated June 2025 and with no year shown, lists daily adult $7.25, senior $6.25, family or group $15.00, youth free. Confirm 2026 and 2027 rates."
          },
          {
            "label": "Contact",
            "text": "Havre-Saint-Pierre centre 418-538-3285, Longue-Pointe-de-Mingan centre 418-949-2126, toll-free 1-888-773-8888, information@pc.gc.ca. Both centres are closed for the season."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada’s safety page gives dispatch as 1-888-762-1422 and says to file a sail plan with the Coast Guard on VHF channel 16 (or *16 by cell). Water is usually 4 to 6°C."
          }
        ],
        "link": {
          "label": "Parks Canada: sea excursions",
          "url": "https://parks.canada.ca/pn-np/qc/mingan/activ/mer-sea"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Île du Havre",
      "status": {
        "label": "Partly closed",
        "level": "caution",
        "until": "2027-06-01"
      },
      "length": "2.7 km hike",
      "area": "Anse des Noyés",
      "difficulty": "By boat",
      "level": "blue",
      "details": {
        "lead": "Île du Havre has four Ôasis units at Havre au Sauvage. Parks Canada’s Ôasis page gave access from Anse des Noyés by a 2.7 km hike.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Havre au Sauvage",
                "text": "Four Ôasis units, bookable mid-June to mid-September."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closures",
                "text": "The June 2026 bulletin closed the Anse des Noyés campground and trail because of defoliating insects. Check whether it has reopened."
              },
              {
                "title": "No boat service",
                "text": "The Ôasis page said there was no commercial boat service to Havre au Sauvage for 2025."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Boat access",
            "text": "From Havre-Saint-Pierre: Services Maritimes Boréale (418-538-2865) and Noryak Aventures (418-949-2707). Prices are not on Parks Canada’s pages."
          },
          {
            "label": "Season",
            "text": "Both visitor centres are closed for the 2026 season. Most boat operators run from June to September, and Parks Canada says to contact them to verify, because the park does not vouch for them."
          },
          {
            "label": "Admission",
            "text": "Parks Canada’s fee page, dated June 2025 and with no year shown, lists daily adult $7.25, senior $6.25, family or group $15.00, youth free. Confirm 2026 and 2027 rates."
          },
          {
            "label": "Contact",
            "text": "Havre-Saint-Pierre centre 418-538-3285, Longue-Pointe-de-Mingan centre 418-949-2126, toll-free 1-888-773-8888, information@pc.gc.ca. Both centres are closed for the season."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada’s safety page gives dispatch as 1-888-762-1422 and says to file a sail plan with the Coast Guard on VHF channel 16 (or *16 by cell). Water is usually 4 to 6°C."
          }
        ],
        "link": {
          "label": "Parks Canada: Ôasis",
          "url": "https://parks.canada.ca/pn-np/qc/mingan/activ/camping/oasis"
        },
        "checked": "December 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '🚗',
      title: 'By Car',
      text: 'Route 138 is the only road along the North Shore — about 865 km from Québec City to Havre-Saint-Pierre. Fill up in Sept-Îles.',
      time: '~12 h non-stop from Québec City',
    },
    {
      icon: '⛴️',
      title: 'By Boat',
      text: 'The islands are reached only by boat with operators recognized by Parks Canada — from Havre-Saint-Pierre for the eastern islands, and from Longue-Pointe-de-Mingan for the western islands.',
      time: 'Book ahead',
    },
    {
      icon: '🗺️',
      title: 'Road Trip',
      text: 'See our Québec City to Mingan route for stops along the North Shore, including the whales at Tadoussac.',
      time: '2–3 day drive',
    },
  ],

  entryPass: {
    title: 'Entry Pass Required',
    text: 'Daily visitor fees apply, or use a Parks Canada Discovery Pass. Youth 17 and under enter free. Boat transport is booked separately with an operator.',
    buyText: 'Book camping, oTENTiks, and Ôasis through Parks Canada reservations.',
    url: 'https://reservation.pc.gc.ca',
  },

  stay: [
    {
      icon: '⛺',
      title: 'Island Camping',
      text: 'Camping on the islands — plan your boat transport together with your campsite.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '🥚',
      title: 'oTENTik & Ôasis',
      text: 'Ready-to-camp tent-cabins and teardrop-shaped Ôasis pods.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '🏘️',
      title: 'Havre-Saint-Pierre',
      text: 'The fishing town at the end of the drive, with hotels, restaurants, and boat departures.',
      links: [
        { label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Havre-Saint-Pierre', level: 'blue' },
        { label: 'Airbnb', url: 'https://www.airbnb.ca/s/Havre-Saint-Pierre--Quebec', level: 'danger' },
      ],
    },
  ],

  practical: [
    {
      icon: '📞',
      title: 'Emergency',
      lines: ['911', 'Park office:', '418-538-3285'],
    },
    {
      icon: 'ℹ️',
      title: 'Information',
      lines: ['418-949-2126', '1-888-773-8888', 'information@pc.gc.ca'],
    },
    {
      icon: '📍',
      title: 'Address',
      text: '1340 de la Digue Street, Havre-Saint-Pierre, QC G0G 1P0',
    },
    {
      icon: '🌊',
      title: 'Cold Water',
      text: 'The Gulf of St. Lawrence is cold all summer. Dress in layers and bring rain gear for the boat.',
    },
    {
      icon: '📶',
      title: 'Cell Service',
      text: 'Good in the towns, with long dead stretches on Route 138 and none on the water.',
    },
    {
      icon: '🪶',
      title: 'Innu Territory',
      text: 'The park lies in Nitassinan. The Innu community of Ekuanitshit is on Route 138 between the two boat departure points.',
    },
  ],

  gallery: [],
};

export default MINGAN_ARCHIPELAGO;
