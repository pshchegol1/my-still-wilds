// Rouge National Urban Park — данные страницы /park/rouge
//
// Фото: /on/parks/rouge.jpg (2800 px) — «Wetland near the river mouth of Rouge
// River.jpg», Wikimedia Commons, загрузил Remixia (own work, 25 окт. 2025),
// лицензия CC0 1.0 (общественное достояние, указание автора не требуется) —
// по заявлению загрузчика на странице файла; оригинал-источник не проверялся.
// https://commons.wikimedia.org/wiki/File:Wetland_near_the_river_mouth_of_Rouge_River.jpg
// Показывает болото у устья Rouge River, соответствует карточке Rouge Marsh.
//
// ИСТОЧНИКИ (декабрь 2026), Parks Canada: главная, visit, directions, activ
// (trails, water, bike, guide, picnic, iac-ltc), nature, culture, info,
// securite-safety (rules, wildlife, bulletins), accessible, circulation-traffic,
// brochures. Wikipedia — только где отмечено.
// Вход бесплатный 365 дней, парковки 7:30–21:00, 14 троп, 1,700 видов.
// КОНФЛИКТЫ: площадь (Wikipedia: 75 и 79.1 км², у Parks Canada не указана);
// Vista Trail 1.5 км (список) и 1.2 км (бюллетень Zoo Road); пересчёт птиц/рыб
// Wikipedia 261/65 против 247/73 у Parks Canada; «paddle to Rouge Marsh» при
// закрытом Rouge Beach and Marsh. Закрыты: Zoo Road Day Use Area и Rouge Beach
// (до 2027; дата бейджа 31.12.2027 — оценка). Работы на Central Trail с 1 дек
// 2026 (дата бейджа 1.04.2027 — оценка). НЕ найдено: кемпинг (даты/цены), клещи,
// маршруты TTC/GO, названия партнёров-индейцев, какие e-bikes разрешены.
// Страницы culture/indigenous/circulation-traffic 2022–2023 — «Out of date».

