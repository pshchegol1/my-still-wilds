// Gulf Islands National Park Reserve — данные страницы /park/gulf-islands
//
// Фото: по просьбе — присланный пользователем снимок бухты/озера
// (/bc/parks/gulf-islands.jpg); место съёмки не подтверждено.
// Достопримечательности с иконками, галереи нет.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, Gulf Islands Visitor Guide 2025 (PDF): часть родины
//   береговых салишей (W̱SÁNEĆ и Quw'utsun); дельфины-косатки, морские
//   свиньи, сивучи, тюлени, выдры; орланы, соколы, грифы-индейки;
//   Whale Trail — East Point (Saturna) и Georgina Point (Mayne);
//   Russell Island — Haumea Trail 1.2 км, 30 мин, клам-сады салишей не
//   меньше 1,000 лет, гавайская усадьба Mahoi старше века; Sidney Spit —
//   20 мин на лодке из Sidney, сезонный пешеходный паром, 29 мест, без
//   воды, без костров, SK̲ŦÁMEN Trail 3.5 км; Mount Norman (Pender) —
//   2.4 км в одну сторону, набор 244 м, Advanced; Princess Margaret
//   (Portland) Perimeter 7 км, 3 ч; Tumbo Island TEMOSEN 3.5 км, 90 мин
//   (бывшая звероферма, лес, шахта; пихта Дугласа и гарриев дуб); Winter
//   Cove (Saturna) Xwiwxwyus 1.5 км; Narvaez Bay 1.3 км; D'Arcy Island —
//   в конце 1800-х — начале 1900-х колония для китайских иммигрантов с
//   проказой; кемпинги: SMONEĆTEN 49 (Vancouver Island, 25 мин от
//   Victoria), Prior Centennial 17 (Pender), Sidney Spit 29; сезон
//   15 мая — 30 сентября; бронь reservation.pc.gc.ca / 1-877-737-3783;
//   правила: костры только в кольцах Prior Centennial и SMONEĆTEN; вода
//   только там же; собаки на поводке; дроны запрещены; велосипеды на
//   тропах запрещены (кроме Narvaez Bay); Beaumont и Cabbage Island —
//   закрыты для кемпинга; телефоны 250-654-4000, 1-866-944-1744,
//   экстренный 1-877-852-3100; BC Ferries до Pender, Saturna, Mayne.
// - Parks Canada, главная: Salish Sea; средиземноморский климат; редкие
//   экосистемы; Southern Resident killer whales — под угрозой; Sidney
//   Island закрыт 15 октября 2026 — 14 февраля 2027; экстренно — 911.
// - Wikipedia / Canadian Encyclopedia: создан в 2003 (официально — 2010);
//   36 км² суши (+ ~26 км² воды); 15+ островов (источники расходятся).
// - Transport Canada / DFO: 400 м от всех косаток в южных прибрежных
//   водах BC (Campbell River — Ucluelet); временные зоны-убежища у Pender
//   и Saturna летом/осенью (даты по годам меняются — на странице без дат).

const IMAGE = '/bc/parks/gulf-islands.jpg';

