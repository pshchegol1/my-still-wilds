// Маршруты British Columbia из остальных городов (Victoria, Nanaimo, Whistler,
// Kelowna, Kamloops, Vancouver) к паркам Pacific Rim, Yoho, Kootenay,
// Mount Revelstoke & Glacier, Gulf Islands и к городу Vancouver.
// Файл сгенерирован из данных маршрутов (OSRM), текстов проекта и фактов Parks Canada,
// BC Ferries и gov.bc.ca: см. комментарии в explorer/*.js. Цены не указываются.
// Правила парков, паромы и дороги меняются: перед поездкой сверяйтесь с
// текущими бюллетенями Parks Canada, DriveBC и BC Ferries.

import { NANAIMO_PACIFIC_RIM_EXPLORER } from '../explorer/nanaimo-pacific-rim.js';
import { VICTORIA_PACIFIC_RIM_EXPLORER } from '../explorer/victoria-pacific-rim.js';
import { WHISTLER_PACIFIC_RIM_EXPLORER } from '../explorer/whistler-pacific-rim.js';
import { KAMLOOPS_PACIFIC_RIM_EXPLORER } from '../explorer/kamloops-pacific-rim.js';
import { KELOWNA_PACIFIC_RIM_EXPLORER } from '../explorer/kelowna-pacific-rim.js';
import { VANCOUVER_YOHO_EXPLORER } from '../explorer/vancouver-yoho.js';
import { KELOWNA_YOHO_EXPLORER } from '../explorer/kelowna-yoho.js';
import { WHISTLER_YOHO_EXPLORER } from '../explorer/whistler-yoho.js';
import { VICTORIA_YOHO_EXPLORER } from '../explorer/victoria-yoho.js';
import { NANAIMO_YOHO_EXPLORER } from '../explorer/nanaimo-yoho.js';
import { VANCOUVER_KOOTENAY_EXPLORER } from '../explorer/vancouver-kootenay.js';
import { KELOWNA_KOOTENAY_EXPLORER } from '../explorer/kelowna-kootenay.js';
import { KAMLOOPS_KOOTENAY_EXPLORER } from '../explorer/kamloops-kootenay.js';
import { WHISTLER_KOOTENAY_EXPLORER } from '../explorer/whistler-kootenay.js';
import { VICTORIA_KOOTENAY_EXPLORER } from '../explorer/victoria-kootenay.js';
import { NANAIMO_KOOTENAY_EXPLORER } from '../explorer/nanaimo-kootenay.js';
import { WHISTLER_REVELSTOKE_GLACIER_EXPLORER } from '../explorer/whistler-revelstoke-glacier.js';
import { VICTORIA_REVELSTOKE_GLACIER_EXPLORER } from '../explorer/victoria-revelstoke-glacier.js';
import { NANAIMO_REVELSTOKE_GLACIER_EXPLORER } from '../explorer/nanaimo-revelstoke-glacier.js';
import { VICTORIA_GULF_ISLANDS_EXPLORER } from '../explorer/victoria-gulf-islands.js';
import { NANAIMO_GULF_ISLANDS_EXPLORER } from '../explorer/nanaimo-gulf-islands.js';
import { WHISTLER_GULF_ISLANDS_EXPLORER } from '../explorer/whistler-gulf-islands.js';
import { KAMLOOPS_GULF_ISLANDS_EXPLORER } from '../explorer/kamloops-gulf-islands.js';
import { KELOWNA_GULF_ISLANDS_EXPLORER } from '../explorer/kelowna-gulf-islands.js';
import { VICTORIA_VANCOUVER_EXPLORER } from '../explorer/victoria-vancouver.js';
import { NANAIMO_VANCOUVER_EXPLORER } from '../explorer/nanaimo-vancouver.js';
import { WHISTLER_VANCOUVER_EXPLORER } from '../explorer/whistler-vancouver.js';
import { KAMLOOPS_VANCOUVER_EXPLORER } from '../explorer/kamloops-vancouver.js';
import { KELOWNA_VANCOUVER_EXPLORER } from '../explorer/kelowna-vancouver.js';

