// Pituamkek National Park Reserve — данные страницы /park/pituamkek
//
// Фото: фото пользователя (/pe/parks/pituamkek.jpg, 1376×768 — исходник мал, без
// увеличения) — аэросъёмка узкого барьерного острова с песчаным пляжем между
// заливом и морем, с лесистым островком. МЕСТО НЕ ПОДТВЕРЖДЕНО: пользователь
// источник не указал. Красноватый песок и барьерная коса соответствуют описанию
// Pituamkek / Prince Edward Island, но по кадру это не доказано.
//
// ИСТОЧНИКИ (декабрь 2026): Parks Canada cnpn-cnnp (индекс, обновлён 2026-10-29),
// cnpn-cnnp/pituamkek и /visit (изменены сен. и ноя. 2024), пресс-релиз
// 2024-07-04; Wikipedia (изменена окт. 2024) — только где отмечено.
// ПАРК ЕЩЁ НЕ ОТКРЫТ: «isn't yet ready to receive visitors», «no services nor
// infrastructure for visitors». Поэтому раздел троп — «Ways To Follow», сезоны
// не заданы (rating 0). Основан 4 июля 2024 (48-й нацпарк по Parks Canada).
// КОНФЛИКТЫ: площадь (Wikipedia ~30 км², граница не утверждена; у Parks Canada
// только 50 км длины цепи); «agreement to establish» vs «co-management
// agreement». НЕ найдено: доступ, цены, часы, сезон, телефон, правила для
// гнездования plover.