export const ROUGE = {
  "slug": "rouge",
  "name": "Rouge National Urban Park",
  "shortName": "Rouge",
  "province": "Ontario",
  "tag": "National Urban Park · Free Entry",
  "heroImage": "/on/parks/rouge.jpg",
  "heroCaption": "Rouge National Urban Park · ON",
  "description": "One of the largest urban parks in North America, spanning Toronto, Markham, Pickering and Uxbridge. Carolinian forest, Toronto’s largest remaining wetland and some of the last working farms in the Greater Toronto Area are free to visit year-round.",
  "actions": [
    {
      "label": "Plan Your Visit",
      "href": "#getting-there"
    },
    {
      "label": "See Trails",
      "href": "#trails"
    }
  ],
  "quickFacts": [
    {
      "label": "Established",
      "value": "2015"
    },
    {
      "label": "Area",
      "value": "~79 km²"
    },
    {
      "label": "Trails",
      "value": "14 Listed"
    },
    {
      "label": "Entry",
      "value": "Free"
    },
    {
      "label": "Species",
      "value": "1,700"
    },
    {
      "label": "Parking",
      "value": "7:30 am – 9 pm"
    }
  ],
  "badges": [
    "Free Entry",
    "Carolinian Forest",
    "Working Farms"
  ],
  "bestSeasons": [
    {
      "icon": "🍂",
      "label": "Fall",
      "level": "safe",
      "rating": 5
    },
    {
      "icon": "☀️",
      "label": "Summer",
      "level": "caution",
      "rating": 4
    },
    {
      "icon": "🌸",
      "label": "Spring",
      "level": "olive",
      "rating": 3
    },
    {
      "icon": "❄️",
      "label": "Winter",
      "level": "danger",
      "rating": 2
    }
  ],
  "spotlight": {
    "tag": "Wild City",
    "emoji": "🌳",
    "title": "A Big Park Inside The City",
    "text": "Parks Canada says Rouge is home to 1,700 species, including 247 bird species and 42 species at risk. It lies at the northern edge of the Carolinian Life Zone and has been a national urban park since May 15, 2015.",
    "stats": [
      {
        "value": "1,700",
        "label": "Species",
        "level": "safe"
      },
      {
        "value": "247",
        "label": "Bird species",
        "level": "blue"
      },
      {
        "value": "42",
        "label": "Species at risk",
        "level": "gold"
      },
      {
        "value": "14",
        "label": "Trails listed",
        "level": "olive"
      }
    ]
  },
  "attractions": [
    {
      "name": "Rouge Marsh & River",
      "icon": "🛶",
      "tag": "Wetland",
      "tagLevel": "blue",
      "meta": "Largest remaining wetland in Toronto · Glen Rouge to the marsh by canoe or kayak in about 1 hour · Marsh access currently closed",
      "details": {
        "lead": "Parks Canada calls Rouge Marsh “the largest and best remaining wetland in the City of Toronto”. Its activities page recommends paddling south down the Rouge River from the Glen Rouge Day Use Area to the marsh, about 1 hour.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Paddling route",
                "text": "Rouge River from Glen Rouge Day Use Area south to Rouge Marsh, about 1 hour."
              },
              {
                "title": "Big marsh",
                "text": "Parks Canada says Rouge Marsh is large, so remember where you entered."
              },
              {
                "title": "Fishing",
                "text": "Allowed with a valid Ontario fishing licence."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Mind the river",
                "text": "The river may flood in heavy rain or snowmelt; the page links the TRCA flood forecast centre."
              },
              {
                "title": "Crayfish",
                "text": "Taking crayfish out of the park is illegal."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The activities page recommends paddling to Rouge Marsh, while the home page says access to Rouge Beach and Marsh is currently closed. Check before going."
          },
          {
            "label": "Not found",
            "text": "Launch points beyond Glen Rouge, and boat rules, are not stated on the pages read."
          },
          {
            "label": "Closures",
            "text": "The Parks Canada home page says access to the Zoo Road Day Use Area and to Rouge Beach and Marsh is currently closed. A new visitor centre and day use area are expected to open in 2027."
          },
          {
            "label": "Fees",
            "text": "Entry is free: Parks Canada says the park is “free and open to the public 365 days a year”. No parking fee is mentioned on the pages read."
          },
          {
            "label": "Parking",
            "text": "Parking lots are open 7:30 am to 9 pm daily. The Twyn Rivers, Bob Hunter Memorial Park and Glen Rouge lots are locked at 9 pm. Lots may close temporarily in bad weather and fill quickly on weekends."
          },
          {
            "label": "Contact",
            "text": "416-264-2020, rouge@pc.gc.ca. In an emergency call 911; Parks Canada Dispatch is 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: water activities",
          "url": "https://parks.canada.ca/pn-np/on/rouge/activ/eau-water"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Vista Trail Lookout",
      "icon": "🏞️",
      "tag": "Viewpoint",
      "tagLevel": "gold",
      "meta": "Two-level viewing platform · 1.5 km one way, Moderate · Best autumn viewpoint named by Parks Canada",
      "details": {
        "lead": "Parks Canada lists the Vista Trail as 1.5 km one way, 1 to 2 hours, Moderate, with a two-level viewing platform. It names it as a top autumn viewpoint, with colours between late September and mid-October.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Viewing platform",
                "text": "A two-level platform at the end of the trail."
              },
              {
                "title": "Autumn",
                "text": "Fall colours are suggested for late September to mid-October."
              },
              {
                "title": "Accessible loop",
                "text": "The accessibility page describes a flat loop with a natural dirt and granular surface and access to an observation deck."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Use Twyn Rivers",
                "text": "While Zoo Road is closed, Vista Trail access is from Twyn Rivers Day Use Area: a 1.2 km moderate hike of about 45 minutes with stairs each way."
              },
              {
                "title": "Short alternative",
                "text": "Glen Eagles Vista Trail is 600 m and 15 to 30 minutes, Easy."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The trail list gives 1.5 km one way and 1 to 2 hours, while the Zoo Road closure bulletin gives 1.2 km and about 45 minutes from Twyn Rivers."
          },
          {
            "label": "Closures",
            "text": "The Parks Canada home page says access to the Zoo Road Day Use Area and to Rouge Beach and Marsh is currently closed. A new visitor centre and day use area are expected to open in 2027."
          },
          {
            "label": "Winter",
            "text": "Trails are not salted or cleared of ice and snow in winter, and food and water are not available on the trails or at the trailheads."
          },
          {
            "label": "Out of date",
            "text": "The best-times page was last modified in January 2023: weekend parking lots are “extremely busy and often full from 10 am until 4 pm”, and early mornings are recommended."
          },
          {
            "label": "Fees",
            "text": "Entry is free: Parks Canada says the park is “free and open to the public 365 days a year”. No parking fee is mentioned on the pages read."
          },
          {
            "label": "Parking",
            "text": "Parking lots are open 7:30 am to 9 pm daily. The Twyn Rivers, Bob Hunter Memorial Park and Glen Rouge lots are locked at 9 pm. Lots may close temporarily in bad weather and fill quickly on weekends."
          },
          {
            "label": "Contact",
            "text": "416-264-2020, rouge@pc.gc.ca. In an emergency call 911; Parks Canada Dispatch is 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: trails",
          "url": "https://parks.canada.ca/pn-np/on/rouge/activ/sentiers-trails"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Mast Trail",
      "icon": "🌲",
      "tag": "Heritage",
      "tagLevel": "olive",
      "meta": "2.5 km one way · Moderate to Difficult · Follows a 200-year-old former logging route",
      "details": {
        "lead": "Parks Canada describes the Mast Trail as following a 200-year-old former logging route. It is listed at 2.5 km one way, 1 to 2 hours, Moderate to Difficult.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Old logging route",
                "text": "The trail follows a former logging route about 200 years old."
              },
              {
                "title": "Rugged",
                "text": "The accessibility page calls it a dirt path with hills and stairs."
              },
              {
                "title": "Glen Rouge",
                "text": "A paved path leads from the Glen Rouge Campground to the Mast Trail trailhead."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Plan supplies",
                "text": "Food and water are not available on the trails or at trailheads."
              },
              {
                "title": "Check the beach link",
                "text": "A new trail link between Rouge Beach and Mast Trail is part of the Rouge Beach construction."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Closures",
            "text": "The Parks Canada home page says access to the Zoo Road Day Use Area and to Rouge Beach and Marsh is currently closed. A new visitor centre and day use area are expected to open in 2027."
          },
          {
            "label": "Winter",
            "text": "Trails are not salted or cleared of ice and snow in winter, and food and water are not available on the trails or at the trailheads."
          },
          {
            "label": "Out of date",
            "text": "The best-times page was last modified in January 2023: weekend parking lots are “extremely busy and often full from 10 am until 4 pm”, and early mornings are recommended."
          },
          {
            "label": "Fees",
            "text": "Entry is free: Parks Canada says the park is “free and open to the public 365 days a year”. No parking fee is mentioned on the pages read."
          },
          {
            "label": "Parking",
            "text": "Parking lots are open 7:30 am to 9 pm daily. The Twyn Rivers, Bob Hunter Memorial Park and Glen Rouge lots are locked at 9 pm. Lots may close temporarily in bad weather and fill quickly on weekends."
          },
          {
            "label": "Contact",
            "text": "416-264-2020, rouge@pc.gc.ca. In an emergency call 911; Parks Canada Dispatch is 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: trails",
          "url": "https://parks.canada.ca/pn-np/on/rouge/activ/sentiers-trails"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Working Farms & Old History",
      "icon": "🌾",
      "tag": "Heritage",
      "tagLevel": "purple",
      "meta": "Some of the last working farms in the Greater Toronto Area · Human history over 10,000 years · Farm fields are private",
      "details": {
        "lead": "Parks Canada says the park protects “some of the last remaining working farms in the Greater Toronto Area”, and a human history going back over 10,000 years, including some of Canada’s oldest known Indigenous sites.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Farming",
                "text": "Parks Canada’s culture page calls Rouge the first federal protected area in Canada to protect agriculture and farming."
              },
              {
                "title": "Harvest Trail",
                "text": "5.1 km one way, 1.5 to 2 hours, Easy, described as family-friendly."
              },
              {
                "title": "Indigenous sites",
                "text": "Human history dating back over 10,000 years."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Stay out of fields",
                "text": "Agricultural fields, buildings and areas with farm equipment are private."
              },
              {
                "title": "Walk with a guide",
                "text": "Free guided walks are offered by Parks Canada staff and volunteers."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Out of date",
            "text": "The culture page was last modified in November 2022, and the Indigenous connections page in January 2023."
          },
          {
            "label": "Not found",
            "text": "The names of Indigenous partners, and whether Bead Hill or the Toronto Carrying-Place Trail can be visited, are not stated on Parks Canada’s pages read."
          },
          {
            "label": "Fees",
            "text": "Entry is free: Parks Canada says the park is “free and open to the public 365 days a year”. No parking fee is mentioned on the pages read."
          },
          {
            "label": "Parking",
            "text": "Parking lots are open 7:30 am to 9 pm daily. The Twyn Rivers, Bob Hunter Memorial Park and Glen Rouge lots are locked at 9 pm. Lots may close temporarily in bad weather and fill quickly on weekends."
          },
          {
            "label": "Contact",
            "text": "416-264-2020, rouge@pc.gc.ca. In an emergency call 911; Parks Canada Dispatch is 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: culture",
          "url": "https://parks.canada.ca/pn-np/on/rouge/culture"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Carolinian Forest & Wildlife",
      "icon": "🦌",
      "iconSrc": "/icons/attractions/ph_paw-print-thin.svg",
      "tag": "Wildlife",
      "tagLevel": "safe",
      "meta": "1,700 species including 247 birds · 42 species at risk · Northern edge of the Carolinian Life Zone",
      "details": {
        "lead": "Parks Canada says the park is home to 1,700 species, including more than 1,000 plant species, 247 bird species, 73 fish species, 44 mammal species and 27 reptile and amphibian species. It sits at the northern edge of the Carolinian Life Zone.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "42 species at risk",
                "text": "These are included in the 1,700-species count."
              },
              {
                "title": "Coyotes",
                "text": "Most active at dusk and dawn."
              },
              {
                "title": "Bears",
                "text": "Parks Canada reports recent black bear sightings."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Bear distance",
                "text": "Stay at least 100 m from bears and report sightings to the Bear Wise line, 1-866-514-2327."
              },
              {
                "title": "Never feed wildlife",
                "text": "Keep dogs leashed and never approach or feed wildlife."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "Wikipedia (2012–2013 surveys) counts 261 bird species and 65 fish species, while Parks Canada gives 247 and 73."
          },
          {
            "label": "Not found",
            "text": "Ticks, Lyme disease, snakes and poison ivy are not covered on the wildlife safety page."
          },
          {
            "label": "Pest",
            "text": "A bulletin from August 2025 reports hemlock woolly adelgid detected in the park."
          },
          {
            "label": "Fees",
            "text": "Entry is free: Parks Canada says the park is “free and open to the public 365 days a year”. No parking fee is mentioned on the pages read."
          },
          {
            "label": "Parking",
            "text": "Parking lots are open 7:30 am to 9 pm daily. The Twyn Rivers, Bob Hunter Memorial Park and Glen Rouge lots are locked at 9 pm. Lots may close temporarily in bad weather and fill quickly on weekends."
          },
          {
            "label": "Contact",
            "text": "416-264-2020, rouge@pc.gc.ca. In an emergency call 911; Parks Canada Dispatch is 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: nature",
          "url": "https://parks.canada.ca/pn-np/on/rouge/nature"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Rouge Beach",
      "icon": "🏖️",
      "tag": "Closed",
      "tagLevel": "danger",
      "meta": "Rouge Beach and the Great Lakes Waterfront Trail closed for construction · Swimming not recommended",
      "status": {
        "label": "Closed until 2027",
        "level": "closed",
        "until": "2027-12-31"
      },
      "details": {
        "lead": "Parks Canada’s bulletin from November 24, 2025 says access to Rouge Beach and the Great Lakes Waterfront Trail is temporarily closed “until 2027”, with a full closure of the entire area until the work is complete.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "New link",
                "text": "The work includes a new trail link between Rouge Beach and Mast Trail."
              },
              {
                "title": "Still closed",
                "text": "The Parks Canada home page still lists Rouge Beach and Marsh as closed."
              },
              {
                "title": "Swimming",
                "text": "Parks Canada says swimming at Rouge Beach is not recommended because water quality varies."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Check before going",
                "text": "The bulletin ends with “until 2027”; no exact reopening date was found."
              },
              {
                "title": "Paved access",
                "text": "The accessibility page describes a paved path and roadway down to the lower parking lot and beach area."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Status",
            "text": "The badge date of December 31, 2027 is an estimate based on “until 2027”."
          },
          {
            "label": "Not found",
            "text": "Exact reopening date; the detour route is shown only as a map image."
          },
          {
            "label": "Fees",
            "text": "Entry is free: Parks Canada says the park is “free and open to the public 365 days a year”. No parking fee is mentioned on the pages read."
          },
          {
            "label": "Parking",
            "text": "Parking lots are open 7:30 am to 9 pm daily. The Twyn Rivers, Bob Hunter Memorial Park and Glen Rouge lots are locked at 9 pm. Lots may close temporarily in bad weather and fill quickly on weekends."
          },
          {
            "label": "Contact",
            "text": "416-264-2020, rouge@pc.gc.ca. In an emergency call 911; Parks Canada Dispatch is 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: closure bulletin",
          "url": "https://parks.canada.ca/pn-np/on/rouge/securite-safety/bulletins"
        },
        "checked": "December 2026"
      }
    }
  ],
  "wildlifeWarning": "Black bears have been sighted recently: stay at least 100 m away and report sightings to the Bear Wise line (1-866-514-2327). Coyotes are most active at dusk and dawn, so keep dogs leashed. Never approach or feed wildlife.",
  "wildlife": [
    {
      "name": "Coyote",
      "level": "caution",
      "chance": "★★★☆☆ Dusk & dawn"
    },
    {
      "name": "Black Bear",
      "level": "caution",
      "chance": "★☆☆☆☆ Recent sightings"
    },
    {
      "name": "White-tailed Deer",
      "level": "safe",
      "chance": "★★★☆☆ Forests (Wikipedia)"
    },
    {
      "name": "Blanding’s Turtle",
      "level": "safe",
      "chance": "★★☆☆☆ Beare wetlands (Wikipedia)"
    }
  ],
  "seasons": [
    {
      "icon": "🍂",
      "name": "Fall",
      "months": "September — November",
      "level": "safe",
      "text": "Parks Canada suggests fall colours between late September and mid-October, with the Vista Trail as a top viewpoint.",
      "rating": 5,
      "note": "Colours"
    },
    {
      "icon": "☀️",
      "name": "Summer",
      "months": "June — August",
      "level": "caution",
      "text": "Midday hikes can be quite hot, and weekend parking fills early.",
      "rating": 4,
      "note": "Hot midday"
    },
    {
      "icon": "🌸",
      "name": "Spring",
      "months": "March — May",
      "level": "olive",
      "text": "Heavy rain or snowmelt can flood the Rouge River.",
      "rating": 3,
      "note": "Flood risk"
    },
    {
      "icon": "❄️",
      "name": "Winter",
      "months": "December — February",
      "level": "danger",
      "text": "Hiking, snowshoeing, birdwatching and cross-country skiing are suggested, but trails are not cleared of ice and snow.",
      "rating": 2,
      "note": "Uncleared trails"
    }
  ],
  "trailsNote": {
    "title": "Free Entry, Leash Dogs, No Fires",
    "text": "Parks Canada lists 14 trails in the park and does not rank them by popularity, so the list starts with the viewpoints and works toward the longer multi-use trails. Food and water are not available on trails, and trails are not salted or cleared in winter."
  },
  "trailsUrl": "https://parks.canada.ca/pn-np/on/rouge/activ/sentiers-trails",
  "trailsLinkLabel": "All Trails On Parks Canada",
  "trails": [
    {
      "name": "Vista Trail",
      "length": "1.5 km one way",
      "time": "1–2 h",
      "area": "Twyn Rivers",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "A moderate trail to a two-level viewing platform. Parks Canada names it a top autumn viewpoint.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Two-level platform",
                "text": "The trail ends at a viewing platform."
              },
              {
                "title": "Fall colours",
                "text": "Late September to mid-October is suggested."
              },
              {
                "title": "Flat loop",
                "text": "The accessibility page describes a flat loop with an observation deck."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Start at Twyn Rivers",
                "text": "While Zoo Road is closed, reach it from Twyn Rivers: 1.2 km, about 45 minutes, with stairs each way."
              },
              {
                "title": "Short option",
                "text": "Glen Eagles Vista Trail is 600 m, 15 to 30 minutes, Easy."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The trail list says 1.5 km one way; the closure bulletin says 1.2 km from Twyn Rivers."
          },
          {
            "label": "Closures",
            "text": "The Parks Canada home page says access to the Zoo Road Day Use Area and to Rouge Beach and Marsh is currently closed. A new visitor centre and day use area are expected to open in 2027."
          },
          {
            "label": "Winter",
            "text": "Trails are not salted or cleared of ice and snow in winter, and food and water are not available on the trails or at the trailheads."
          },
          {
            "label": "Fees",
            "text": "Entry is free: Parks Canada says the park is “free and open to the public 365 days a year”. No parking fee is mentioned on the pages read."
          },
          {
            "label": "Parking",
            "text": "Parking lots are open 7:30 am to 9 pm daily. The Twyn Rivers, Bob Hunter Memorial Park and Glen Rouge lots are locked at 9 pm. Lots may close temporarily in bad weather and fill quickly on weekends."
          },
          {
            "label": "Contact",
            "text": "416-264-2020, rouge@pc.gc.ca. In an emergency call 911; Parks Canada Dispatch is 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: trails",
          "url": "https://parks.canada.ca/pn-np/on/rouge/activ/sentiers-trails"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Mast Trail",
      "length": "2.5 km one way",
      "time": "1–2 h",
      "area": "Glen Rouge",
      "difficulty": "Moderate–Hard",
      "level": "danger",
      "details": {
        "lead": "A former logging route about 200 years old, rated Moderate to Difficult.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Old route",
                "text": "It follows a 200-year-old former logging route."
              },
              {
                "title": "Hills and stairs",
                "text": "The accessibility page describes a dirt path with hills and stairs."
              },
              {
                "title": "Glen Rouge",
                "text": "A paved path leads to the trailhead from Glen Rouge Campground."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Bring water",
                "text": "No food or water on trails."
              },
              {
                "title": "Winter",
                "text": "Trails are not cleared of ice and snow."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Closures",
            "text": "The Parks Canada home page says access to the Zoo Road Day Use Area and to Rouge Beach and Marsh is currently closed. A new visitor centre and day use area are expected to open in 2027."
          },
          {
            "label": "Winter",
            "text": "Trails are not salted or cleared of ice and snow in winter, and food and water are not available on the trails or at the trailheads."
          },
          {
            "label": "Fees",
            "text": "Entry is free: Parks Canada says the park is “free and open to the public 365 days a year”. No parking fee is mentioned on the pages read."
          },
          {
            "label": "Parking",
            "text": "Parking lots are open 7:30 am to 9 pm daily. The Twyn Rivers, Bob Hunter Memorial Park and Glen Rouge lots are locked at 9 pm. Lots may close temporarily in bad weather and fill quickly on weekends."
          },
          {
            "label": "Contact",
            "text": "416-264-2020, rouge@pc.gc.ca. In an emergency call 911; Parks Canada Dispatch is 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: trails",
          "url": "https://parks.canada.ca/pn-np/on/rouge/activ/sentiers-trails"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Tallgrass Trek",
      "length": "3.2 km loop",
      "time": "1–1.5 h",
      "area": "Bob Hunter Memorial Park",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "An easy loop that Parks Canada’s accessibility page describes as flat and open, with granular and paved surfaces.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Flat and open",
                "text": "A mix of granular and paved surfaces."
              },
              {
                "title": "Loop",
                "text": "3.2 km, easy walking."
              },
              {
                "title": "Trailhead",
                "text": "Bob Hunter Memorial Park, Markham."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Lot closes at 9 pm",
                "text": "The Bob Hunter Memorial Park lot is locked at 9 pm."
              },
              {
                "title": "Leash dogs",
                "text": "Pets must be under physical control."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Winter",
            "text": "Trails are not salted or cleared of ice and snow in winter, and food and water are not available on the trails or at the trailheads."
          },
          {
            "label": "Fees",
            "text": "Entry is free: Parks Canada says the park is “free and open to the public 365 days a year”. No parking fee is mentioned on the pages read."
          },
          {
            "label": "Parking",
            "text": "Parking lots are open 7:30 am to 9 pm daily. The Twyn Rivers, Bob Hunter Memorial Park and Glen Rouge lots are locked at 9 pm. Lots may close temporarily in bad weather and fill quickly on weekends."
          },
          {
            "label": "Contact",
            "text": "416-264-2020, rouge@pc.gc.ca. In an emergency call 911; Parks Canada Dispatch is 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: trails",
          "url": "https://parks.canada.ca/pn-np/on/rouge/activ/sentiers-trails"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Northeast Trail",
      "length": "10.7 km one way",
      "time": "4 h",
      "area": "Rouge Park",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "The longest of the listed multi-use trails, through marsh and fields with seven boardwalks.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Seven boardwalks",
                "text": "Marsh and fields are crossed on boardwalks."
              },
              {
                "title": "Cycling",
                "text": "Listed by Parks Canada as popular for cycling."
              },
              {
                "title": "Easy",
                "text": "Rated Easy, 4 hours one way."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Plan the return",
                "text": "The distance is one way."
              },
              {
                "title": "Helmets",
                "text": "Helmets are encouraged for adults and the law for those 18 and under."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Winter",
            "text": "Trails are not salted or cleared of ice and snow in winter, and food and water are not available on the trails or at the trailheads."
          },
          {
            "label": "Not found",
            "text": "Trailhead addresses and parking for the northern end are not stated on the pages read."
          },
          {
            "label": "Fees",
            "text": "Entry is free: Parks Canada says the park is “free and open to the public 365 days a year”. No parking fee is mentioned on the pages read."
          },
          {
            "label": "Parking",
            "text": "Parking lots are open 7:30 am to 9 pm daily. The Twyn Rivers, Bob Hunter Memorial Park and Glen Rouge lots are locked at 9 pm. Lots may close temporarily in bad weather and fill quickly on weekends."
          },
          {
            "label": "Contact",
            "text": "416-264-2020, rouge@pc.gc.ca. In an emergency call 911; Parks Canada Dispatch is 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: trails",
          "url": "https://parks.canada.ca/pn-np/on/rouge/activ/sentiers-trails"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Harvest Trail",
      "length": "5.1 km one way",
      "time": "1.5–2 h",
      "area": "Rouge Park",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "A family-friendly trail, named by Parks Canada as popular for cycling.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Family-friendly",
                "text": "Parks Canada’s own wording."
              },
              {
                "title": "Cycling",
                "text": "One of the multi-use trails named for cycling."
              },
              {
                "title": "Farms",
                "text": "The park protects some of the last working farms in the GTA."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Stay on the trail",
                "text": "Agricultural fields and equipment areas are private."
              },
              {
                "title": "Share the trail",
                "text": "Use only bicycles and permitted e-bikes on designated multi-use trails."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Winter",
            "text": "Trails are not salted or cleared of ice and snow in winter, and food and water are not available on the trails or at the trailheads."
          },
          {
            "label": "Not found",
            "text": "Which e-bikes are permitted is not stated."
          },
          {
            "label": "Fees",
            "text": "Entry is free: Parks Canada says the park is “free and open to the public 365 days a year”. No parking fee is mentioned on the pages read."
          },
          {
            "label": "Parking",
            "text": "Parking lots are open 7:30 am to 9 pm daily. The Twyn Rivers, Bob Hunter Memorial Park and Glen Rouge lots are locked at 9 pm. Lots may close temporarily in bad weather and fill quickly on weekends."
          },
          {
            "label": "Contact",
            "text": "416-264-2020, rouge@pc.gc.ca. In an emergency call 911; Parks Canada Dispatch is 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: cycling",
          "url": "https://parks.canada.ca/pn-np/on/rouge/activ/bicyclette-bike"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Central Trail",
      "status": {
        "label": "Wetland work",
        "level": "caution",
        "until": "2027-04-01"
      },
      "length": "10.5 km one way",
      "time": "3 h",
      "area": "Reesor Road area",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "A multi-use trail, Easy, 10.5 km one way. Wetland restoration work began nearby on December 1, 2026.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Multi-use",
                "text": "Named by Parks Canada as popular for cycling."
              },
              {
                "title": "3 hours",
                "text": "One way."
              },
              {
                "title": "Restoration",
                "text": "Work near Reesor Road and 16th Avenue removes invasive woody plants."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Expect closures",
                "text": "Temporary trail closures or access restrictions may be required throughout the project."
              },
              {
                "title": "Heavy equipment",
                "text": "Later this winter excavators will be used and a new agricultural crossing built."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Status",
            "text": "The badge date of April 1, 2027 is an estimate; the bulletin gives no end date or closure list."
          },
          {
            "label": "Not found",
            "text": "Which sections are closed, and until when."
          },
          {
            "label": "Fees",
            "text": "Entry is free: Parks Canada says the park is “free and open to the public 365 days a year”. No parking fee is mentioned on the pages read."
          },
          {
            "label": "Parking",
            "text": "Parking lots are open 7:30 am to 9 pm daily. The Twyn Rivers, Bob Hunter Memorial Park and Glen Rouge lots are locked at 9 pm. Lots may close temporarily in bad weather and fill quickly on weekends."
          },
          {
            "label": "Contact",
            "text": "416-264-2020, rouge@pc.gc.ca. In an emergency call 911; Parks Canada Dispatch is 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: bulletins",
          "url": "https://parks.canada.ca/pn-np/on/rouge/securite-safety/bulletins"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Monarch Trail",
      "length": "7.4 km",
      "time": "2–3 h",
      "area": "Rouge Park",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "A moderate trail; Parks Canada says portions of it are popular for cycling.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Moderate",
                "text": "Rated Moderate, 2 to 3 hours."
              },
              {
                "title": "Cycling",
                "text": "Portions are named for cycling."
              },
              {
                "title": "7.4 km",
                "text": "Whether it is one way or a loop is not stated."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Check the map",
                "text": "The park trail guide and map is available as a PDF."
              },
              {
                "title": "Share the trail",
                "text": "Keep to designated trails."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Winter",
            "text": "Trails are not salted or cleared of ice and snow in winter, and food and water are not available on the trails or at the trailheads."
          },
          {
            "label": "Not found",
            "text": "Whether the length is one way or a loop."
          },
          {
            "label": "Fees",
            "text": "Entry is free: Parks Canada says the park is “free and open to the public 365 days a year”. No parking fee is mentioned on the pages read."
          },
          {
            "label": "Parking",
            "text": "Parking lots are open 7:30 am to 9 pm daily. The Twyn Rivers, Bob Hunter Memorial Park and Glen Rouge lots are locked at 9 pm. Lots may close temporarily in bad weather and fill quickly on weekends."
          },
          {
            "label": "Contact",
            "text": "416-264-2020, rouge@pc.gc.ca. In an emergency call 911; Parks Canada Dispatch is 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: trail guide",
          "url": "https://parks.canada.ca/pn-np/on/rouge/visit/brochures"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Cedar Trail & Beare Wetlands Loop",
      "length": "4.5 km or 1.5 km",
      "time": "2–2.5 h or 30–45 min",
      "area": "Beare wetlands",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "A moderate trail with a shorter wetlands loop option. Wikipedia says the Beare Road wetland area is significant for Blanding’s turtle.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Two options",
                "text": "4.5 km (2 to 2.5 hours) or 1.5 km (30 to 45 minutes)."
              },
              {
                "title": "Wetlands",
                "text": "The Beare wetlands loop is the shorter option."
              },
              {
                "title": "Turtles",
                "text": "Wikipedia names Blanding’s turtle as threatened in Ontario."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Stay on trail",
                "text": "Keep to designated trails."
              },
              {
                "title": "Leash dogs",
                "text": "Pets must be under physical control."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada does not state turtle information for this trail."
          },
          {
            "label": "Winter",
            "text": "Trails are not salted or cleared of ice and snow in winter, and food and water are not available on the trails or at the trailheads."
          },
          {
            "label": "Fees",
            "text": "Entry is free: Parks Canada says the park is “free and open to the public 365 days a year”. No parking fee is mentioned on the pages read."
          },
          {
            "label": "Parking",
            "text": "Parking lots are open 7:30 am to 9 pm daily. The Twyn Rivers, Bob Hunter Memorial Park and Glen Rouge lots are locked at 9 pm. Lots may close temporarily in bad weather and fill quickly on weekends."
          },
          {
            "label": "Contact",
            "text": "416-264-2020, rouge@pc.gc.ca. In an emergency call 911; Parks Canada Dispatch is 1-877-852-3100."
          }
        ],
        "link": {
          "label": "Parks Canada: trails",
          "url": "https://parks.canada.ca/pn-np/on/rouge/activ/sentiers-trails"
        },
        "checked": "December 2026"
      }
    }
  ],
  "gettingThere": [
    {
      "icon": "🚌",
      "title": "Transit",
      "text": "Parks Canada says you can arrive “by foot, car, train, bus, subway, bike or even canoe”; route numbers are not given.",
      "time": "Routes not listed"
    },
    {
      "icon": "🚗",
      "title": "By Car",
      "text": "Day use areas in Toronto, Markham and Uxbridge; lots open 7:30 am to 9 pm.",
      "time": "Lots lock at 9 pm"
    },
    {
      "icon": "🚲",
      "title": "By Bike",
      "text": "Cycling is welcome on multi-use trails, marked with a cycling icon.",
      "time": "Helmets under 18"
    }
  ],
  "entryPass": {
    "title": "Free Entry",
    "text": "No pass or entry fee: the park is free and open to the public 365 days a year. Group visits and events need to contact Parks Canada.",
    "buyText": "Call 416-264-2020 or email rouge@pc.gc.ca.",
    "url": "https://parks.canada.ca/pn-np/on/rouge"
  },
  "stay": [
    {
      "icon": "⛺",
      "title": "Camping",
      "text": "A Glen Rouge Campground is mentioned on the accessibility page, but dates, fees and reservations were not found. Parks Canada’s Learn-to-Camp program is coming to a close in the park.",
      "links": [
        {
          "label": "Parks Canada",
          "url": "https://parks.canada.ca/pn-np/on/rouge/visit/brochures",
          "level": "safe"
        }
      ]
    }
  ],
  "practical": [
    {
      "icon": "📞",
      "title": "Park Office",
      "lines": [
        "416-264-2020",
        "rouge@pc.gc.ca"
      ]
    },
    {
      "icon": "🚨",
      "title": "Emergency",
      "lines": [
        "911",
        "Parks Canada Dispatch: 1-877-852-3100"
      ]
    },
    {
      "icon": "🔥",
      "title": "No Fires",
      "text": "No fires of any kind, including charcoal barbecues, candles and biomass stoves."
    },
    {
      "icon": "🐕",
      "title": "Dogs",
      "text": "Pets must be under physical control at all times; pick up waste."
    },
    {
      "icon": "🚫",
      "title": "Closures",
      "text": "Zoo Road Day Use Area and Rouge Beach and Marsh are currently closed."
    },
    {
      "icon": "🧺",
      "iconSrc": "/icons/attractions/ph_basket-thin.svg",
      "title": "Picnics",
      "text": "Picnic areas and group spaces cannot be reserved; tables are first come, first served."
    }
  ],
  "gallery": []
};

export default ROUGE;
