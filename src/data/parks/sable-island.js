// Sable Island National Park Reserve — данные страницы /park/sable-island
//
// Фото: фото пользователя (/ns/parks/sable-island.jpg, 2800 px) — три лошади на
// песчаной отмели у воды, вдали стая птиц. МЕСТО НЕ ПОДТВЕРЖДЕНО: пользователь
// не указал источник. Птицы на отмели похожи на пеликанов, а тёплый свет и
// приливные отмели не типичны для Sable Island — проверить перед публикацией.
//
// ИСТОЧНИКИ (декабрь 2026), Parks Canada: главная, directions, heures-hours,
// tarifs-fees, activ, chevaux-horses, directives-essentielles-critical-guidelines,
// форма заявки для частных судов. 290 км на ЮВ от Halifax, 350+ кораблекрушений,
// все посетители — через лицензированного оператора или с письменным
// разрешением, лагерь запрещён, бронь на май–октябрь 2027 открывается
// 14 декабря 2026, 9:00 Atlantic Time.
// Wikipedia: резерват с 20 июня 2013, ~30 км², ~43 км длиной.
// КОНФЛИКТЫ: лошади 550 (Wikipedia, 2016) и ~420 (Parks Canada, 2024);
// сезон «июнь–октябрь» и «конец мая–конец октября + январь»; ночёвка (только
// на судне) vs тариф за проживание; подпись «January 2025» над датами 2027.
// НЕ найдено: длины/время походов, телефоны операторов, лимиты, часы офиса,
// правила дронов, дистанции для тюленей. Дата бейджа сезона — оценка.