export const GULF_ISLANDS = {
  slug: 'gulf-islands',
  name: 'Gulf Islands National Park Reserve',
  shortName: 'Gulf Islands',
  province: 'British Columbia',
  tag: 'Salish Sea · Est. 2003',
  heroImage: IMAGE,
  heroCaption: 'Gulf Islands National Park Reserve · BC',
  description:
    'Island-hopping in the Salish Sea. Scattered across more than a dozen islands, this park reserve protects sunny bluffs, arbutus forests, sandy spits, and the waters where killer whales hunt — all part of the Coast Salish homeland, cared for since time immemorial.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '2003' },
    { label: 'Area', value: '36 km²' },
    { label: 'Rating', value: '4.5 ★' },
    { label: 'Islands', value: '15+' },
    { label: 'Camping Season', value: 'May 15 — Sept 30' },
    { label: 'Orcas', value: 'Keep 400 m' },
  ],

  badges: ['Whale Watching', 'Coast Salish Homeland', 'Kayaking'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 3 },
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 2 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 4 },
  ],

  spotlight: {
    tag: 'Whales From Shore',
    emoji: '🐋',
    title: 'Watch Killer Whales Without Leaving Land',
    text: 'The waters around the park reserve are home to killer whales, porpoises, sea lions, and seals. Southern Resident killer whales are endangered — boats must stay at least 400 m away. The best way to watch is from shore: the Whale Trail sites at East Point on Saturna Island and Georgina Point on Mayne Island look out over channels where whales often pass.',
    stats: [
      { value: '400 m', label: 'Min. distance from orcas', level: 'danger' },
      { value: '2', label: 'Shore-based Whale Trail sites', level: 'blue' },
      { value: '1,000+', label: 'Years of Coast Salish clam gardens', level: 'gold' },
      { value: '15+', label: 'Islands in the park', level: 'safe' },
    ],
  },

  attractions: [
    {
      name: 'East Point',
      icon: '🐋',
      tag: 'Whale Watching',
      tagLevel: 'blue',
      meta: 'Saturna Island · Shore-based whale watching · A historic museum building by the water',
      details: {
        "lead": "Parks Canada points visitors to East Point on Saturna Island as a shore-based place to watch for killer whales. The Whale Trail, which lists sites from B.C. to California, includes it.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Whale watching from land",
                "text": "The park’s killer whale page links to The Whale Trail for shore viewing at East Point."
              },
              {
                "title": "Museum",
                "text": "Parks Canada’s hours page shows the historic museum building at East Point. It gives no opening hours, so check locally."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Getting there",
                "text": "Mayne, Saturna and Pender Islands are reached by car ferry from Swartz Bay. Check the BC Ferries schedule before you go."
              },
              {
                "title": "Whales",
                "text": "Parks Canada says to keep 1,000 m from all Southern Resident killer whales and 100 m from humpback whales, or 200 m if there is a calf. The general killer whale rule for southern B.C. waters is 400 m. Go slow (under 7 knots) near wildlife."
              },
              {
                "title": "Not on the trail list",
                "text": "East Point is not on Parks Canada’s list of 13 designated trails."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Open",
            "text": "The park reserve is open year-round. Frontcountry campgrounds run from May 15 to September 30."
          },
          {
            "label": "Park office",
            "text": "2220 Harbour Rd, Sidney, Monday to Friday 8 am to 4 pm. Phone 250-654-4000."
          },
          {
            "label": "Fees",
            "text": "Parks Canada does not charge entrance fees, but other charges apply. Camping is $22.00 per party per vehicle at the frontcountry sites, and backcountry camping is $15.00 per person per night. Online reservations cost $11.50."
          }
        ],
        "link": {
          "label": "Parks Canada: killer whale program",
          "url": "https://parks.canada.ca/pn-np/bc/gulf/nature/ocean/erds-srkw"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Sidney Spit',
      icon: '🏖️',
      tag: 'Beach',
      tagLevel: 'gold',
      meta: 'North end of Sidney Island · 29 primitive sites · Summer passenger ferry from Sidney · Closed October 15 to February 14',
      status: {label:'Closed until Feb 14, 2027',level:'closed',until:'2027-02-14'},
      details: {
        "lead": "The north end of Sidney Island, reached by a summer passenger ferry from the Town of Sidney. It has 29 primitive campsites and the only overnight dock in the park reserve.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "Easy, a 2 km loop plus 1.5 km of spurs, about 45 minutes."
              },
              {
                "title": "Camping",
                "text": "29 primitive campsites with picnic tables, plus one group campsite. Pit toilets. Mooring: 11 buoys."
              },
              {
                "title": "Restoration",
                "text": "Work is underway to remove invasive English hawthorn and Himalayan blackberry."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed now",
                "text": "Sidney Island is closed to all public traffic from October 15, 2026 to February 14, 2027. Mooring buoys stay open, but there is no access to beaches, day-use areas, washrooms or the public dock."
              },
              {
                "title": "Ferry",
                "text": "The Sidney Spit Ferry ran from May 15 to September 7 in 2026, and visitors must reserve. The 2027 dates are not yet published."
              },
              {
                "title": "Rules",
                "text": "No water on the island, and fires are not permitted at any time. Quiet hours 10 pm to 8 am. The dock is removed from October 1 to May 14."
              },
              {
                "title": "On the water",
                "text": "Carry a marine radio. Marine distress is VHF channel 16, and Parks Canada reports and emergencies go to 1-877-852-3100. Call 911 for police, fire and ambulance."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Fees",
            "text": "Camping is $22.00 per party. A mooring buoy is $24.00 per night, and the dock is $1.50 per foot per night, after 3 pm."
          },
          {
            "label": "Reserve",
            "text": "reservation.pc.gc.ca or 1-877-737-3783. You must be 19 to reserve. Camping is limited to 14 days per calendar year."
          }
        ],
        "link": {
          "label": "Parks Canada: frontcountry camping",
          "url": "https://parks.canada.ca/pn-np/bc/gulf/activ/camping/campinglavantpays-frontcountrycamping"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Mount Norman',
      icon: '🗻',
      tag: 'Viewpoint',
      tagLevel: 'safe',
      meta: 'Pender Island · Difficult 1.5 km climb, about 60 minutes each way · 244 m ascent · Viewing platform at the summit',
      details: {
        "lead": "Pender Island’s high point. Parks Canada rates the climb difficult, with a boardwalk and a viewing platform at the summit.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The climb",
                "text": "1.5 km, about 60 minutes each way, rising 244 m (800 ft) from the Beaumont side."
              },
              {
                "title": "Summit",
                "text": "A boardwalk and viewing platform at the top give views over the islands."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Trailheads",
                "text": "Start from Canal Road or Ainslie Point Road. Parking is on Canal Road only."
              },
              {
                "title": "Beaumont",
                "text": "Beaumont’s camping has been closed since 2022 and there was no overnight camping in 2026. Mooring buoys and day visits are open."
              },
              {
                "title": "Getting there",
                "text": "Mayne, Saturna and Pender Islands are reached by car ferry from Swartz Bay. Check the BC Ferries schedule before you go."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "No water",
            "text": "There is no potable water at the trailheads. Rescue may take time, so carry a phone and stay on designated trails."
          },
          {
            "label": "Dogs and bikes",
            "text": "Dogs must be on a leash. Bicycles are banned on trails, except the Narvaez Bay access road."
          },
          {
            "label": "Fees",
            "text": "Parks Canada does not charge entrance fees, but other charges apply. Camping is $22.00 per party per vehicle at the frontcountry sites, and backcountry camping is $15.00 per person per night. Online reservations cost $11.50."
          }
        ],
        "link": {
          "label": "Parks Canada: Gulf Islands trails",
          "url": "https://parks.canada.ca/pn-np/bc/gulf/activ/randonnee-hiking/sentiers-trails"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Russell Island',
      icon: '🌺',
      tag: 'History',
      tagLevel: 'danger',
      meta: 'Boat access only · Moderate 1 km loop, about 30 minutes · A Hawaiian homestead more than a century old',
      status: {label:'Host program paused',level:'caution'},
      details: {
        "lead": "A boat-access island with a Hawaiian settlement history. Parks Canada says the island was surveyed in 1874 and granted to William Haumea in 1886.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "Moderate, 1 km, about 30 minutes."
              },
              {
                "title": "The Mahoi family",
                "text": "Maria Mahoi was named sole heir in 1901, and the Mahoi and Fisher family moved to the island in 1902. It was sold to the Rohrers in 1959 and to Pacific Marine Heritage Legacy in 1997."
              },
              {
                "title": "Clam gardens",
                "text": "Parks Canada’s visitor guide says Coast Salish clam gardens here were used for at least 1,000 years."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Host program",
                "text": "The Mahoi volunteer host program is not available while restoration work is completed. Contact pc.gulfinfo.pc@canada.ca."
              },
              {
                "title": "Boat access",
                "text": "Boat-only islands are reached by powerboat, sailboat or kayak. Parks Canada lists approved outfitters and water taxi operators on its site."
              },
              {
                "title": "On the water",
                "text": "Carry a marine radio. Marine distress is VHF channel 16, and Parks Canada reports and emergencies go to 1-877-852-3100. Call 911 for police, fire and ambulance."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Camping",
            "text": "Parks Canada’s camping pages list no campground on Russell Island, so plan it as a day visit."
          },
          {
            "label": "Fees",
            "text": "Parks Canada does not charge entrance fees, but other charges apply. Camping is $22.00 per party per vehicle at the frontcountry sites, and backcountry camping is $15.00 per person per night. Online reservations cost $11.50."
          }
        ],
        "link": {
          "label": "Parks Canada: Hawaiian settlement on Russell Island",
          "url": "https://parks.canada.ca/pn-np/bc/gulf/culture/hawaienne-hawaiian"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Tumbo Island',
      icon: '🌳',
      tag: 'Recovery',
      tagLevel: 'olive',
      meta: 'Boat access only · Easy 3.5 km loop, about 90 minutes · A former fur farm and mine',
      details: {
        "lead": "A boat-access island with an easy loop. Parks Canada’s visitor guide describes a former fur farm, forest and mine here, with Douglas-fir and Garry oak.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "Easy, 3.5 km, about 90 minutes. The trail is called TEMOSEN in Parks Canada’s guide."
              },
              {
                "title": "History",
                "text": "Parks Canada’s guide lists a former fur farm, logging and a mine on the island."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Boat access",
                "text": "Boat-only islands are reached by powerboat, sailboat or kayak. Parks Canada lists approved outfitters and water taxi operators on its site."
              },
              {
                "title": "On the water",
                "text": "Carry a marine radio. Marine distress is VHF channel 16, and Parks Canada reports and emergencies go to 1-877-852-3100. Call 911 for police, fire and ambulance."
              },
              {
                "title": "Whales",
                "text": "Parks Canada says to keep 1,000 m from all Southern Resident killer whales and 100 m from humpback whales, or 200 m if there is a calf. The general killer whale rule for southern B.C. waters is 400 m. Go slow (under 7 knots) near wildlife."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Water",
            "text": "Potable water is not available at the park’s trailheads, so bring what you need."
          },
          {
            "label": "Fees",
            "text": "Parks Canada does not charge entrance fees, but other charges apply. Camping is $22.00 per party per vehicle at the frontcountry sites, and backcountry camping is $15.00 per person per night. Online reservations cost $11.50."
          }
        ],
        "link": {
          "label": "Parks Canada: Gulf Islands trails",
          "url": "https://parks.canada.ca/pn-np/bc/gulf/activ/randonnee-hiking/sentiers-trails"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Princess Margaret (Portland Island)',
      icon: '🛶',
      tag: 'Kayaking',
      tagLevel: 'purple',
      meta: 'Portland Island · Moderate 6.5 km loop, about 3 hours · Three backcountry campgrounds · Water access only',
      status: {label:'Off-season',level:'caution',until:'2027-05-15'},
      details: {
        "lead": "Portland Island is reached only by water. Parks Canada lists a 6.5 km perimeter loop, about 3 hours, and three backcountry campgrounds.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Perimeter trail",
                "text": "Moderate, 6.5 km, about 3 hours as a loop."
              },
              {
                "title": "Campgrounds",
                "text": "Shell Beach has 6 primitive sites, Princess Bay 12 and Arbutus Point 6. All are water access only, with a food cache."
              },
              {
                "title": "Marine Host",
                "text": "The Royal Victoria Yacht Club provides information through the park’s Marine Host program."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Off-season",
                "text": "Backcountry sites are open year-round but not regularly maintained from October 1 to May 14."
              },
              {
                "title": "Camping rules",
                "text": "Backcountry camping is $15.00 per person per night. Camping is limited to 14 days per calendar year across these campgrounds."
              },
              {
                "title": "Boat access",
                "text": "Boat-only islands are reached by powerboat, sailboat or kayak. Parks Canada lists approved outfitters and water taxi operators on its site."
              },
              {
                "title": "On the water",
                "text": "Carry a marine radio. Marine distress is VHF channel 16, and Parks Canada reports and emergencies go to 1-877-852-3100. Call 911 for police, fire and ambulance."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Reserve",
            "text": "reservation.pc.gc.ca or 1-877-737-3783. You must be 19 to reserve."
          },
          {
            "label": "Groups",
            "text": "Groups over 12 for backcountry overnight stays need authorization. Custodial kayak and canoe groups need a permit."
          }
        ],
        "link": {
          "label": "Parks Canada: backcountry camping",
          "url": "https://parks.canada.ca/pn-np/bc/gulf/activ/camping/campinglarrierepays-backcountrycamping"
        },
        "checked": "December 2026"
      },
    },
  ],

  wildlifeWarning:
    'Southern Resident killer whales are endangered: keep boats at least 400 m from all killer whales. Give seals and sea lions space on their haul-outs, keep dogs on a leash, and never fly drones in the park reserve.',
  wildlife: [
    { name: 'Killer Whale', level: 'caution', chance: '★★★☆☆ East Point & channels' },
    { name: 'Harbour Seal', level: 'safe', chance: '★★★★★ Rocks and islets' },
    { name: 'Steller Sea Lion', level: 'safe', chance: '★★★☆☆ Salish Sea' },
    { name: 'Porpoise', level: 'safe', chance: '★★★☆☆ Open water' },
    { name: 'River Otter', level: 'safe', chance: '★★★☆☆ Shorelines' },
    { name: 'Bald Eagle', level: 'safe', chance: '★★★★☆ Overhead' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'June — August',
      level: 'safe',
      text: 'Warm, sunny, and the best time to paddle. Park interpreters run programs in July and August. Campgrounds are open and book up — reserve early.',
      rating: 5,
      note: 'Peak season',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September — October',
      level: 'danger',
      text: 'Frontcountry camping ends September 30. Quieter islands and good whale watching from shore. Sidney Island closes in mid-October.',
      rating: 3,
      note: 'Quieter',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'November — March',
      level: 'caution',
      text: 'Backcountry camping stays open year-round, but expect wind, rain, and rough water for paddlers. Some areas close for the season.',
      rating: 2,
      note: 'Experienced only',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'April — May',
      level: 'olive',
      text: 'Milder days return to the islands’ Mediterranean-like climate. Frontcountry campgrounds open May 15.',
      rating: 4,
      note: 'Season opens',
    },
  ],

  trailsNote: {
    title: 'Some Places Are Closed',
    text: 'Parks Canada lists 13 designated trails, and several islands need a boat. Beaumont Campground and Cabbage Island are closed to camping until further notice, and Sidney Island is closed from October 15, 2026 to February 14, 2027. Cycling is not allowed on park trails, except the Narvaez Bay access road. Keep dogs on a leash and carry water: there is none at trailheads. Parks Canada does not rank trails by popularity, so check its bulletins before you go.',
  },

  trailsUrl: 'https://parks.canada.ca/pn-np/bc/gulf/activ/randonnee-hiking/sentiers-trails',
  trailsLinkLabel: 'All Trails On Parks Canada',
  trails: [
    {
      "name": "Mount Norman",
      "length": "1.5 km one way",
      "gain": "244 m gain",
      "time": "60 min each way",
      "area": "Pender Island",
      "difficulty": "Hard",
      "details": {
        "lead": "Pender Island’s high point. Parks Canada rates the climb difficult, and a boardwalk and viewing platform wait at the summit.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The climb",
                "text": "1.5 km, about 60 minutes each way, rising 244 m (800 ft) from the Beaumont side."
              },
              {
                "title": "Summit",
                "text": "A boardwalk and viewing platform give views over the islands."
              },
              {
                "title": "Beaumont",
                "text": "The Beaumont trail is also rated difficult: 1.5 km, 60 minutes from Ainslie Point Road, or 90 minutes from Canal Road."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Trailheads",
                "text": "Start from Canal Road or Ainslie Point Road. Parking is on Canal Road only."
              },
              {
                "title": "Beaumont camping",
                "text": "Beaumont’s camping has been closed since 2022. Mooring buoys and day visits are open."
              },
              {
                "title": "Getting there",
                "text": "Mayne, Saturna and Pender Islands are reached by car ferry from Swartz Bay. Check the BC Ferries schedule before you go."
              },
              {
                "title": "Trail rules",
                "text": "Stay on designated trails and keep dogs on a leash. Bicycles are banned on trails, except the Narvaez Bay access road. There is no potable water at trailheads, and rescue may take time, so carry a phone."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Canal Road (with parking) or Ainslie Point Road, Pender Island."
          },
          {
            "label": "Fees",
            "text": "Parks Canada does not charge entrance fees. Camping is $22.00 per party per vehicle at the frontcountry sites and $15.00 per person per night in the backcountry."
          }
        ],
        "link": {
          "label": "Parks Canada: Gulf Islands trails",
          "url": "https://parks.canada.ca/pn-np/bc/gulf/activ/randonnee-hiking/sentiers-trails"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Monarch Head",
      "length": "2.5 km loop",
      "gain": "100 m gain",
      "time": "1.5 hours",
      "area": "Narvaez Bay, Saturna",
      "difficulty": "Moderate",
      "details": {
        "lead": "A loop above Narvaez Bay that Parks Canada rates moderate to difficult, rising 100 m.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "2.5 km, about 1.5 hours, with 100 m of climbing."
              },
              {
                "title": "Narvaez Bay",
                "text": "The Narvaez Bay trail is a moderate 1.7 km, about 30 minutes one way. The walk-in campground has 7 reservable sites."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Bikes",
                "text": "The Narvaez Bay access road is the one place in the park where bicycles are allowed."
              },
              {
                "title": "Getting there",
                "text": "Mayne, Saturna and Pender Islands are reached by car ferry from Swartz Bay. Check the BC Ferries schedule before you go."
              },
              {
                "title": "Trail rules",
                "text": "Stay on designated trails and keep dogs on a leash. Bicycles are banned on trails, except the Narvaez Bay access road. There is no potable water at trailheads, and rescue may take time, so carry a phone."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Narvaez Bay, Saturna Island."
          },
          {
            "label": "Camping",
            "text": "Narvaez Bay has 7 reservable walk-in sites, 1.7 km from the trailhead, with pit toilets and no potable water."
          },
          {
            "label": "Fees",
            "text": "Parks Canada does not charge entrance fees. Camping is $22.00 per party per vehicle at the frontcountry sites and $15.00 per person per night in the backcountry."
          }
        ],
        "link": {
          "label": "Parks Canada: Gulf Islands trails",
          "url": "https://parks.canada.ca/pn-np/bc/gulf/activ/randonnee-hiking/sentiers-trails"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Winter Cove",
      "length": "1.5 km loop",
      "time": "25 min",
      "area": "Saturna Island",
      "difficulty": "Easy",
      "details": {
        "lead": "A short, easy loop on Saturna Island. Parks Canada calls the trail Xwiwxwyus.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "1.5 km, about 25 minutes, rated easy."
              },
              {
                "title": "Whales from land",
                "text": "East Point, on Saturna, is a shore-based whale watching spot linked from The Whale Trail."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Getting there",
                "text": "Mayne, Saturna and Pender Islands are reached by car ferry from Swartz Bay. Check the BC Ferries schedule before you go."
              },
              {
                "title": "Trail rules",
                "text": "Stay on designated trails and keep dogs on a leash. Bicycles are banned on trails, except the Narvaez Bay access road. There is no potable water at trailheads, and rescue may take time, so carry a phone."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Trailhead",
            "text": "Winter Cove, Saturna Island."
          },
          {
            "label": "Fees",
            "text": "Parks Canada does not charge entrance fees. Camping is $22.00 per party per vehicle at the frontcountry sites and $15.00 per person per night in the backcountry."
          }
        ],
        "link": {
          "label": "Parks Canada: Gulf Islands trails",
          "url": "https://parks.canada.ca/pn-np/bc/gulf/activ/randonnee-hiking/sentiers-trails"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Sidney Spit",
      "status": {
        "label": "Closed until Feb 14, 2027",
        "level": "closed",
        "until": "2027-02-14"
      },
      "length": "2 km loop + 1.5 km spurs",
      "time": "45 min",
      "area": "Sidney Island",
      "difficulty": "Easy",
      "details": {
        "lead": "An easy loop on the north end of Sidney Island, reached by a summer passenger ferry from the Town of Sidney.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "A 2 km loop plus 1.5 km of spurs, about 45 minutes."
              },
              {
                "title": "Camping",
                "text": "29 primitive campsites with pit toilets, plus a group site."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Closed now",
                "text": "Sidney Island is closed to all public traffic from October 15, 2026 to February 14, 2027. The ferry ran from May 15 to September 7 in 2026."
              },
              {
                "title": "Rules",
                "text": "No water on the island, and fires are not permitted. Restoration work is under way to remove invasive English hawthorn and Himalayan blackberry."
              },
              {
                "title": "Boat access",
                "text": "Boat-only islands are reached by powerboat, sailboat or kayak. Carry a marine radio: distress is VHF channel 16, and Parks Canada emergencies are 1-877-852-3100."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Reserve",
            "text": "reservation.pc.gc.ca or 1-877-737-3783. You must be 19 to reserve."
          },
          {
            "label": "Fees",
            "text": "Parks Canada does not charge entrance fees. Camping is $22.00 per party per vehicle at the frontcountry sites and $15.00 per person per night in the backcountry."
          }
        ],
        "link": {
          "label": "Parks Canada: frontcountry camping",
          "url": "https://parks.canada.ca/pn-np/bc/gulf/activ/camping/campinglavantpays-frontcountrycamping"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Princess Margaret Perimeter",
      "status": {
        "label": "Off-season",
        "level": "caution",
        "until": "2027-05-15"
      },
      "length": "6.5 km loop",
      "time": "3 hours",
      "area": "Portland Island — boat access",
      "difficulty": "Moderate",
      "details": {
        "lead": "The longest walk on Parks Canada’s list: a perimeter loop on Portland Island, reached only by water.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "Moderate, 6.5 km, about 3 hours."
              },
              {
                "title": "Campgrounds",
                "text": "Shell Beach has 6 primitive sites, Princess Bay 12 and Arbutus Point 6, all water access only with a food cache."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Off-season",
                "text": "Backcountry sites are open year-round but not regularly maintained from October 1 to May 14."
              },
              {
                "title": "Marine Host",
                "text": "The Royal Victoria Yacht Club provides information through the park’s Marine Host program."
              },
              {
                "title": "Boat access",
                "text": "Boat-only islands are reached by powerboat, sailboat or kayak. Carry a marine radio: distress is VHF channel 16, and Parks Canada emergencies are 1-877-852-3100."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Reserve",
            "text": "reservation.pc.gc.ca or 1-877-737-3783. You must be 19 to reserve. Backcountry camping is $15.00 per person per night."
          },
          {
            "label": "Limit",
            "text": "Camping is limited to 14 days per calendar year in these campgrounds."
          }
        ],
        "link": {
          "label": "Parks Canada: backcountry camping",
          "url": "https://parks.canada.ca/pn-np/bc/gulf/activ/camping/campinglarrierepays-backcountrycamping"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Russell Island",
      "status": {
        "label": "Host program paused",
        "level": "caution"
      },
      "length": "1 km loop",
      "time": "30 min",
      "area": "Boat access",
      "difficulty": "Moderate",
      "details": {
        "lead": "A boat-access island with a Hawaiian settlement history. Parks Canada says it was surveyed in 1874 and granted to William Haumea in 1886.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "Moderate, 1 km, about 30 minutes."
              },
              {
                "title": "The Mahoi family",
                "text": "Maria Mahoi was named sole heir in 1901, and the family moved to the island in 1902."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Host program",
                "text": "The Mahoi volunteer host program is not available while restoration work is completed."
              },
              {
                "title": "Boat access",
                "text": "Boat-only islands are reached by powerboat, sailboat or kayak. Carry a marine radio: distress is VHF channel 16, and Parks Canada emergencies are 1-877-852-3100."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Camping",
            "text": "Parks Canada’s camping pages list no campground on Russell Island, so plan it as a day visit."
          },
          {
            "label": "Fees",
            "text": "Parks Canada does not charge entrance fees. Camping is $22.00 per party per vehicle at the frontcountry sites and $15.00 per person per night in the backcountry."
          }
        ],
        "link": {
          "label": "Parks Canada: Hawaiian settlement",
          "url": "https://parks.canada.ca/pn-np/bc/gulf/culture/hawaienne-hawaiian"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Tumbo Island",
      "length": "3.5 km loop",
      "time": "90 min",
      "area": "Boat access",
      "difficulty": "Easy",
      "details": {
        "lead": "An easy loop on a boat-access island. Parks Canada’s visitor guide lists a former fur farm and a mine.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "The loop",
                "text": "Easy, 3.5 km, about 90 minutes. Parks Canada’s guide calls the trail TEMOSEN."
              },
              {
                "title": "History",
                "text": "The guide lists a former fur farm, logging and a mine, with Douglas-fir and Garry oak."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Boat access",
                "text": "Boat-only islands are reached by powerboat, sailboat or kayak. Carry a marine radio: distress is VHF channel 16, and Parks Canada emergencies are 1-877-852-3100."
              },
              {
                "title": "Whales",
                "text": "Parks Canada says to keep 1,000 m from Southern Resident killer whales and 100 m from humpbacks. The general killer whale rule in southern B.C. waters is 400 m."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Water",
            "text": "Potable water is not available at the park’s trailheads, so bring what you need."
          },
          {
            "label": "Fees",
            "text": "Parks Canada does not charge entrance fees. Camping is $22.00 per party per vehicle at the frontcountry sites and $15.00 per person per night in the backcountry."
          }
        ],
        "link": {
          "label": "Parks Canada: Gulf Islands trails",
          "url": "https://parks.canada.ca/pn-np/bc/gulf/activ/randonnee-hiking/sentiers-trails"
        },
        "checked": "December 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '⛴️',
      title: 'By Ferry',
      text: 'BC Ferries sails to Pender, Saturna, and Mayne islands. A seasonal walk-on passenger ferry from the town of Sidney reaches Sidney Spit.',
      time: 'Sidney Spit: about 20 minutes by boat',
    },
    {
      icon: '🚗',
      title: 'By Car',
      text: 'SMONEĆTEN Campground is on the Saanich Peninsula of Vancouver Island, about 25 minutes from Victoria. On the islands, drive or cycle from the ferry terminal to park areas.',
      time: 'Bring your car on the ferry to the islands',
    },
    {
      icon: '🛶',
      title: 'By Boat Or Kayak',
      text: 'Many park islands — like Russell, Tumbo, D’Arcy, and Portland — can only be reached by private boat, kayak, or water taxi. Mooring buoys and docks are available at several sites.',
      time: 'Strong paddling skills needed',
    },
  ],

  entryPass: {
    title: 'Camping Reservations',
    text: 'Youth enter free. Camping and mooring fees apply. Frontcountry campgrounds and Shingle Bay and Narvaez Bay backcountry sites can be reserved.',
    buyText: 'Reserve online or by phone: 1-877-737-3783.',
    url: 'https://reservation.pc.gc.ca',
  },

  stay: [
    {
      icon: '🏕️',
      title: 'SMONEĆTEN Campground',
      text: '49 RV, tent, and walk-in sites among tall cedars on Vancouver Island — 25 minutes from Victoria, with drinking water and fire rings. Look for the signs introducing W̱SÁNEĆ plant relatives.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '🌲',
      title: 'Prior Centennial (Pender)',
      text: '17 drive-in sites in a Douglas-fir forest, with drinking water and fire rings.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '🏖️',
      title: 'Sidney Spit',
      text: '29 tent sites on a car-free island. No water, no garbage service, and no campfires — pack in, pack out.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '🛶',
      title: 'Backcountry Campgrounds',
      text: 'Rustic paddle-in or hike-in sites on D’Arcy, Isle-de-Lis, Portland, Pender, Prevost, and Saturna islands. Bring your own drinking water.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
  ],

  practical: [
    {
      icon: '📞',
      title: 'Emergency',
      lines: ['911', 'Park emergency contact:', '1-877-852-3100'],
    },
    {
      icon: 'ℹ️',
      title: 'Park Information',
      lines: ['250-654-4000', '1-866-944-1744', 'gulfinfo@pc.gc.ca'],
    },
    {
      icon: '💧',
      title: 'Bring Water',
      text: 'Drinking water is only available at Prior Centennial and SMONEĆTEN campgrounds.',
    },
    {
      icon: '🔥',
      title: 'Fires',
      text: 'Only in the fire rings at Prior Centennial and SMONEĆTEN. No fires at Sidney Spit, backcountry sites, or day-use areas.',
    },
    {
      icon: '🐕',
      title: 'Dogs',
      text: 'Dogs must be on a leash at all times — pick up and pack out their waste.',
    },
    {
      icon: '🚁',
      title: 'No Drones',
      text: 'Recreational drone use is prohibited in the park reserve.',
    },
  ],

  gallery: [],
};

export default GULF_ISLANDS;