export const PITUAMKEK = {
  "slug": "pituamkek",
  "name": "Pituamkek National Park Reserve",
  "shortName": "Pituamkek",
  "province": "Prince Edward Island",
  "tag": "Newest Park Reserve · Not Yet Open",
  "heroImage": "/pe/parks/pituamkek.jpg",
  "heroCaption": "Pituamkek National Park Reserve · PE",
  "description": "A chain of barrier islands and sand dunes on the northwest shore of Prince Edward Island, known in Mi’kmaq as “At the Long Sand Dune”. Parks Canada established it in July 2024, but it isn’t yet ready to receive visitors.",
  "actions": [
    {
      "label": "Visit Status",
      "href": "#getting-there"
    },
    {
      "label": "See Ways To Follow",
      "href": "#trails"
    }
  ],
  "quickFacts": [
    {
      "label": "Established",
      "value": "2024"
    },
    {
      "label": "Area",
      "value": "~30 km²"
    },
    {
      "label": "Barrier Islands",
      "value": "50 km"
    },
    {
      "label": "Meaning",
      "value": "At The Long Sand Dune"
    },
    {
      "label": "Status",
      "value": "Not Yet Open"
    },
    {
      "label": "Co-Managed With",
      "value": "Mi’kmaq"
    }
  ],
  "badges": [
    "Not Yet Open",
    "Sand Dunes",
    "Mi’kmaq Partnership"
  ],
  "bestSeasons": [
    {
      "icon": "☀️",
      "label": "Summer",
      "level": "olive",
      "rating": 0
    },
    {
      "icon": "🍂",
      "label": "Fall",
      "level": "olive",
      "rating": 0
    },
    {
      "icon": "🌸",
      "label": "Spring",
      "level": "olive",
      "rating": 0
    },
    {
      "icon": "❄️",
      "label": "Winter",
      "level": "olive",
      "rating": 0
    }
  ],
  "spotlight": {
    "tag": "Newest Park Reserve",
    "emoji": "🏝️",
    "title": "At The Long Sand Dune",
    "text": "Parks Canada says Pituamkek is one of the most ecologically significant coastal dune complexes in Eastern Canada. It was established on July 4, 2024 and its first management plan is still being developed.",
    "stats": [
      {
        "value": "2024",
        "label": "Established",
        "level": "gold"
      },
      {
        "value": "50 km",
        "label": "Barrier islands",
        "level": "blue"
      },
      {
        "value": "240 M yr",
        "label": "Iron Rock age",
        "level": "danger"
      },
      {
        "value": "0",
        "label": "Visitor services",
        "level": "olive"
      }
    ]
  },
  "attractions": [
    {
      "name": "Hog Island Sandhills",
      "icon": "🏝️",
      "tag": "Dunes",
      "tagLevel": "gold",
      "meta": "Pituamkek means “At the Long Sand Dune” · Barrier islands stretch 50 km east to west · Northwest PEI",
      "details": {
        "lead": "Parks Canada gives Pituamkek (pronounced Bee-DOO-um-gek) as the Mi’kmaq name of the area, meaning “At the Long Sand Dune”. Its barrier islands stretch for 50 kilometres from east to west, and Parks Canada also lists it as the Hog Island Sandhills.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "One of the most significant dune complexes",
                "text": "Parks Canada calls it one of the most ecologically significant coastal dune complexes in Eastern Canada."
              },
              {
                "title": "Protective barrier",
                "text": "The islands form a barrier to the north of Malpeque and Cascumpec Bays."
              },
              {
                "title": "Near Lennox Island",
                "text": "It lies in northwestern Prince Edward Island, near Lennox Island First Nation."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Not open yet",
                "text": "There are no visitor services, so plan to follow the park’s progress rather than visit."
              },
              {
                "title": "Read the map",
                "text": "Parks Canada’s map labels the islands and sandhills in Mi’kmaq and English."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "Parks Canada gives no area, while Wikipedia gives an estimated 30 km² and says boundaries are not finalized."
          },
          {
            "label": "Not found",
            "text": "Access by road, boat or tour, parking, hours and season are not stated."
          },
          {
            "label": "Not open",
            "text": "Parks Canada says Pituamkek “isn’t yet ready to receive visitors” and that “there are no services nor infrastructure for visitors in Pituamkek at this time.”"
          },
          {
            "label": "Out of date",
            "text": "The main Pituamkek pages were last modified in September and November 2024, while Parks Canada’s national-park index page was updated October 29, 2026. Check for newer announcements."
          },
          {
            "label": "Contact",
            "text": "pituamkek@pc.gc.ca. No phone number for Pituamkek was found; the phone number on the PEI National Park page belongs to that park."
          }
        ],
        "link": {
          "label": "Parks Canada: Pituamkek",
          "url": "https://parks.canada.ca/pn-np/cnpn-cnnp/pituamkek"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Cascumpec & Conway Sandhills",
      "icon": "🌊",
      "tag": "Dunes",
      "tagLevel": "blue",
      "meta": "Sandhills along the barrier chain · Oulton’s Island (Kwesawe’k) at the northwest end",
      "details": {
        "lead": "Parks Canada’s map for the reserve labels, from northwest to southeast: Kwesawe’k (Oulton’s Island), Cascumpec Sandhills, Conway Sandhills and Hog Island. Lennox Island First Nation is shown outside the park boundary.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Named in two languages",
                "text": "The map uses Mi’kmaq and English place names."
              },
              {
                "title": "Priority area",
                "text": "The map describes a priority area and an area of interest, so the final boundaries are not settled."
              },
              {
                "title": "Willing sellers only",
                "text": "Privately owned land considered for inclusion will only be acquired on a willing seller, willing buyer basis."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Wikipedia detail",
                "text": "Wikipedia also names the Malpeque Sand Hills at the southeast end, which is not on Parks Canada’s map labels."
              },
              {
                "title": "Follow updates",
                "text": "Check the Parks Canada page for management plan news."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Which sandhills visitors could eventually reach, and how."
          },
          {
            "label": "Not open",
            "text": "Parks Canada says Pituamkek “isn’t yet ready to receive visitors” and that “there are no services nor infrastructure for visitors in Pituamkek at this time.”"
          },
          {
            "label": "Out of date",
            "text": "The main Pituamkek pages were last modified in September and November 2024, while Parks Canada’s national-park index page was updated October 29, 2026. Check for newer announcements."
          },
          {
            "label": "Contact",
            "text": "pituamkek@pc.gc.ca. No phone number for Pituamkek was found; the phone number on the PEI National Park page belongs to that park."
          }
        ],
        "link": {
          "label": "Parks Canada: Pituamkek",
          "url": "https://parks.canada.ca/pn-np/cnpn-cnnp/pituamkek"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Islands Of Malpeque Bay",
      "icon": "⛵",
      "tag": "Islands",
      "tagLevel": "blue",
      "meta": "Bird, Ram, Courtin and Little Courtin Islands · Mi’kmaq names on the Parks Canada map",
      "details": {
        "lead": "The Parks Canada map labels Te’pljewe’katik (Bird Island), Nikani-ika’taqank (Ram Island), Kji-mniku (Courtin Island) and Ewle’jkl mniku’l (Little Courtin Island) as part of the reserve area.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Barrier archipelago",
                "text": "Parks Canada describes the park as an archipelago and coastal area on the northwestern shores of Prince Edward Island."
              },
              {
                "title": "Mi’kmaq names",
                "text": "The map gives the Mi’kmaq name first."
              },
              {
                "title": "Co-managed",
                "text": "Parks Canada mentions a co-management body called Toqi-Alsutekekl."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Boat access unknown",
                "text": "No boat tours, ferries or landing rules were found."
              },
              {
                "title": "Be patient",
                "text": "Visitor experiences are expected to be developed in phases over years."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Landing rules, tours and seasonal closures."
          },
          {
            "label": "Not open",
            "text": "Parks Canada says Pituamkek “isn’t yet ready to receive visitors” and that “there are no services nor infrastructure for visitors in Pituamkek at this time.”"
          },
          {
            "label": "Out of date",
            "text": "The main Pituamkek pages were last modified in September and November 2024, while Parks Canada’s national-park index page was updated October 29, 2026. Check for newer announcements."
          },
          {
            "label": "Contact",
            "text": "pituamkek@pc.gc.ca. No phone number for Pituamkek was found; the phone number on the PEI National Park page belongs to that park."
          }
        ],
        "link": {
          "label": "Parks Canada: Pituamkek",
          "url": "https://parks.canada.ca/pn-np/cnpn-cnnp/pituamkek"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Iron Rock",
      "icon": "🪨",
      "tag": "Geology",
      "tagLevel": "danger",
      "meta": "P.E.I.’s only igneous rock formation · A volcanic incursion more than 240 million years old",
      "details": {
        "lead": "Parks Canada says the reserve protects everything from coastal dune systems to old-growth forests to “Prince Edward Island’s only igneous rock formations”, including Iron Rock, a volcanic incursion more than 240 million years old.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "240 million years",
                "text": "Iron Rock is described as a volcanic incursion more than 240 million years old."
              },
              {
                "title": "Rare on PEI",
                "text": "It is the island’s only igneous rock formation."
              },
              {
                "title": "Old-growth forests",
                "text": "Parks Canada lists old-growth forests among the reserve’s ecosystems."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Not a visitor site",
                "text": "No access, viewpoint or directions for Iron Rock were found."
              },
              {
                "title": "Wikipedia",
                "text": "Wikipedia calls it the only volcanic incursion in the province."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Where exactly Iron Rock is, and whether it will be open to visitors."
          },
          {
            "label": "Not open",
            "text": "Parks Canada says Pituamkek “isn’t yet ready to receive visitors” and that “there are no services nor infrastructure for visitors in Pituamkek at this time.”"
          },
          {
            "label": "Out of date",
            "text": "The main Pituamkek pages were last modified in September and November 2024, while Parks Canada’s national-park index page was updated October 29, 2026. Check for newer announcements."
          },
          {
            "label": "Contact",
            "text": "pituamkek@pc.gc.ca. No phone number for Pituamkek was found; the phone number on the PEI National Park page belongs to that park."
          }
        ],
        "link": {
          "label": "Parks Canada: Pituamkek",
          "url": "https://parks.canada.ca/pn-np/cnpn-cnnp/pituamkek"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Species At Risk",
      "icon": "🦇",
      "iconSrc": "/icons/attractions/ph_paw-print-thin.svg",
      "tag": "Wildlife",
      "tagLevel": "safe",
      "meta": "Piping plover · Little brown bat · Northern long-eared bat",
      "details": {
        "lead": "Parks Canada says Pituamkek has several threatened or endangered species, including the little brown bat, the northern long-eared bat and the piping plover.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Piping plover",
                "text": "Wikipedia says the dunes provide nesting ground for it."
              },
              {
                "title": "Bats",
                "text": "Little brown bat and northern long-eared bat are named by Parks Canada."
              },
              {
                "title": "Hawk photo",
                "text": "A Parks Canada photo caption shows a juvenile northern goshawk in Pituamkek; it is not a species list."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Protected for now",
                "text": "Parks Canada reports limited staffing in the park for science and cultural monitoring."
              },
              {
                "title": "Conservation program",
                "text": "Staff work under the Pituamkek Conservation Program."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Piping plover nesting seasons or closures, and a formal species list, are not stated."
          },
          {
            "label": "Not open",
            "text": "Parks Canada says Pituamkek “isn’t yet ready to receive visitors” and that “there are no services nor infrastructure for visitors in Pituamkek at this time.”"
          },
          {
            "label": "Out of date",
            "text": "The main Pituamkek pages were last modified in September and November 2024, while Parks Canada’s national-park index page was updated October 29, 2026. Check for newer announcements."
          },
          {
            "label": "Contact",
            "text": "pituamkek@pc.gc.ca. No phone number for Pituamkek was found; the phone number on the PEI National Park page belongs to that park."
          }
        ],
        "link": {
          "label": "Parks Canada: Pituamkek",
          "url": "https://parks.canada.ca/pn-np/cnpn-cnnp/pituamkek"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Mi’kmaq Heritage",
      "icon": "🪶",
      "tag": "Heritage",
      "tagLevel": "purple",
      "meta": "Established July 4, 2024 as the 48th national park · Partners include Lennox Island and Abegweit First Nations",
      "details": {
        "lead": "Parks Canada says Pituamkek is deeply important to the Epekwitnewaq Mi’kmaq and is home to ancient archaeological sites and an ongoing tradition of Mi’kmaw land use. The agreement to establish the park was signed on July 4, 2024.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "48th national park",
                "text": "Parks Canada’s own wording for the July 4, 2024 agreement."
              },
              {
                "title": "Partners",
                "text": "L’nuey, Parks Canada, Island Nature Trust, the Nature Conservancy of Canada and the Province of Prince Edward Island."
              },
              {
                "title": "Guardians",
                "text": "The news release mentions a guardian program and community-based employment."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Ancient sites",
                "text": "Wikipedia says archaeological sites are about 4,000 years old."
              },
              {
                "title": "Learn remotely",
                "text": "Parks Canada says the early visitor offer will focus on learning remotely."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "Parks Canada says an “agreement to establish”; Wikipedia says a “co-management agreement”."
          },
          {
            "label": "Not found",
            "text": "Parks Canada does not mention the Mi’kmaq Confederacy of PEI as a partner on the pages read."
          },
          {
            "label": "Not open",
            "text": "Parks Canada says Pituamkek “isn’t yet ready to receive visitors” and that “there are no services nor infrastructure for visitors in Pituamkek at this time.”"
          },
          {
            "label": "Out of date",
            "text": "The main Pituamkek pages were last modified in September and November 2024, while Parks Canada’s national-park index page was updated October 29, 2026. Check for newer announcements."
          },
          {
            "label": "Contact",
            "text": "pituamkek@pc.gc.ca. No phone number for Pituamkek was found; the phone number on the PEI National Park page belongs to that park."
          }
        ],
        "link": {
          "label": "Parks Canada: Pituamkek",
          "url": "https://parks.canada.ca/pn-np/cnpn-cnnp/pituamkek"
        },
        "checked": "December 2026"
      }
    }
  ],
  "wildlifeWarning": "Pituamkek has no visitor services at this time. Parks Canada names piping plover, little brown bat and northern long-eared bat among its threatened or endangered species.",
  "wildlife": [
    {
      "name": "Piping Plover",
      "level": "caution",
      "chance": "★★★☆☆ Dunes (Wikipedia)"
    },
    {
      "name": "Little Brown Bat",
      "level": "safe",
      "chance": "★★☆☆☆ Species at risk"
    },
    {
      "name": "Northern Long-eared Bat",
      "level": "safe",
      "chance": "★★☆☆☆ Species at risk"
    }
  ],
  "seasons": [
    {
      "icon": "☀️",
      "name": "Summer",
      "months": "June — August",
      "level": "olive",
      "text": "Parks Canada has not published a visiting season: the park isn’t yet ready to receive visitors.",
      "rating": 0,
      "note": "Not open"
    },
    {
      "icon": "🍂",
      "name": "Fall",
      "months": "September — November",
      "level": "olive",
      "text": "Parks Canada has not published a visiting season: the park isn’t yet ready to receive visitors.",
      "rating": 0,
      "note": "Not open"
    },
    {
      "icon": "🌸",
      "name": "Spring",
      "months": "March — May",
      "level": "olive",
      "text": "Parks Canada has not published a visiting season: the park isn’t yet ready to receive visitors.",
      "rating": 0,
      "note": "Not open"
    },
    {
      "icon": "❄️",
      "name": "Winter",
      "months": "December — February",
      "level": "olive",
      "text": "Parks Canada has not published a visiting season: the park isn’t yet ready to receive visitors.",
      "rating": 0,
      "note": "Not open"
    }
  ],
  "trailsNote": {
    "title": "No Visitor Trails Yet",
    "text": "Pituamkek isn’t yet ready to receive visitors and Parks Canada lists no trails. This section covers the ways to follow the park until it opens."
  },
  "trailsUrl": "https://parks.canada.ca/pn-np/cnpn-cnnp/pituamkek",
  "trailsLinkLabel": "Pituamkek On Parks Canada",
  "trailsTag": "Ways To Follow",
  "trailsTitle": {
    "lead": "How To",
    "highlight": "Follow Pituamkek"
  },
  "trails": [
    {
      "name": "Visiting Today: Not Yet Open",
      "length": "Not open",
      "time": "Now",
      "area": "Northwest PEI",
      "difficulty": "Closed",
      "level": "danger",
      "details": {
        "lead": "Parks Canada says Pituamkek isn’t yet ready to receive visitors and has no services or infrastructure for them.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "No services",
                "text": "There are no visitor services or infrastructure at this time."
              },
              {
                "title": "Phased",
                "text": "Operations and development will happen in phases over a period of years."
              },
              {
                "title": "No date",
                "text": "No opening date is given."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Do not plan a trip yet",
                "text": "Wait for Parks Canada’s announcement."
              },
              {
                "title": "Check the source",
                "text": "The main pages date from 2024."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "An opening date, access routes and public rules."
          },
          {
            "label": "Out of date",
            "text": "The main Pituamkek pages were last modified in September and November 2024, while Parks Canada’s national-park index page was updated October 29, 2026. Check for newer announcements."
          },
          {
            "label": "Contact",
            "text": "pituamkek@pc.gc.ca. No phone number for Pituamkek was found; the phone number on the PEI National Park page belongs to that park."
          }
        ],
        "link": {
          "label": "Parks Canada: visit FAQ",
          "url": "https://parks.canada.ca/pn-np/cnpn-cnnp/pituamkek/visit"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Learn Remotely",
      "length": "Online",
      "time": "Any time",
      "area": "From home",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "Parks Canada says the public visitor experience will be “quite modest and focused on learning about the area and its history remotely” at first.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "History",
                "text": "Focus on the area and its history."
              },
              {
                "title": "Remote first",
                "text": "The first offer is not on-site."
              },
              {
                "title": "Map",
                "text": "The Parks Canada page includes a map of the priority area."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Read the Parks Canada page",
                "text": "It gives the name, meaning and partners."
              },
              {
                "title": "Follow L’nuey",
                "text": "Wikipedia lists L’nuey’s Parks Canada page as the official website; it was not opened."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Specific online programs or materials."
          },
          {
            "label": "Out of date",
            "text": "The main Pituamkek pages were last modified in September and November 2024, while Parks Canada’s national-park index page was updated October 29, 2026. Check for newer announcements."
          },
          {
            "label": "Contact",
            "text": "pituamkek@pc.gc.ca. No phone number for Pituamkek was found; the phone number on the PEI National Park page belongs to that park."
          }
        ],
        "link": {
          "label": "Parks Canada: Pituamkek",
          "url": "https://parks.canada.ca/pn-np/cnpn-cnnp/pituamkek"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Management Plan Consultation",
      "length": "Planning",
      "time": "Years",
      "area": "Epekwitk",
      "difficulty": "Planning",
      "level": "blue",
      "details": {
        "lead": "Parks Canada says the park’s first management plan will involve extensive research, planning, public engagement and consultation with the Epekwitnewaq Mi’kmaq, and will take time to develop.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Public engagement",
                "text": "The plan will include public engagement and consultation."
              },
              {
                "title": "Mi’kmaq lead",
                "text": "Consultation is with Epekwitnewaq Mi’kmaq."
              },
              {
                "title": "Takes time",
                "text": "Parks Canada gives no completion date."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Watch for consultation",
                "text": "Check Parks Canada’s page for announcements."
              },
              {
                "title": "Ask",
                "text": "Email pituamkek@pc.gc.ca."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Consultation dates and how to take part."
          },
          {
            "label": "Out of date",
            "text": "The main Pituamkek pages were last modified in September and November 2024, while Parks Canada’s national-park index page was updated October 29, 2026. Check for newer announcements."
          },
          {
            "label": "Contact",
            "text": "pituamkek@pc.gc.ca. No phone number for Pituamkek was found; the phone number on the PEI National Park page belongs to that park."
          }
        ],
        "link": {
          "label": "Parks Canada: visit FAQ",
          "url": "https://parks.canada.ca/pn-np/cnpn-cnnp/pituamkek/visit"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Pituamkek Conservation Program",
      "length": "Monitoring",
      "time": "Ongoing",
      "area": "Barrier islands",
      "difficulty": "Staff only",
      "level": "blue",
      "details": {
        "lead": "Parks Canada reports limited staffing in Pituamkek in support of science and cultural resource monitoring under the Pituamkek Conservation Program.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Science",
                "text": "Monitoring supports conservation of the dunes and species at risk."
              },
              {
                "title": "Cultural resources",
                "text": "Cultural resource monitoring is part of the work."
              },
              {
                "title": "Guardians",
                "text": "A guardian program is mentioned in the news release."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Not for visitors",
                "text": "This is staff work, not a visitor program."
              },
              {
                "title": "Follow updates",
                "text": "Check the Parks Canada page."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Whether volunteers or visitors can take part."
          },
          {
            "label": "Out of date",
            "text": "The main Pituamkek pages were last modified in September and November 2024, while Parks Canada’s national-park index page was updated October 29, 2026. Check for newer announcements."
          },
          {
            "label": "Contact",
            "text": "pituamkek@pc.gc.ca. No phone number for Pituamkek was found; the phone number on the PEI National Park page belongs to that park."
          }
        ],
        "link": {
          "label": "Parks Canada: Pituamkek",
          "url": "https://parks.canada.ca/pn-np/cnpn-cnnp/pituamkek"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Fees & Permits To Come",
      "length": "Not set",
      "time": "Later",
      "area": "Management plan",
      "difficulty": "Planning",
      "level": "blue",
      "details": {
        "lead": "Parks Canada says any fee structure will be part of the management plan process for programs at Pituamkek. No amounts are given.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "No fee yet",
                "text": "No fee amounts are stated."
              },
              {
                "title": "Part of the plan",
                "text": "Fees will come with the management planning process."
              },
              {
                "title": "No permits",
                "text": "Permit rules were not found."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Check later",
                "text": "Fees and permits are not in force at this time."
              },
              {
                "title": "Ask",
                "text": "Email pituamkek@pc.gc.ca."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Fees, permits, hours and season."
          },
          {
            "label": "Out of date",
            "text": "The main Pituamkek pages were last modified in September and November 2024, while Parks Canada’s national-park index page was updated October 29, 2026. Check for newer announcements."
          },
          {
            "label": "Contact",
            "text": "pituamkek@pc.gc.ca. No phone number for Pituamkek was found; the phone number on the PEI National Park page belongs to that park."
          }
        ],
        "link": {
          "label": "Parks Canada: visit FAQ",
          "url": "https://parks.canada.ca/pn-np/cnpn-cnnp/pituamkek/visit"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Prince Edward Island National Park",
      "length": "Open park",
      "time": "Separate park",
      "area": "PEI",
      "difficulty": "Open",
      "level": "safe",
      "details": {
        "lead": "Prince Edward Island National Park is a separate Parks Canada park on the same island. Its page does not mention Pituamkek, and its phone number (902-672-6350) belongs to that park.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Separate park",
                "text": "It has its own visitor services."
              },
              {
                "title": "Same island",
                "text": "Both are in Prince Edward Island."
              },
              {
                "title": "Own page",
                "text": "See this site’s Prince Edward Island National Park page."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Do not confuse",
                "text": "PEI National Park contact details are not for Pituamkek."
              },
              {
                "title": "Plan there",
                "text": "Use PEI National Park for an open-park visit."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Any link between the two parks’ visitor services."
          }
        ],
        "link": {
          "label": "Parks Canada: PEI National Park",
          "url": "https://parks.canada.ca/pn-np/pe/pei-ipe"
        },
        "checked": "December 2026"
      }
    }
  ],
  "gettingThere": [
    {
      "icon": "🚫",
      "title": "No Visitor Access Yet",
      "text": "No services nor infrastructure for visitors at this time.",
      "time": "Not open"
    },
    {
      "icon": "📍",
      "title": "Where It Is",
      "text": "Northwestern Prince Edward Island, near Lennox Island First Nation.",
      "time": "Malpeque Bay"
    },
    {
      "icon": "✉️",
      "title": "Ask Parks Canada",
      "text": "Email pituamkek@pc.gc.ca; no phone number was found.",
      "time": "Email only"
    }
  ],
  "entryPass": {
    "title": "No Fees Yet",
    "text": "No fee amounts are published. Parks Canada says the fee structure will come with the management plan.",
    "buyText": "Email pituamkek@pc.gc.ca.",
    "url": "https://parks.canada.ca/pn-np/cnpn-cnnp/pituamkek"
  },
  "stay": [
    {
      "icon": "🚫",
      "title": "No Camping Or Lodging",
      "text": "No visitor services or infrastructure exist at Pituamkek at this time.",
      "links": [
        {
          "label": "Parks Canada",
          "url": "https://parks.canada.ca/pn-np/cnpn-cnnp/pituamkek/visit",
          "level": "safe"
        }
      ]
    }
  ],
  "practical": [
    {
      "icon": "✉️",
      "title": "Contact",
      "lines": [
        "pituamkek@pc.gc.ca"
      ]
    },
    {
      "icon": "🚫",
      "title": "Not Open",
      "text": "Parks Canada says the park isn’t yet ready to receive visitors."
    },
    {
      "icon": "📅",
      "title": "Last Update",
      "text": "Main pages were last modified in September and November 2024."
    },
    {
      "icon": "🦅",
      "title": "Species At Risk",
      "text": "Piping plover, little brown bat and northern long-eared bat."
    }
  ],
  "gallery": []
};

export default PITUAMKEK;