export const SABLE_ISLAND = {
  "slug": "sable-island",
  "name": "Sable Island National Park Reserve",
  "shortName": "Sable Island",
  "province": "Nova Scotia",
  "tag": "Island Of Wild Horses · Park Reserve Since 2013",
  "heroImage": "/ns/parks/sable-island.jpg",
  "heroPosition": "center 90%",
  "heroCaption": "Sable Island National Park Reserve · NS",
  "description": "A thin crescent of shifting sand at the edge of the Continental Shelf, 290 km southeast of Halifax. Sable Island is home to wild horses, hundreds of thousands of seals and the wrecks of more than 350 ships, and every visit goes through a Parks Canada–licensed operator or written approval.",
  "actions": [
    {
      "label": "Plan Your Visit",
      "href": "#getting-there"
    },
    {
      "label": "See Ways To Visit",
      "href": "#trails"
    }
  ],
  "quickFacts": [
    {
      "label": "Established",
      "value": "2013"
    },
    {
      "label": "From Halifax",
      "value": "290 km"
    },
    {
      "label": "Area",
      "value": "~30 km²"
    },
    {
      "label": "Horses (2024)",
      "value": "~420"
    },
    {
      "label": "Day Use",
      "value": "$37 / Person"
    },
    {
      "label": "Camping",
      "value": "Not Permitted"
    }
  ],
  "badges": [
    "Wild Horses",
    "Shipwrecks",
    "Permission Required"
  ],
  "bestSeasons": [
    {
      "icon": "☀️",
      "label": "Summer",
      "level": "safe",
      "rating": 5
    },
    {
      "icon": "🍂",
      "label": "Fall",
      "level": "caution",
      "rating": 3
    },
    {
      "icon": "🌸",
      "label": "Spring",
      "level": "olive",
      "rating": 2
    },
    {
      "icon": "❄️",
      "label": "Winter",
      "level": "danger",
      "rating": 1
    }
  ],
  "spotlight": {
    "tag": "Graveyard Of The Atlantic",
    "emoji": "🐎",
    "title": "Horses, Seals And Shipwrecks",
    "text": "Parks Canada says more than 350 shipwrecks lie off Sable Island’s shores, hundreds of thousands of seals gather there for the breeding season, and about 420 wild horses were counted in 2024. Wikipedia says it became a national park reserve on June 20, 2013.",
    "stats": [
      {
        "value": "350+",
        "label": "Shipwrecks",
        "level": "purple"
      },
      {
        "value": "~420",
        "label": "Wild horses (2024)",
        "level": "gold"
      },
      {
        "value": "290 km",
        "label": "Southeast of Halifax",
        "level": "blue"
      },
      {
        "value": "20 m",
        "label": "Minimum distance from horses",
        "level": "danger"
      }
    ]
  },
  "attractions": [
    {
      "name": "Wild Horses Of Sable Island",
      "icon": "🐎",
      "iconSrc": "/icons/attractions/ph_horse-thin.svg",
      "tag": "Iconic",
      "tagLevel": "gold",
      "meta": "About 420 horses in the 2024 count · Keep at least 20 m away · Foals born April to July",
      "details": {
        "lead": "Parks Canada’s horses page gives a population of about 420 in the 2024 count, with a recent range of 374 to 590. Visitors must stay at least 20 m away, and touching or feeding horses is prohibited.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "About 420 horses",
                "text": "The 2024 count was about 420, within a recent range of 374 to 590."
              },
              {
                "title": "Foals",
                "text": "Most foals are born from April to July."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "20 metres",
                "text": "Stay at least 20 m from horses."
              },
              {
                "title": "No feeding",
                "text": "Touching and feeding are prohibited."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "Wikipedia says over 550 horses in a 2016 report, while Parks Canada gives about 420 for 2024."
          },
          {
            "label": "Reservations",
            "text": "Parks Canada says travel dates for May to October 2027 open for reservations on Monday, December 14, 2026, at 9 am Atlantic Time. Delays and cancellations are common because of weather."
          },
          {
            "label": "Permission required",
            "text": "All visitors must travel with a Parks Canada–licensed operator or obtain approval from Parks Canada. Independent trips are not allowed without written authorization, and entry is prohibited without approval. Camping is not permitted."
          },
          {
            "label": "Out of date",
            "text": "The visitor-dates page still shows a “January 2025” caption above January 2027 trips, and the main page says visits run from June to October while other pages list January and late-May to early-November trips."
          },
          {
            "label": "Safety",
            "text": "Parks Canada says you are responsible for your own safety. Horses must be kept at least 20 m away, and touching or feeding them is prohibited."
          },
          {
            "label": "Fees",
            "text": "Day use: $37.00 per person per day (collected by the operator for air and tour trips). Landing support: $648.50 per landing for fixed-wing, $342.00 for helicopter and $205.25 for a private vessel. Guided program: $314.00 per group for 2 hours. Accommodations: $298.50 per person per night “when applicable”. Youth are free (the age limit was not confirmed)."
          },
          {
            "label": "Contact",
            "text": "General inquiries 902-497-4906, sable@pc.gc.ca. Emergencies on or near the island: 902-492-4678 (On-island Operations Coordinator) or Marine Radio VHF channel 8. Joint Rescue Coordination Centre 1-800-565-1582, Parks Canada Dispatch 1-800-852-3100. Office hours are not stated."
          }
        ],
        "link": {
          "label": "Parks Canada: horses",
          "url": "https://parks.canada.ca/pn-np/ns/sable/nature/animaux-animals/chevaux-horses"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Seal Colonies",
      "icon": "🦭",
      "iconSrc": "/icons/attractions/seal-thin.svg",
      "tag": "Wildlife",
      "tagLevel": "blue",
      "meta": "Hundreds of thousands of seals gather for the breeding season · Grey and harbour seals · Atlantic walrus page linked",
      "details": {
        "lead": "Parks Canada says hundreds of thousands of seals gather on Sable Island for the breeding season. Its horses page links pages on harbour seals, birds, invertebrates, fish and Atlantic walrus.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Breeding season",
                "text": "Hundreds of thousands of seals gather on the island."
              },
              {
                "title": "More species",
                "text": "Pages on harbour seals, Atlantic walrus, birds, invertebrates and fish are linked."
              },
              {
                "title": "Landing is by wet landing",
                "text": "There is no wharf, so landings are wet landings."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Keep back",
                "text": "Parks Canada gives no distance for seals on the pages read, so follow staff instructions and keep well back."
              },
              {
                "title": "Wait for staff",
                "text": "Visitors may not land until Parks staff are in position to greet them."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Seal species counts, the best months and seal-safe distances are not stated on the pages read."
          },
          {
            "label": "Reservations",
            "text": "Parks Canada says travel dates for May to October 2027 open for reservations on Monday, December 14, 2026, at 9 am Atlantic Time. Delays and cancellations are common because of weather."
          },
          {
            "label": "Permission required",
            "text": "All visitors must travel with a Parks Canada–licensed operator or obtain approval from Parks Canada. Independent trips are not allowed without written authorization, and entry is prohibited without approval. Camping is not permitted."
          },
          {
            "label": "Out of date",
            "text": "The visitor-dates page still shows a “January 2025” caption above January 2027 trips, and the main page says visits run from June to October while other pages list January and late-May to early-November trips."
          },
          {
            "label": "Safety",
            "text": "Parks Canada says you are responsible for your own safety. Horses must be kept at least 20 m away, and touching or feeding them is prohibited."
          },
          {
            "label": "Fees",
            "text": "Day use: $37.00 per person per day (collected by the operator for air and tour trips). Landing support: $648.50 per landing for fixed-wing, $342.00 for helicopter and $205.25 for a private vessel. Guided program: $314.00 per group for 2 hours. Accommodations: $298.50 per person per night “when applicable”. Youth are free (the age limit was not confirmed)."
          },
          {
            "label": "Contact",
            "text": "General inquiries 902-497-4906, sable@pc.gc.ca. Emergencies on or near the island: 902-492-4678 (On-island Operations Coordinator) or Marine Radio VHF channel 8. Joint Rescue Coordination Centre 1-800-565-1582, Parks Canada Dispatch 1-800-852-3100. Office hours are not stated."
          }
        ],
        "link": {
          "label": "Parks Canada: wildlife",
          "url": "https://parks.canada.ca/pn-np/ns/sable/nature/animaux-animals/chevaux-horses"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Shipwreck Graveyard",
      "icon": "⚓",
      "tag": "History",
      "tagLevel": "purple",
      "meta": "More than 350 shipwrecks off its shores · 290 km southeast of Halifax · Edge of the Continental Shelf",
      "details": {
        "lead": "Parks Canada describes Sable Island as a thin crescent of shifting sand at the edge of the Continental Shelf, 290 km southeast of Halifax, with more than 350 shipwrecks off its shores.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "350+ wrecks",
                "text": "More than 350 shipwrecks lie off the island’s shores."
              },
              {
                "title": "Edge of the shelf",
                "text": "The island sits at the edge of the Continental Shelf."
              },
              {
                "title": "Lighthouses",
                "text": "Wikipedia lists East End and West End lights, the West light decommissioned in 2004."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Virtual visit",
                "text": "Parks Canada offers a free virtual visit, including a 360-degree flyover."
              },
              {
                "title": "Shipwreck pages",
                "text": "Parks Canada’s culture and shipwreck pages were not read."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "Parks Canada says more than 350 shipwrecks, while Wikipedia says an estimated 350 vessels and also “over 350 recorded shipwrecks”."
          },
          {
            "label": "Not found",
            "text": "Where wrecks can be seen and what visitors can do around them are not stated."
          },
          {
            "label": "Reservations",
            "text": "Parks Canada says travel dates for May to October 2027 open for reservations on Monday, December 14, 2026, at 9 am Atlantic Time. Delays and cancellations are common because of weather."
          },
          {
            "label": "Permission required",
            "text": "All visitors must travel with a Parks Canada–licensed operator or obtain approval from Parks Canada. Independent trips are not allowed without written authorization, and entry is prohibited without approval. Camping is not permitted."
          },
          {
            "label": "Out of date",
            "text": "The visitor-dates page still shows a “January 2025” caption above January 2027 trips, and the main page says visits run from June to October while other pages list January and late-May to early-November trips."
          },
          {
            "label": "Fees",
            "text": "Day use: $37.00 per person per day (collected by the operator for air and tour trips). Landing support: $648.50 per landing for fixed-wing, $342.00 for helicopter and $205.25 for a private vessel. Guided program: $314.00 per group for 2 hours. Accommodations: $298.50 per person per night “when applicable”. Youth are free (the age limit was not confirmed)."
          },
          {
            "label": "Contact",
            "text": "General inquiries 902-497-4906, sable@pc.gc.ca. Emergencies on or near the island: 902-492-4678 (On-island Operations Coordinator) or Marine Radio VHF channel 8. Joint Rescue Coordination Centre 1-800-565-1582, Parks Canada Dispatch 1-800-852-3100. Office hours are not stated."
          }
        ],
        "link": {
          "label": "Parks Canada: Sable Island",
          "url": "https://parks.canada.ca/pn-np/ns/sable"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "A Crescent Of Shifting Sand",
      "icon": "🏖️",
      "tag": "Landscape",
      "tagLevel": "olive",
      "meta": "About 43 km long and 1.2 km at its widest (Wikipedia) · Outhouses, restrooms and a picnic area",
      "details": {
        "lead": "Parks Canada calls Sable Island a thin crescent of shifting sand. Wikipedia gives its length as about 43 km, with a widest point of 1.21 km and an area of roughly 30 km².",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Shifting sand",
                "text": "Parks Canada’s own description is a thin crescent of shifting sand at the edge of the Continental Shelf."
              },
              {
                "title": "Facilities",
                "text": "Outhouses, restrooms, a picnic area, a gift shop and landing support are listed."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Map",
                "text": "Parks Canada links a geoPDF hiking map."
              },
              {
                "title": "Day use only",
                "text": "The main page says only day visits are allowed, unless you overnight on a ship."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "Wikipedia gives the area as 30 km², about 31 km² of land, and another passage says 34 km²."
          },
          {
            "label": "Not found",
            "text": "Hike lengths, times and difficulty are not stated on the pages read."
          },
          {
            "label": "Reservations",
            "text": "Parks Canada says travel dates for May to October 2027 open for reservations on Monday, December 14, 2026, at 9 am Atlantic Time. Delays and cancellations are common because of weather."
          },
          {
            "label": "Permission required",
            "text": "All visitors must travel with a Parks Canada–licensed operator or obtain approval from Parks Canada. Independent trips are not allowed without written authorization, and entry is prohibited without approval. Camping is not permitted."
          },
          {
            "label": "Out of date",
            "text": "The visitor-dates page still shows a “January 2025” caption above January 2027 trips, and the main page says visits run from June to October while other pages list January and late-May to early-November trips."
          },
          {
            "label": "Fees",
            "text": "Day use: $37.00 per person per day (collected by the operator for air and tour trips). Landing support: $648.50 per landing for fixed-wing, $342.00 for helicopter and $205.25 for a private vessel. Guided program: $314.00 per group for 2 hours. Accommodations: $298.50 per person per night “when applicable”. Youth are free (the age limit was not confirmed)."
          },
          {
            "label": "Contact",
            "text": "General inquiries 902-497-4906, sable@pc.gc.ca. Emergencies on or near the island: 902-492-4678 (On-island Operations Coordinator) or Marine Radio VHF channel 8. Joint Rescue Coordination Centre 1-800-565-1582, Parks Canada Dispatch 1-800-852-3100. Office hours are not stated."
          }
        ],
        "link": {
          "label": "Parks Canada: activities",
          "url": "https://parks.canada.ca/pn-np/ns/sable/activ"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Flights From Halifax",
      "icon": "✈️",
      "tag": "Access",
      "tagLevel": "danger",
      "meta": "Fixed-wing day trips and helicopter visits from Halifax Stanfield · 75 to 120 minutes each way · Weather delays are common",
      "status": {
        "label": "Bookings open Dec 14",
        "level": "caution",
        "until": "2026-12-15"
      },
      "details": {
        "lead": "Parks Canada says all visitors must travel with a licensed operator. Sable Aviation flies fixed-wing day trips from Halifax Stanfield (75 to 120 minutes, up to 7 seats), and Vision Air Services runs helicopter trips (75 to 90 minutes, up to 8 seats).",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Fixed-wing",
                "text": "Sable Aviation, Saturdays (Sunday alternate), June to October, day trips only."
              },
              {
                "title": "Helicopter",
                "text": "Vision Air Services, Tuesdays and Thursdays (Wednesday and Friday alternates), January to February and June to October."
              },
              {
                "title": "January dates",
                "text": "The visitor-dates page lists January 16, 23 and 30, 2027."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Book early",
                "text": "May to October 2027 dates open for reservations on December 14, 2026 at 9 am Atlantic Time."
              },
              {
                "title": "Allow for delays",
                "text": "Delays and cancellations are common because of weather."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "The badge shows when 2027 reservations open. The main page says visits run June to October, while other pages list January trips and late-May to early-November visits."
          },
          {
            "label": "Landing support",
            "text": "Landing support is $648.50 per landing for fixed-wing and $342.00 for helicopter, on top of day use."
          },
          {
            "label": "Not found",
            "text": "Operator prices and phone numbers are not stated; operators’ websites are sableaviation.ca and visionairhelicopters.ca."
          },
          {
            "label": "Permission required",
            "text": "All visitors must travel with a Parks Canada–licensed operator or obtain approval from Parks Canada. Independent trips are not allowed without written authorization, and entry is prohibited without approval. Camping is not permitted."
          },
          {
            "label": "Out of date",
            "text": "The visitor-dates page still shows a “January 2025” caption above January 2027 trips, and the main page says visits run from June to October while other pages list January and late-May to early-November trips."
          },
          {
            "label": "Contact",
            "text": "General inquiries 902-497-4906, sable@pc.gc.ca. Emergencies on or near the island: 902-492-4678 (On-island Operations Coordinator) or Marine Radio VHF channel 8. Joint Rescue Coordination Centre 1-800-565-1582, Parks Canada Dispatch 1-800-852-3100. Office hours are not stated."
          }
        ],
        "link": {
          "label": "Parks Canada: getting there",
          "url": "https://parks.canada.ca/pn-np/ns/sable/visit/directions"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Boat & Ship Landings",
      "icon": "⛵",
      "tag": "Sea",
      "tagLevel": "blue",
      "meta": "Sable Ocean Adventures multi-day voyages · Private vessels need written permission · No wharf, wet landings only",
      "details": {
        "lead": "Parks Canada lists several sea options: a chartered tour boat (Sable Ocean Adventures), private vessels with written permission, and small expedition ships of 20 to 200 passengers. All landings are wet landings by zodiac or dinghy because there is no wharf.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Tour boat",
                "text": "Sable Ocean Adventures runs multi-day voyages, with landings depending on sea conditions."
              },
              {
                "title": "Private vessels",
                "text": "Complete the request form for written permission, and landings are not guaranteed."
              },
              {
                "title": "Expedition ships",
                "text": "Approval is needed 9 months before the requested landing date; email sable@pc.gc.ca."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Anchor",
                "text": "Anchor offshore on the north side at longitude 60.01 W, 500 m from the bars."
              },
              {
                "title": "Radio",
                "text": "Call the island on Marine Radio channel 8 or 16 within 10 nautical miles."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Landing rules",
            "text": "Life jackets are required for all boat passengers on beach landings. Landing support is $205.25 for a private vessel."
          },
          {
            "label": "Not found",
            "text": "Tour boat prices and dates are not stated."
          },
          {
            "label": "Permission required",
            "text": "All visitors must travel with a Parks Canada–licensed operator or obtain approval from Parks Canada. Independent trips are not allowed without written authorization, and entry is prohibited without approval. Camping is not permitted."
          },
          {
            "label": "Out of date",
            "text": "The visitor-dates page still shows a “January 2025” caption above January 2027 trips, and the main page says visits run from June to October while other pages list January and late-May to early-November trips."
          },
          {
            "label": "Contact",
            "text": "General inquiries 902-497-4906, sable@pc.gc.ca. Emergencies on or near the island: 902-492-4678 (On-island Operations Coordinator) or Marine Radio VHF channel 8. Joint Rescue Coordination Centre 1-800-565-1582, Parks Canada Dispatch 1-800-852-3100. Office hours are not stated."
          }
        ],
        "link": {
          "label": "Parks Canada: critical landing guidelines",
          "url": "https://parks.canada.ca/pn-np/ns/sable/visit/directives-essentielles-critical-guidelines"
        },
        "checked": "December 2026"
      }
    }
  ],
  "wildlifeWarning": "Keep at least 20 m from the wild horses, and never touch or feed them. Hundreds of thousands of seals gather on the island for the breeding season. Parks Canada says you are responsible for your own safety, and weather delays are common.",
  "wildlife": [
    {
      "name": "Wild Horse",
      "level": "caution",
      "chance": "★★★★☆ Dunes"
    },
    {
      "name": "Grey Seal",
      "level": "safe",
      "chance": "★★★★☆ Beaches"
    },
    {
      "name": "Harbour Seal",
      "level": "safe",
      "chance": "★★★☆☆ Beaches"
    }
  ],
  "seasons": [
    {
      "icon": "☀️",
      "name": "Summer",
      "months": "June — August",
      "level": "safe",
      "text": "The main visiting season, with fixed-wing and helicopter trips, tour boats and foals born April to July.",
      "rating": 5,
      "note": "Main season"
    },
    {
      "icon": "🍂",
      "name": "Fall",
      "months": "September — October",
      "level": "caution",
      "text": "Visits continue to the end of October, and private vessels until early November.",
      "rating": 3,
      "note": "Season ends"
    },
    {
      "icon": "🌸",
      "name": "Spring",
      "months": "Late May",
      "level": "olive",
      "text": "Visits start from the end of May, three times a week.",
      "rating": 2,
      "note": "Season opens"
    },
    {
      "icon": "❄️",
      "name": "Winter",
      "months": "January",
      "level": "danger",
      "text": "A few select helicopter dates run in January, such as January 16, 23 and 30, 2027.",
      "rating": 1,
      "note": "Select dates"
    }
  ],
  "trailsNote": {
    "title": "Every Visit Needs Permission",
    "text": "Sable Island has no independent access: all visitors must travel with a Parks Canada–licensed operator or get written approval, and camping is not permitted. Parks Canada does not rank experiences by popularity, so this list starts with the flights, then guided tours, boats and the virtual visit."
  },
  "trailsUrl": "https://parks.canada.ca/pn-np/ns/sable",
  "trailsLinkLabel": "Plan Your Trip On Parks Canada",
  "trailsTag": "Ways To Visit",
  "trailsTitle": {
    "lead": "How To",
    "highlight": "Visit Sable Island"
  },
  "trails": [
    {
      "name": "Fixed-Wing Day Trip From Halifax",
      "status": {
        "label": "Off season",
        "level": "caution",
        "until": "2027-06-01"
      },
      "length": "75–120 min each way",
      "time": "Day trip",
      "area": "Halifax Stanfield",
      "difficulty": "Licensed",
      "level": "blue",
      "details": {
        "lead": "Sable Aviation is the only licensed fixed-wing operator. It leaves from Halifax Stanfield Airport on Saturdays (Sundays as the alternate), June to October, with up to 7 seats.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Day trip only",
                "text": "Fixed-wing visits are day trips."
              },
              {
                "title": "Seats",
                "text": "Up to 7 seats."
              },
              {
                "title": "Halifax Stanfield",
                "text": "It departs from Halifax Stanfield International Airport."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Book early",
                "text": "Reservations for May to October 2027 open December 14, 2026 at 9 am Atlantic Time."
              },
              {
                "title": "Weather",
                "text": "Delays and cancellations are common."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "The badge date of June 1, 2027 is an estimate for the start of fixed-wing season. Parks Canada says visits run from late May."
          },
          {
            "label": "Not found",
            "text": "Prices are not stated; the operator’s site is sableaviation.ca."
          },
          {
            "label": "Permission required",
            "text": "All visitors must travel with a Parks Canada–licensed operator or obtain approval from Parks Canada. Independent trips are not allowed without written authorization, and entry is prohibited without approval. Camping is not permitted."
          },
          {
            "label": "Out of date",
            "text": "The visitor-dates page still shows a “January 2025” caption above January 2027 trips, and the main page says visits run from June to October while other pages list January and late-May to early-November trips."
          },
          {
            "label": "Fees",
            "text": "Day use: $37.00 per person per day (collected by the operator for air and tour trips). Landing support: $648.50 per landing for fixed-wing, $342.00 for helicopter and $205.25 for a private vessel. Guided program: $314.00 per group for 2 hours. Accommodations: $298.50 per person per night “when applicable”. Youth are free (the age limit was not confirmed)."
          },
          {
            "label": "Contact",
            "text": "General inquiries 902-497-4906, sable@pc.gc.ca. Emergencies on or near the island: 902-492-4678 (On-island Operations Coordinator) or Marine Radio VHF channel 8. Joint Rescue Coordination Centre 1-800-565-1582, Parks Canada Dispatch 1-800-852-3100. Office hours are not stated."
          }
        ],
        "link": {
          "label": "Parks Canada: getting there",
          "url": "https://parks.canada.ca/pn-np/ns/sable/visit/directions"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Helicopter Visit",
      "status": {
        "label": "Bookings open Dec 14",
        "level": "caution",
        "until": "2026-12-15"
      },
      "length": "75–90 min each way",
      "time": "Day trip",
      "area": "Halifax Stanfield",
      "difficulty": "Licensed",
      "level": "blue",
      "details": {
        "lead": "Vision Air Services is the only licensed helicopter operator. It leaves from Halifax Stanfield on Tuesdays and Thursdays (Wednesdays and Fridays as alternates), in January and February and from June to October, with up to 8 seats.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "January trips",
                "text": "January 16, 23 and 30, 2027 are listed."
              },
              {
                "title": "Seats",
                "text": "Up to 8 seats."
              },
              {
                "title": "Operator",
                "text": "Vision Air Services, visionairhelicopters.ca."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Reservations",
                "text": "May to October 2027 open December 14, 2026."
              },
              {
                "title": "Landing support",
                "text": "Landing support is $342.00 on top of day use."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Seat prices and phone numbers are not stated."
          },
          {
            "label": "Permission required",
            "text": "All visitors must travel with a Parks Canada–licensed operator or obtain approval from Parks Canada. Independent trips are not allowed without written authorization, and entry is prohibited without approval. Camping is not permitted."
          },
          {
            "label": "Out of date",
            "text": "The visitor-dates page still shows a “January 2025” caption above January 2027 trips, and the main page says visits run from June to October while other pages list January and late-May to early-November trips."
          },
          {
            "label": "Fees",
            "text": "Day use: $37.00 per person per day (collected by the operator for air and tour trips). Landing support: $648.50 per landing for fixed-wing, $342.00 for helicopter and $205.25 for a private vessel. Guided program: $314.00 per group for 2 hours. Accommodations: $298.50 per person per night “when applicable”. Youth are free (the age limit was not confirmed)."
          },
          {
            "label": "Contact",
            "text": "General inquiries 902-497-4906, sable@pc.gc.ca. Emergencies on or near the island: 902-492-4678 (On-island Operations Coordinator) or Marine Radio VHF channel 8. Joint Rescue Coordination Centre 1-800-565-1582, Parks Canada Dispatch 1-800-852-3100. Office hours are not stated."
          }
        ],
        "link": {
          "label": "Parks Canada: getting there",
          "url": "https://parks.canada.ca/pn-np/ns/sable/visit/directions"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Guided Tours On The Island",
      "length": "2 hours",
      "time": "Guided",
      "area": "Landing beach",
      "difficulty": "Guided",
      "level": "blue",
      "details": {
        "lead": "Parks Canada lists Kattuk Expeditions and Picture Perfect Tours as licensed guided-trip operators. A Parks Canada guided program is $314.00 per group for 2 hours, and groups with an approved third-party guide are exempt.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Licensed guides",
                "text": "Kattuk Expeditions and Picture Perfect Tours."
              },
              {
                "title": "Parks program",
                "text": "$314.00 per group for a 2-hour guided program."
              },
              {
                "title": "Day use",
                "text": "$37.00 per person for day use applies."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Approved guides",
                "text": "Groups with an approved third-party guide are exempt from the guided-program fee."
              },
              {
                "title": "Websites",
                "text": "kattukexpeditions.com and pictureperfecttours.ca."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Operator phone numbers and trip prices are not stated."
          },
          {
            "label": "Permission required",
            "text": "All visitors must travel with a Parks Canada–licensed operator or obtain approval from Parks Canada. Independent trips are not allowed without written authorization, and entry is prohibited without approval. Camping is not permitted."
          },
          {
            "label": "Out of date",
            "text": "The visitor-dates page still shows a “January 2025” caption above January 2027 trips, and the main page says visits run from June to October while other pages list January and late-May to early-November trips."
          },
          {
            "label": "Contact",
            "text": "General inquiries 902-497-4906, sable@pc.gc.ca. Emergencies on or near the island: 902-492-4678 (On-island Operations Coordinator) or Marine Radio VHF channel 8. Joint Rescue Coordination Centre 1-800-565-1582, Parks Canada Dispatch 1-800-852-3100. Office hours are not stated."
          }
        ],
        "link": {
          "label": "Parks Canada: activities",
          "url": "https://parks.canada.ca/pn-np/ns/sable/activ"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Multi-Day Voyage On A Tour Boat",
      "length": "Multi-day",
      "time": "Summer",
      "area": "Offshore",
      "difficulty": "Licensed",
      "level": "blue",
      "details": {
        "lead": "Sable Ocean Adventures is the only Parks-licensed chartered vessel. It runs multi-day voyages, with landings depending on sea conditions, and multi-day visits are possible when overnighting aboard the ship.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Overnight aboard",
                "text": "Multiple-day visits are possible when overnighting on the ship."
              },
              {
                "title": "Sea conditions",
                "text": "Landings depend on sea conditions."
              },
              {
                "title": "Licensed",
                "text": "The only chartered vessel licensed by Parks Canada."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Website",
                "text": "sableoceanadventures.com."
              },
              {
                "title": "Camping banned",
                "text": "Camping on the island is not permitted."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Rates, dates and the length of voyages are not stated."
          },
          {
            "label": "Permission required",
            "text": "All visitors must travel with a Parks Canada–licensed operator or obtain approval from Parks Canada. Independent trips are not allowed without written authorization, and entry is prohibited without approval. Camping is not permitted."
          },
          {
            "label": "Out of date",
            "text": "The visitor-dates page still shows a “January 2025” caption above January 2027 trips, and the main page says visits run from June to October while other pages list January and late-May to early-November trips."
          },
          {
            "label": "Contact",
            "text": "General inquiries 902-497-4906, sable@pc.gc.ca. Emergencies on or near the island: 902-492-4678 (On-island Operations Coordinator) or Marine Radio VHF channel 8. Joint Rescue Coordination Centre 1-800-565-1582, Parks Canada Dispatch 1-800-852-3100. Office hours are not stated."
          }
        ],
        "link": {
          "label": "Parks Canada: getting there",
          "url": "https://parks.canada.ca/pn-np/ns/sable/visit/directions"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Private Vessel Landing",
      "length": "Wet landing",
      "time": "Late May – Oct",
      "area": "North side",
      "difficulty": "Experienced",
      "level": "caution",
      "details": {
        "lead": "Private vessels need written permission from Parks Canada in advance, using the request form. Landings are not guaranteed, and there is no wharf.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Request form",
                "text": "Complete the private vessel request form; it is not for charters or commercial ventures."
              },
              {
                "title": "Anchorage",
                "text": "Anchor offshore on the north side at longitude 60.01 W."
              },
              {
                "title": "Radio",
                "text": "Call the island on channel 8 or 16 within 10 nautical miles."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Distance",
                "text": "Stay 500 m from the bars."
              },
              {
                "title": "Life jackets",
                "text": "Required for all boat passengers on beach landings."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "The visitor-dates page lists visits three times a week from the end of May to the end of October."
          },
          {
            "label": "Fees",
            "text": "Landing support is $205.25 per landing, plus $37.00 per person for day use."
          },
          {
            "label": "Permission required",
            "text": "All visitors must travel with a Parks Canada–licensed operator or obtain approval from Parks Canada. Independent trips are not allowed without written authorization, and entry is prohibited without approval. Camping is not permitted."
          },
          {
            "label": "Out of date",
            "text": "The visitor-dates page still shows a “January 2025” caption above January 2027 trips, and the main page says visits run from June to October while other pages list January and late-May to early-November trips."
          },
          {
            "label": "Contact",
            "text": "General inquiries 902-497-4906, sable@pc.gc.ca. Emergencies on or near the island: 902-492-4678 (On-island Operations Coordinator) or Marine Radio VHF channel 8. Joint Rescue Coordination Centre 1-800-565-1582, Parks Canada Dispatch 1-800-852-3100. Office hours are not stated."
          }
        ],
        "link": {
          "label": "Parks Canada: critical landing guidelines",
          "url": "https://parks.canada.ca/pn-np/ns/sable/visit/directives-essentielles-critical-guidelines"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Expedition Ship Visit",
      "length": "20–200 passengers",
      "time": "Approval 9 months ahead",
      "area": "Offshore",
      "difficulty": "Licensed",
      "level": "blue",
      "details": {
        "lead": "Small expedition ships carrying 20 to 200 passengers need Parks Canada approval 9 months before the requested landing date. Contact sable@pc.gc.ca.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Group size",
                "text": "From 20 to 200 passengers."
              },
              {
                "title": "Lead time",
                "text": "Approval is needed 9 months ahead."
              },
              {
                "title": "Contact",
                "text": "sable@pc.gc.ca."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Wet landings",
                "text": "There is no wharf, so landings are by zodiac or dinghy."
              },
              {
                "title": "Wait for staff",
                "text": "Visitors may not land until Parks staff are in place."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Which ships operate, and what they charge, are not stated."
          },
          {
            "label": "Permission required",
            "text": "All visitors must travel with a Parks Canada–licensed operator or obtain approval from Parks Canada. Independent trips are not allowed without written authorization, and entry is prohibited without approval. Camping is not permitted."
          },
          {
            "label": "Out of date",
            "text": "The visitor-dates page still shows a “January 2025” caption above January 2027 trips, and the main page says visits run from June to October while other pages list January and late-May to early-November trips."
          },
          {
            "label": "Contact",
            "text": "General inquiries 902-497-4906, sable@pc.gc.ca. Emergencies on or near the island: 902-492-4678 (On-island Operations Coordinator) or Marine Radio VHF channel 8. Joint Rescue Coordination Centre 1-800-565-1582, Parks Canada Dispatch 1-800-852-3100. Office hours are not stated."
          }
        ],
        "link": {
          "label": "Parks Canada: getting there",
          "url": "https://parks.canada.ca/pn-np/ns/sable/visit/directions"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Virtual Visit",
      "length": "Online",
      "time": "Any time",
      "area": "From home",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "Parks Canada offers a free virtual visit through Google Arts & Culture and a 360-degree flyover on its activities page.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Free",
                "text": "The virtual visit is free."
              },
              {
                "title": "360 flyover",
                "text": "A 360-degree flyover is on the activities page."
              },
              {
                "title": "Google Arts & Culture",
                "text": "A virtual tour is linked."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Plan first",
                "text": "Use it to decide whether the real trip is worth the day-use and landing fees."
              },
              {
                "title": "Other activities",
                "text": "The page also mentions Fences in the Sand, the Coastie Initiative and the Mi’kma’ki Sable Island Pledge."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Details of Fences in the Sand, the Coastie Initiative and the Pledge were not read."
          },
          {
            "label": "Out of date",
            "text": "The visitor-dates page still shows a “January 2025” caption above January 2027 trips, and the main page says visits run from June to October while other pages list January and late-May to early-November trips."
          },
          {
            "label": "Contact",
            "text": "General inquiries 902-497-4906, sable@pc.gc.ca. Emergencies on or near the island: 902-492-4678 (On-island Operations Coordinator) or Marine Radio VHF channel 8. Joint Rescue Coordination Centre 1-800-565-1582, Parks Canada Dispatch 1-800-852-3100. Office hours are not stated."
          }
        ],
        "link": {
          "label": "Parks Canada: activities",
          "url": "https://parks.canada.ca/pn-np/ns/sable/activ"
        },
        "checked": "December 2026"
      }
    }
  ],
  "gettingThere": [
    {
      "icon": "✈️",
      "title": "Fixed-Wing From Halifax",
      "text": "Sable Aviation flies day trips on Saturdays from Halifax Stanfield, June to October.",
      "time": "75–120 min"
    },
    {
      "icon": "🚁",
      "title": "Helicopter",
      "text": "Vision Air Services flies Tuesdays and Thursdays from Halifax Stanfield.",
      "time": "75–90 min"
    },
    {
      "icon": "⛵",
      "title": "By Sea",
      "text": "Sable Ocean Adventures, private vessels with permission, or expedition ships with approval.",
      "time": "Wet landings"
    }
  ],
  "entryPass": {
    "title": "Approval And Day-Use Fee",
    "text": "Day use is $37.00 per person, collected by your operator. Landing support and tour prices are set by operators. Youth are free (the age limit was not confirmed).",
    "buyText": "Email sable@pc.gc.ca or call 902-497-4906.",
    "url": "https://parks.canada.ca/pn-np/ns/sable"
  },
  "stay": [
    {
      "icon": "🚫",
      "title": "No Camping",
      "text": "Camping is not permitted. Multi-day visits are possible only when overnighting aboard a ship.",
      "links": [
        {
          "label": "Parks Canada",
          "url": "https://parks.canada.ca/pn-np/ns/sable/visit/directions",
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
        "902-497-4906",
        "sable@pc.gc.ca"
      ]
    },
    {
      "icon": "🚨",
      "title": "Emergency",
      "lines": [
        "On island: 902-492-4678",
        "Distress: 1-800-852-3100",
        "Marine radio channel 8"
      ]
    },
    {
      "icon": "🐎",
      "iconSrc": "/icons/attractions/ph_horse-thin.svg",
      "title": "Horse Distance",
      "text": "Stay at least 20 m from horses, and do not touch or feed them."
    },
    {
      "icon": "🚫",
      "title": "Approval Needed",
      "text": "Entry is prohibited without Parks Canada approval."
    },
    {
      "icon": "🦺",
      "iconSrc": "/icons/attractions/lifebuoy-thin.svg",
      "title": "Life Jackets",
      "text": "Required for all boat passengers on beach landings."
    },
    {
      "icon": "📋",
      "title": "Reservations",
      "text": "May to October 2027 dates open December 14, 2026 at 9 am Atlantic Time."
    }
  ],
  "gallery": []
};

export default SABLE_ISLAND;