export const BC_ROUTES = {
  "nanaimo-pacific-rim": {
    "slug": "nanaimo-pacific-rim",
    "name": "Nanaimo to Pacific Rim",
    "region": "British Columbia · Vancouver Island",
    "tag": "Island Highways · Long Beach Unit",
    "accentLevel": "blue",
    "backLabel": "Back to British Columbia",
    "backHref": "/province/bc",
    "heroImage": "/bc/parks/pacific-rim.jpg",
    "explorer": NANAIMO_PACIFIC_RIM_EXPLORER,
    "description": "217 km from Nanaimo to Tofino, about 3h31 without stops. The last stretch is Highway 4 across the island to the Long Beach Unit of Pacific Rim National Park Reserve, a steep, twisting road that Parks Canada says is very busy in summer.",
    "badges": [
      "217 KM",
      "~3H31 DRIVE",
      "PARK PASS NEEDED",
      "NATIONAL PARK"
    ],
    "headlineStats": [
      {
        "value": "217",
        "unit": "km",
        "label": "Nanaimo to Tofino"
      },
      {
        "value": "~3h31",
        "unit": "",
        "label": "Non-Stop Drive Time"
      },
      {
        "value": "~3h",
        "unit": "",
        "label": "From the Nanaimo Ferry Terminal to the Park (Parks Canada)"
      }
    ],
    "passport": [
      {
        "icon": "distance",
        "label": "Distance",
        "value": "217 km, Nanaimo to Tofino via Parksville, Port Alberni"
      },
      {
        "icon": "time",
        "label": "Drive Time",
        "value": "~3h31 non-stop"
      },
      {
        "icon": "fuel",
        "label": "Fuel",
        "value": "Services in Nanaimo, Parksville, Port Alberni, Tofino. Fill up in Port Alberni before the run across the island."
      },
      {
        "icon": "cell",
        "label": "Cell Service",
        "value": "Reliable in the towns, approximate between them and weak mid-crossing on the ferry"
      },
      {
        "icon": "road",
        "label": "Road Type",
        "value": "Hwy 4 · paved. Hwy 4 is steep and twisting. A park pass is needed to stop in the Long Beach Unit"
      },
      {
        "icon": "winter",
        "label": "Winter Driving",
        "value": "Winter tires or chains are required on most BC highways from 1 October to 30 April"
      }
    ],
    "seasonalNotes": [
      {
        "icon": "🎟️",
        "title": "You Need a Park Pass to Stop",
        "text": "Parks Canada requires a valid national park entry pass displayed on the dashboard whenever you stop in the Long Beach Unit. Options include a 4-hour beach pass and a daily pass, and the pass machines in most car parks take credit cards only."
      },
      {
        "icon": "🚗",
        "title": "Highway 4 Is Slow and Busy",
        "text": "Parks Canada describes the highway as steep and twisting, and very busy in summer. Allow about three hours from the Nanaimo ferry terminal (Parks Canada pages say three to three and a half) and start early."
      },
      {
        "icon": "🛞",
        "title": "Winter Tire Rules Cover Most BC Highways",
        "text": "Winter tires or chains are required on most BC highways from 1 October to 30 April, and on some highways outside mountain passes the rule ends on 31 March. The Sea to Sky Highway and the Malahat are named in the rules. Check the province’s designated-routes map before you go."
      }
    ],
    "wildlifeSafety": {
      "title": "Black Bears on the Island Highways",
      "text": "Black bears are present on Vancouver Island. The standard 100 m distance rule applies on any trail and around any bear beside the road.",
      "rules": [
        "Stay at least 100 m from bears and 30 m from other large wildlife",
        "Do not stop in the lane for wildlife on Hwy 4. Use a pullout",
        "Never feed wildlife and keep food out of the car at beach car parks",
        "Leave extra time: the road is slow and passing is limited"
      ]
    },
    "culture": {
      "tag": "Cultural & Historical Context",
      "title": "Nuu-chah-nulth Territory",
      "text": "The Tofino and Ucluelet area is the homeland of the Tla-o-qui-aht and Yuułuʔiłʔatḥ Nations, who are Nuu-chah-nulth. The Long Beach Unit lies within their territories. Vancouver Island south of Nanaimo is the homeland of Coast Salish nations, including the Songhees and Esquimalt Nations around Victoria.",
      "nations": [
        "Nuu-chah-nulth — Tla-o-qui-aht & Yuułuʔiłʔatḥ Nations (Tofino area)",
        "Songhees & Esquimalt Nations (Victoria area)"
      ],
      "note": "We have not verified a single Indigenous-owned cultural centre on this route, so we have not named one."
    },
    "stops": [
      {
        "name": "Nanaimo",
        "km": 0,
        "icon": "🚗",
        "text": "Starting point. The island’s central hub and the Departure Bay ferry terminal for Horseshoe Bay."
      },
      {
        "name": "Parksville",
        "km": 38,
        "icon": "🏖️",
        "text": "Where Hwy 4 leaves the east coast of the island and heads west toward Port Alberni."
      },
      {
        "name": "Port Alberni",
        "km": 90,
        "icon": "⛽",
        "text": "The last full-service town before the long, steep run across the island. Fill up and eat here."
      },
      {
        "name": "Tofino",
        "km": 217,
        "image": "/bc/parks/pacific-rim.jpg",
        "icon": "🌊",
        "text": "Journey’s end. The Long Beach Unit of Pacific Rim National Park Reserve begins at the Tofino–Ucluelet junction, before you reach town."
      }
    ]
  },
  "victoria-pacific-rim": {
    "slug": "victoria-pacific-rim",
    "name": "Victoria to Pacific Rim",
    "region": "British Columbia · Vancouver Island",
    "tag": "Island Highways · Long Beach Unit",
    "accentLevel": "blue",
    "backLabel": "Back to British Columbia",
    "backHref": "/province/bc",
    "heroImage": "/bc/parks/pacific-rim.jpg",
    "explorer": VICTORIA_PACIFIC_RIM_EXPLORER,
    "description": "328 km from Victoria to Tofino, about 5h17 without stops. The last stretch is Highway 4 across the island to the Long Beach Unit of Pacific Rim National Park Reserve, a steep, twisting road that Parks Canada says is very busy in summer.",
    "badges": [
      "328 KM",
      "~5H17 DRIVE",
      "PARK PASS NEEDED",
      "NATIONAL PARK"
    ],
    "headlineStats": [
      {
        "value": "328",
        "unit": "km",
        "label": "Victoria to Tofino"
      },
      {
        "value": "~5h17",
        "unit": "",
        "label": "Non-Stop Drive Time"
      },
      {
        "value": "~3h",
        "unit": "",
        "label": "From the Nanaimo Ferry Terminal to the Park (Parks Canada)"
      }
    ],
    "passport": [
      {
        "icon": "distance",
        "label": "Distance",
        "value": "328 km, Victoria to Tofino via Nanaimo, Parksville, Port Alberni"
      },
      {
        "icon": "time",
        "label": "Drive Time",
        "value": "~5h17 non-stop"
      },
      {
        "icon": "fuel",
        "label": "Fuel",
        "value": "Services in Victoria, Nanaimo, Parksville, Port Alberni, Tofino. Fill up in Port Alberni before the run across the island."
      },
      {
        "icon": "cell",
        "label": "Cell Service",
        "value": "Reliable in the towns, approximate between them and weak mid-crossing on the ferry"
      },
      {
        "icon": "road",
        "label": "Road Type",
        "value": "Hwy 4 · paved. Hwy 4 is steep and twisting. A park pass is needed to stop in the Long Beach Unit"
      },
      {
        "icon": "winter",
        "label": "Winter Driving",
        "value": "Winter tires or chains are required on most BC highways from 1 October to 30 April"
      }
    ],
    "seasonalNotes": [
      {
        "icon": "🌲",
        "title": "The Malahat Climb",
        "text": "Highway 1 north of Victoria crosses the Malahat, a steep section where the winter tire or chain rule applies. It is the main road north to Nanaimo, so check DriveBC before you leave."
      },
      {
        "icon": "🎟️",
        "title": "You Need a Park Pass to Stop",
        "text": "Parks Canada requires a valid national park entry pass displayed on the dashboard whenever you stop in the Long Beach Unit. Options include a 4-hour beach pass and a daily pass, and the pass machines in most car parks take credit cards only."
      },
      {
        "icon": "🚗",
        "title": "Highway 4 Is Slow and Busy",
        "text": "Parks Canada describes the highway as steep and twisting, and very busy in summer. Allow about three hours from the Nanaimo ferry terminal (Parks Canada pages say three to three and a half) and start early."
      }
    ],
    "wildlifeSafety": {
      "title": "Black Bears on the Island Highways",
      "text": "Black bears are present on Vancouver Island. The standard 100 m distance rule applies on any trail and around any bear beside the road.",
      "rules": [
        "Stay at least 100 m from bears and 30 m from other large wildlife",
        "Do not stop in the lane for wildlife on Hwy 4. Use a pullout",
        "Never feed wildlife and keep food out of the car at beach car parks",
        "Leave extra time: the road is slow and passing is limited"
      ]
    },
    "culture": {
      "tag": "Cultural & Historical Context",
      "title": "Nuu-chah-nulth Territory",
      "text": "The Tofino and Ucluelet area is the homeland of the Tla-o-qui-aht and Yuułuʔiłʔatḥ Nations, who are Nuu-chah-nulth. The Long Beach Unit lies within their territories. Vancouver Island south of Nanaimo is the homeland of Coast Salish nations, including the Songhees and Esquimalt Nations around Victoria.",
      "nations": [
        "Nuu-chah-nulth — Tla-o-qui-aht & Yuułuʔiłʔatḥ Nations (Tofino area)",
        "Songhees & Esquimalt Nations (Victoria area)"
      ],
      "note": "We have not verified a single Indigenous-owned cultural centre on this route, so we have not named one."
    },
    "stops": [
      {
        "name": "Victoria",
        "km": 0,
        "icon": "🏛️",
        "text": "Starting point. Starting point at the south end of Vancouver Island."
      },
      {
        "name": "Nanaimo",
        "km": 111,
        "icon": "🚗",
        "text": "The island’s central hub and the Departure Bay ferry terminal for Horseshoe Bay."
      },
      {
        "name": "Parksville",
        "km": 149,
        "icon": "🏖️",
        "text": "Where Hwy 4 leaves the east coast of the island and heads west toward Port Alberni."
      },
      {
        "name": "Port Alberni",
        "km": 201,
        "icon": "⛽",
        "text": "The last full-service town before the long, steep run across the island. Fill up and eat here."
      },
      {
        "name": "Tofino",
        "km": 328,
        "image": "/bc/parks/pacific-rim.jpg",
        "icon": "🌊",
        "text": "Journey’s end. The Long Beach Unit of Pacific Rim National Park Reserve begins at the Tofino–Ucluelet junction, before you reach town."
      }
    ]
  },
  "whistler-pacific-rim": {
    "slug": "whistler-pacific-rim",
    "name": "Whistler to Pacific Rim",
    "region": "British Columbia · Vancouver Island",
    "tag": "Island Highways · Long Beach Unit",
    "accentLevel": "blue",
    "backLabel": "Back to British Columbia",
    "backHref": "/province/bc",
    "heroImage": "/bc/parks/pacific-rim.jpg",
    "explorer": WHISTLER_PACIFIC_RIM_EXPLORER,
    "description": "480 km from Whistler to Tofino, about 9h28 without stops. The route includes a BC Ferries crossing (1 h 40 min), and the distance and time include it. The last stretch is Highway 4 across the island to the Long Beach Unit of Pacific Rim National Park Reserve, a steep, twisting road that Parks Canada says is very busy in summer.",
    "badges": [
      "480 KM",
      "~9H28 DRIVE",
      "FERRY REQUIRED",
      "SEA TO SKY",
      "PARK PASS NEEDED"
    ],
    "headlineStats": [
      {
        "value": "480",
        "unit": "km",
        "label": "Whistler to Tofino"
      },
      {
        "value": "~9h28",
        "unit": "",
        "label": "Non-Stop Drive Time"
      },
      {
        "value": "1h40",
        "unit": "",
        "label": "BC Ferries Crossing"
      }
    ],
    "passport": [
      {
        "icon": "distance",
        "label": "Distance",
        "value": "480 km, Whistler to Tofino via Squamish, Nanaimo, Parksville, Port Alberni (ferry crossing included)"
      },
      {
        "icon": "time",
        "label": "Drive Time",
        "value": "~9h28 non-stop, ferry crossing included but not waiting time"
      },
      {
        "icon": "ferry",
        "label": "Ferry Reservations",
        "value": "Strongly recommended in summer. A vehicle without a reservation can be bumped by several sailings"
      },
      {
        "icon": "fuel",
        "label": "Fuel",
        "value": "Services in Whistler, Squamish, Nanaimo, Parksville, Port Alberni, Tofino. Fill up in Port Alberni before the run across the island."
      },
      {
        "icon": "cell",
        "label": "Cell Service",
        "value": "Reliable in the towns, approximate between them and weak mid-crossing on the ferry"
      },
      {
        "icon": "road",
        "label": "Road Type",
        "value": "Hwy 99 · Hwy 4 · paved. Hwy 4 is steep and twisting. A park pass is needed to stop in the Long Beach Unit"
      },
      {
        "icon": "winter",
        "label": "Winter Driving",
        "value": "Winter tires or chains are required on most BC highways from 1 October to 30 April"
      }
    ],
    "seasonalNotes": [
      {
        "icon": "⛴️",
        "title": "Book the Nanaimo Ferry",
        "text": "The Horseshoe Bay to Departure Bay crossing takes about 1 hour 40 minutes (BC Ferries). In summer reserve a vehicle space ahead and arrive early: without a reservation you can be bumped by several sailings. Weather can disrupt sailings."
      },
      {
        "icon": "🏔️",
        "title": "Sea to Sky Winter Rules",
        "text": "Winter traction is required by law on Highway 99 north of Horseshoe Bay. The road is a winding mountain highway between Squamish and Whistler, and a closure can hold up everyone on it."
      },
      {
        "icon": "🎟️",
        "title": "You Need a Park Pass to Stop",
        "text": "Parks Canada requires a valid national park entry pass displayed on the dashboard whenever you stop in the Long Beach Unit. Options include a 4-hour beach pass and a daily pass, and the pass machines in most car parks take credit cards only."
      },
      {
        "icon": "🚗",
        "title": "Highway 4 Is Slow and Busy",
        "text": "Parks Canada describes the highway as steep and twisting, and very busy in summer. Allow about three hours from the Nanaimo ferry terminal (Parks Canada pages say three to three and a half) and start early."
      }
    ],
    "wildlifeSafety": {
      "title": "Black Bears on the Island Highways",
      "text": "Black bears are present on Vancouver Island. The standard 100 m distance rule applies on any trail and around any bear beside the road.",
      "rules": [
        "Stay at least 100 m from bears and 30 m from other large wildlife",
        "Do not stop in the lane for wildlife on Hwy 4. Use a pullout",
        "Never feed wildlife and keep food out of the car at beach car parks",
        "Leave extra time: the road is slow and passing is limited"
      ]
    },
    "culture": {
      "tag": "Cultural & Historical Context",
      "title": "Nuu-chah-nulth Territory",
      "text": "The Tofino and Ucluelet area is the homeland of the Tla-o-qui-aht and Yuułuʔiłʔatḥ Nations, who are Nuu-chah-nulth. The Long Beach Unit lies within their territories. Vancouver Island south of Nanaimo is the homeland of Coast Salish nations, including the Songhees and Esquimalt Nations around Victoria.",
      "nations": [
        "Nuu-chah-nulth — Tla-o-qui-aht & Yuułuʔiłʔatḥ Nations (Tofino area)",
        "Songhees & Esquimalt Nations (Victoria area)"
      ],
      "note": "We have not verified a single Indigenous-owned cultural centre on this route, so we have not named one."
    },
    "stops": [
      {
        "name": "Whistler",
        "km": 0,
        "icon": "🎿",
        "text": "Starting point. Starting point in the Coast Mountains, at the top of the Sea to Sky Highway."
      },
      {
        "name": "Squamish",
        "km": 59,
        "icon": "🧗",
        "text": "The halfway town on the Sea to Sky Highway, with fuel and a break before the Lower Mainland."
      },
      {
        "name": "Horseshoe Bay ferry terminal",
        "km": 104,
        "icon": "⛴️",
        "text": "The mainland ferry terminal for Nanaimo. Arrive early, with a reservation if you can get one."
      },
      {
        "name": "Departure Bay ferry terminal",
        "km": 259,
        "icon": "⛴️",
        "text": "The Nanaimo ferry terminal for Horseshoe Bay."
      },
      {
        "name": "Nanaimo",
        "km": 263,
        "icon": "🚗",
        "text": "The island’s central hub and the Departure Bay ferry terminal for Horseshoe Bay."
      },
      {
        "name": "Parksville",
        "km": 301,
        "icon": "🏖️",
        "text": "Where Hwy 4 leaves the east coast of the island and heads west toward Port Alberni."
      },
      {
        "name": "Port Alberni",
        "km": 354,
        "icon": "⛽",
        "text": "The last full-service town before the long, steep run across the island. Fill up and eat here."
      },
      {
        "name": "Tofino",
        "km": 480,
        "image": "/bc/parks/pacific-rim.jpg",
        "icon": "🌊",
        "text": "Journey’s end. The Long Beach Unit of Pacific Rim National Park Reserve begins at the Tofino–Ucluelet junction, before you reach town."
      }
    ]
  },
  "kamloops-pacific-rim": {
    "slug": "kamloops-pacific-rim",
    "name": "Kamloops to Pacific Rim",
    "region": "British Columbia · Vancouver Island",
    "tag": "Island Highways · Long Beach Unit",
    "accentLevel": "blue",
    "backLabel": "Back to British Columbia",
    "backHref": "/province/bc",
    "heroImage": "/bc/parks/pacific-rim.jpg",
    "explorer": KAMLOOPS_PACIFIC_RIM_EXPLORER,
    "description": "759 km from Kamloops to Tofino, about 12h43 without stops. The route includes a BC Ferries crossing (1 h 40 min), and the distance and time include it. The last stretch is Highway 4 across the island to the Long Beach Unit of Pacific Rim National Park Reserve, a steep, twisting road that Parks Canada says is very busy in summer.",
    "badges": [
      "759 KM",
      "~12H43 DRIVE",
      "FERRY REQUIRED",
      "VIA THE COQUIHALLA",
      "PARK PASS NEEDED"
    ],
    "headlineStats": [
      {
        "value": "759",
        "unit": "km",
        "label": "Kamloops to Tofino"
      },
      {
        "value": "~12h43",
        "unit": "",
        "label": "Non-Stop Drive Time"
      },
      {
        "value": "1h40",
        "unit": "",
        "label": "BC Ferries Crossing"
      }
    ],
    "passport": [
      {
        "icon": "distance",
        "label": "Distance",
        "value": "759 km, Kamloops to Tofino via Merritt, Hope, Vancouver, Nanaimo, Parksville, Port Alberni (ferry crossing included)"
      },
      {
        "icon": "time",
        "label": "Drive Time",
        "value": "~12h43 non-stop, ferry crossing included but not waiting time · a two-day trip"
      },
      {
        "icon": "ferry",
        "label": "Ferry Reservations",
        "value": "Strongly recommended in summer. A vehicle without a reservation can be bumped by several sailings"
      },
      {
        "icon": "fuel",
        "label": "Fuel",
        "value": "Services in Kamloops, Merritt, Hope, Vancouver, Nanaimo, Parksville, Port Alberni, Tofino. Fill up in Port Alberni before the run across the island."
      },
      {
        "icon": "cell",
        "label": "Cell Service",
        "value": "Reliable in the towns, approximate between them and weak mid-crossing on the ferry"
      },
      {
        "icon": "road",
        "label": "Road Type",
        "value": "Hwy 5 · Hwy 1 · Hwy 4 · paved. Hwy 4 is steep and twisting. A park pass is needed to stop in the Long Beach Unit"
      },
      {
        "icon": "winter",
        "label": "Winter Driving",
        "value": "Winter tires or chains are required on most BC highways from 1 October to 30 April. The Coquihalla can close in severe storms"
      }
    ],
    "seasonalNotes": [
      {
        "icon": "⛴️",
        "title": "Book the Nanaimo Ferry",
        "text": "The Horseshoe Bay to Departure Bay crossing takes about 1 hour 40 minutes (BC Ferries). In summer reserve a vehicle space ahead and arrive early: without a reservation you can be bumped by several sailings. Weather can disrupt sailings."
      },
      {
        "icon": "🌨️",
        "title": "The Coquihalla in Winter",
        "text": "The Coquihalla, Hwy 5 between Hope and Merritt, has the winter tire or chain rule from 1 October to 30 April, and it can close in severe storms. Check DriveBC before you leave, not at Hope."
      },
      {
        "icon": "🎟️",
        "title": "You Need a Park Pass to Stop",
        "text": "Parks Canada requires a valid national park entry pass displayed on the dashboard whenever you stop in the Long Beach Unit. Options include a 4-hour beach pass and a daily pass, and the pass machines in most car parks take credit cards only."
      },
      {
        "icon": "🚗",
        "title": "Highway 4 Is Slow and Busy",
        "text": "Parks Canada describes the highway as steep and twisting, and very busy in summer. Allow about three hours from the Nanaimo ferry terminal (Parks Canada pages say three to three and a half) and start early."
      }
    ],
    "wildlifeSafety": {
      "title": "Black Bears on the Island Highways",
      "text": "Black bears are present on Vancouver Island. The standard 100 m distance rule applies on any trail and around any bear beside the road.",
      "rules": [
        "Stay at least 100 m from bears and 30 m from other large wildlife",
        "Do not stop in the lane for wildlife on Hwy 4. Use a pullout",
        "Never feed wildlife and keep food out of the car at beach car parks",
        "Leave extra time: the road is slow and passing is limited"
      ]
    },
    "culture": {
      "tag": "Cultural & Historical Context",
      "title": "Nuu-chah-nulth Territory",
      "text": "The Tofino and Ucluelet area is the homeland of the Tla-o-qui-aht and Yuułuʔiłʔatḥ Nations, who are Nuu-chah-nulth. The Long Beach Unit lies within their territories. Vancouver Island south of Nanaimo is the homeland of Coast Salish nations, including the Songhees and Esquimalt Nations around Victoria.",
      "nations": [
        "Nuu-chah-nulth — Tla-o-qui-aht & Yuułuʔiłʔatḥ Nations (Tofino area)",
        "Songhees & Esquimalt Nations (Victoria area)"
      ],
      "note": "We have not verified a single Indigenous-owned cultural centre on this route, so we have not named one."
    },
    "stops": [
      {
        "name": "Kamloops",
        "km": 0,
        "icon": "🏨",
        "text": "Starting point. The natural overnight on the long routes, with the most hotels between the coast and the Rockies."
      },
      {
        "name": "Merritt",
        "km": 86,
        "icon": "🚗",
        "text": "The far end of the Coquihalla, with services before the run to Kamloops."
      },
      {
        "name": "Hope",
        "km": 208,
        "icon": "⛰️",
        "text": "Where the Fraser Valley ends and the Coquihalla begins. Fuel and a break before the mountain highway."
      },
      {
        "name": "Vancouver",
        "km": 362,
        "image": "/Cities/Vancouver/Stanley Park.jpg",
        "icon": "🌆",
        "text": "The big-city end of the route, with every service you could want before the mountains."
      },
      {
        "name": "Horseshoe Bay ferry terminal",
        "km": 383,
        "icon": "⛴️",
        "text": "The mainland ferry terminal for Nanaimo. Arrive early, with a reservation if you can get one."
      },
      {
        "name": "Departure Bay ferry terminal",
        "km": 538,
        "icon": "⛴️",
        "text": "The Nanaimo ferry terminal for Horseshoe Bay."
      },
      {
        "name": "Nanaimo",
        "km": 542,
        "icon": "🚗",
        "text": "The island’s central hub and the Departure Bay ferry terminal for Horseshoe Bay."
      },
      {
        "name": "Parksville",
        "km": 581,
        "icon": "🏖️",
        "text": "Where Hwy 4 leaves the east coast of the island and heads west toward Port Alberni."
      },
      {
        "name": "Port Alberni",
        "km": 633,
        "icon": "⛽",
        "text": "The last full-service town before the long, steep run across the island. Fill up and eat here."
      },
      {
        "name": "Tofino",
        "km": 759,
        "image": "/bc/parks/pacific-rim.jpg",
        "icon": "🌊",
        "text": "Journey’s end. The Long Beach Unit of Pacific Rim National Park Reserve begins at the Tofino–Ucluelet junction, before you reach town."
      }
    ]
  },
  "kelowna-pacific-rim": {
    "slug": "kelowna-pacific-rim",
    "name": "Kelowna to Pacific Rim",
    "region": "British Columbia · Vancouver Island",
    "tag": "Island Highways · Long Beach Unit",
    "accentLevel": "blue",
    "backLabel": "Back to British Columbia",
    "backHref": "/province/bc",
    "heroImage": "/bc/parks/pacific-rim.jpg",
    "explorer": KELOWNA_PACIFIC_RIM_EXPLORER,
    "description": "801 km from Kelowna to Tofino, about 13h20 without stops. The route includes a BC Ferries crossing (1 h 40 min), and the distance and time include it. The last stretch is Highway 4 across the island to the Long Beach Unit of Pacific Rim National Park Reserve, a steep, twisting road that Parks Canada says is very busy in summer.",
    "badges": [
      "801 KM",
      "~13H20 DRIVE",
      "FERRY REQUIRED",
      "VIA THE COQUIHALLA",
      "PARK PASS NEEDED"
    ],
    "headlineStats": [
      {
        "value": "801",
        "unit": "km",
        "label": "Kelowna to Tofino"
      },
      {
        "value": "~13h20",
        "unit": "",
        "label": "Non-Stop Drive Time"
      },
      {
        "value": "1h40",
        "unit": "",
        "label": "BC Ferries Crossing"
      }
    ],
    "passport": [
      {
        "icon": "distance",
        "label": "Distance",
        "value": "801 km, Kelowna to Tofino via Merritt, Hope, Vancouver, Nanaimo, Parksville, Port Alberni (ferry crossing included)"
      },
      {
        "icon": "time",
        "label": "Drive Time",
        "value": "~13h20 non-stop, ferry crossing included but not waiting time · a two-day trip"
      },
      {
        "icon": "ferry",
        "label": "Ferry Reservations",
        "value": "Strongly recommended in summer. A vehicle without a reservation can be bumped by several sailings"
      },
      {
        "icon": "fuel",
        "label": "Fuel",
        "value": "Services in Kelowna, Merritt, Hope, Vancouver, Nanaimo, Parksville, Port Alberni, Tofino. Fill up in Port Alberni before the run across the island."
      },
      {
        "icon": "cell",
        "label": "Cell Service",
        "value": "Reliable in the towns, approximate between them and weak mid-crossing on the ferry"
      },
      {
        "icon": "road",
        "label": "Road Type",
        "value": "Hwy 97 and 97A · Hwy 5 · Hwy 4 · paved. Hwy 4 is steep and twisting. A park pass is needed to stop in the Long Beach Unit"
      },
      {
        "icon": "winter",
        "label": "Winter Driving",
        "value": "Winter tires or chains are required on most BC highways from 1 October to 30 April. The Coquihalla can close in severe storms"
      }
    ],
    "seasonalNotes": [
      {
        "icon": "⛴️",
        "title": "Book the Nanaimo Ferry",
        "text": "The Horseshoe Bay to Departure Bay crossing takes about 1 hour 40 minutes (BC Ferries). In summer reserve a vehicle space ahead and arrive early: without a reservation you can be bumped by several sailings. Weather can disrupt sailings."
      },
      {
        "icon": "🌨️",
        "title": "The Coquihalla in Winter",
        "text": "The Coquihalla, Hwy 5 between Hope and Merritt, has the winter tire or chain rule from 1 October to 30 April, and it can close in severe storms. Check DriveBC before you leave, not at Hope."
      },
      {
        "icon": "🎟️",
        "title": "You Need a Park Pass to Stop",
        "text": "Parks Canada requires a valid national park entry pass displayed on the dashboard whenever you stop in the Long Beach Unit. Options include a 4-hour beach pass and a daily pass, and the pass machines in most car parks take credit cards only."
      },
      {
        "icon": "🚗",
        "title": "Highway 4 Is Slow and Busy",
        "text": "Parks Canada describes the highway as steep and twisting, and very busy in summer. Allow about three hours from the Nanaimo ferry terminal (Parks Canada pages say three to three and a half) and start early."
      }
    ],
    "wildlifeSafety": {
      "title": "Black Bears on the Island Highways",
      "text": "Black bears are present on Vancouver Island. The standard 100 m distance rule applies on any trail and around any bear beside the road.",
      "rules": [
        "Stay at least 100 m from bears and 30 m from other large wildlife",
        "Do not stop in the lane for wildlife on Hwy 4. Use a pullout",
        "Never feed wildlife and keep food out of the car at beach car parks",
        "Leave extra time: the road is slow and passing is limited"
      ]
    },
    "culture": {
      "tag": "Cultural & Historical Context",
      "title": "Nuu-chah-nulth Territory",
      "text": "The Tofino and Ucluelet area is the homeland of the Tla-o-qui-aht and Yuułuʔiłʔatḥ Nations, who are Nuu-chah-nulth. The Long Beach Unit lies within their territories. Vancouver Island south of Nanaimo is the homeland of Coast Salish nations, including the Songhees and Esquimalt Nations around Victoria.",
      "nations": [
        "Nuu-chah-nulth — Tla-o-qui-aht & Yuułuʔiłʔatḥ Nations (Tofino area)",
        "Songhees & Esquimalt Nations (Victoria area)"
      ],
      "note": "We have not verified a single Indigenous-owned cultural centre on this route, so we have not named one."
    },
    "stops": [
      {
        "name": "Kelowna",
        "km": 0,
        "icon": "🍇",
        "text": "Starting point. Starting point in the Okanagan Valley."
      },
      {
        "name": "Merritt",
        "km": 128,
        "icon": "🚗",
        "text": "The far end of the Coquihalla, with services before the run to Kamloops."
      },
      {
        "name": "Hope",
        "km": 250,
        "icon": "⛰️",
        "text": "Where the Fraser Valley ends and the Coquihalla begins. Fuel and a break before the mountain highway."
      },
      {
        "name": "Vancouver",
        "km": 403,
        "image": "/Cities/Vancouver/Stanley Park.jpg",
        "icon": "🌆",
        "text": "The big-city end of the route, with every service you could want before the mountains."
      },
      {
        "name": "Horseshoe Bay ferry terminal",
        "km": 425,
        "icon": "⛴️",
        "text": "The mainland ferry terminal for Nanaimo. Arrive early, with a reservation if you can get one."
      },
      {
        "name": "Departure Bay ferry terminal",
        "km": 580,
        "icon": "⛴️",
        "text": "The Nanaimo ferry terminal for Horseshoe Bay."
      },
      {
        "name": "Nanaimo",
        "km": 584,
        "icon": "🚗",
        "text": "The island’s central hub and the Departure Bay ferry terminal for Horseshoe Bay."
      },
      {
        "name": "Parksville",
        "km": 622,
        "icon": "🏖️",
        "text": "Where Hwy 4 leaves the east coast of the island and heads west toward Port Alberni."
      },
      {
        "name": "Port Alberni",
        "km": 674,
        "icon": "⛽",
        "text": "The last full-service town before the long, steep run across the island. Fill up and eat here."
      },
      {
        "name": "Tofino",
        "km": 801,
        "image": "/bc/parks/pacific-rim.jpg",
        "icon": "🌊",
        "text": "Journey’s end. The Long Beach Unit of Pacific Rim National Park Reserve begins at the Tofino–Ucluelet junction, before you reach town."
      }
    ]
  },
  "vancouver-yoho": {
    "slug": "vancouver-yoho",
    "name": "Vancouver to Yoho",
    "region": "British Columbia · Interior Mountains",
    "tag": "Trans-Canada Highway · Avalanche Country",
    "accentLevel": "danger",
    "backLabel": "Back to British Columbia",
    "backHref": "/province/bc",
    "heroImage": "/parks/Yoho National Park/Emerald Lake.jpg",
    "explorer": VANCOUVER_YOHO_EXPLORER,
    "description": "782 km from Vancouver to Field, about 10h22 without stops. It ends in Field, at the foot of Yoho National Park, after Rogers Pass and Golden.",
    "badges": [
      "782 KM",
      "~10H22 DRIVE",
      "ROGERS PASS",
      "NATIONAL PARK"
    ],
    "headlineStats": [
      {
        "value": "782",
        "unit": "km",
        "label": "Vancouver to Field"
      },
      {
        "value": "~10h22",
        "unit": "",
        "label": "Non-Stop Drive Time"
      },
      {
        "value": "135",
        "unit": "",
        "label": "Avalanche Paths in 43 km at Rogers Pass"
      }
    ],
    "passport": [
      {
        "icon": "distance",
        "label": "Distance",
        "value": "782 km, Vancouver to Field via Hope, Merritt, Kamloops, Salmon Arm, Revelstoke, Rogers Pass, Golden"
      },
      {
        "icon": "time",
        "label": "Drive Time",
        "value": "~10h22 non-stop · a two-day trip"
      },
      {
        "icon": "fuel",
        "label": "Fuel",
        "value": "Services in Vancouver, Hope, Merritt, Kamloops, Salmon Arm, Revelstoke, Golden, Field. Fill up in Revelstoke before the climb into Glacier National Park: we found no station mapped between Revelstoke and Golden."
      },
      {
        "icon": "cell",
        "label": "Cell Service",
        "value": "Reliable in the towns, patchy through the pass"
      },
      {
        "icon": "road",
        "label": "Road Type",
        "value": "Hwy 5 · Hwy 1 · paved. A Parks Canada pass is needed to stop in the parks"
      },
      {
        "icon": "winter",
        "label": "Winter Driving",
        "value": "Winter tires or chains are required on most BC highways from 1 October to 30 April. Avalanche-control closures at Rogers Pass last 2 to 8 hours or longer. The Coquihalla can close in severe storms"
      }
    ],
    "seasonalNotes": [
      {
        "icon": "🌨️",
        "title": "The Coquihalla in Winter",
        "text": "The Coquihalla, Hwy 5 between Hope and Merritt, has the winter tire or chain rule from 1 October to 30 April, and it can close in severe storms. Check DriveBC before you leave, not at Hope."
      },
      {
        "icon": "💣",
        "title": "Avalanche Closures Can Last Hours",
        "text": "Parks Canada counts 135 avalanche paths in 43 km of the Trans-Canada through Glacier National Park. When control work is needed the highway closes for 2 to 8 hours or longer, depending on hazard, weather and traffic. Sections below the paths are marked no stopping."
      },
      {
        "icon": "🦴",
        "title": "Burgess Shale Access",
        "text": "Yoho’s famous Cambrian fossil beds are UNESCO-listed but only reachable by a guided hike, with no independent access. Book through Parks Canada well ahead in summer."
      },
      {
        "icon": "🛏️",
        "title": "A Long Day or Two Short Ones",
        "text": "It is 782 km, about 10.4 hours without stops, and the hardest driving is at the far end. Kamloops, Salmon Arm and Revelstoke are the natural places to split it. Ferries and waits add to the clock."
      }
    ],
    "wildlifeSafety": {
      "title": "Bears at the Viewpoints, Elk Near Golden",
      "text": "Black bears and grizzlies are present throughout the mountain parks. Elk and deer cross frequently near Golden and Field at dawn and dusk, and sections of Hwy 1 through Glacier are no-stopping zones.",
      "rules": [
        "Stay at least 100 m from bears and 30 m from other large wildlife",
        "Never stop on Hwy 1 below an avalanche path",
        "Pull into a marked viewpoint rather than stopping in the lane for wildlife",
        "Watch for elk and deer near Golden and Field at dawn and dusk"
      ]
    },
    "culture": {
      "tag": "Cultural & Historical Context",
      "title": "The Road the Railway Built",
      "text": "Highway 1 follows the line of the Canadian Pacific Railway, and at Craigellachie, west of Revelstoke, the last spike was driven on November 7, 1885. The land is far older than the railway. Kamloops is Tk’emlúps te Secwépemc land, Revelstoke is the homeland of the Sinixt and within Secwépemc, Syilx and Ktunaxa territories, and Golden is on the unceded lands of the Ktunaxa and Secwépemc.",
      "nations": [
        "Secwépemc Nation, including Tk’emlúps te Secwépemc",
        "Sinixt and Syilx Peoples",
        "Ktunaxa Nation"
      ],
      "authenticStop": {
        "name": "The Last Spike, Craigellachie",
        "text": "A short stop beside Highway 1 where the transcontinental railway was completed. It is a story of nation-building, and of the Indigenous lands the railway was laid across."
      },
      "note": "Most of the BC land on this drive was never ceded by treaty. The railway, and later the highway, were built across it anyway."
    },
    "stops": [
      {
        "name": "Vancouver",
        "km": 0,
        "image": "/Cities/Vancouver/Stanley Park.jpg",
        "icon": "🌆",
        "text": "Starting point. The big-city end of the route, with every service you could want before the mountains."
      },
      {
        "name": "Hope",
        "km": 154,
        "icon": "⛰️",
        "text": "Where the Fraser Valley ends and the Coquihalla begins. Fuel and a break before the mountain highway."
      },
      {
        "name": "Merritt",
        "km": 275,
        "icon": "🚗",
        "text": "The far end of the Coquihalla, with services before the run to Kamloops."
      },
      {
        "name": "Kamloops",
        "km": 363,
        "icon": "🏨",
        "text": "The natural overnight on the long routes, with the most hotels between the coast and the Rockies."
      },
      {
        "name": "Salmon Arm",
        "km": 473,
        "image": "/route-stops/salmon-arm.jpg",
        "icon": "🌊",
        "text": "A quick waterfront stop on Shuswap Lake before the highway climbs into the mountains."
      },
      {
        "name": "Revelstoke",
        "km": 577,
        "image": "/route-stops/revelstoke.jpg",
        "icon": "⛽",
        "text": "The last full-service town before Glacier. Top off here, and give the Meadows in the Sky Parkway a few hours if it is open."
      },
      {
        "name": "Rogers Pass",
        "km": 645,
        "image": "/bc/parks/Glacier National Park.png",
        "icon": "🏔️",
        "text": "The summit, and the heart of Canada’s avalanche-control program. Check closures before you leave Revelstoke, and stop only at marked viewpoints."
      },
      {
        "name": "Golden",
        "km": 725,
        "icon": "⛽",
        "text": "A full-service town on the other side of the pass, and the usual overnight stop."
      },
      {
        "name": "Field",
        "km": 782,
        "image": "/parks/Yoho National Park/Emerald Lake.jpg",
        "icon": "🌲",
        "text": "Journey’s end at the foot of Yoho National Park. Emerald Lake, the Natural Bridge and Takakkaw Falls are all within a short drive."
      }
    ]
  },
  "kelowna-yoho": {
    "slug": "kelowna-yoho",
    "name": "Kelowna to Yoho",
    "region": "British Columbia · Interior Mountains",
    "tag": "Trans-Canada Highway · Avalanche Country",
    "accentLevel": "danger",
    "backLabel": "Back to British Columbia",
    "backHref": "/province/bc",
    "heroImage": "/parks/Yoho National Park/Emerald Lake.jpg",
    "explorer": KELOWNA_YOHO_EXPLORER,
    "description": "404 km from Kelowna to Field, about 5h54 without stops. It ends in Field, at the foot of Yoho National Park, after Rogers Pass and Golden.",
    "badges": [
      "404 KM",
      "~5H54 DRIVE",
      "ROGERS PASS",
      "NATIONAL PARK"
    ],
    "headlineStats": [
      {
        "value": "404",
        "unit": "km",
        "label": "Kelowna to Field"
      },
      {
        "value": "~5h54",
        "unit": "",
        "label": "Non-Stop Drive Time"
      },
      {
        "value": "135",
        "unit": "",
        "label": "Avalanche Paths in 43 km at Rogers Pass"
      }
    ],
    "passport": [
      {
        "icon": "distance",
        "label": "Distance",
        "value": "404 km, Kelowna to Field via Vernon, Sicamous, Revelstoke, Rogers Pass, Golden"
      },
      {
        "icon": "time",
        "label": "Drive Time",
        "value": "~5h54 non-stop"
      },
      {
        "icon": "fuel",
        "label": "Fuel",
        "value": "Services in Kelowna, Vernon, Sicamous, Revelstoke, Golden, Field. Fill up in Revelstoke before the climb into Glacier National Park: we found no station mapped between Revelstoke and Golden."
      },
      {
        "icon": "cell",
        "label": "Cell Service",
        "value": "Reliable in the towns, patchy through the pass"
      },
      {
        "icon": "road",
        "label": "Road Type",
        "value": "Hwy 97 and 97A · Hwy 1 · paved. A Parks Canada pass is needed to stop in the parks"
      },
      {
        "icon": "winter",
        "label": "Winter Driving",
        "value": "Winter tires or chains are required on most BC highways from 1 October to 30 April. Avalanche-control closures at Rogers Pass last 2 to 8 hours or longer"
      }
    ],
    "seasonalNotes": [
      {
        "icon": "💣",
        "title": "Avalanche Closures Can Last Hours",
        "text": "Parks Canada counts 135 avalanche paths in 43 km of the Trans-Canada through Glacier National Park. When control work is needed the highway closes for 2 to 8 hours or longer, depending on hazard, weather and traffic. Sections below the paths are marked no stopping."
      },
      {
        "icon": "🦴",
        "title": "Burgess Shale Access",
        "text": "Yoho’s famous Cambrian fossil beds are UNESCO-listed but only reachable by a guided hike, with no independent access. Book through Parks Canada well ahead in summer."
      },
      {
        "icon": "🛞",
        "title": "Winter Tire Rules Cover Most BC Highways",
        "text": "Winter tires or chains are required on most BC highways from 1 October to 30 April, and on some highways outside mountain passes the rule ends on 31 March. The Sea to Sky Highway and the Malahat are named in the rules. Check the province’s designated-routes map before you go."
      }
    ],
    "wildlifeSafety": {
      "title": "Bears at the Viewpoints, Elk Near Golden",
      "text": "Black bears and grizzlies are present throughout the mountain parks. Elk and deer cross frequently near Golden and Field at dawn and dusk, and sections of Hwy 1 through Glacier are no-stopping zones.",
      "rules": [
        "Stay at least 100 m from bears and 30 m from other large wildlife",
        "Never stop on Hwy 1 below an avalanche path",
        "Pull into a marked viewpoint rather than stopping in the lane for wildlife",
        "Watch for elk and deer near Golden and Field at dawn and dusk"
      ]
    },
    "culture": {
      "tag": "Cultural & Historical Context",
      "title": "The Road the Railway Built",
      "text": "Highway 1 follows the line of the Canadian Pacific Railway, and at Craigellachie, west of Revelstoke, the last spike was driven on November 7, 1885. The land is far older than the railway. Kamloops is Tk’emlúps te Secwépemc land, Revelstoke is the homeland of the Sinixt and within Secwépemc, Syilx and Ktunaxa territories, and Golden is on the unceded lands of the Ktunaxa and Secwépemc.",
      "nations": [
        "Secwépemc Nation, including Tk’emlúps te Secwépemc",
        "Sinixt and Syilx Peoples",
        "Ktunaxa Nation"
      ],
      "authenticStop": {
        "name": "The Last Spike, Craigellachie",
        "text": "A short stop beside Highway 1 where the transcontinental railway was completed. It is a story of nation-building, and of the Indigenous lands the railway was laid across."
      },
      "note": "Most of the BC land on this drive was never ceded by treaty. The railway, and later the highway, were built across it anyway."
    },
    "stops": [
      {
        "name": "Kelowna",
        "km": 0,
        "icon": "🍇",
        "text": "Starting point. Starting point in the Okanagan Valley."
      },
      {
        "name": "Vernon",
        "km": 51,
        "icon": "🚗",
        "text": "The northern end of the Okanagan, with full services before the road turns toward the Shuswap."
      },
      {
        "name": "Sicamous",
        "km": 126,
        "icon": "🛥️",
        "text": "On the Shuswap, where Hwy 97A meets the Trans-Canada. From here the road is Hwy 1 east."
      },
      {
        "name": "Revelstoke",
        "km": 199,
        "image": "/route-stops/revelstoke.jpg",
        "icon": "⛽",
        "text": "The last full-service town before Glacier. Top off here, and give the Meadows in the Sky Parkway a few hours if it is open."
      },
      {
        "name": "Rogers Pass",
        "km": 267,
        "image": "/bc/parks/Glacier National Park.png",
        "icon": "🏔️",
        "text": "The summit, and the heart of Canada’s avalanche-control program. Check closures before you leave Revelstoke, and stop only at marked viewpoints."
      },
      {
        "name": "Golden",
        "km": 347,
        "icon": "⛽",
        "text": "A full-service town on the other side of the pass, and the usual overnight stop."
      },
      {
        "name": "Field",
        "km": 404,
        "image": "/parks/Yoho National Park/Emerald Lake.jpg",
        "icon": "🌲",
        "text": "Journey’s end at the foot of Yoho National Park. Emerald Lake, the Natural Bridge and Takakkaw Falls are all within a short drive."
      }
    ]
  },
  "whistler-yoho": {
    "slug": "whistler-yoho",
    "name": "Whistler to Yoho",
    "region": "British Columbia · Interior Mountains",
    "tag": "Trans-Canada Highway · Avalanche Country",
    "accentLevel": "danger",
    "backLabel": "Back to British Columbia",
    "backHref": "/province/bc",
    "heroImage": "/parks/Yoho National Park/Emerald Lake.jpg",
    "explorer": WHISTLER_YOHO_EXPLORER,
    "description": "722 km from Whistler to Field, about 10h45 without stops. It ends in Field, at the foot of Yoho National Park, after Rogers Pass and Golden.",
    "badges": [
      "722 KM",
      "~10H45 DRIVE",
      "ROGERS PASS",
      "NATIONAL PARK"
    ],
    "headlineStats": [
      {
        "value": "722",
        "unit": "km",
        "label": "Whistler to Field"
      },
      {
        "value": "~10h45",
        "unit": "",
        "label": "Non-Stop Drive Time"
      },
      {
        "value": "135",
        "unit": "",
        "label": "Avalanche Paths in 43 km at Rogers Pass"
      }
    ],
    "passport": [
      {
        "icon": "distance",
        "label": "Distance",
        "value": "722 km, Whistler to Field via Pemberton, Cache Creek, Kamloops, Salmon Arm, Revelstoke, Rogers Pass, Golden"
      },
      {
        "icon": "time",
        "label": "Drive Time",
        "value": "~10h45 non-stop · a two-day trip"
      },
      {
        "icon": "fuel",
        "label": "Fuel",
        "value": "Services in Whistler, Pemberton, Cache Creek, Kamloops, Salmon Arm, Revelstoke, Golden, Field. Fill up in Revelstoke before the climb into Glacier National Park: we found no station mapped between Revelstoke and Golden."
      },
      {
        "icon": "cell",
        "label": "Cell Service",
        "value": "Reliable in the towns, patchy through the pass"
      },
      {
        "icon": "road",
        "label": "Road Type",
        "value": "Hwy 99 and Hwy 97C · Hwy 1 · paved. A Parks Canada pass is needed to stop in the parks"
      },
      {
        "icon": "winter",
        "label": "Winter Driving",
        "value": "Winter tires or chains are required on most BC highways from 1 October to 30 April. Avalanche-control closures at Rogers Pass last 2 to 8 hours or longer"
      }
    ],
    "seasonalNotes": [
      {
        "icon": "💣",
        "title": "Avalanche Closures Can Last Hours",
        "text": "Parks Canada counts 135 avalanche paths in 43 km of the Trans-Canada through Glacier National Park. When control work is needed the highway closes for 2 to 8 hours or longer, depending on hazard, weather and traffic. Sections below the paths are marked no stopping."
      },
      {
        "icon": "🦴",
        "title": "Burgess Shale Access",
        "text": "Yoho’s famous Cambrian fossil beds are UNESCO-listed but only reachable by a guided hike, with no independent access. Book through Parks Canada well ahead in summer."
      },
      {
        "icon": "🛏️",
        "title": "A Long Day or Two Short Ones",
        "text": "It is 722 km, about 10.7 hours without stops, and the hardest driving is at the far end. Kamloops, Salmon Arm and Revelstoke are the natural places to split it. Ferries and waits add to the clock."
      }
    ],
    "wildlifeSafety": {
      "title": "Bears at the Viewpoints, Elk Near Golden",
      "text": "Black bears and grizzlies are present throughout the mountain parks. Elk and deer cross frequently near Golden and Field at dawn and dusk, and sections of Hwy 1 through Glacier are no-stopping zones.",
      "rules": [
        "Stay at least 100 m from bears and 30 m from other large wildlife",
        "Never stop on Hwy 1 below an avalanche path",
        "Pull into a marked viewpoint rather than stopping in the lane for wildlife",
        "Watch for elk and deer near Golden and Field at dawn and dusk"
      ]
    },
    "culture": {
      "tag": "Cultural & Historical Context",
      "title": "The Road the Railway Built",
      "text": "Highway 1 follows the line of the Canadian Pacific Railway, and at Craigellachie, west of Revelstoke, the last spike was driven on November 7, 1885. The land is far older than the railway. Kamloops is Tk’emlúps te Secwépemc land, Revelstoke is the homeland of the Sinixt and within Secwépemc, Syilx and Ktunaxa territories, and Golden is on the unceded lands of the Ktunaxa and Secwépemc.",
      "nations": [
        "Secwépemc Nation, including Tk’emlúps te Secwépemc",
        "Sinixt and Syilx Peoples",
        "Ktunaxa Nation"
      ],
      "authenticStop": {
        "name": "The Last Spike, Craigellachie",
        "text": "A short stop beside Highway 1 where the transcontinental railway was completed. It is a story of nation-building, and of the Indigenous lands the railway was laid across."
      },
      "note": "Most of the BC land on this drive was never ceded by treaty. The railway, and later the highway, were built across it anyway."
    },
    "stops": [
      {
        "name": "Whistler",
        "km": 0,
        "icon": "🎿",
        "text": "Starting point. Starting point in the Coast Mountains, at the top of the Sea to Sky Highway."
      },
      {
        "name": "Pemberton",
        "km": 33,
        "icon": "🥔",
        "text": "The valley town north of Whistler, where the road turns inland toward Kamloops."
      },
      {
        "name": "Cache Creek",
        "km": 218,
        "icon": "⛽",
        "text": "Where the road from the coast meets the Trans-Canada, with fuel and a break before Kamloops."
      },
      {
        "name": "Kamloops",
        "km": 302,
        "icon": "🏨",
        "text": "The natural overnight on the long routes, with the most hotels between the coast and the Rockies."
      },
      {
        "name": "Salmon Arm",
        "km": 413,
        "image": "/route-stops/salmon-arm.jpg",
        "icon": "🌊",
        "text": "A quick waterfront stop on Shuswap Lake before the highway climbs into the mountains."
      },
      {
        "name": "Revelstoke",
        "km": 516,
        "image": "/route-stops/revelstoke.jpg",
        "icon": "⛽",
        "text": "The last full-service town before Glacier. Top off here, and give the Meadows in the Sky Parkway a few hours if it is open."
      },
      {
        "name": "Rogers Pass",
        "km": 584,
        "image": "/bc/parks/Glacier National Park.png",
        "icon": "🏔️",
        "text": "The summit, and the heart of Canada’s avalanche-control program. Check closures before you leave Revelstoke, and stop only at marked viewpoints."
      },
      {
        "name": "Golden",
        "km": 664,
        "icon": "⛽",
        "text": "A full-service town on the other side of the pass, and the usual overnight stop."
      },
      {
        "name": "Field",
        "km": 722,
        "image": "/parks/Yoho National Park/Emerald Lake.jpg",
        "icon": "🌲",
        "text": "Journey’s end at the foot of Yoho National Park. Emerald Lake, the Natural Bridge and Takakkaw Falls are all within a short drive."
      }
    ]
  },
  "victoria-yoho": {
    "slug": "victoria-yoho",
    "name": "Victoria to Yoho",
    "region": "British Columbia · Interior Mountains",
    "tag": "Trans-Canada Highway · Avalanche Country",
    "accentLevel": "danger",
    "backLabel": "Back to British Columbia",
    "backHref": "/province/bc",
    "heroImage": "/parks/Yoho National Park/Emerald Lake.jpg",
    "explorer": VICTORIA_YOHO_EXPLORER,
    "description": "899 km from Victoria to Field, about 13h24 without stops. The route includes a BC Ferries crossing (1 h 34 min), and the distance and time include it. It ends in Field, at the foot of Yoho National Park, after Rogers Pass and Golden.",
    "badges": [
      "899 KM",
      "~13H24 DRIVE",
      "FERRY REQUIRED",
      "ROGERS PASS"
    ],
    "headlineStats": [
      {
        "value": "899",
        "unit": "km",
        "label": "Victoria to Field"
      },
      {
        "value": "~13h24",
        "unit": "",
        "label": "Non-Stop Drive Time"
      },
      {
        "value": "1h34",
        "unit": "",
        "label": "BC Ferries Crossing"
      }
    ],
    "passport": [
      {
        "icon": "distance",
        "label": "Distance",
        "value": "899 km, Victoria to Field via Vancouver, Hope, Merritt, Kamloops, Salmon Arm, Revelstoke, Rogers Pass, Golden (ferry crossing included)"
      },
      {
        "icon": "time",
        "label": "Drive Time",
        "value": "~13h24 non-stop, ferry crossing included but not waiting time · a two-day trip"
      },
      {
        "icon": "ferry",
        "label": "Ferry Reservations",
        "value": "Strongly recommended in summer. A vehicle without a reservation can be bumped by several sailings"
      },
      {
        "icon": "fuel",
        "label": "Fuel",
        "value": "Services in Victoria, Vancouver, Hope, Merritt, Kamloops, Salmon Arm, Revelstoke, Golden, Field. Fill up in Revelstoke before the climb into Glacier National Park: we found no station mapped between Revelstoke and Golden."
      },
      {
        "icon": "cell",
        "label": "Cell Service",
        "value": "Reliable in the towns, patchy through the pass"
      },
      {
        "icon": "road",
        "label": "Road Type",
        "value": "Hwy 5 · Hwy 1 · paved. A Parks Canada pass is needed to stop in the parks"
      },
      {
        "icon": "winter",
        "label": "Winter Driving",
        "value": "Winter tires or chains are required on most BC highways from 1 October to 30 April. Avalanche-control closures at Rogers Pass last 2 to 8 hours or longer. The Coquihalla can close in severe storms"
      }
    ],
    "seasonalNotes": [
      {
        "icon": "⛴️",
        "title": "Book the Tsawwassen Ferry",
        "text": "The Swartz Bay to Tsawwassen crossing takes about 1 hour 34 minutes (BC Ferries). In summer reserve a vehicle space ahead and arrive early: without a reservation you can be bumped by several sailings. Weather can disrupt sailings."
      },
      {
        "icon": "🌨️",
        "title": "The Coquihalla in Winter",
        "text": "The Coquihalla, Hwy 5 between Hope and Merritt, has the winter tire or chain rule from 1 October to 30 April, and it can close in severe storms. Check DriveBC before you leave, not at Hope."
      },
      {
        "icon": "💣",
        "title": "Avalanche Closures Can Last Hours",
        "text": "Parks Canada counts 135 avalanche paths in 43 km of the Trans-Canada through Glacier National Park. When control work is needed the highway closes for 2 to 8 hours or longer, depending on hazard, weather and traffic. Sections below the paths are marked no stopping."
      },
      {
        "icon": "🦴",
        "title": "Burgess Shale Access",
        "text": "Yoho’s famous Cambrian fossil beds are UNESCO-listed but only reachable by a guided hike, with no independent access. Book through Parks Canada well ahead in summer."
      }
    ],
    "wildlifeSafety": {
      "title": "Bears at the Viewpoints, Elk Near Golden",
      "text": "Black bears and grizzlies are present throughout the mountain parks. Elk and deer cross frequently near Golden and Field at dawn and dusk, and sections of Hwy 1 through Glacier are no-stopping zones.",
      "rules": [
        "Stay at least 100 m from bears and 30 m from other large wildlife",
        "Never stop on Hwy 1 below an avalanche path",
        "Pull into a marked viewpoint rather than stopping in the lane for wildlife",
        "Watch for elk and deer near Golden and Field at dawn and dusk"
      ]
    },
    "culture": {
      "tag": "Cultural & Historical Context",
      "title": "The Road the Railway Built",
      "text": "Highway 1 follows the line of the Canadian Pacific Railway, and at Craigellachie, west of Revelstoke, the last spike was driven on November 7, 1885. The land is far older than the railway. Kamloops is Tk’emlúps te Secwépemc land, Revelstoke is the homeland of the Sinixt and within Secwépemc, Syilx and Ktunaxa territories, and Golden is on the unceded lands of the Ktunaxa and Secwépemc.",
      "nations": [
        "Secwépemc Nation, including Tk’emlúps te Secwépemc",
        "Sinixt and Syilx Peoples",
        "Ktunaxa Nation"
      ],
      "authenticStop": {
        "name": "The Last Spike, Craigellachie",
        "text": "A short stop beside Highway 1 where the transcontinental railway was completed. It is a story of nation-building, and of the Indigenous lands the railway was laid across."
      },
      "note": "Most of the BC land on this drive was never ceded by treaty. The railway, and later the highway, were built across it anyway."
    },
    "stops": [
      {
        "name": "Victoria",
        "km": 0,
        "icon": "🏛️",
        "text": "Starting point. Starting point at the south end of Vancouver Island."
      },
      {
        "name": "Swartz Bay ferry terminal",
        "km": 32,
        "icon": "⛴️",
        "text": "The ferry terminal north of Victoria, with sailings to the Southern Gulf Islands and Tsawwassen."
      },
      {
        "name": "Tsawwassen ferry terminal",
        "km": 79,
        "icon": "⛴️",
        "text": "The mainland ferry terminal for Swartz Bay and the Southern Gulf Islands."
      },
      {
        "name": "Vancouver",
        "km": 117,
        "image": "/Cities/Vancouver/Stanley Park.jpg",
        "icon": "🌆",
        "text": "The big-city end of the route, with every service you could want before the mountains."
      },
      {
        "name": "Hope",
        "km": 270,
        "icon": "⛰️",
        "text": "Where the Fraser Valley ends and the Coquihalla begins. Fuel and a break before the mountain highway."
      },
      {
        "name": "Merritt",
        "km": 392,
        "icon": "🚗",
        "text": "The far end of the Coquihalla, with services before the run to Kamloops."
      },
      {
        "name": "Kamloops",
        "km": 480,
        "icon": "🏨",
        "text": "The natural overnight on the long routes, with the most hotels between the coast and the Rockies."
      },
      {
        "name": "Salmon Arm",
        "km": 590,
        "image": "/route-stops/salmon-arm.jpg",
        "icon": "🌊",
        "text": "A quick waterfront stop on Shuswap Lake before the highway climbs into the mountains."
      },
      {
        "name": "Revelstoke",
        "km": 693,
        "image": "/route-stops/revelstoke.jpg",
        "icon": "⛽",
        "text": "The last full-service town before Glacier. Top off here, and give the Meadows in the Sky Parkway a few hours if it is open."
      },
      {
        "name": "Rogers Pass",
        "km": 762,
        "image": "/bc/parks/Glacier National Park.png",
        "icon": "🏔️",
        "text": "The summit, and the heart of Canada’s avalanche-control program. Check closures before you leave Revelstoke, and stop only at marked viewpoints."
      },
      {
        "name": "Golden",
        "km": 842,
        "icon": "⛽",
        "text": "A full-service town on the other side of the pass, and the usual overnight stop."
      },
      {
        "name": "Field",
        "km": 899,
        "image": "/parks/Yoho National Park/Emerald Lake.jpg",
        "icon": "🌲",
        "text": "Journey’s end at the foot of Yoho National Park. Emerald Lake, the Natural Bridge and Takakkaw Falls are all within a short drive."
      }
    ]
  },
  "nanaimo-yoho": {
    "slug": "nanaimo-yoho",
    "name": "Nanaimo to Yoho",
    "region": "British Columbia · Interior Mountains",
    "tag": "Trans-Canada Highway · Avalanche Country",
    "accentLevel": "danger",
    "backLabel": "Back to British Columbia",
    "backHref": "/province/bc",
    "heroImage": "/parks/Yoho National Park/Emerald Lake.jpg",
    "explorer": NANAIMO_YOHO_EXPLORER,
    "description": "963 km from Nanaimo to Field, about 15h02 without stops. The route includes a BC Ferries crossing (1 h 40 min), and the distance and time include it. It ends in Field, at the foot of Yoho National Park, after Rogers Pass and Golden.",
    "badges": [
      "963 KM",
      "~15H02 DRIVE",
      "FERRY REQUIRED",
      "ROGERS PASS"
    ],
    "headlineStats": [
      {
        "value": "963",
        "unit": "km",
        "label": "Nanaimo to Field"
      },
      {
        "value": "~15h02",
        "unit": "",
        "label": "Non-Stop Drive Time"
      },
      {
        "value": "1h40",
        "unit": "",
        "label": "BC Ferries Crossing"
      }
    ],
    "passport": [
      {
        "icon": "distance",
        "label": "Distance",
        "value": "963 km, Nanaimo to Field via Vancouver, Hope, Merritt, Kamloops, Salmon Arm, Revelstoke, Rogers Pass, Golden (ferry crossing included)"
      },
      {
        "icon": "time",
        "label": "Drive Time",
        "value": "~15h02 non-stop, ferry crossing included but not waiting time · a two-day trip"
      },
      {
        "icon": "ferry",
        "label": "Ferry Reservations",
        "value": "Strongly recommended in summer. A vehicle without a reservation can be bumped by several sailings"
      },
      {
        "icon": "fuel",
        "label": "Fuel",
        "value": "Services in Nanaimo, Vancouver, Hope, Merritt, Kamloops, Salmon Arm, Revelstoke, Golden, Field. Fill up in Revelstoke before the climb into Glacier National Park: we found no station mapped between Revelstoke and Golden."
      },
      {
        "icon": "cell",
        "label": "Cell Service",
        "value": "Reliable in the towns, patchy through the pass"
      },
      {
        "icon": "road",
        "label": "Road Type",
        "value": "Hwy 5 · Hwy 1 · paved. A Parks Canada pass is needed to stop in the parks"
      },
      {
        "icon": "winter",
        "label": "Winter Driving",
        "value": "Winter tires or chains are required on most BC highways from 1 October to 30 April. Avalanche-control closures at Rogers Pass last 2 to 8 hours or longer. The Coquihalla can close in severe storms"
      }
    ],
    "seasonalNotes": [
      {
        "icon": "⛴️",
        "title": "Book the Horseshoe Bay Ferry",
        "text": "The Departure Bay to Horseshoe Bay crossing takes about 1 hour 40 minutes (BC Ferries). In summer reserve a vehicle space ahead and arrive early: without a reservation you can be bumped by several sailings. Weather can disrupt sailings."
      },
      {
        "icon": "🌨️",
        "title": "The Coquihalla in Winter",
        "text": "The Coquihalla, Hwy 5 between Hope and Merritt, has the winter tire or chain rule from 1 October to 30 April, and it can close in severe storms. Check DriveBC before you leave, not at Hope."
      },
      {
        "icon": "💣",
        "title": "Avalanche Closures Can Last Hours",
        "text": "Parks Canada counts 135 avalanche paths in 43 km of the Trans-Canada through Glacier National Park. When control work is needed the highway closes for 2 to 8 hours or longer, depending on hazard, weather and traffic. Sections below the paths are marked no stopping."
      },
      {
        "icon": "🦴",
        "title": "Burgess Shale Access",
        "text": "Yoho’s famous Cambrian fossil beds are UNESCO-listed but only reachable by a guided hike, with no independent access. Book through Parks Canada well ahead in summer."
      }
    ],
    "wildlifeSafety": {
      "title": "Bears at the Viewpoints, Elk Near Golden",
      "text": "Black bears and grizzlies are present throughout the mountain parks. Elk and deer cross frequently near Golden and Field at dawn and dusk, and sections of Hwy 1 through Glacier are no-stopping zones.",
      "rules": [
        "Stay at least 100 m from bears and 30 m from other large wildlife",
        "Never stop on Hwy 1 below an avalanche path",
        "Pull into a marked viewpoint rather than stopping in the lane for wildlife",
        "Watch for elk and deer near Golden and Field at dawn and dusk"
      ]
    },
    "culture": {
      "tag": "Cultural & Historical Context",
      "title": "The Road the Railway Built",
      "text": "Highway 1 follows the line of the Canadian Pacific Railway, and at Craigellachie, west of Revelstoke, the last spike was driven on November 7, 1885. The land is far older than the railway. Kamloops is Tk’emlúps te Secwépemc land, Revelstoke is the homeland of the Sinixt and within Secwépemc, Syilx and Ktunaxa territories, and Golden is on the unceded lands of the Ktunaxa and Secwépemc.",
      "nations": [
        "Secwépemc Nation, including Tk’emlúps te Secwépemc",
        "Sinixt and Syilx Peoples",
        "Ktunaxa Nation"
      ],
      "authenticStop": {
        "name": "The Last Spike, Craigellachie",
        "text": "A short stop beside Highway 1 where the transcontinental railway was completed. It is a story of nation-building, and of the Indigenous lands the railway was laid across."
      },
      "note": "Most of the BC land on this drive was never ceded by treaty. The railway, and later the highway, were built across it anyway."
    },
    "stops": [
      {
        "name": "Nanaimo",
        "km": 0,
        "icon": "🚗",
        "text": "Starting point. The island’s central hub and the Departure Bay ferry terminal for Horseshoe Bay."
      },
      {
        "name": "Departure Bay ferry terminal",
        "km": 3,
        "icon": "⛴️",
        "text": "The Nanaimo ferry terminal for Horseshoe Bay."
      },
      {
        "name": "Horseshoe Bay ferry terminal",
        "km": 160,
        "icon": "⛴️",
        "text": "The mainland ferry terminal for Nanaimo. Arrive early, with a reservation if you can get one."
      },
      {
        "name": "Vancouver",
        "km": 180,
        "image": "/Cities/Vancouver/Stanley Park.jpg",
        "icon": "🌆",
        "text": "The big-city end of the route, with every service you could want before the mountains."
      },
      {
        "name": "Hope",
        "km": 334,
        "icon": "⛰️",
        "text": "Where the Fraser Valley ends and the Coquihalla begins. Fuel and a break before the mountain highway."
      },
      {
        "name": "Merritt",
        "km": 455,
        "icon": "🚗",
        "text": "The far end of the Coquihalla, with services before the run to Kamloops."
      },
      {
        "name": "Kamloops",
        "km": 543,
        "icon": "🏨",
        "text": "The natural overnight on the long routes, with the most hotels between the coast and the Rockies."
      },
      {
        "name": "Salmon Arm",
        "km": 654,
        "image": "/route-stops/salmon-arm.jpg",
        "icon": "🌊",
        "text": "A quick waterfront stop on Shuswap Lake before the highway climbs into the mountains."
      },
      {
        "name": "Revelstoke",
        "km": 757,
        "image": "/route-stops/revelstoke.jpg",
        "icon": "⛽",
        "text": "The last full-service town before Glacier. Top off here, and give the Meadows in the Sky Parkway a few hours if it is open."
      },
      {
        "name": "Rogers Pass",
        "km": 825,
        "image": "/bc/parks/Glacier National Park.png",
        "icon": "🏔️",
        "text": "The summit, and the heart of Canada’s avalanche-control program. Check closures before you leave Revelstoke, and stop only at marked viewpoints."
      },
      {
        "name": "Golden",
        "km": 906,
        "icon": "⛽",
        "text": "A full-service town on the other side of the pass, and the usual overnight stop."
      },
      {
        "name": "Field",
        "km": 963,
        "image": "/parks/Yoho National Park/Emerald Lake.jpg",
        "icon": "🌲",
        "text": "Journey’s end at the foot of Yoho National Park. Emerald Lake, the Natural Bridge and Takakkaw Falls are all within a short drive."
      }
    ]
  },
  "vancouver-kootenay": {
    "slug": "vancouver-kootenay",
    "name": "Vancouver to Kootenay",
    "region": "British Columbia · Interior Mountains",
    "tag": "Highway 93 South · No Fuel in the Park",
    "accentLevel": "safe",
    "backLabel": "Back to British Columbia",
    "backHref": "/province/bc",
    "heroImage": "/bc/parks/kootenay.jpg",
    "explorer": VANCOUVER_KOOTENAY_EXPLORER,
    "description": "831 km from Vancouver to Radium Hot Springs, about 11h13 without stops. It ends at Radium Hot Springs, the west gate of Kootenay National Park, where Highway 93 South crosses the park with no fuel inside.",
    "badges": [
      "831 KM",
      "~11H13 DRIVE",
      "ROGERS PASS",
      "NO FUEL IN THE PARK"
    ],
    "headlineStats": [
      {
        "value": "831",
        "unit": "km",
        "label": "Vancouver to Radium Hot Springs"
      },
      {
        "value": "~11h13",
        "unit": "",
        "label": "Non-Stop Drive Time"
      },
      {
        "value": "135",
        "unit": "",
        "label": "Avalanche Paths in 43 km at Rogers Pass"
      }
    ],
    "passport": [
      {
        "icon": "distance",
        "label": "Distance",
        "value": "831 km, Vancouver to Radium Hot Springs via Hope, Merritt, Kamloops, Salmon Arm, Revelstoke, Rogers Pass, Golden"
      },
      {
        "icon": "time",
        "label": "Drive Time",
        "value": "~11h13 non-stop · a two-day trip"
      },
      {
        "icon": "fuel",
        "label": "Fuel",
        "value": "Services in Vancouver, Hope, Merritt, Kamloops, Salmon Arm, Revelstoke, Golden, Radium Hot Springs. Fill up in Revelstoke before the climb into Glacier National Park: we found no station mapped between Revelstoke and Golden. Fill up in Radium Hot Springs, because there is no fuel inside Kootenay National Park."
      },
      {
        "icon": "cell",
        "label": "Cell Service",
        "value": "Reliable in the towns, patchy through the pass"
      },
      {
        "icon": "road",
        "label": "Road Type",
        "value": "Hwy 5 · Hwy 1 · Hwy 95 · paved. A Parks Canada pass is needed to stop in the parks"
      },
      {
        "icon": "winter",
        "label": "Winter Driving",
        "value": "Winter tires or chains are required on most BC highways from 1 October to 30 April. Avalanche-control closures at Rogers Pass last 2 to 8 hours or longer. The Coquihalla can close in severe storms"
      }
    ],
    "seasonalNotes": [
      {
        "icon": "🌨️",
        "title": "The Coquihalla in Winter",
        "text": "The Coquihalla, Hwy 5 between Hope and Merritt, has the winter tire or chain rule from 1 October to 30 April, and it can close in severe storms. Check DriveBC before you leave, not at Hope."
      },
      {
        "icon": "💣",
        "title": "Avalanche Closures Can Last Hours",
        "text": "Parks Canada counts 135 avalanche paths in 43 km of the Trans-Canada through Glacier National Park. When control work is needed the highway closes for 2 to 8 hours or longer, depending on hazard, weather and traffic. Sections below the paths are marked no stopping."
      },
      {
        "icon": "⛽",
        "title": "Fill Up in Radium",
        "text": "Parks Canada is blunt about it: there are no fuel stations, no food services and no public transport in Kootenay. Radium Hot Springs is the last fuel before Highway 93 South crosses the park, so top off before you go in."
      },
      {
        "icon": "📵",
        "title": "Plan for No Signal",
        "text": "There is no cell or Wi-Fi coverage in Kootenay except at Castle Junction and at the Radium Hot Springs pools. Four emergency phones along the highway connect straight to Parks Canada Dispatch, day and night. Download your maps before you go."
      }
    ],
    "wildlifeSafety": {
      "title": "A Highway Through Wildlife Habitat",
      "text": "From 2003 to 2012, more than 500 large mammals were killed on Highway 93 South in Kootenay, and the real number is likely higher. Parks Canada has been adding fencing and wildlife crossings, but the road still runs through bear, elk, deer and bighorn sheep country.",
      "rules": [
        "Keep to the 90 km/h limit and slow down further at dawn, dusk and night",
        "Never stop on the highway to watch wildlife. Use pull-outs, and stay in your vehicle near bears",
        "Bighorn sheep often stand on the road near Radium, so expect them around the bends",
        "Never feed wildlife; animals that learn to beg on the roadside end up being killed by traffic"
      ]
    },
    "culture": {
      "tag": "Cultural & Historical Context",
      "title": "A Park Traded for a Road",
      "text": "Kootenay lies within the traditional lands of the Ktunaxa and Secwépemc Peoples. At the Paint Pots, Indigenous people have gathered ochre from the iron-rich springs for thousands of years. Along the way Kamloops is Tk’emlúps te Secwépemc land and Revelstoke is the homeland of the Sinixt, within Secwépemc, Syilx and Ktunaxa territories.",
      "nations": [
        "Ktunaxa Nation",
        "Secwépemc (Shuswap) Nation",
        "Sinixt and Syilx Peoples"
      ],
      "authenticStop": {
        "name": "The Paint Pots",
        "text": "Three cold, iron-rich mineral springs that stain the earth red and yellow. A short walk from the highway, and the ochre beds are a place of deep significance, so stay on the boardwalk and take nothing."
      },
      "note": "The road is the reason the park exists, and still its biggest pressure."
    },
    "stops": [
      {
        "name": "Vancouver",
        "km": 0,
        "image": "/Cities/Vancouver/Stanley Park.jpg",
        "icon": "🌆",
        "text": "Starting point. The big-city end of the route, with every service you could want before the mountains."
      },
      {
        "name": "Hope",
        "km": 154,
        "icon": "⛰️",
        "text": "Where the Fraser Valley ends and the Coquihalla begins. Fuel and a break before the mountain highway."
      },
      {
        "name": "Merritt",
        "km": 275,
        "icon": "🚗",
        "text": "The far end of the Coquihalla, with services before the run to Kamloops."
      },
      {
        "name": "Kamloops",
        "km": 363,
        "icon": "🏨",
        "text": "The natural overnight on the long routes, with the most hotels between the coast and the Rockies."
      },
      {
        "name": "Salmon Arm",
        "km": 473,
        "image": "/route-stops/salmon-arm.jpg",
        "icon": "🌊",
        "text": "A quick waterfront stop on Shuswap Lake before the highway climbs into the mountains."
      },
      {
        "name": "Revelstoke",
        "km": 577,
        "image": "/route-stops/revelstoke.jpg",
        "icon": "⛽",
        "text": "The last full-service town before Glacier. Top off here, and give the Meadows in the Sky Parkway a few hours if it is open."
      },
      {
        "name": "Rogers Pass",
        "km": 645,
        "image": "/bc/parks/Glacier National Park.png",
        "icon": "🏔️",
        "text": "The summit, and the heart of Canada’s avalanche-control program. Check closures before you leave Revelstoke, and stop only at marked viewpoints."
      },
      {
        "name": "Golden",
        "km": 725,
        "icon": "⛽",
        "text": "A full-service town on the other side of the pass, and the usual overnight stop."
      },
      {
        "name": "Radium Hot Springs",
        "km": 831,
        "image": "/bc/parks/kootenay.jpg",
        "icon": "♨️",
        "text": "The west gate of Kootenay National Park and the last fuel before Highway 93 South crosses the park."
      }
    ]
  },
  "kelowna-kootenay": {
    "slug": "kelowna-kootenay",
    "name": "Kelowna to Kootenay",
    "region": "British Columbia · Interior Mountains",
    "tag": "Highway 93 South · No Fuel in the Park",
    "accentLevel": "safe",
    "backLabel": "Back to British Columbia",
    "backHref": "/province/bc",
    "heroImage": "/bc/parks/kootenay.jpg",
    "explorer": KELOWNA_KOOTENAY_EXPLORER,
    "description": "453 km from Kelowna to Radium Hot Springs, about 6h46 without stops. It ends at Radium Hot Springs, the west gate of Kootenay National Park, where Highway 93 South crosses the park with no fuel inside.",
    "badges": [
      "453 KM",
      "~6H46 DRIVE",
      "ROGERS PASS",
      "NO FUEL IN THE PARK"
    ],
    "headlineStats": [
      {
        "value": "453",
        "unit": "km",
        "label": "Kelowna to Radium Hot Springs"
      },
      {
        "value": "~6h46",
        "unit": "",
        "label": "Non-Stop Drive Time"
      },
      {
        "value": "135",
        "unit": "",
        "label": "Avalanche Paths in 43 km at Rogers Pass"
      }
    ],
    "passport": [
      {
        "icon": "distance",
        "label": "Distance",
        "value": "453 km, Kelowna to Radium Hot Springs via Vernon, Sicamous, Revelstoke, Rogers Pass, Golden"
      },
      {
        "icon": "time",
        "label": "Drive Time",
        "value": "~6h46 non-stop"
      },
      {
        "icon": "fuel",
        "label": "Fuel",
        "value": "Services in Kelowna, Vernon, Sicamous, Revelstoke, Golden, Radium Hot Springs. Fill up in Revelstoke before the climb into Glacier National Park: we found no station mapped between Revelstoke and Golden. Fill up in Radium Hot Springs, because there is no fuel inside Kootenay National Park."
      },
      {
        "icon": "cell",
        "label": "Cell Service",
        "value": "Reliable in the towns, patchy through the pass"
      },
      {
        "icon": "road",
        "label": "Road Type",
        "value": "Hwy 97 and 97A · Hwy 1 · Hwy 95 · paved. A Parks Canada pass is needed to stop in the parks"
      },
      {
        "icon": "winter",
        "label": "Winter Driving",
        "value": "Winter tires or chains are required on most BC highways from 1 October to 30 April. Avalanche-control closures at Rogers Pass last 2 to 8 hours or longer"
      }
    ],
    "seasonalNotes": [
      {
        "icon": "💣",
        "title": "Avalanche Closures Can Last Hours",
        "text": "Parks Canada counts 135 avalanche paths in 43 km of the Trans-Canada through Glacier National Park. When control work is needed the highway closes for 2 to 8 hours or longer, depending on hazard, weather and traffic. Sections below the paths are marked no stopping."
      },
      {
        "icon": "⛽",
        "title": "Fill Up in Radium",
        "text": "Parks Canada is blunt about it: there are no fuel stations, no food services and no public transport in Kootenay. Radium Hot Springs is the last fuel before Highway 93 South crosses the park, so top off before you go in."
      },
      {
        "icon": "📵",
        "title": "Plan for No Signal",
        "text": "There is no cell or Wi-Fi coverage in Kootenay except at Castle Junction and at the Radium Hot Springs pools. Four emergency phones along the highway connect straight to Parks Canada Dispatch, day and night. Download your maps before you go."
      }
    ],
    "wildlifeSafety": {
      "title": "A Highway Through Wildlife Habitat",
      "text": "From 2003 to 2012, more than 500 large mammals were killed on Highway 93 South in Kootenay, and the real number is likely higher. Parks Canada has been adding fencing and wildlife crossings, but the road still runs through bear, elk, deer and bighorn sheep country.",
      "rules": [
        "Keep to the 90 km/h limit and slow down further at dawn, dusk and night",
        "Never stop on the highway to watch wildlife. Use pull-outs, and stay in your vehicle near bears",
        "Bighorn sheep often stand on the road near Radium, so expect them around the bends",
        "Never feed wildlife; animals that learn to beg on the roadside end up being killed by traffic"
      ]
    },
    "culture": {
      "tag": "Cultural & Historical Context",
      "title": "A Park Traded for a Road",
      "text": "Kootenay lies within the traditional lands of the Ktunaxa and Secwépemc Peoples. At the Paint Pots, Indigenous people have gathered ochre from the iron-rich springs for thousands of years. Along the way Kamloops is Tk’emlúps te Secwépemc land and Revelstoke is the homeland of the Sinixt, within Secwépemc, Syilx and Ktunaxa territories.",
      "nations": [
        "Ktunaxa Nation",
        "Secwépemc (Shuswap) Nation",
        "Sinixt and Syilx Peoples"
      ],
      "authenticStop": {
        "name": "The Paint Pots",
        "text": "Three cold, iron-rich mineral springs that stain the earth red and yellow. A short walk from the highway, and the ochre beds are a place of deep significance, so stay on the boardwalk and take nothing."
      },
      "note": "The road is the reason the park exists, and still its biggest pressure."
    },
    "stops": [
      {
        "name": "Kelowna",
        "km": 0,
        "icon": "🍇",
        "text": "Starting point. Starting point in the Okanagan Valley."
      },
      {
        "name": "Vernon",
        "km": 51,
        "icon": "🚗",
        "text": "The northern end of the Okanagan, with full services before the road turns toward the Shuswap."
      },
      {
        "name": "Sicamous",
        "km": 126,
        "icon": "🛥️",
        "text": "On the Shuswap, where Hwy 97A meets the Trans-Canada. From here the road is Hwy 1 east."
      },
      {
        "name": "Revelstoke",
        "km": 199,
        "image": "/route-stops/revelstoke.jpg",
        "icon": "⛽",
        "text": "The last full-service town before Glacier. Top off here, and give the Meadows in the Sky Parkway a few hours if it is open."
      },
      {
        "name": "Rogers Pass",
        "km": 267,
        "image": "/bc/parks/Glacier National Park.png",
        "icon": "🏔️",
        "text": "The summit, and the heart of Canada’s avalanche-control program. Check closures before you leave Revelstoke, and stop only at marked viewpoints."
      },
      {
        "name": "Golden",
        "km": 347,
        "icon": "⛽",
        "text": "A full-service town on the other side of the pass, and the usual overnight stop."
      },
      {
        "name": "Radium Hot Springs",
        "km": 453,
        "image": "/bc/parks/kootenay.jpg",
        "icon": "♨️",
        "text": "The west gate of Kootenay National Park and the last fuel before Highway 93 South crosses the park."
      }
    ]
  },
  "kamloops-kootenay": {
    "slug": "kamloops-kootenay",
    "name": "Kamloops to Kootenay",
    "region": "British Columbia · Interior Mountains",
    "tag": "Highway 93 South · No Fuel in the Park",
    "accentLevel": "safe",
    "backLabel": "Back to British Columbia",
    "backHref": "/province/bc",
    "heroImage": "/bc/parks/kootenay.jpg",
    "explorer": KAMLOOPS_KOOTENAY_EXPLORER,
    "description": "468 km from Kamloops to Radium Hot Springs, about 6h40 without stops. It ends at Radium Hot Springs, the west gate of Kootenay National Park, where Highway 93 South crosses the park with no fuel inside.",
    "badges": [
      "468 KM",
      "~6H40 DRIVE",
      "ROGERS PASS",
      "NO FUEL IN THE PARK"
    ],
    "headlineStats": [
      {
        "value": "468",
        "unit": "km",
        "label": "Kamloops to Radium Hot Springs"
      },
      {
        "value": "~6h40",
        "unit": "",
        "label": "Non-Stop Drive Time"
      },
      {
        "value": "135",
        "unit": "",
        "label": "Avalanche Paths in 43 km at Rogers Pass"
      }
    ],
    "passport": [
      {
        "icon": "distance",
        "label": "Distance",
        "value": "468 km, Kamloops to Radium Hot Springs via Salmon Arm, Revelstoke, Rogers Pass, Golden"
      },
      {
        "icon": "time",
        "label": "Drive Time",
        "value": "~6h40 non-stop"
      },
      {
        "icon": "fuel",
        "label": "Fuel",
        "value": "Services in Kamloops, Salmon Arm, Revelstoke, Golden, Radium Hot Springs. Fill up in Radium Hot Springs, because there is no fuel inside Kootenay National Park."
      },
      {
        "icon": "cell",
        "label": "Cell Service",
        "value": "Reliable in the towns, patchy through the pass"
      },
      {
        "icon": "road",
        "label": "Road Type",
        "value": "Hwy 1 · Hwy 95 · paved. A Parks Canada pass is needed to stop in the parks"
      },
      {
        "icon": "winter",
        "label": "Winter Driving",
        "value": "Winter tires or chains are required on most BC highways from 1 October to 30 April. Avalanche-control closures at Rogers Pass last 2 to 8 hours or longer"
      }
    ],
    "seasonalNotes": [
      {
        "icon": "💣",
        "title": "Avalanche Closures Can Last Hours",
        "text": "Parks Canada counts 135 avalanche paths in 43 km of the Trans-Canada through Glacier National Park. When control work is needed the highway closes for 2 to 8 hours or longer, depending on hazard, weather and traffic. Sections below the paths are marked no stopping."
      },
      {
        "icon": "⛽",
        "title": "Fill Up in Radium",
        "text": "Parks Canada is blunt about it: there are no fuel stations, no food services and no public transport in Kootenay. Radium Hot Springs is the last fuel before Highway 93 South crosses the park, so top off before you go in."
      },
      {
        "icon": "📵",
        "title": "Plan for No Signal",
        "text": "There is no cell or Wi-Fi coverage in Kootenay except at Castle Junction and at the Radium Hot Springs pools. Four emergency phones along the highway connect straight to Parks Canada Dispatch, day and night. Download your maps before you go."
      }
    ],
    "wildlifeSafety": {
      "title": "A Highway Through Wildlife Habitat",
      "text": "From 2003 to 2012, more than 500 large mammals were killed on Highway 93 South in Kootenay, and the real number is likely higher. Parks Canada has been adding fencing and wildlife crossings, but the road still runs through bear, elk, deer and bighorn sheep country.",
      "rules": [
        "Keep to the 90 km/h limit and slow down further at dawn, dusk and night",
        "Never stop on the highway to watch wildlife. Use pull-outs, and stay in your vehicle near bears",
        "Bighorn sheep often stand on the road near Radium, so expect them around the bends",
        "Never feed wildlife; animals that learn to beg on the roadside end up being killed by traffic"
      ]
    },
    "culture": {
      "tag": "Cultural & Historical Context",
      "title": "A Park Traded for a Road",
      "text": "Kootenay lies within the traditional lands of the Ktunaxa and Secwépemc Peoples. At the Paint Pots, Indigenous people have gathered ochre from the iron-rich springs for thousands of years. Along the way Kamloops is Tk’emlúps te Secwépemc land and Revelstoke is the homeland of the Sinixt, within Secwépemc, Syilx and Ktunaxa territories.",
      "nations": [
        "Ktunaxa Nation",
        "Secwépemc (Shuswap) Nation",
        "Sinixt and Syilx Peoples"
      ],
      "authenticStop": {
        "name": "The Paint Pots",
        "text": "Three cold, iron-rich mineral springs that stain the earth red and yellow. A short walk from the highway, and the ochre beds are a place of deep significance, so stay on the boardwalk and take nothing."
      },
      "note": "The road is the reason the park exists, and still its biggest pressure."
    },
    "stops": [
      {
        "name": "Kamloops",
        "km": 0,
        "icon": "🏨",
        "text": "Starting point. The natural overnight on the long routes, with the most hotels between the coast and the Rockies."
      },
      {
        "name": "Salmon Arm",
        "km": 110,
        "image": "/route-stops/salmon-arm.jpg",
        "icon": "🌊",
        "text": "A quick waterfront stop on Shuswap Lake before the highway climbs into the mountains."
      },
      {
        "name": "Revelstoke",
        "km": 214,
        "image": "/route-stops/revelstoke.jpg",
        "icon": "⛽",
        "text": "The last full-service town before Glacier. Top off here, and give the Meadows in the Sky Parkway a few hours if it is open."
      },
      {
        "name": "Rogers Pass",
        "km": 282,
        "image": "/bc/parks/Glacier National Park.png",
        "icon": "🏔️",
        "text": "The summit, and the heart of Canada’s avalanche-control program. Check closures before you leave Revelstoke, and stop only at marked viewpoints."
      },
      {
        "name": "Golden",
        "km": 362,
        "icon": "⛽",
        "text": "A full-service town on the other side of the pass, and the usual overnight stop."
      },
      {
        "name": "Radium Hot Springs",
        "km": 468,
        "image": "/bc/parks/kootenay.jpg",
        "icon": "♨️",
        "text": "The west gate of Kootenay National Park and the last fuel before Highway 93 South crosses the park."
      }
    ]
  },
  "whistler-kootenay": {
    "slug": "whistler-kootenay",
    "name": "Whistler to Kootenay",
    "region": "British Columbia · Interior Mountains",
    "tag": "Highway 93 South · No Fuel in the Park",
    "accentLevel": "safe",
    "backLabel": "Back to British Columbia",
    "backHref": "/province/bc",
    "heroImage": "/bc/parks/kootenay.jpg",
    "explorer": WHISTLER_KOOTENAY_EXPLORER,
    "description": "770 km from Whistler to Radium Hot Springs, about 11h36 without stops. It ends at Radium Hot Springs, the west gate of Kootenay National Park, where Highway 93 South crosses the park with no fuel inside.",
    "badges": [
      "770 KM",
      "~11H36 DRIVE",
      "ROGERS PASS",
      "NO FUEL IN THE PARK"
    ],
    "headlineStats": [
      {
        "value": "770",
        "unit": "km",
        "label": "Whistler to Radium Hot Springs"
      },
      {
        "value": "~11h36",
        "unit": "",
        "label": "Non-Stop Drive Time"
      },
      {
        "value": "135",
        "unit": "",
        "label": "Avalanche Paths in 43 km at Rogers Pass"
      }
    ],
    "passport": [
      {
        "icon": "distance",
        "label": "Distance",
        "value": "770 km, Whistler to Radium Hot Springs via Pemberton, Cache Creek, Kamloops, Salmon Arm, Revelstoke, Rogers Pass, Golden"
      },
      {
        "icon": "time",
        "label": "Drive Time",
        "value": "~11h36 non-stop · a two-day trip"
      },
      {
        "icon": "fuel",
        "label": "Fuel",
        "value": "Services in Whistler, Pemberton, Cache Creek, Kamloops, Salmon Arm, Revelstoke, Golden, Radium Hot Springs. Fill up in Revelstoke before the climb into Glacier National Park: we found no station mapped between Revelstoke and Golden. Fill up in Radium Hot Springs, because there is no fuel inside Kootenay National Park."
      },
      {
        "icon": "cell",
        "label": "Cell Service",
        "value": "Reliable in the towns, patchy through the pass"
      },
      {
        "icon": "road",
        "label": "Road Type",
        "value": "Hwy 99 and Hwy 97C · Hwy 1 · Hwy 95 · paved. A Parks Canada pass is needed to stop in the parks"
      },
      {
        "icon": "winter",
        "label": "Winter Driving",
        "value": "Winter tires or chains are required on most BC highways from 1 October to 30 April. Avalanche-control closures at Rogers Pass last 2 to 8 hours or longer"
      }
    ],
    "seasonalNotes": [
      {
        "icon": "💣",
        "title": "Avalanche Closures Can Last Hours",
        "text": "Parks Canada counts 135 avalanche paths in 43 km of the Trans-Canada through Glacier National Park. When control work is needed the highway closes for 2 to 8 hours or longer, depending on hazard, weather and traffic. Sections below the paths are marked no stopping."
      },
      {
        "icon": "⛽",
        "title": "Fill Up in Radium",
        "text": "Parks Canada is blunt about it: there are no fuel stations, no food services and no public transport in Kootenay. Radium Hot Springs is the last fuel before Highway 93 South crosses the park, so top off before you go in."
      },
      {
        "icon": "📵",
        "title": "Plan for No Signal",
        "text": "There is no cell or Wi-Fi coverage in Kootenay except at Castle Junction and at the Radium Hot Springs pools. Four emergency phones along the highway connect straight to Parks Canada Dispatch, day and night. Download your maps before you go."
      },
      {
        "icon": "🛏️",
        "title": "A Long Day or Two Short Ones",
        "text": "It is 770 km, about 11.6 hours without stops, and the hardest driving is at the far end. Kamloops, Salmon Arm and Revelstoke are the natural places to split it. Ferries and waits add to the clock."
      }
    ],
    "wildlifeSafety": {
      "title": "A Highway Through Wildlife Habitat",
      "text": "From 2003 to 2012, more than 500 large mammals were killed on Highway 93 South in Kootenay, and the real number is likely higher. Parks Canada has been adding fencing and wildlife crossings, but the road still runs through bear, elk, deer and bighorn sheep country.",
      "rules": [
        "Keep to the 90 km/h limit and slow down further at dawn, dusk and night",
        "Never stop on the highway to watch wildlife. Use pull-outs, and stay in your vehicle near bears",
        "Bighorn sheep often stand on the road near Radium, so expect them around the bends",
        "Never feed wildlife; animals that learn to beg on the roadside end up being killed by traffic"
      ]
    },
    "culture": {
      "tag": "Cultural & Historical Context",
      "title": "A Park Traded for a Road",
      "text": "Kootenay lies within the traditional lands of the Ktunaxa and Secwépemc Peoples. At the Paint Pots, Indigenous people have gathered ochre from the iron-rich springs for thousands of years. Along the way Kamloops is Tk’emlúps te Secwépemc land and Revelstoke is the homeland of the Sinixt, within Secwépemc, Syilx and Ktunaxa territories.",
      "nations": [
        "Ktunaxa Nation",
        "Secwépemc (Shuswap) Nation",
        "Sinixt and Syilx Peoples"
      ],
      "authenticStop": {
        "name": "The Paint Pots",
        "text": "Three cold, iron-rich mineral springs that stain the earth red and yellow. A short walk from the highway, and the ochre beds are a place of deep significance, so stay on the boardwalk and take nothing."
      },
      "note": "The road is the reason the park exists, and still its biggest pressure."
    },
    "stops": [
      {
        "name": "Whistler",
        "km": 0,
        "icon": "🎿",
        "text": "Starting point. Starting point in the Coast Mountains, at the top of the Sea to Sky Highway."
      },
      {
        "name": "Pemberton",
        "km": 33,
        "icon": "🥔",
        "text": "The valley town north of Whistler, where the road turns inland toward Kamloops."
      },
      {
        "name": "Cache Creek",
        "km": 218,
        "icon": "⛽",
        "text": "Where the road from the coast meets the Trans-Canada, with fuel and a break before Kamloops."
      },
      {
        "name": "Kamloops",
        "km": 302,
        "icon": "🏨",
        "text": "The natural overnight on the long routes, with the most hotels between the coast and the Rockies."
      },
      {
        "name": "Salmon Arm",
        "km": 413,
        "image": "/route-stops/salmon-arm.jpg",
        "icon": "🌊",
        "text": "A quick waterfront stop on Shuswap Lake before the highway climbs into the mountains."
      },
      {
        "name": "Revelstoke",
        "km": 516,
        "image": "/route-stops/revelstoke.jpg",
        "icon": "⛽",
        "text": "The last full-service town before Glacier. Top off here, and give the Meadows in the Sky Parkway a few hours if it is open."
      },
      {
        "name": "Rogers Pass",
        "km": 584,
        "image": "/bc/parks/Glacier National Park.png",
        "icon": "🏔️",
        "text": "The summit, and the heart of Canada’s avalanche-control program. Check closures before you leave Revelstoke, and stop only at marked viewpoints."
      },
      {
        "name": "Golden",
        "km": 664,
        "icon": "⛽",
        "text": "A full-service town on the other side of the pass, and the usual overnight stop."
      },
      {
        "name": "Radium Hot Springs",
        "km": 770,
        "image": "/bc/parks/kootenay.jpg",
        "icon": "♨️",
        "text": "The west gate of Kootenay National Park and the last fuel before Highway 93 South crosses the park."
      }
    ]
  },
  "victoria-kootenay": {
    "slug": "victoria-kootenay",
    "name": "Victoria to Kootenay",
    "region": "British Columbia · Interior Mountains",
    "tag": "Highway 93 South · No Fuel in the Park",
    "accentLevel": "safe",
    "backLabel": "Back to British Columbia",
    "backHref": "/province/bc",
    "heroImage": "/bc/parks/kootenay.jpg",
    "explorer": VICTORIA_KOOTENAY_EXPLORER,
    "description": "948 km from Victoria to Radium Hot Springs, about 14h15 without stops. The route includes a BC Ferries crossing (1 h 34 min), and the distance and time include it. It ends at Radium Hot Springs, the west gate of Kootenay National Park, where Highway 93 South crosses the park with no fuel inside.",
    "badges": [
      "948 KM",
      "~14H15 DRIVE",
      "FERRY REQUIRED",
      "ROGERS PASS",
      "NO FUEL IN THE PARK"
    ],
    "headlineStats": [
      {
        "value": "948",
        "unit": "km",
        "label": "Victoria to Radium Hot Springs"
      },
      {
        "value": "~14h15",
        "unit": "",
        "label": "Non-Stop Drive Time"
      },
      {
        "value": "1h34",
        "unit": "",
        "label": "BC Ferries Crossing"
      }
    ],
    "passport": [
      {
        "icon": "distance",
        "label": "Distance",
        "value": "948 km, Victoria to Radium Hot Springs via Vancouver, Hope, Merritt, Kamloops, Salmon Arm, Revelstoke, Rogers Pass, Golden (ferry crossing included)"
      },
      {
        "icon": "time",
        "label": "Drive Time",
        "value": "~14h15 non-stop, ferry crossing included but not waiting time · a two-day trip"
      },
      {
        "icon": "ferry",
        "label": "Ferry Reservations",
        "value": "Strongly recommended in summer. A vehicle without a reservation can be bumped by several sailings"
      },
      {
        "icon": "fuel",
        "label": "Fuel",
        "value": "Services in Victoria, Vancouver, Hope, Merritt, Kamloops, Salmon Arm, Revelstoke, Golden, Radium Hot Springs. Fill up in Revelstoke before the climb into Glacier National Park: we found no station mapped between Revelstoke and Golden. Fill up in Radium Hot Springs, because there is no fuel inside Kootenay National Park."
      },
      {
        "icon": "cell",
        "label": "Cell Service",
        "value": "Reliable in the towns, patchy through the pass"
      },
      {
        "icon": "road",
        "label": "Road Type",
        "value": "Hwy 5 · Hwy 1 · Hwy 95 · paved. A Parks Canada pass is needed to stop in the parks"
      },
      {
        "icon": "winter",
        "label": "Winter Driving",
        "value": "Winter tires or chains are required on most BC highways from 1 October to 30 April. Avalanche-control closures at Rogers Pass last 2 to 8 hours or longer. The Coquihalla can close in severe storms"
      }
    ],
    "seasonalNotes": [
      {
        "icon": "⛴️",
        "title": "Book the Tsawwassen Ferry",
        "text": "The Swartz Bay to Tsawwassen crossing takes about 1 hour 34 minutes (BC Ferries). In summer reserve a vehicle space ahead and arrive early: without a reservation you can be bumped by several sailings. Weather can disrupt sailings."
      },
      {
        "icon": "🌨️",
        "title": "The Coquihalla in Winter",
        "text": "The Coquihalla, Hwy 5 between Hope and Merritt, has the winter tire or chain rule from 1 October to 30 April, and it can close in severe storms. Check DriveBC before you leave, not at Hope."
      },
      {
        "icon": "💣",
        "title": "Avalanche Closures Can Last Hours",
        "text": "Parks Canada counts 135 avalanche paths in 43 km of the Trans-Canada through Glacier National Park. When control work is needed the highway closes for 2 to 8 hours or longer, depending on hazard, weather and traffic. Sections below the paths are marked no stopping."
      },
      {
        "icon": "⛽",
        "title": "Fill Up in Radium",
        "text": "Parks Canada is blunt about it: there are no fuel stations, no food services and no public transport in Kootenay. Radium Hot Springs is the last fuel before Highway 93 South crosses the park, so top off before you go in."
      }
    ],
    "wildlifeSafety": {
      "title": "A Highway Through Wildlife Habitat",
      "text": "From 2003 to 2012, more than 500 large mammals were killed on Highway 93 South in Kootenay, and the real number is likely higher. Parks Canada has been adding fencing and wildlife crossings, but the road still runs through bear, elk, deer and bighorn sheep country.",
      "rules": [
        "Keep to the 90 km/h limit and slow down further at dawn, dusk and night",
        "Never stop on the highway to watch wildlife. Use pull-outs, and stay in your vehicle near bears",
        "Bighorn sheep often stand on the road near Radium, so expect them around the bends",
        "Never feed wildlife; animals that learn to beg on the roadside end up being killed by traffic"
      ]
    },
    "culture": {
      "tag": "Cultural & Historical Context",
      "title": "A Park Traded for a Road",
      "text": "Kootenay lies within the traditional lands of the Ktunaxa and Secwépemc Peoples. At the Paint Pots, Indigenous people have gathered ochre from the iron-rich springs for thousands of years. Along the way Kamloops is Tk’emlúps te Secwépemc land and Revelstoke is the homeland of the Sinixt, within Secwépemc, Syilx and Ktunaxa territories.",
      "nations": [
        "Ktunaxa Nation",
        "Secwépemc (Shuswap) Nation",
        "Sinixt and Syilx Peoples"
      ],
      "authenticStop": {
        "name": "The Paint Pots",
        "text": "Three cold, iron-rich mineral springs that stain the earth red and yellow. A short walk from the highway, and the ochre beds are a place of deep significance, so stay on the boardwalk and take nothing."
      },
      "note": "The road is the reason the park exists, and still its biggest pressure."
    },
    "stops": [
      {
        "name": "Victoria",
        "km": 0,
        "icon": "🏛️",
        "text": "Starting point. Starting point at the south end of Vancouver Island."
      },
      {
        "name": "Swartz Bay ferry terminal",
        "km": 32,
        "icon": "⛴️",
        "text": "The ferry terminal north of Victoria, with sailings to the Southern Gulf Islands and Tsawwassen."
      },
      {
        "name": "Tsawwassen ferry terminal",
        "km": 79,
        "icon": "⛴️",
        "text": "The mainland ferry terminal for Swartz Bay and the Southern Gulf Islands."
      },
      {
        "name": "Vancouver",
        "km": 117,
        "image": "/Cities/Vancouver/Stanley Park.jpg",
        "icon": "🌆",
        "text": "The big-city end of the route, with every service you could want before the mountains."
      },
      {
        "name": "Hope",
        "km": 270,
        "icon": "⛰️",
        "text": "Where the Fraser Valley ends and the Coquihalla begins. Fuel and a break before the mountain highway."
      },
      {
        "name": "Merritt",
        "km": 392,
        "icon": "🚗",
        "text": "The far end of the Coquihalla, with services before the run to Kamloops."
      },
      {
        "name": "Kamloops",
        "km": 480,
        "icon": "🏨",
        "text": "The natural overnight on the long routes, with the most hotels between the coast and the Rockies."
      },
      {
        "name": "Salmon Arm",
        "km": 590,
        "image": "/route-stops/salmon-arm.jpg",
        "icon": "🌊",
        "text": "A quick waterfront stop on Shuswap Lake before the highway climbs into the mountains."
      },
      {
        "name": "Revelstoke",
        "km": 693,
        "image": "/route-stops/revelstoke.jpg",
        "icon": "⛽",
        "text": "The last full-service town before Glacier. Top off here, and give the Meadows in the Sky Parkway a few hours if it is open."
      },
      {
        "name": "Rogers Pass",
        "km": 762,
        "image": "/bc/parks/Glacier National Park.png",
        "icon": "🏔️",
        "text": "The summit, and the heart of Canada’s avalanche-control program. Check closures before you leave Revelstoke, and stop only at marked viewpoints."
      },
      {
        "name": "Golden",
        "km": 842,
        "icon": "⛽",
        "text": "A full-service town on the other side of the pass, and the usual overnight stop."
      },
      {
        "name": "Radium Hot Springs",
        "km": 948,
        "image": "/bc/parks/kootenay.jpg",
        "icon": "♨️",
        "text": "The west gate of Kootenay National Park and the last fuel before Highway 93 South crosses the park."
      }
    ]
  },
  "nanaimo-kootenay": {
    "slug": "nanaimo-kootenay",
    "name": "Nanaimo to Kootenay",
    "region": "British Columbia · Interior Mountains",
    "tag": "Highway 93 South · No Fuel in the Park",
    "accentLevel": "safe",
    "backLabel": "Back to British Columbia",
    "backHref": "/province/bc",
    "heroImage": "/bc/parks/kootenay.jpg",
    "explorer": NANAIMO_KOOTENAY_EXPLORER,
    "description": "1011 km from Nanaimo to Radium Hot Springs, about 15h53 without stops. The route includes a BC Ferries crossing (1 h 40 min), and the distance and time include it. It ends at Radium Hot Springs, the west gate of Kootenay National Park, where Highway 93 South crosses the park with no fuel inside.",
    "badges": [
      "1011 KM",
      "~15H53 DRIVE",
      "FERRY REQUIRED",
      "ROGERS PASS",
      "NO FUEL IN THE PARK"
    ],
    "headlineStats": [
      {
        "value": "1011",
        "unit": "km",
        "label": "Nanaimo to Radium Hot Springs"
      },
      {
        "value": "~15h53",
        "unit": "",
        "label": "Non-Stop Drive Time"
      },
      {
        "value": "1h40",
        "unit": "",
        "label": "BC Ferries Crossing"
      }
    ],
    "passport": [
      {
        "icon": "distance",
        "label": "Distance",
        "value": "1011 km, Nanaimo to Radium Hot Springs via Vancouver, Hope, Merritt, Kamloops, Salmon Arm, Revelstoke, Rogers Pass, Golden (ferry crossing included)"
      },
      {
        "icon": "time",
        "label": "Drive Time",
        "value": "~15h53 non-stop, ferry crossing included but not waiting time · a two-day trip"
      },
      {
        "icon": "ferry",
        "label": "Ferry Reservations",
        "value": "Strongly recommended in summer. A vehicle without a reservation can be bumped by several sailings"
      },
      {
        "icon": "fuel",
        "label": "Fuel",
        "value": "Services in Nanaimo, Vancouver, Hope, Merritt, Kamloops, Salmon Arm, Revelstoke, Golden, Radium Hot Springs. Fill up in Revelstoke before the climb into Glacier National Park: we found no station mapped between Revelstoke and Golden. Fill up in Radium Hot Springs, because there is no fuel inside Kootenay National Park."
      },
      {
        "icon": "cell",
        "label": "Cell Service",
        "value": "Reliable in the towns, patchy through the pass"
      },
      {
        "icon": "road",
        "label": "Road Type",
        "value": "Hwy 5 · Hwy 1 · Hwy 95 · paved. A Parks Canada pass is needed to stop in the parks"
      },
      {
        "icon": "winter",
        "label": "Winter Driving",
        "value": "Winter tires or chains are required on most BC highways from 1 October to 30 April. Avalanche-control closures at Rogers Pass last 2 to 8 hours or longer. The Coquihalla can close in severe storms"
      }
    ],
    "seasonalNotes": [
      {
        "icon": "⛴️",
        "title": "Book the Horseshoe Bay Ferry",
        "text": "The Departure Bay to Horseshoe Bay crossing takes about 1 hour 40 minutes (BC Ferries). In summer reserve a vehicle space ahead and arrive early: without a reservation you can be bumped by several sailings. Weather can disrupt sailings."
      },
      {
        "icon": "🌨️",
        "title": "The Coquihalla in Winter",
        "text": "The Coquihalla, Hwy 5 between Hope and Merritt, has the winter tire or chain rule from 1 October to 30 April, and it can close in severe storms. Check DriveBC before you leave, not at Hope."
      },
      {
        "icon": "💣",
        "title": "Avalanche Closures Can Last Hours",
        "text": "Parks Canada counts 135 avalanche paths in 43 km of the Trans-Canada through Glacier National Park. When control work is needed the highway closes for 2 to 8 hours or longer, depending on hazard, weather and traffic. Sections below the paths are marked no stopping."
      },
      {
        "icon": "⛽",
        "title": "Fill Up in Radium",
        "text": "Parks Canada is blunt about it: there are no fuel stations, no food services and no public transport in Kootenay. Radium Hot Springs is the last fuel before Highway 93 South crosses the park, so top off before you go in."
      }
    ],
    "wildlifeSafety": {
      "title": "A Highway Through Wildlife Habitat",
      "text": "From 2003 to 2012, more than 500 large mammals were killed on Highway 93 South in Kootenay, and the real number is likely higher. Parks Canada has been adding fencing and wildlife crossings, but the road still runs through bear, elk, deer and bighorn sheep country.",
      "rules": [
        "Keep to the 90 km/h limit and slow down further at dawn, dusk and night",
        "Never stop on the highway to watch wildlife. Use pull-outs, and stay in your vehicle near bears",
        "Bighorn sheep often stand on the road near Radium, so expect them around the bends",
        "Never feed wildlife; animals that learn to beg on the roadside end up being killed by traffic"
      ]
    },
    "culture": {
      "tag": "Cultural & Historical Context",
      "title": "A Park Traded for a Road",
      "text": "Kootenay lies within the traditional lands of the Ktunaxa and Secwépemc Peoples. At the Paint Pots, Indigenous people have gathered ochre from the iron-rich springs for thousands of years. Along the way Kamloops is Tk’emlúps te Secwépemc land and Revelstoke is the homeland of the Sinixt, within Secwépemc, Syilx and Ktunaxa territories.",
      "nations": [
        "Ktunaxa Nation",
        "Secwépemc (Shuswap) Nation",
        "Sinixt and Syilx Peoples"
      ],
      "authenticStop": {
        "name": "The Paint Pots",
        "text": "Three cold, iron-rich mineral springs that stain the earth red and yellow. A short walk from the highway, and the ochre beds are a place of deep significance, so stay on the boardwalk and take nothing."
      },
      "note": "The road is the reason the park exists, and still its biggest pressure."
    },
    "stops": [
      {
        "name": "Nanaimo",
        "km": 0,
        "icon": "🚗",
        "text": "Starting point. The island’s central hub and the Departure Bay ferry terminal for Horseshoe Bay."
      },
      {
        "name": "Departure Bay ferry terminal",
        "km": 3,
        "icon": "⛴️",
        "text": "The Nanaimo ferry terminal for Horseshoe Bay."
      },
      {
        "name": "Horseshoe Bay ferry terminal",
        "km": 160,
        "icon": "⛴️",
        "text": "The mainland ferry terminal for Nanaimo. Arrive early, with a reservation if you can get one."
      },
      {
        "name": "Vancouver",
        "km": 180,
        "image": "/Cities/Vancouver/Stanley Park.jpg",
        "icon": "🌆",
        "text": "The big-city end of the route, with every service you could want before the mountains."
      },
      {
        "name": "Hope",
        "km": 334,
        "icon": "⛰️",
        "text": "Where the Fraser Valley ends and the Coquihalla begins. Fuel and a break before the mountain highway."
      },
      {
        "name": "Merritt",
        "km": 455,
        "icon": "🚗",
        "text": "The far end of the Coquihalla, with services before the run to Kamloops."
      },
      {
        "name": "Kamloops",
        "km": 543,
        "icon": "🏨",
        "text": "The natural overnight on the long routes, with the most hotels between the coast and the Rockies."
      },
      {
        "name": "Salmon Arm",
        "km": 654,
        "image": "/route-stops/salmon-arm.jpg",
        "icon": "🌊",
        "text": "A quick waterfront stop on Shuswap Lake before the highway climbs into the mountains."
      },
      {
        "name": "Revelstoke",
        "km": 757,
        "image": "/route-stops/revelstoke.jpg",
        "icon": "⛽",
        "text": "The last full-service town before Glacier. Top off here, and give the Meadows in the Sky Parkway a few hours if it is open."
      },
      {
        "name": "Rogers Pass",
        "km": 825,
        "image": "/bc/parks/Glacier National Park.png",
        "icon": "🏔️",
        "text": "The summit, and the heart of Canada’s avalanche-control program. Check closures before you leave Revelstoke, and stop only at marked viewpoints."
      },
      {
        "name": "Golden",
        "km": 906,
        "icon": "⛽",
        "text": "A full-service town on the other side of the pass, and the usual overnight stop."
      },
      {
        "name": "Radium Hot Springs",
        "km": 1011,
        "image": "/bc/parks/kootenay.jpg",
        "icon": "♨️",
        "text": "The west gate of Kootenay National Park and the last fuel before Highway 93 South crosses the park."
      }
    ]
  },
  "whistler-revelstoke-glacier": {
    "slug": "whistler-revelstoke-glacier",
    "name": "Whistler to Mount Revelstoke & Glacier",
    "region": "British Columbia · Interior Mountains",
    "tag": "Trans-Canada Highway · Two National Parks",
    "accentLevel": "danger",
    "backLabel": "Back to British Columbia",
    "backHref": "/province/bc",
    "heroImage": "/bc/parks/mount-revelstoke.jpg",
    "explorer": WHISTLER_REVELSTOKE_GLACIER_EXPLORER,
    "description": "584 km from Whistler to Rogers Pass, about 8h49 without stops. It ends at Rogers Pass in Glacier National Park, after Revelstoke and Mount Revelstoke National Park.",
    "badges": [
      "584 KM",
      "~8H49 DRIVE",
      "ROGERS PASS",
      "NATIONAL PARK"
    ],
    "headlineStats": [
      {
        "value": "584",
        "unit": "km",
        "label": "Whistler to Rogers Pass"
      },
      {
        "value": "~8h49",
        "unit": "",
        "label": "Non-Stop Drive Time"
      },
      {
        "value": "135",
        "unit": "",
        "label": "Avalanche Paths in 43 km at Rogers Pass"
      }
    ],
    "passport": [
      {
        "icon": "distance",
        "label": "Distance",
        "value": "584 km, Whistler to Rogers Pass via Pemberton, Cache Creek, Kamloops, Salmon Arm, Revelstoke"
      },
      {
        "icon": "time",
        "label": "Drive Time",
        "value": "~8h49 non-stop · a two-day trip"
      },
      {
        "icon": "fuel",
        "label": "Fuel",
        "value": "Services in Whistler, Pemberton, Cache Creek, Kamloops, Salmon Arm, Revelstoke. Fill up in Revelstoke before the climb into Glacier National Park: we found no station mapped between Revelstoke and Rogers Pass."
      },
      {
        "icon": "cell",
        "label": "Cell Service",
        "value": "Reliable in the towns, patchy through the pass"
      },
      {
        "icon": "road",
        "label": "Road Type",
        "value": "Hwy 99 and Hwy 97C · Hwy 1 · paved. A Parks Canada pass is needed to stop in the parks"
      },
      {
        "icon": "winter",
        "label": "Winter Driving",
        "value": "Winter tires or chains are required on most BC highways from 1 October to 30 April. Avalanche-control closures at Rogers Pass last 2 to 8 hours or longer"
      }
    ],
    "seasonalNotes": [
      {
        "icon": "💣",
        "title": "Avalanche Closures Can Last Hours",
        "text": "Parks Canada counts 135 avalanche paths in 43 km of the Trans-Canada through Glacier National Park. When control work is needed the highway closes for 2 to 8 hours or longer, depending on hazard, weather and traffic. Sections below the paths are marked no stopping."
      },
      {
        "icon": "🏔️",
        "title": "The Meadows Road Opens Late",
        "text": "The lower Meadows in the Sky Parkway in Mount Revelstoke National Park opens from late May. The summit area is usually snow-free from about mid-July to mid-October. Vehicles longer than 7.9 m and anything towing are not allowed on the road."
      },
      {
        "icon": "🛏️",
        "title": "A Long Day or Two Short Ones",
        "text": "It is 584 km, about 8.8 hours without stops, and the hardest driving is at the far end. Kamloops, Salmon Arm and Revelstoke are the natural places to split it. Ferries and waits add to the clock."
      }
    ],
    "wildlifeSafety": {
      "title": "Bears Beside the Highway, No Stopping on the Slopes",
      "text": "Both parks are bear country, with black bears and grizzlies. In Glacier the bigger danger for most drivers is stopping in the wrong place: Parks Canada marks sections of Hwy 1 below avalanche paths as no stopping.",
      "rules": [
        "Stay at least 100 m from bears and 30 m from other large wildlife",
        "Never stop on Hwy 1 below an avalanche path, and obey the no-stopping signs",
        "Pull into a marked viewpoint rather than stopping in the lane for wildlife",
        "In winter park overnight only in the designated areas: Rogers Pass Centre, Illecillewaet Valley, Beaver and Bostock"
      ]
    },
    "culture": {
      "tag": "Cultural & Historical Context",
      "title": "The Road the Railway Built",
      "text": "Highway 1 follows the line of the Canadian Pacific Railway, and at Craigellachie, west of Revelstoke, the last spike was driven on November 7, 1885. Kamloops is Tk’emlúps te Secwépemc land, and Revelstoke is the homeland of the Sinixt and within Secwépemc, Syilx and Ktunaxa territories.",
      "nations": [
        "Secwépemc Nation, including Tk’emlúps te Secwépemc",
        "Sinixt and Syilx Peoples",
        "Ktunaxa Nation"
      ],
      "authenticStop": {
        "name": "The Last Spike, Craigellachie",
        "text": "A short stop beside Highway 1 where the transcontinental railway was completed. It is a story of nation-building, and of the Indigenous lands the railway was laid across."
      },
      "note": "Most of the BC land on this drive was never ceded by treaty. The railway, and later the highway, were built across it anyway."
    },
    "stops": [
      {
        "name": "Whistler",
        "km": 0,
        "icon": "🎿",
        "text": "Starting point. Starting point in the Coast Mountains, at the top of the Sea to Sky Highway."
      },
      {
        "name": "Pemberton",
        "km": 33,
        "icon": "🥔",
        "text": "The valley town north of Whistler, where the road turns inland toward Kamloops."
      },
      {
        "name": "Cache Creek",
        "km": 218,
        "icon": "⛽",
        "text": "Where the road from the coast meets the Trans-Canada, with fuel and a break before Kamloops."
      },
      {
        "name": "Kamloops",
        "km": 302,
        "icon": "🏨",
        "text": "The natural overnight on the long routes, with the most hotels between the coast and the Rockies."
      },
      {
        "name": "Salmon Arm",
        "km": 413,
        "image": "/route-stops/salmon-arm.jpg",
        "icon": "🌊",
        "text": "A quick waterfront stop on Shuswap Lake before the highway climbs into the mountains."
      },
      {
        "name": "Revelstoke",
        "km": 516,
        "image": "/route-stops/revelstoke.jpg",
        "icon": "⛽",
        "text": "The last full-service town before Glacier. Top off here, and give the Meadows in the Sky Parkway a few hours if it is open."
      },
      {
        "name": "Rogers Pass",
        "km": 584,
        "image": "/bc/parks/mount-revelstoke.jpg",
        "icon": "🏔️",
        "text": "The summit, and the heart of Canada’s avalanche-control program. Check closures before you leave Revelstoke, and stop only at marked viewpoints."
      }
    ]
  },
  "victoria-revelstoke-glacier": {
    "slug": "victoria-revelstoke-glacier",
    "name": "Victoria to Mount Revelstoke & Glacier",
    "region": "British Columbia · Interior Mountains",
    "tag": "Trans-Canada Highway · Two National Parks",
    "accentLevel": "danger",
    "backLabel": "Back to British Columbia",
    "backHref": "/province/bc",
    "heroImage": "/bc/parks/mount-revelstoke.jpg",
    "explorer": VICTORIA_REVELSTOKE_GLACIER_EXPLORER,
    "description": "761 km from Victoria to Rogers Pass, about 11h29 without stops. The route includes a BC Ferries crossing (1 h 34 min), and the distance and time include it. It ends at Rogers Pass in Glacier National Park, after Revelstoke and Mount Revelstoke National Park.",
    "badges": [
      "761 KM",
      "~11H29 DRIVE",
      "FERRY REQUIRED",
      "ROGERS PASS"
    ],
    "headlineStats": [
      {
        "value": "761",
        "unit": "km",
        "label": "Victoria to Rogers Pass"
      },
      {
        "value": "~11h29",
        "unit": "",
        "label": "Non-Stop Drive Time"
      },
      {
        "value": "1h34",
        "unit": "",
        "label": "BC Ferries Crossing"
      }
    ],
    "passport": [
      {
        "icon": "distance",
        "label": "Distance",
        "value": "761 km, Victoria to Rogers Pass via Vancouver, Hope, Merritt, Kamloops, Salmon Arm, Revelstoke (ferry crossing included)"
      },
      {
        "icon": "time",
        "label": "Drive Time",
        "value": "~11h29 non-stop, ferry crossing included but not waiting time · a two-day trip"
      },
      {
        "icon": "ferry",
        "label": "Ferry Reservations",
        "value": "Strongly recommended in summer. A vehicle without a reservation can be bumped by several sailings"
      },
      {
        "icon": "fuel",
        "label": "Fuel",
        "value": "Services in Victoria, Vancouver, Hope, Merritt, Kamloops, Salmon Arm, Revelstoke. Fill up in Revelstoke before the climb into Glacier National Park: we found no station mapped between Revelstoke and Rogers Pass."
      },
      {
        "icon": "cell",
        "label": "Cell Service",
        "value": "Reliable in the towns, patchy through the pass"
      },
      {
        "icon": "road",
        "label": "Road Type",
        "value": "Hwy 5 · Hwy 1 · paved. A Parks Canada pass is needed to stop in the parks"
      },
      {
        "icon": "winter",
        "label": "Winter Driving",
        "value": "Winter tires or chains are required on most BC highways from 1 October to 30 April. Avalanche-control closures at Rogers Pass last 2 to 8 hours or longer. The Coquihalla can close in severe storms"
      }
    ],
    "seasonalNotes": [
      {
        "icon": "⛴️",
        "title": "Book the Tsawwassen Ferry",
        "text": "The Swartz Bay to Tsawwassen crossing takes about 1 hour 34 minutes (BC Ferries). In summer reserve a vehicle space ahead and arrive early: without a reservation you can be bumped by several sailings. Weather can disrupt sailings."
      },
      {
        "icon": "🌨️",
        "title": "The Coquihalla in Winter",
        "text": "The Coquihalla, Hwy 5 between Hope and Merritt, has the winter tire or chain rule from 1 October to 30 April, and it can close in severe storms. Check DriveBC before you leave, not at Hope."
      },
      {
        "icon": "💣",
        "title": "Avalanche Closures Can Last Hours",
        "text": "Parks Canada counts 135 avalanche paths in 43 km of the Trans-Canada through Glacier National Park. When control work is needed the highway closes for 2 to 8 hours or longer, depending on hazard, weather and traffic. Sections below the paths are marked no stopping."
      },
      {
        "icon": "🏔️",
        "title": "The Meadows Road Opens Late",
        "text": "The lower Meadows in the Sky Parkway in Mount Revelstoke National Park opens from late May. The summit area is usually snow-free from about mid-July to mid-October. Vehicles longer than 7.9 m and anything towing are not allowed on the road."
      }
    ],
    "wildlifeSafety": {
      "title": "Bears Beside the Highway, No Stopping on the Slopes",
      "text": "Both parks are bear country, with black bears and grizzlies. In Glacier the bigger danger for most drivers is stopping in the wrong place: Parks Canada marks sections of Hwy 1 below avalanche paths as no stopping.",
      "rules": [
        "Stay at least 100 m from bears and 30 m from other large wildlife",
        "Never stop on Hwy 1 below an avalanche path, and obey the no-stopping signs",
        "Pull into a marked viewpoint rather than stopping in the lane for wildlife",
        "In winter park overnight only in the designated areas: Rogers Pass Centre, Illecillewaet Valley, Beaver and Bostock"
      ]
    },
    "culture": {
      "tag": "Cultural & Historical Context",
      "title": "The Road the Railway Built",
      "text": "Highway 1 follows the line of the Canadian Pacific Railway, and at Craigellachie, west of Revelstoke, the last spike was driven on November 7, 1885. Kamloops is Tk’emlúps te Secwépemc land, and Revelstoke is the homeland of the Sinixt and within Secwépemc, Syilx and Ktunaxa territories.",
      "nations": [
        "Secwépemc Nation, including Tk’emlúps te Secwépemc",
        "Sinixt and Syilx Peoples",
        "Ktunaxa Nation"
      ],
      "authenticStop": {
        "name": "The Last Spike, Craigellachie",
        "text": "A short stop beside Highway 1 where the transcontinental railway was completed. It is a story of nation-building, and of the Indigenous lands the railway was laid across."
      },
      "note": "Most of the BC land on this drive was never ceded by treaty. The railway, and later the highway, were built across it anyway."
    },
    "stops": [
      {
        "name": "Victoria",
        "km": 0,
        "icon": "🏛️",
        "text": "Starting point. Starting point at the south end of Vancouver Island."
      },
      {
        "name": "Swartz Bay ferry terminal",
        "km": 32,
        "icon": "⛴️",
        "text": "The ferry terminal north of Victoria, with sailings to the Southern Gulf Islands and Tsawwassen."
      },
      {
        "name": "Tsawwassen ferry terminal",
        "km": 79,
        "icon": "⛴️",
        "text": "The mainland ferry terminal for Swartz Bay and the Southern Gulf Islands."
      },
      {
        "name": "Vancouver",
        "km": 117,
        "image": "/Cities/Vancouver/Stanley Park.jpg",
        "icon": "🌆",
        "text": "The big-city end of the route, with every service you could want before the mountains."
      },
      {
        "name": "Hope",
        "km": 270,
        "icon": "⛰️",
        "text": "Where the Fraser Valley ends and the Coquihalla begins. Fuel and a break before the mountain highway."
      },
      {
        "name": "Merritt",
        "km": 392,
        "icon": "🚗",
        "text": "The far end of the Coquihalla, with services before the run to Kamloops."
      },
      {
        "name": "Kamloops",
        "km": 480,
        "icon": "🏨",
        "text": "The natural overnight on the long routes, with the most hotels between the coast and the Rockies."
      },
      {
        "name": "Salmon Arm",
        "km": 590,
        "image": "/route-stops/salmon-arm.jpg",
        "icon": "🌊",
        "text": "A quick waterfront stop on Shuswap Lake before the highway climbs into the mountains."
      },
      {
        "name": "Revelstoke",
        "km": 693,
        "image": "/route-stops/revelstoke.jpg",
        "icon": "⛽",
        "text": "The last full-service town before Glacier. Top off here, and give the Meadows in the Sky Parkway a few hours if it is open."
      },
      {
        "name": "Rogers Pass",
        "km": 761,
        "image": "/bc/parks/mount-revelstoke.jpg",
        "icon": "🏔️",
        "text": "The summit, and the heart of Canada’s avalanche-control program. Check closures before you leave Revelstoke, and stop only at marked viewpoints."
      }
    ]
  },
  "nanaimo-revelstoke-glacier": {
    "slug": "nanaimo-revelstoke-glacier",
    "name": "Nanaimo to Mount Revelstoke & Glacier",
    "region": "British Columbia · Interior Mountains",
    "tag": "Trans-Canada Highway · Two National Parks",
    "accentLevel": "danger",
    "backLabel": "Back to British Columbia",
    "backHref": "/province/bc",
    "heroImage": "/bc/parks/mount-revelstoke.jpg",
    "explorer": NANAIMO_REVELSTOKE_GLACIER_EXPLORER,
    "description": "825 km from Nanaimo to Rogers Pass, about 13h06 without stops. The route includes a BC Ferries crossing (1 h 40 min), and the distance and time include it. It ends at Rogers Pass in Glacier National Park, after Revelstoke and Mount Revelstoke National Park.",
    "badges": [
      "825 KM",
      "~13H06 DRIVE",
      "FERRY REQUIRED",
      "ROGERS PASS"
    ],
    "headlineStats": [
      {
        "value": "825",
        "unit": "km",
        "label": "Nanaimo to Rogers Pass"
      },
      {
        "value": "~13h06",
        "unit": "",
        "label": "Non-Stop Drive Time"
      },
      {
        "value": "1h40",
        "unit": "",
        "label": "BC Ferries Crossing"
      }
    ],
    "passport": [
      {
        "icon": "distance",
        "label": "Distance",
        "value": "825 km, Nanaimo to Rogers Pass via Vancouver, Hope, Merritt, Kamloops, Salmon Arm, Revelstoke (ferry crossing included)"
      },
      {
        "icon": "time",
        "label": "Drive Time",
        "value": "~13h06 non-stop, ferry crossing included but not waiting time · a two-day trip"
      },
      {
        "icon": "ferry",
        "label": "Ferry Reservations",
        "value": "Strongly recommended in summer. A vehicle without a reservation can be bumped by several sailings"
      },
      {
        "icon": "fuel",
        "label": "Fuel",
        "value": "Services in Nanaimo, Vancouver, Hope, Merritt, Kamloops, Salmon Arm, Revelstoke. Fill up in Revelstoke before the climb into Glacier National Park: we found no station mapped between Revelstoke and Rogers Pass."
      },
      {
        "icon": "cell",
        "label": "Cell Service",
        "value": "Reliable in the towns, patchy through the pass"
      },
      {
        "icon": "road",
        "label": "Road Type",
        "value": "Hwy 5 · Hwy 1 · paved. A Parks Canada pass is needed to stop in the parks"
      },
      {
        "icon": "winter",
        "label": "Winter Driving",
        "value": "Winter tires or chains are required on most BC highways from 1 October to 30 April. Avalanche-control closures at Rogers Pass last 2 to 8 hours or longer. The Coquihalla can close in severe storms"
      }
    ],
    "seasonalNotes": [
      {
        "icon": "⛴️",
        "title": "Book the Horseshoe Bay Ferry",
        "text": "The Departure Bay to Horseshoe Bay crossing takes about 1 hour 40 minutes (BC Ferries). In summer reserve a vehicle space ahead and arrive early: without a reservation you can be bumped by several sailings. Weather can disrupt sailings."
      },
      {
        "icon": "🌨️",
        "title": "The Coquihalla in Winter",
        "text": "The Coquihalla, Hwy 5 between Hope and Merritt, has the winter tire or chain rule from 1 October to 30 April, and it can close in severe storms. Check DriveBC before you leave, not at Hope."
      },
      {
        "icon": "💣",
        "title": "Avalanche Closures Can Last Hours",
        "text": "Parks Canada counts 135 avalanche paths in 43 km of the Trans-Canada through Glacier National Park. When control work is needed the highway closes for 2 to 8 hours or longer, depending on hazard, weather and traffic. Sections below the paths are marked no stopping."
      },
      {
        "icon": "🏔️",
        "title": "The Meadows Road Opens Late",
        "text": "The lower Meadows in the Sky Parkway in Mount Revelstoke National Park opens from late May. The summit area is usually snow-free from about mid-July to mid-October. Vehicles longer than 7.9 m and anything towing are not allowed on the road."
      }
    ],
    "wildlifeSafety": {
      "title": "Bears Beside the Highway, No Stopping on the Slopes",
      "text": "Both parks are bear country, with black bears and grizzlies. In Glacier the bigger danger for most drivers is stopping in the wrong place: Parks Canada marks sections of Hwy 1 below avalanche paths as no stopping.",
      "rules": [
        "Stay at least 100 m from bears and 30 m from other large wildlife",
        "Never stop on Hwy 1 below an avalanche path, and obey the no-stopping signs",
        "Pull into a marked viewpoint rather than stopping in the lane for wildlife",
        "In winter park overnight only in the designated areas: Rogers Pass Centre, Illecillewaet Valley, Beaver and Bostock"
      ]
    },
    "culture": {
      "tag": "Cultural & Historical Context",
      "title": "The Road the Railway Built",
      "text": "Highway 1 follows the line of the Canadian Pacific Railway, and at Craigellachie, west of Revelstoke, the last spike was driven on November 7, 1885. Kamloops is Tk’emlúps te Secwépemc land, and Revelstoke is the homeland of the Sinixt and within Secwépemc, Syilx and Ktunaxa territories.",
      "nations": [
        "Secwépemc Nation, including Tk’emlúps te Secwépemc",
        "Sinixt and Syilx Peoples",
        "Ktunaxa Nation"
      ],
      "authenticStop": {
        "name": "The Last Spike, Craigellachie",
        "text": "A short stop beside Highway 1 where the transcontinental railway was completed. It is a story of nation-building, and of the Indigenous lands the railway was laid across."
      },
      "note": "Most of the BC land on this drive was never ceded by treaty. The railway, and later the highway, were built across it anyway."
    },
    "stops": [
      {
        "name": "Nanaimo",
        "km": 0,
        "icon": "🚗",
        "text": "Starting point. The island’s central hub and the Departure Bay ferry terminal for Horseshoe Bay."
      },
      {
        "name": "Departure Bay ferry terminal",
        "km": 3,
        "icon": "⛴️",
        "text": "The Nanaimo ferry terminal for Horseshoe Bay."
      },
      {
        "name": "Horseshoe Bay ferry terminal",
        "km": 160,
        "icon": "⛴️",
        "text": "The mainland ferry terminal for Nanaimo. Arrive early, with a reservation if you can get one."
      },
      {
        "name": "Vancouver",
        "km": 180,
        "image": "/Cities/Vancouver/Stanley Park.jpg",
        "icon": "🌆",
        "text": "The big-city end of the route, with every service you could want before the mountains."
      },
      {
        "name": "Hope",
        "km": 334,
        "icon": "⛰️",
        "text": "Where the Fraser Valley ends and the Coquihalla begins. Fuel and a break before the mountain highway."
      },
      {
        "name": "Merritt",
        "km": 455,
        "icon": "🚗",
        "text": "The far end of the Coquihalla, with services before the run to Kamloops."
      },
      {
        "name": "Kamloops",
        "km": 543,
        "icon": "🏨",
        "text": "The natural overnight on the long routes, with the most hotels between the coast and the Rockies."
      },
      {
        "name": "Salmon Arm",
        "km": 654,
        "image": "/route-stops/salmon-arm.jpg",
        "icon": "🌊",
        "text": "A quick waterfront stop on Shuswap Lake before the highway climbs into the mountains."
      },
      {
        "name": "Revelstoke",
        "km": 757,
        "image": "/route-stops/revelstoke.jpg",
        "icon": "⛽",
        "text": "The last full-service town before Glacier. Top off here, and give the Meadows in the Sky Parkway a few hours if it is open."
      },
      {
        "name": "Rogers Pass",
        "km": 825,
        "image": "/bc/parks/mount-revelstoke.jpg",
        "icon": "🏔️",
        "text": "The summit, and the heart of Canada’s avalanche-control program. Check closures before you leave Revelstoke, and stop only at marked viewpoints."
      }
    ]
  },
  "victoria-gulf-islands": {
    "slug": "victoria-gulf-islands",
    "name": "Victoria to the Gulf Islands",
    "region": "British Columbia · Pacific Coast",
    "tag": "BC Ferries · Southern Gulf Islands",
    "accentLevel": "blue",
    "backLabel": "Back to British Columbia",
    "backHref": "/province/bc",
    "heroImage": "/bc/parks/gulf-islands.png",
    "explorer": VICTORIA_GULF_ISLANDS_EXPLORER,
    "description": "32 km from Victoria to Swartz Bay ferry terminal, about 0h35 without stops. It ends at the ferry terminal, where BC Ferries serves Pender, Saturna and Mayne; once there, park lands are reached by car or bike.",
    "badges": [
      "32 KM",
      "~0H35 DRIVE",
      "PARK BY CAR OR BIKE",
      "NATIONAL PARK"
    ],
    "headlineStats": [
      {
        "value": "32",
        "unit": "km",
        "label": "Victoria to Swartz Bay ferry terminal"
      },
      {
        "value": "~0h35",
        "unit": "",
        "label": "Non-Stop Drive Time"
      },
      {
        "value": "32",
        "unit": "km",
        "label": "Longest Leg: Victoria to Swartz Bay ferry terminal"
      }
    ],
    "passport": [
      {
        "icon": "distance",
        "label": "Distance",
        "value": "32 km, Victoria to Swartz Bay ferry terminal via the direct road"
      },
      {
        "icon": "time",
        "label": "Drive Time",
        "value": "~0h35 non-stop"
      },
      {
        "icon": "fuel",
        "label": "Fuel",
        "value": "Services in Victoria."
      },
      {
        "icon": "cell",
        "label": "Cell Service",
        "value": "Reliable in the towns, approximate between them and weak mid-crossing on the ferry"
      },
      {
        "icon": "road",
        "label": "Road Type",
        "value": "Hwy 1 · paved"
      },
      {
        "icon": "winter",
        "label": "Winter Driving",
        "value": "Winter tires or chains are required on most BC highways from 1 October to 30 April"
      }
    ],
    "seasonalNotes": [
      {
        "icon": "🏝️",
        "title": "The Park Is Reached by Car or Bike",
        "text": "BC Ferries serves Pender, Saturna and Mayne. Once you land, Parks Canada says you can reach the park lands only by car or bike. Sidney Island has a seasonal foot-passenger ferry from Sidney, and the park has no visitor centre, so plan from the Parks Canada website."
      },
      {
        "icon": "⛴️",
        "title": "Inter-Island Sailings Are Sparse",
        "text": "If you plan to hop between Salt Spring, Galiano, Mayne, Pender and Saturna in one trip, check schedules carefully. Some inter-island connections run only a couple of times a day."
      },
      {
        "icon": "🛞",
        "title": "Winter Tire Rules Cover Most BC Highways",
        "text": "Winter tires or chains are required on most BC highways from 1 October to 30 April, and on some highways outside mountain passes the rule ends on 31 March. The Sea to Sky Highway and the Malahat are named in the rules. Check the province’s designated-routes map before you go."
      }
    ],
    "wildlifeSafety": {
      "title": "The Real Risk Here Is the Ferry Schedule",
      "text": "This is not bear country the way the Rockies are, but missing your sailing with no reservation can mean hours of waiting at the terminal. Plan around the schedule, not against it.",
      "rules": [
        "Check the current BC Ferries schedule before you leave. Gulf Islands routes change seasonally",
        "Resident orca pods pass near the islands May–September, so scan the water from the deck but never approach by boat closer than regulations allow",
        "Deer are common and largely unafraid of cars on island roads, so slow down at dawn and dusk",
        "Island roads are narrow with minimal shoulder, and cyclists are common in summer"
      ]
    },
    "culture": {
      "tag": "Cultural & Historical Context",
      "title": "Coast Salish Territory, Long Before the Ferries",
      "text": "The Southern Gulf Islands sit within the traditional territories of multiple Coast Salish peoples, including the W̱SÁNEĆ (Saanich) Nations and Hulʼqumiʼnum-speaking nations such as Cowichan Tribes and Penelakut Tribe, who have documented village, fishing and harvesting sites across these islands going back thousands of years.",
      "nations": [
        "W̱SÁNEĆ (Saanich) Nations",
        "Cowichan Tribes",
        "Penelakut Tribe"
      ],
      "note": "We do not have a single, verified Indigenous-owned cultural centre to point you to, so we are not naming one."
    },
    "stops": [
      {
        "name": "Victoria",
        "km": 0,
        "icon": "🏛️",
        "text": "Starting point. Starting point at the south end of Vancouver Island."
      },
      {
        "name": "Swartz Bay ferry terminal",
        "km": 32,
        "icon": "⛴️",
        "text": "The ferry terminal for the Southern Gulf Islands. BC Ferries serves Pender, Saturna and Mayne from here."
      }
    ]
  },
  "nanaimo-gulf-islands": {
    "slug": "nanaimo-gulf-islands",
    "name": "Nanaimo to the Gulf Islands",
    "region": "British Columbia · Pacific Coast",
    "tag": "BC Ferries · Southern Gulf Islands",
    "accentLevel": "blue",
    "backLabel": "Back to British Columbia",
    "backHref": "/province/bc",
    "heroImage": "/bc/parks/gulf-islands.png",
    "explorer": NANAIMO_GULF_ISLANDS_EXPLORER,
    "description": "133 km from Nanaimo to Swartz Bay ferry terminal, about 2h10 without stops. It ends at the ferry terminal, where BC Ferries serves Pender, Saturna and Mayne; once there, park lands are reached by car or bike.",
    "badges": [
      "133 KM",
      "~2H10 DRIVE",
      "PARK BY CAR OR BIKE",
      "NATIONAL PARK"
    ],
    "headlineStats": [
      {
        "value": "133",
        "unit": "km",
        "label": "Nanaimo to Swartz Bay ferry terminal"
      },
      {
        "value": "~2h10",
        "unit": "",
        "label": "Non-Stop Drive Time"
      },
      {
        "value": "133",
        "unit": "km",
        "label": "Longest Leg: Nanaimo to Swartz Bay ferry terminal"
      }
    ],
    "passport": [
      {
        "icon": "distance",
        "label": "Distance",
        "value": "133 km, Nanaimo to Swartz Bay ferry terminal via the direct road"
      },
      {
        "icon": "time",
        "label": "Drive Time",
        "value": "~2h10 non-stop"
      },
      {
        "icon": "fuel",
        "label": "Fuel",
        "value": "Services in Nanaimo."
      },
      {
        "icon": "cell",
        "label": "Cell Service",
        "value": "Reliable in the towns, approximate between them and weak mid-crossing on the ferry"
      },
      {
        "icon": "road",
        "label": "Road Type",
        "value": "Hwy 1 · paved"
      },
      {
        "icon": "winter",
        "label": "Winter Driving",
        "value": "Winter tires or chains are required on most BC highways from 1 October to 30 April"
      }
    ],
    "seasonalNotes": [
      {
        "icon": "🏝️",
        "title": "The Park Is Reached by Car or Bike",
        "text": "BC Ferries serves Pender, Saturna and Mayne. Once you land, Parks Canada says you can reach the park lands only by car or bike. Sidney Island has a seasonal foot-passenger ferry from Sidney, and the park has no visitor centre, so plan from the Parks Canada website."
      },
      {
        "icon": "⛴️",
        "title": "Inter-Island Sailings Are Sparse",
        "text": "If you plan to hop between Salt Spring, Galiano, Mayne, Pender and Saturna in one trip, check schedules carefully. Some inter-island connections run only a couple of times a day."
      },
      {
        "icon": "🛞",
        "title": "Winter Tire Rules Cover Most BC Highways",
        "text": "Winter tires or chains are required on most BC highways from 1 October to 30 April, and on some highways outside mountain passes the rule ends on 31 March. The Sea to Sky Highway and the Malahat are named in the rules. Check the province’s designated-routes map before you go."
      }
    ],
    "wildlifeSafety": {
      "title": "The Real Risk Here Is the Ferry Schedule",
      "text": "This is not bear country the way the Rockies are, but missing your sailing with no reservation can mean hours of waiting at the terminal. Plan around the schedule, not against it.",
      "rules": [
        "Check the current BC Ferries schedule before you leave. Gulf Islands routes change seasonally",
        "Resident orca pods pass near the islands May–September, so scan the water from the deck but never approach by boat closer than regulations allow",
        "Deer are common and largely unafraid of cars on island roads, so slow down at dawn and dusk",
        "Island roads are narrow with minimal shoulder, and cyclists are common in summer"
      ]
    },
    "culture": {
      "tag": "Cultural & Historical Context",
      "title": "Coast Salish Territory, Long Before the Ferries",
      "text": "The Southern Gulf Islands sit within the traditional territories of multiple Coast Salish peoples, including the W̱SÁNEĆ (Saanich) Nations and Hulʼqumiʼnum-speaking nations such as Cowichan Tribes and Penelakut Tribe, who have documented village, fishing and harvesting sites across these islands going back thousands of years.",
      "nations": [
        "W̱SÁNEĆ (Saanich) Nations",
        "Cowichan Tribes",
        "Penelakut Tribe"
      ],
      "note": "We do not have a single, verified Indigenous-owned cultural centre to point you to, so we are not naming one."
    },
    "stops": [
      {
        "name": "Nanaimo",
        "km": 0,
        "icon": "🚗",
        "text": "Starting point. The island’s central hub and the Departure Bay ferry terminal for Horseshoe Bay."
      },
      {
        "name": "Swartz Bay ferry terminal",
        "km": 133,
        "icon": "⛴️",
        "text": "The ferry terminal for the Southern Gulf Islands. BC Ferries serves Pender, Saturna and Mayne from here."
      }
    ]
  },
  "whistler-gulf-islands": {
    "slug": "whistler-gulf-islands",
    "name": "Whistler to the Gulf Islands",
    "region": "British Columbia · Pacific Coast",
    "tag": "BC Ferries · Southern Gulf Islands",
    "accentLevel": "blue",
    "backLabel": "Back to British Columbia",
    "backHref": "/province/bc",
    "heroImage": "/bc/parks/gulf-islands.png",
    "explorer": WHISTLER_GULF_ISLANDS_EXPLORER,
    "description": "159 km from Whistler to Tsawwassen ferry terminal, about 2h46 without stops. It ends at the ferry terminal, where BC Ferries serves Pender, Saturna and Mayne; once there, park lands are reached by car or bike.",
    "badges": [
      "159 KM",
      "~2H46 DRIVE",
      "SEA TO SKY",
      "PARK BY CAR OR BIKE"
    ],
    "headlineStats": [
      {
        "value": "159",
        "unit": "km",
        "label": "Whistler to Tsawwassen ferry terminal"
      },
      {
        "value": "~2h46",
        "unit": "",
        "label": "Non-Stop Drive Time"
      },
      {
        "value": "64",
        "unit": "km",
        "label": "Longest Leg: Squamish to Vancouver"
      }
    ],
    "passport": [
      {
        "icon": "distance",
        "label": "Distance",
        "value": "159 km, Whistler to Tsawwassen ferry terminal via Squamish, Vancouver"
      },
      {
        "icon": "time",
        "label": "Drive Time",
        "value": "~2h46 non-stop"
      },
      {
        "icon": "fuel",
        "label": "Fuel",
        "value": "Services in Whistler, Squamish, Vancouver."
      },
      {
        "icon": "cell",
        "label": "Cell Service",
        "value": "Reliable in the towns, approximate between them and weak mid-crossing on the ferry"
      },
      {
        "icon": "road",
        "label": "Road Type",
        "value": "Hwy 99 · paved"
      },
      {
        "icon": "winter",
        "label": "Winter Driving",
        "value": "Winter tires or chains are required on most BC highways from 1 October to 30 April"
      }
    ],
    "seasonalNotes": [
      {
        "icon": "🏔️",
        "title": "Sea to Sky Winter Rules",
        "text": "Winter traction is required by law on Highway 99 north of Horseshoe Bay. The road is a winding mountain highway between Squamish and Whistler, and a closure can hold up everyone on it."
      },
      {
        "icon": "🏝️",
        "title": "The Park Is Reached by Car or Bike",
        "text": "BC Ferries serves Pender, Saturna and Mayne. Once you land, Parks Canada says you can reach the park lands only by car or bike. Sidney Island has a seasonal foot-passenger ferry from Sidney, and the park has no visitor centre, so plan from the Parks Canada website."
      },
      {
        "icon": "⛴️",
        "title": "Inter-Island Sailings Are Sparse",
        "text": "If you plan to hop between Salt Spring, Galiano, Mayne, Pender and Saturna in one trip, check schedules carefully. Some inter-island connections run only a couple of times a day."
      }
    ],
    "wildlifeSafety": {
      "title": "The Real Risk Here Is the Ferry Schedule",
      "text": "This is not bear country the way the Rockies are, but missing your sailing with no reservation can mean hours of waiting at the terminal. Plan around the schedule, not against it.",
      "rules": [
        "Check the current BC Ferries schedule before you leave. Gulf Islands routes change seasonally",
        "Resident orca pods pass near the islands May–September, so scan the water from the deck but never approach by boat closer than regulations allow",
        "Deer are common and largely unafraid of cars on island roads, so slow down at dawn and dusk",
        "Island roads are narrow with minimal shoulder, and cyclists are common in summer"
      ]
    },
    "culture": {
      "tag": "Cultural & Historical Context",
      "title": "Coast Salish Territory, Long Before the Ferries",
      "text": "The Southern Gulf Islands sit within the traditional territories of multiple Coast Salish peoples, including the W̱SÁNEĆ (Saanich) Nations and Hulʼqumiʼnum-speaking nations such as Cowichan Tribes and Penelakut Tribe, who have documented village, fishing and harvesting sites across these islands going back thousands of years.",
      "nations": [
        "W̱SÁNEĆ (Saanich) Nations",
        "Cowichan Tribes",
        "Penelakut Tribe"
      ],
      "note": "We do not have a single, verified Indigenous-owned cultural centre to point you to, so we are not naming one."
    },
    "stops": [
      {
        "name": "Whistler",
        "km": 0,
        "icon": "🎿",
        "text": "Starting point. Starting point in the Coast Mountains, at the top of the Sea to Sky Highway."
      },
      {
        "name": "Squamish",
        "km": 59,
        "icon": "🧗",
        "text": "The halfway town on the Sea to Sky Highway, with fuel and a break before the Lower Mainland."
      },
      {
        "name": "Vancouver",
        "km": 122,
        "image": "/Cities/Vancouver/Stanley Park.jpg",
        "icon": "🌆",
        "text": "The big-city end of the route, with every service you could want before the mountains."
      },
      {
        "name": "Tsawwassen ferry terminal",
        "km": 159,
        "icon": "⛴️",
        "text": "The ferry terminal for the Southern Gulf Islands. BC Ferries serves Pender, Saturna and Mayne from here."
      }
    ]
  },
  "kamloops-gulf-islands": {
    "slug": "kamloops-gulf-islands",
    "name": "Kamloops to the Gulf Islands",
    "region": "British Columbia · Pacific Coast",
    "tag": "BC Ferries · Southern Gulf Islands",
    "accentLevel": "blue",
    "backLabel": "Back to British Columbia",
    "backHref": "/province/bc",
    "heroImage": "/bc/parks/gulf-islands.png",
    "explorer": KAMLOOPS_GULF_ISLANDS_EXPLORER,
    "description": "398 km from Kamloops to Tsawwassen ferry terminal, about 5h15 without stops. It ends at the ferry terminal, where BC Ferries serves Pender, Saturna and Mayne; once there, park lands are reached by car or bike.",
    "badges": [
      "398 KM",
      "~5H15 DRIVE",
      "VIA THE COQUIHALLA",
      "PARK BY CAR OR BIKE"
    ],
    "headlineStats": [
      {
        "value": "398",
        "unit": "km",
        "label": "Kamloops to Tsawwassen ferry terminal"
      },
      {
        "value": "~5h15",
        "unit": "",
        "label": "Non-Stop Drive Time"
      },
      {
        "value": "153",
        "unit": "km",
        "label": "Longest Leg: Hope to Vancouver"
      }
    ],
    "passport": [
      {
        "icon": "distance",
        "label": "Distance",
        "value": "398 km, Kamloops to Tsawwassen ferry terminal via Merritt, Hope, Vancouver"
      },
      {
        "icon": "time",
        "label": "Drive Time",
        "value": "~5h15 non-stop"
      },
      {
        "icon": "fuel",
        "label": "Fuel",
        "value": "Services in Kamloops, Merritt, Hope, Vancouver."
      },
      {
        "icon": "cell",
        "label": "Cell Service",
        "value": "Reliable in the towns, approximate between them and weak mid-crossing on the ferry"
      },
      {
        "icon": "road",
        "label": "Road Type",
        "value": "Hwy 5 · Hwy 1 · paved"
      },
      {
        "icon": "winter",
        "label": "Winter Driving",
        "value": "Winter tires or chains are required on most BC highways from 1 October to 30 April. The Coquihalla can close in severe storms"
      }
    ],
    "seasonalNotes": [
      {
        "icon": "🌨️",
        "title": "The Coquihalla in Winter",
        "text": "The Coquihalla, Hwy 5 between Hope and Merritt, has the winter tire or chain rule from 1 October to 30 April, and it can close in severe storms. Check DriveBC before you leave, not at Hope."
      },
      {
        "icon": "🏝️",
        "title": "The Park Is Reached by Car or Bike",
        "text": "BC Ferries serves Pender, Saturna and Mayne. Once you land, Parks Canada says you can reach the park lands only by car or bike. Sidney Island has a seasonal foot-passenger ferry from Sidney, and the park has no visitor centre, so plan from the Parks Canada website."
      },
      {
        "icon": "⛴️",
        "title": "Inter-Island Sailings Are Sparse",
        "text": "If you plan to hop between Salt Spring, Galiano, Mayne, Pender and Saturna in one trip, check schedules carefully. Some inter-island connections run only a couple of times a day."
      }
    ],
    "wildlifeSafety": {
      "title": "The Real Risk Here Is the Ferry Schedule",
      "text": "This is not bear country the way the Rockies are, but missing your sailing with no reservation can mean hours of waiting at the terminal. Plan around the schedule, not against it.",
      "rules": [
        "Check the current BC Ferries schedule before you leave. Gulf Islands routes change seasonally",
        "Resident orca pods pass near the islands May–September, so scan the water from the deck but never approach by boat closer than regulations allow",
        "Deer are common and largely unafraid of cars on island roads, so slow down at dawn and dusk",
        "Island roads are narrow with minimal shoulder, and cyclists are common in summer"
      ]
    },
    "culture": {
      "tag": "Cultural & Historical Context",
      "title": "Coast Salish Territory, Long Before the Ferries",
      "text": "The Southern Gulf Islands sit within the traditional territories of multiple Coast Salish peoples, including the W̱SÁNEĆ (Saanich) Nations and Hulʼqumiʼnum-speaking nations such as Cowichan Tribes and Penelakut Tribe, who have documented village, fishing and harvesting sites across these islands going back thousands of years.",
      "nations": [
        "W̱SÁNEĆ (Saanich) Nations",
        "Cowichan Tribes",
        "Penelakut Tribe"
      ],
      "note": "We do not have a single, verified Indigenous-owned cultural centre to point you to, so we are not naming one."
    },
    "stops": [
      {
        "name": "Kamloops",
        "km": 0,
        "icon": "🏨",
        "text": "Starting point. The natural overnight on the long routes, with the most hotels between the coast and the Rockies."
      },
      {
        "name": "Merritt",
        "km": 86,
        "icon": "🚗",
        "text": "The far end of the Coquihalla, with services before the run to Kamloops."
      },
      {
        "name": "Hope",
        "km": 208,
        "icon": "⛰️",
        "text": "Where the Fraser Valley ends and the Coquihalla begins. Fuel and a break before the mountain highway."
      },
      {
        "name": "Vancouver",
        "km": 362,
        "image": "/Cities/Vancouver/Stanley Park.jpg",
        "icon": "🌆",
        "text": "The big-city end of the route, with every service you could want before the mountains."
      },
      {
        "name": "Tsawwassen ferry terminal",
        "km": 398,
        "icon": "⛴️",
        "text": "The ferry terminal for the Southern Gulf Islands. BC Ferries serves Pender, Saturna and Mayne from here."
      }
    ]
  },
  "kelowna-gulf-islands": {
    "slug": "kelowna-gulf-islands",
    "name": "Kelowna to the Gulf Islands",
    "region": "British Columbia · Pacific Coast",
    "tag": "BC Ferries · Southern Gulf Islands",
    "accentLevel": "blue",
    "backLabel": "Back to British Columbia",
    "backHref": "/province/bc",
    "heroImage": "/bc/parks/gulf-islands.png",
    "explorer": KELOWNA_GULF_ISLANDS_EXPLORER,
    "description": "440 km from Kelowna to Tsawwassen ferry terminal, about 5h52 without stops. It ends at the ferry terminal, where BC Ferries serves Pender, Saturna and Mayne; once there, park lands are reached by car or bike.",
    "badges": [
      "440 KM",
      "~5H52 DRIVE",
      "VIA THE COQUIHALLA",
      "PARK BY CAR OR BIKE"
    ],
    "headlineStats": [
      {
        "value": "440",
        "unit": "km",
        "label": "Kelowna to Tsawwassen ferry terminal"
      },
      {
        "value": "~5h52",
        "unit": "",
        "label": "Non-Stop Drive Time"
      },
      {
        "value": "153",
        "unit": "km",
        "label": "Longest Leg: Hope to Vancouver"
      }
    ],
    "passport": [
      {
        "icon": "distance",
        "label": "Distance",
        "value": "440 km, Kelowna to Tsawwassen ferry terminal via Merritt, Hope, Vancouver"
      },
      {
        "icon": "time",
        "label": "Drive Time",
        "value": "~5h52 non-stop"
      },
      {
        "icon": "fuel",
        "label": "Fuel",
        "value": "Services in Kelowna, Merritt, Hope, Vancouver."
      },
      {
        "icon": "cell",
        "label": "Cell Service",
        "value": "Reliable in the towns, approximate between them and weak mid-crossing on the ferry"
      },
      {
        "icon": "road",
        "label": "Road Type",
        "value": "Hwy 97 and 97A · Hwy 5 · paved"
      },
      {
        "icon": "winter",
        "label": "Winter Driving",
        "value": "Winter tires or chains are required on most BC highways from 1 October to 30 April. The Coquihalla can close in severe storms"
      }
    ],
    "seasonalNotes": [
      {
        "icon": "🌨️",
        "title": "The Coquihalla in Winter",
        "text": "The Coquihalla, Hwy 5 between Hope and Merritt, has the winter tire or chain rule from 1 October to 30 April, and it can close in severe storms. Check DriveBC before you leave, not at Hope."
      },
      {
        "icon": "🏝️",
        "title": "The Park Is Reached by Car or Bike",
        "text": "BC Ferries serves Pender, Saturna and Mayne. Once you land, Parks Canada says you can reach the park lands only by car or bike. Sidney Island has a seasonal foot-passenger ferry from Sidney, and the park has no visitor centre, so plan from the Parks Canada website."
      },
      {
        "icon": "⛴️",
        "title": "Inter-Island Sailings Are Sparse",
        "text": "If you plan to hop between Salt Spring, Galiano, Mayne, Pender and Saturna in one trip, check schedules carefully. Some inter-island connections run only a couple of times a day."
      }
    ],
    "wildlifeSafety": {
      "title": "The Real Risk Here Is the Ferry Schedule",
      "text": "This is not bear country the way the Rockies are, but missing your sailing with no reservation can mean hours of waiting at the terminal. Plan around the schedule, not against it.",
      "rules": [
        "Check the current BC Ferries schedule before you leave. Gulf Islands routes change seasonally",
        "Resident orca pods pass near the islands May–September, so scan the water from the deck but never approach by boat closer than regulations allow",
        "Deer are common and largely unafraid of cars on island roads, so slow down at dawn and dusk",
        "Island roads are narrow with minimal shoulder, and cyclists are common in summer"
      ]
    },
    "culture": {
      "tag": "Cultural & Historical Context",
      "title": "Coast Salish Territory, Long Before the Ferries",
      "text": "The Southern Gulf Islands sit within the traditional territories of multiple Coast Salish peoples, including the W̱SÁNEĆ (Saanich) Nations and Hulʼqumiʼnum-speaking nations such as Cowichan Tribes and Penelakut Tribe, who have documented village, fishing and harvesting sites across these islands going back thousands of years.",
      "nations": [
        "W̱SÁNEĆ (Saanich) Nations",
        "Cowichan Tribes",
        "Penelakut Tribe"
      ],
      "note": "We do not have a single, verified Indigenous-owned cultural centre to point you to, so we are not naming one."
    },
    "stops": [
      {
        "name": "Kelowna",
        "km": 0,
        "icon": "🍇",
        "text": "Starting point. Starting point in the Okanagan Valley."
      },
      {
        "name": "Merritt",
        "km": 128,
        "icon": "🚗",
        "text": "The far end of the Coquihalla, with services before the run to Kamloops."
      },
      {
        "name": "Hope",
        "km": 250,
        "icon": "⛰️",
        "text": "Where the Fraser Valley ends and the Coquihalla begins. Fuel and a break before the mountain highway."
      },
      {
        "name": "Vancouver",
        "km": 403,
        "image": "/Cities/Vancouver/Stanley Park.jpg",
        "icon": "🌆",
        "text": "The big-city end of the route, with every service you could want before the mountains."
      },
      {
        "name": "Tsawwassen ferry terminal",
        "km": 440,
        "icon": "⛴️",
        "text": "The ferry terminal for the Southern Gulf Islands. BC Ferries serves Pender, Saturna and Mayne from here."
      }
    ]
  },
  "victoria-vancouver": {
    "slug": "victoria-vancouver",
    "name": "Victoria to Vancouver",
    "region": "British Columbia · Pacific Coast",
    "tag": "Coast to City · Mountain Passes and Ferries",
    "accentLevel": "blue",
    "backLabel": "Back to British Columbia",
    "backHref": "/province/bc",
    "heroImage": "/Cities/Vancouver/Stanley Park.jpg",
    "explorer": VICTORIA_VANCOUVER_EXPLORER,
    "description": "117 km from Victoria to Vancouver, about 3h02 without stops. The route includes a BC Ferries crossing (1 h 34 min), and the distance and time include it. It ends in Vancouver.",
    "badges": [
      "117 KM",
      "~3H02 DRIVE",
      "FERRY REQUIRED",
      "CITY ARRIVAL"
    ],
    "headlineStats": [
      {
        "value": "117",
        "unit": "km",
        "label": "Victoria to Vancouver"
      },
      {
        "value": "~3h02",
        "unit": "",
        "label": "Non-Stop Drive Time"
      },
      {
        "value": "1h34",
        "unit": "",
        "label": "BC Ferries Crossing"
      }
    ],
    "passport": [
      {
        "icon": "distance",
        "label": "Distance",
        "value": "117 km, Victoria to Vancouver via the direct road (ferry crossing included)"
      },
      {
        "icon": "time",
        "label": "Drive Time",
        "value": "~3h02 non-stop, ferry crossing included but not waiting time"
      },
      {
        "icon": "ferry",
        "label": "Ferry Reservations",
        "value": "Strongly recommended in summer. A vehicle without a reservation can be bumped by several sailings"
      },
      {
        "icon": "fuel",
        "label": "Fuel",
        "value": "Services in Victoria, Vancouver."
      },
      {
        "icon": "cell",
        "label": "Cell Service",
        "value": "Reliable in the towns, approximate between them and weak mid-crossing on the ferry"
      },
      {
        "icon": "road",
        "label": "Road Type",
        "value": "Hwy 1 · paved"
      },
      {
        "icon": "winter",
        "label": "Winter Driving",
        "value": "Winter tires or chains are required on most BC highways from 1 October to 30 April"
      }
    ],
    "seasonalNotes": [
      {
        "icon": "⛴️",
        "title": "Book the Tsawwassen Ferry",
        "text": "The Swartz Bay to Tsawwassen crossing takes about 1 hour 34 minutes (BC Ferries). In summer reserve a vehicle space ahead and arrive early: without a reservation you can be bumped by several sailings. Weather can disrupt sailings."
      },
      {
        "icon": "🛞",
        "title": "Winter Tire Rules Cover Most BC Highways",
        "text": "Winter tires or chains are required on most BC highways from 1 October to 30 April, and on some highways outside mountain passes the rule ends on 31 March. The Sea to Sky Highway and the Malahat are named in the rules. Check the province’s designated-routes map before you go."
      }
    ],
    "wildlifeSafety": {
      "title": "The Real Risks Are Weather and Ferries",
      "text": "The route has no big-animal hazard to speak of. The things that stop drivers are highway closures and missed ferries, so check conditions before you go and book a vehicle space in summer.",
      "rules": [
        "Check DriveBC before you leave, and again at the last town before a mountain section",
        "Reserve a ferry space ahead in summer and arrive early",
        "Winter tire or chain rules apply on the mountain sections from 1 October to 30 April",
        "Do not stop on the highway for photos. Use a marked pullout"
      ]
    },
    "culture": {
      "tag": "Cultural & Historical Context",
      "title": "Coast Salish Territory",
      "text": "Vancouver sits on the unceded territories of the Musqueam, Squamish and Tsleil-Waututh Nations. The Sea to Sky corridor to Whistler crosses Squamish and Líl’wat territory.",
      "nations": [
        "Musqueam, Squamish & Tsleil-Waututh Nations (Vancouver)",
        "Squamish & Líl'wat Nations (Sea to Sky corridor)"
      ],
      "note": "Most of the BC land on these drives was never ceded by treaty."
    },
    "stops": [
      {
        "name": "Victoria",
        "km": 0,
        "icon": "🏛️",
        "text": "Starting point. Starting point at the south end of Vancouver Island."
      },
      {
        "name": "Swartz Bay ferry terminal",
        "km": 32,
        "icon": "⛴️",
        "text": "The ferry terminal north of Victoria, with sailings to the Southern Gulf Islands and Tsawwassen."
      },
      {
        "name": "Tsawwassen ferry terminal",
        "km": 79,
        "icon": "⛴️",
        "text": "The mainland ferry terminal for Swartz Bay and the Southern Gulf Islands."
      },
      {
        "name": "Vancouver",
        "km": 117,
        "image": "/Cities/Vancouver/Stanley Park.jpg",
        "icon": "🌆",
        "text": "Journey’s end, in the city."
      }
    ]
  },
  "nanaimo-vancouver": {
    "slug": "nanaimo-vancouver",
    "name": "Nanaimo to Vancouver",
    "region": "British Columbia · Pacific Coast",
    "tag": "Coast to City · Mountain Passes and Ferries",
    "accentLevel": "blue",
    "backLabel": "Back to British Columbia",
    "backHref": "/province/bc",
    "heroImage": "/Cities/Vancouver/Stanley Park.jpg",
    "explorer": NANAIMO_VANCOUVER_EXPLORER,
    "description": "180 km from Nanaimo to Vancouver, about 4h40 without stops. The route includes a BC Ferries crossing (1 h 40 min), and the distance and time include it. It ends in Vancouver.",
    "badges": [
      "180 KM",
      "~4H40 DRIVE",
      "FERRY REQUIRED",
      "CITY ARRIVAL"
    ],
    "headlineStats": [
      {
        "value": "180",
        "unit": "km",
        "label": "Nanaimo to Vancouver"
      },
      {
        "value": "~4h40",
        "unit": "",
        "label": "Non-Stop Drive Time"
      },
      {
        "value": "1h40",
        "unit": "",
        "label": "BC Ferries Crossing"
      }
    ],
    "passport": [
      {
        "icon": "distance",
        "label": "Distance",
        "value": "180 km, Nanaimo to Vancouver via the direct road (ferry crossing included)"
      },
      {
        "icon": "time",
        "label": "Drive Time",
        "value": "~4h40 non-stop, ferry crossing included but not waiting time"
      },
      {
        "icon": "ferry",
        "label": "Ferry Reservations",
        "value": "Strongly recommended in summer. A vehicle without a reservation can be bumped by several sailings"
      },
      {
        "icon": "fuel",
        "label": "Fuel",
        "value": "Services in Nanaimo, Vancouver."
      },
      {
        "icon": "cell",
        "label": "Cell Service",
        "value": "Reliable in the towns, approximate between them and weak mid-crossing on the ferry"
      },
      {
        "icon": "road",
        "label": "Road Type",
        "value": "Hwy 1 · paved"
      },
      {
        "icon": "winter",
        "label": "Winter Driving",
        "value": "Winter tires or chains are required on most BC highways from 1 October to 30 April"
      }
    ],
    "seasonalNotes": [
      {
        "icon": "⛴️",
        "title": "Book the Horseshoe Bay Ferry",
        "text": "The Departure Bay to Horseshoe Bay crossing takes about 1 hour 40 minutes (BC Ferries). In summer reserve a vehicle space ahead and arrive early: without a reservation you can be bumped by several sailings. Weather can disrupt sailings."
      },
      {
        "icon": "🛞",
        "title": "Winter Tire Rules Cover Most BC Highways",
        "text": "Winter tires or chains are required on most BC highways from 1 October to 30 April, and on some highways outside mountain passes the rule ends on 31 March. The Sea to Sky Highway and the Malahat are named in the rules. Check the province’s designated-routes map before you go."
      }
    ],
    "wildlifeSafety": {
      "title": "The Real Risks Are Weather and Ferries",
      "text": "The route has no big-animal hazard to speak of. The things that stop drivers are highway closures and missed ferries, so check conditions before you go and book a vehicle space in summer.",
      "rules": [
        "Check DriveBC before you leave, and again at the last town before a mountain section",
        "Reserve a ferry space ahead in summer and arrive early",
        "Winter tire or chain rules apply on the mountain sections from 1 October to 30 April",
        "Do not stop on the highway for photos. Use a marked pullout"
      ]
    },
    "culture": {
      "tag": "Cultural & Historical Context",
      "title": "Coast Salish Territory",
      "text": "Vancouver sits on the unceded territories of the Musqueam, Squamish and Tsleil-Waututh Nations. The Sea to Sky corridor to Whistler crosses Squamish and Líl’wat territory.",
      "nations": [
        "Musqueam, Squamish & Tsleil-Waututh Nations (Vancouver)",
        "Squamish & Líl'wat Nations (Sea to Sky corridor)"
      ],
      "note": "Most of the BC land on these drives was never ceded by treaty."
    },
    "stops": [
      {
        "name": "Nanaimo",
        "km": 0,
        "icon": "🚗",
        "text": "Starting point. The island’s central hub and the Departure Bay ferry terminal for Horseshoe Bay."
      },
      {
        "name": "Departure Bay ferry terminal",
        "km": 3,
        "icon": "⛴️",
        "text": "The Nanaimo ferry terminal for Horseshoe Bay."
      },
      {
        "name": "Horseshoe Bay ferry terminal",
        "km": 160,
        "icon": "⛴️",
        "text": "The mainland ferry terminal for Nanaimo. Arrive early, with a reservation if you can get one."
      },
      {
        "name": "Vancouver",
        "km": 180,
        "image": "/Cities/Vancouver/Stanley Park.jpg",
        "icon": "🌆",
        "text": "Journey’s end, in the city."
      }
    ]
  },
  "whistler-vancouver": {
    "slug": "whistler-vancouver",
    "name": "Whistler to Vancouver",
    "region": "British Columbia · Pacific Coast",
    "tag": "Coast to City · Mountain Passes and Ferries",
    "accentLevel": "blue",
    "backLabel": "Back to British Columbia",
    "backHref": "/province/bc",
    "heroImage": "/Cities/Vancouver/Stanley Park.jpg",
    "explorer": WHISTLER_VANCOUVER_EXPLORER,
    "description": "122 km from Whistler to Vancouver, about 2h01 without stops. It ends in Vancouver.",
    "badges": [
      "122 KM",
      "~2H01 DRIVE",
      "SEA TO SKY",
      "CITY ARRIVAL"
    ],
    "headlineStats": [
      {
        "value": "122",
        "unit": "km",
        "label": "Whistler to Vancouver"
      },
      {
        "value": "~2h01",
        "unit": "",
        "label": "Non-Stop Drive Time"
      },
      {
        "value": "64",
        "unit": "km",
        "label": "Longest Leg: Squamish to Vancouver"
      }
    ],
    "passport": [
      {
        "icon": "distance",
        "label": "Distance",
        "value": "122 km, Whistler to Vancouver via Squamish"
      },
      {
        "icon": "time",
        "label": "Drive Time",
        "value": "~2h01 non-stop"
      },
      {
        "icon": "fuel",
        "label": "Fuel",
        "value": "Services in Whistler, Squamish, Vancouver."
      },
      {
        "icon": "cell",
        "label": "Cell Service",
        "value": "Reliable in the towns, approximate between them and weak mid-crossing on the ferry"
      },
      {
        "icon": "road",
        "label": "Road Type",
        "value": "Hwy 99 · paved"
      },
      {
        "icon": "winter",
        "label": "Winter Driving",
        "value": "Winter tires or chains are required on most BC highways from 1 October to 30 April"
      }
    ],
    "seasonalNotes": [
      {
        "icon": "🏔️",
        "title": "Sea to Sky Winter Rules",
        "text": "Winter traction is required by law on Highway 99 north of Horseshoe Bay. The road is a winding mountain highway between Squamish and Whistler, and a closure can hold up everyone on it."
      },
      {
        "icon": "🛞",
        "title": "Winter Tire Rules Cover Most BC Highways",
        "text": "Winter tires or chains are required on most BC highways from 1 October to 30 April, and on some highways outside mountain passes the rule ends on 31 March. The Sea to Sky Highway and the Malahat are named in the rules. Check the province’s designated-routes map before you go."
      }
    ],
    "wildlifeSafety": {
      "title": "The Real Risks Are Weather and Ferries",
      "text": "The route has no big-animal hazard to speak of. The things that stop drivers are highway closures and missed ferries, so check conditions before you go and book a vehicle space in summer.",
      "rules": [
        "Check DriveBC before you leave, and again at the last town before a mountain section",
        "Reserve a ferry space ahead in summer and arrive early",
        "Winter tire or chain rules apply on the mountain sections from 1 October to 30 April",
        "Do not stop on the highway for photos. Use a marked pullout"
      ]
    },
    "culture": {
      "tag": "Cultural & Historical Context",
      "title": "Coast Salish Territory",
      "text": "Vancouver sits on the unceded territories of the Musqueam, Squamish and Tsleil-Waututh Nations. The Sea to Sky corridor to Whistler crosses Squamish and Líl’wat territory.",
      "nations": [
        "Musqueam, Squamish & Tsleil-Waututh Nations (Vancouver)",
        "Squamish & Líl'wat Nations (Sea to Sky corridor)"
      ],
      "note": "Most of the BC land on these drives was never ceded by treaty."
    },
    "stops": [
      {
        "name": "Whistler",
        "km": 0,
        "icon": "🎿",
        "text": "Starting point. Starting point in the Coast Mountains, at the top of the Sea to Sky Highway."
      },
      {
        "name": "Squamish",
        "km": 59,
        "icon": "🧗",
        "text": "The halfway town on the Sea to Sky Highway, with fuel and a break before the Lower Mainland."
      },
      {
        "name": "Vancouver",
        "km": 122,
        "image": "/Cities/Vancouver/Stanley Park.jpg",
        "icon": "🌆",
        "text": "Journey’s end, in the city."
      }
    ]
  },
  "kamloops-vancouver": {
    "slug": "kamloops-vancouver",
    "name": "Kamloops to Vancouver",
    "region": "British Columbia · Pacific Coast",
    "tag": "Coast to City · Mountain Passes and Ferries",
    "accentLevel": "blue",
    "backLabel": "Back to British Columbia",
    "backHref": "/province/bc",
    "heroImage": "/Cities/Vancouver/Stanley Park.jpg",
    "explorer": KAMLOOPS_VANCOUVER_EXPLORER,
    "description": "362 km from Kamloops to Vancouver, about 4h30 without stops. It ends in Vancouver.",
    "badges": [
      "362 KM",
      "~4H30 DRIVE",
      "VIA THE COQUIHALLA",
      "CITY ARRIVAL"
    ],
    "headlineStats": [
      {
        "value": "362",
        "unit": "km",
        "label": "Kamloops to Vancouver"
      },
      {
        "value": "~4h30",
        "unit": "",
        "label": "Non-Stop Drive Time"
      },
      {
        "value": "153",
        "unit": "km",
        "label": "Longest Leg: Hope to Vancouver"
      }
    ],
    "passport": [
      {
        "icon": "distance",
        "label": "Distance",
        "value": "362 km, Kamloops to Vancouver via Merritt, Hope"
      },
      {
        "icon": "time",
        "label": "Drive Time",
        "value": "~4h30 non-stop"
      },
      {
        "icon": "fuel",
        "label": "Fuel",
        "value": "Services in Kamloops, Merritt, Hope, Vancouver."
      },
      {
        "icon": "cell",
        "label": "Cell Service",
        "value": "Reliable in the towns, approximate between them and weak mid-crossing on the ferry"
      },
      {
        "icon": "road",
        "label": "Road Type",
        "value": "Hwy 5 · Hwy 1 · paved"
      },
      {
        "icon": "winter",
        "label": "Winter Driving",
        "value": "Winter tires or chains are required on most BC highways from 1 October to 30 April. The Coquihalla can close in severe storms"
      }
    ],
    "seasonalNotes": [
      {
        "icon": "🌨️",
        "title": "The Coquihalla in Winter",
        "text": "The Coquihalla, Hwy 5 between Hope and Merritt, has the winter tire or chain rule from 1 October to 30 April, and it can close in severe storms. Check DriveBC before you leave, not at Hope."
      },
      {
        "icon": "🛞",
        "title": "Winter Tire Rules Cover Most BC Highways",
        "text": "Winter tires or chains are required on most BC highways from 1 October to 30 April, and on some highways outside mountain passes the rule ends on 31 March. The Sea to Sky Highway and the Malahat are named in the rules. Check the province’s designated-routes map before you go."
      }
    ],
    "wildlifeSafety": {
      "title": "The Real Risks Are Weather and Ferries",
      "text": "The route has no big-animal hazard to speak of. The things that stop drivers are highway closures and missed ferries, so check conditions before you go and book a vehicle space in summer.",
      "rules": [
        "Check DriveBC before you leave, and again at the last town before a mountain section",
        "Reserve a ferry space ahead in summer and arrive early",
        "Winter tire or chain rules apply on the mountain sections from 1 October to 30 April",
        "Do not stop on the highway for photos. Use a marked pullout"
      ]
    },
    "culture": {
      "tag": "Cultural & Historical Context",
      "title": "Coast Salish Territory",
      "text": "Vancouver sits on the unceded territories of the Musqueam, Squamish and Tsleil-Waututh Nations. The Sea to Sky corridor to Whistler crosses Squamish and Líl’wat territory.",
      "nations": [
        "Musqueam, Squamish & Tsleil-Waututh Nations (Vancouver)",
        "Squamish & Líl'wat Nations (Sea to Sky corridor)"
      ],
      "note": "Most of the BC land on these drives was never ceded by treaty."
    },
    "stops": [
      {
        "name": "Kamloops",
        "km": 0,
        "icon": "🏨",
        "text": "Starting point. The natural overnight on the long routes, with the most hotels between the coast and the Rockies."
      },
      {
        "name": "Merritt",
        "km": 86,
        "icon": "🚗",
        "text": "The far end of the Coquihalla, with services before the run to Kamloops."
      },
      {
        "name": "Hope",
        "km": 208,
        "icon": "⛰️",
        "text": "Where the Fraser Valley ends and the Coquihalla begins. Fuel and a break before the mountain highway."
      },
      {
        "name": "Vancouver",
        "km": 362,
        "image": "/Cities/Vancouver/Stanley Park.jpg",
        "icon": "🌆",
        "text": "Journey’s end, in the city."
      }
    ]
  },
  "kelowna-vancouver": {
    "slug": "kelowna-vancouver",
    "name": "Kelowna to Vancouver",
    "region": "British Columbia · Pacific Coast",
    "tag": "Coast to City · Mountain Passes and Ferries",
    "accentLevel": "blue",
    "backLabel": "Back to British Columbia",
    "backHref": "/province/bc",
    "heroImage": "/Cities/Vancouver/Stanley Park.jpg",
    "explorer": KELOWNA_VANCOUVER_EXPLORER,
    "description": "403 km from Kelowna to Vancouver, about 5h07 without stops. It ends in Vancouver.",
    "badges": [
      "403 KM",
      "~5H07 DRIVE",
      "VIA THE COQUIHALLA",
      "CITY ARRIVAL"
    ],
    "headlineStats": [
      {
        "value": "403",
        "unit": "km",
        "label": "Kelowna to Vancouver"
      },
      {
        "value": "~5h07",
        "unit": "",
        "label": "Non-Stop Drive Time"
      },
      {
        "value": "153",
        "unit": "km",
        "label": "Longest Leg: Hope to Vancouver"
      }
    ],
    "passport": [
      {
        "icon": "distance",
        "label": "Distance",
        "value": "403 km, Kelowna to Vancouver via Merritt, Hope"
      },
      {
        "icon": "time",
        "label": "Drive Time",
        "value": "~5h07 non-stop"
      },
      {
        "icon": "fuel",
        "label": "Fuel",
        "value": "Services in Kelowna, Merritt, Hope, Vancouver."
      },
      {
        "icon": "cell",
        "label": "Cell Service",
        "value": "Reliable in the towns, approximate between them and weak mid-crossing on the ferry"
      },
      {
        "icon": "road",
        "label": "Road Type",
        "value": "Hwy 97 and 97A · Hwy 5 · paved"
      },
      {
        "icon": "winter",
        "label": "Winter Driving",
        "value": "Winter tires or chains are required on most BC highways from 1 October to 30 April. The Coquihalla can close in severe storms"
      }
    ],
    "seasonalNotes": [
      {
        "icon": "🌨️",
        "title": "The Coquihalla in Winter",
        "text": "The Coquihalla, Hwy 5 between Hope and Merritt, has the winter tire or chain rule from 1 October to 30 April, and it can close in severe storms. Check DriveBC before you leave, not at Hope."
      },
      {
        "icon": "🛞",
        "title": "Winter Tire Rules Cover Most BC Highways",
        "text": "Winter tires or chains are required on most BC highways from 1 October to 30 April, and on some highways outside mountain passes the rule ends on 31 March. The Sea to Sky Highway and the Malahat are named in the rules. Check the province’s designated-routes map before you go."
      }
    ],
    "wildlifeSafety": {
      "title": "The Real Risks Are Weather and Ferries",
      "text": "The route has no big-animal hazard to speak of. The things that stop drivers are highway closures and missed ferries, so check conditions before you go and book a vehicle space in summer.",
      "rules": [
        "Check DriveBC before you leave, and again at the last town before a mountain section",
        "Reserve a ferry space ahead in summer and arrive early",
        "Winter tire or chain rules apply on the mountain sections from 1 October to 30 April",
        "Do not stop on the highway for photos. Use a marked pullout"
      ]
    },
    "culture": {
      "tag": "Cultural & Historical Context",
      "title": "Coast Salish Territory",
      "text": "Vancouver sits on the unceded territories of the Musqueam, Squamish and Tsleil-Waututh Nations. The Sea to Sky corridor to Whistler crosses Squamish and Líl’wat territory.",
      "nations": [
        "Musqueam, Squamish & Tsleil-Waututh Nations (Vancouver)",
        "Squamish & Líl'wat Nations (Sea to Sky corridor)"
      ],
      "note": "Most of the BC land on these drives was never ceded by treaty."
    },
    "stops": [
      {
        "name": "Kelowna",
        "km": 0,
        "icon": "🍇",
        "text": "Starting point. Starting point in the Okanagan Valley."
      },
      {
        "name": "Merritt",
        "km": 128,
        "icon": "🚗",
        "text": "The far end of the Coquihalla, with services before the run to Kamloops."
      },
      {
        "name": "Hope",
        "km": 250,
        "icon": "⛰️",
        "text": "Where the Fraser Valley ends and the Coquihalla begins. Fuel and a break before the mountain highway."
      },
      {
        "name": "Vancouver",
        "km": 403,
        "image": "/Cities/Vancouver/Stanley Park.jpg",
        "icon": "🌆",
        "text": "Journey’s end, in the city."
      }
    ]
  }
};
