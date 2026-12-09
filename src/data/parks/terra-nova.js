// Terra Nova National Park — данные страницы /park/terra-nova
//
// Фото: по просьбе — снимок с карточки (/nl/parks/Terra Nova.png).
// ВНИМАНИЕ: вид сверху на фьорд с посёлком на берегу, крутым мысом и
// островом очень похож на Bonne Bay и Norris Point в Gros Morne, а не на
// Terra Nova — не подтверждено, сказано пользователю. Галереи нет.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, Terra Nova (главная): самый восточный нацпарк Канады;
//   островной бореальный лес; dark sky preserve; 80 км троп; кемпинг
//   frontcountry, backcountry, oTENTik; долгосрочный кемпинг в Newman
//   Sound — бронь только по телефону; парк открыт 15 мая — 11 окт. 2026;
//   709-533-2801; terranova@pc.gc.ca; General Delivery, Glovertown NL
//   A0G 2L0; молодёжь бесплатно; темы безопасности — лоси, пожары.
// - Parks Canada, Hiking (ran-hik): Malady Head 3.4 км т/о, 1-1.5 ч;
//   Mill Cove Lookout 1.5 км т/о, 30 мин; Louil Hill 3.5 км петля; Goowiddy
//   Path 8 км петля, 2.5-3.5 ч; Coastal Trail 9.5 км т/о, ~3.25 ч, лёгкая —
//   средняя; Outport Trail 35 км т/о, 11 ч или несколько дней, сложная;
//   Ochre Hill 5 км, 1-1.5 ч; Sandy Pond 3 км петля; Dunphy's Pond 10 км т/о.
// - Wikipedia: основан в 1957 — первый нацпарк провинции; 399 км² (на
//   карточке 400); северо-восточный берег Ньюфаундленда, заливы Bonavista
//   Bay; от Port Blandford до Glovertown; скалы, мысы, укрытые бухты;
//   «Terra Nova» — латинское имя Ньюфаундленда; лоси, ньюфаундлендские
//   чёрные медведи, карибу, рыси, бобры, выдры; горбачи, малые полосатики,
//   финвалы, гринды, гренландские тюлени, косатки; кемпинги Newman Sound и
//   Malady Head; визит-центр Salton's Brook; следы народа беотук; зимой —
//   снегоступы, беговые лыжи, зимний кемпинг; 45,191 посетитель 2022-23.
// - Подробные карточки (декабрь 2026): 16 страниц Parks Canada (главная, ran-hik
//   + outport/malady/coastal/goowiddy/mill/louil, camping, camping/bc,
//   can-pad, ciel-sky, heu-hou, sec-saf, cen-cen, tarifs-fees). Сезон 2027:
//   21 мая — 10 окт. (бэккантри до 11 окт.); бронь Newman Sound long-term
//   10 февр. 2027 (только по телефону), остальное 11 февр. Киты на страницах
//   Parks Canada НЕ упомянуты — виды из Wikipedia, помечено в карточке.
//   Страницы в основном 2023–2024 — помечено «Out of date».
// - НЕ использовано: описание троп (Parks Canada даёт только цифры),
//   гольф, расстояния до St. John's.

const IMAGE = '/nl/parks/Terra Nova.png';

export const TERRA_NOVA = {
  slug: 'terra-nova',
  name: 'Terra Nova National Park',
  shortName: 'Terra Nova',
  province: 'Newfoundland and Labrador',
  tag: 'Canada’s Most Easterly Park · Est. 1957',
  heroImage: IMAGE,
  heroCaption: 'Terra Nova National Park · NL',
  description:
    'Rocky fingers of land reaching into the sheltered sounds of Bonavista Bay, wrapped in island boreal forest. Paddle quiet coves, hike the coast, watch for whales and moose — and stay for the dark skies of Canada’s most easterly national park.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1957' },
    { label: 'Area', value: '399 km²' },
    { label: 'Rating', value: '4.5 ★' },
    { label: 'Hiking Trails', value: '80 km' },
    { label: 'Dark Sky', value: 'Preserve' },
    { label: 'Coast', value: 'Bonavista Bay' },
  ],

  badges: ['Most Easterly', 'Sea Kayaking', 'Dark Sky'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 4 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 2 },
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 2 },
  ],

  spotlight: {
    tag: 'Where Land Meets Sea',
    emoji: '🛶',
    title: 'The Sheltered Sounds Of Bonavista Bay',
    text: 'Terra Nova — the old Latin name for Newfoundland — was the province’s first national park, created in 1957. Its coast is a maze of headlands, cliffs, and sheltered inlets like Newman Sound, perfect for boating and paddling. Offshore, humpback, minke, and fin whales feed in the bay, while moose, lynx, and beavers live in the boreal forest. The park also protects traces of the Beothuk people and early European outport settlements.',
    stats: [
      { value: '1957', label: 'First park in Newfoundland', level: 'gold' },
      { value: '80 km', label: 'Hiking trails', level: 'safe' },
      { value: '35 km', label: 'Outport Trail return', level: 'danger' },
      { value: '399 km²', label: 'Of forest, bog & coast', level: 'blue' },
    ],
  },

  attractions: [
    {
      name: 'Newman Sound',
      icon: '🌊',
      tag: 'Iconic',
      tagLevel: 'gold',
      meta: 'Visitor Centre and Newman Sound Campground · Kayak routes of 12 and 19 km · Terra Nova Migratory Bird Sanctuary · Camping reservations open February 10, 2027',
      status: {label:'Season over',level:'caution',until:'2027-05-21'},
      details: {
        "lead": "Newman Sound is the heart of the park: the Visitor Centre sits along its shoreline, and Newman Sound Campground has 267 campsites and 20 oTENTiks, with showers and flush toilets. Parks Canada also lists kayak routes of 12 and 19 km on the sound.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Inner Newman Sound",
                "text": "A 12 km kayak loop of about 5 hours on saltwater, starting at the Visitor Centre or the Newman Sound Day-use beach. Parks Canada warns that tides can be low."
              },
              {
                "title": "Outer Newman Sound",
                "text": "A 19 km return kayak trip of about 7.5 hours from South Broad Cove, listed for experienced paddlers."
              },
              {
                "title": "Bird sanctuary",
                "text": "The Newman Sound portion of the Terra Nova Migratory Bird Sanctuary is a place to see shorebirds."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Rentals and tours",
                "text": "Parks Canada points to Happy Adventure Tours for kayak rentals and marine tours, with a kiosk at the Visitor Centre."
              },
              {
                "title": "Boat launching",
                "text": "Boat launching is included in daily or annual admission and the Discovery Pass."
              },
              {
                "title": "Long-term camping",
                "text": "Long-term sites at Newman Sound can only be booked by phone, 1-877-737-3783."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "Parks Canada gives hours of May 21 to October 10, 2027, and a backcountry operating season of May 21 to October 11, 2027. Badge dates use May 21, 2027. No 2026 dates are stated."
          },
          {
            "label": "Camping rates",
            "text": "Newman Sound serviced site with electricity, water and sewer: $47.25 a night. oTENTik: $147.50 a night, peak and shoulder season (fee page modified June 2025)."
          },
          {
            "label": "Mooring",
            "text": "Mooring at the Visitor Centre is listed as temporarily closed for maintenance. Overnight mooring is $1.50 per foot on the fee page."
          },
          {
            "label": "Not found",
            "text": "Rental prices, a Happy Adventure phone number and boating rules are not stated on the pages read. The earlier text called Newman Sound “long”, but its length is not given."
          },
          {
            "label": "Reservations",
            "text": "For 2027, long-term Newman Sound camping opens February 10 at 8:30 am NT and can only be booked by phone, 1-877-737-3783. All other camping opens February 11 at 8:30 am NT, online at reservation.pc.gc.ca or by phone. Reservation fees are $11.50 online and $13.50 by phone."
          },
          {
            "label": "Out of date",
            "text": "Several Parks Canada pages are old: the paddling page is dated May 2023, the safety page April 2023, and the Goowiddy and Mill Cove trail pages January 2023. Confirm current conditions with the park."
          },
          {
            "label": "Emergency",
            "text": "Dial 911. Parks Canada 24-hour dispatch is 1-877-852-3100, and cell coverage may be limited in some areas of the park. Advice on moose, black bears, ticks and water is not on the pages read."
          },
          {
            "label": "Getting there",
            "text": "Route 1 (the Trans-Canada Highway) runs past the park, and Route 310 leads to Malady Head, Mill Cove and Louil Hill. Park admission is required for hiking and paddling. How far the park is from St. John’s or Gander is not stated on the pages read."
          },
          {
            "label": "Fees",
            "text": "Daily admission: adult $7.25, senior $6.25, family or group $15.00, youth free. Annual pass: adult $36.75. Discovery Pass: adult $83.50. The fee page was modified June 2025 and states no year for the rates, so confirm before you go."
          },
          {
            "label": "Contact",
            "text": "Administration office 709-533-2801, terranova@pc.gc.ca, open year round Monday to Friday 8:30 to 4:30 (excluding holidays). Visitor Centre 709-533-2942. General Delivery, Glovertown NL A0G 2L0. General park information 1-888-773-8888."
          }
        ],
        "link": {
          "label": "Parks Canada: paddling",
          "url": "https://parks.canada.ca/pn-np/nl/terranova/activ/can-pad"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Outport Trail',
      icon: '🥾',
      tag: 'Backcountry',
      tagLevel: 'danger',
      meta: 'Terra Nova’s longest trail · 35 km return · Suspension bridge at Big Brook · Mount Stamford look-off · Ghost settlement of Minchins Cove',
      status: {label:'Season over',level:'caution',until:'2027-05-21'},
      details: {
        "lead": "Parks Canada calls the Outport Trail Terra Nova’s longest trail: a difficult 35 km return hike from Newman Sound Campground. It crosses a suspension bridge at Big Brook and continues to the ghost settlement of Minchins Cove.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Mount Stamford",
                "text": "A branch about 9 km in climbs Mount Stamford, 1.2 km one way, for a look-off."
              },
              {
                "title": "Former settlements",
                "text": "The trail passes former settlements and remnants of pine forest, with caribou moss underfoot."
              },
              {
                "title": "Backcountry camping",
                "text": "Minchins Cove has 8 backcountry sites, 14 km away by hike or boat, with communal fire pits."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Parking",
                "text": "Parking is between loops F and G in Newman Sound Campground."
              },
              {
                "title": "Permit first",
                "text": "Pick up your backcountry camping permit at a campground kiosk on arrival, even if you have a reservation, in time to reach your site in daylight."
              },
              {
                "title": "Food storage",
                "text": "Backcountry sites have bear poles and pit privies. Hang food and scented items on the poles or keep them in a sealed container, not in the tent."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "The backcountry operating season is May 21 to October 11, 2027, so the badge date is May 21, 2027. No 2026 dates are stated."
          },
          {
            "label": "Conflict",
            "text": "The hiking index says “11 hours or multi-day hike”, while the trail page says only “multi-day hike”. The trail is described as wet in spots."
          },
          {
            "label": "Backcountry rules",
            "text": "One tent and up to four people per site, a maximum stay of 21 nights, check-out before 11 am and quiet hours from midnight to 7 am. Pets must be leashed at all times. Fires are only allowed at Minchins Cove, South Broad Cove and Southwest Arm, and may be restricted or banned when fire danger is high."
          },
          {
            "label": "Not found",
            "text": "The backcountry fee per night is not stated on the backcountry page, and conditions on the trail are not stated. The trail page was modified in May 2024."
          },
          {
            "label": "Reservations",
            "text": "For 2027, long-term Newman Sound camping opens February 10 at 8:30 am NT and can only be booked by phone, 1-877-737-3783. All other camping opens February 11 at 8:30 am NT, online at reservation.pc.gc.ca or by phone. Reservation fees are $11.50 online and $13.50 by phone."
          },
          {
            "label": "Out of date",
            "text": "Several Parks Canada pages are old: the paddling page is dated May 2023, the safety page April 2023, and the Goowiddy and Mill Cove trail pages January 2023. Confirm current conditions with the park."
          },
          {
            "label": "Emergency",
            "text": "Dial 911. Parks Canada 24-hour dispatch is 1-877-852-3100, and cell coverage may be limited in some areas of the park. Advice on moose, black bears, ticks and water is not on the pages read."
          },
          {
            "label": "Getting there",
            "text": "Route 1 (the Trans-Canada Highway) runs past the park, and Route 310 leads to Malady Head, Mill Cove and Louil Hill. Park admission is required for hiking and paddling. How far the park is from St. John’s or Gander is not stated on the pages read."
          },
          {
            "label": "Fees",
            "text": "Daily admission: adult $7.25, senior $6.25, family or group $15.00, youth free. Annual pass: adult $36.75. Discovery Pass: adult $83.50. The fee page was modified June 2025 and states no year for the rates, so confirm before you go."
          },
          {
            "label": "Contact",
            "text": "Administration office 709-533-2801, terranova@pc.gc.ca, open year round Monday to Friday 8:30 to 4:30 (excluding holidays). Visitor Centre 709-533-2942. General Delivery, Glovertown NL A0G 2L0. General park information 1-888-773-8888."
          }
        ],
        "link": {
          "label": "Parks Canada: Outport Trail",
          "url": "https://parks.canada.ca/pn-np/nl/terranova/activ/ran-hik/outport"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Whales In The Bay',
      icon: '🐋',
      tag: 'Marine Life',
      tagLevel: 'blue',
      meta: 'Bonavista Bay marine life · Humpback, minke, fin and pilot whales are listed by Wikipedia · Marine tours with Happy Adventure Tours',
      details: {
        "lead": "The Parks Canada pages read do not mention whales. Wikipedia lists humpback, minke and fin whales, pilot whales, orcas and Greenland seals among the marine life of Bonavista Bay, and Parks Canada points visitors to Happy Adventure Tours for marine tours.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Marine tours",
                "text": "Happy Adventure Tours offers kayak rentals and marine tours, with a kiosk at the Visitor Centre."
              },
              {
                "title": "Saltwater kayaking",
                "text": "Inner Newman Sound (12 km), Outer Newman Sound (19 km) and Southwest Arm (11 km) are saltwater kayak routes."
              },
              {
                "title": "Shorebirds",
                "text": "The Newman Sound part of the Terra Nova Migratory Bird Sanctuary is listed for shorebirds."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Ask the operator",
                "text": "Ask Happy Adventure Tours which species and trips run in a given season, since Parks Canada gives no details."
              },
              {
                "title": "Experienced paddlers",
                "text": "Outer Newman Sound is listed for experienced paddlers."
              },
              {
                "title": "Tides",
                "text": "Tides can be low in Inner Newman Sound."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Whale species, the best months, tour length, price and the operator’s phone number are not stated on the pages read. The earlier text’s species list comes from Wikipedia, not Parks Canada. Happy Adventure’s website, happyadventureinn.com/boat-tours, was linked but not read."
          },
          {
            "label": "Out of date",
            "text": "Several Parks Canada pages are old: the paddling page is dated May 2023, the safety page April 2023, and the Goowiddy and Mill Cove trail pages January 2023. Confirm current conditions with the park."
          },
          {
            "label": "Emergency",
            "text": "Dial 911. Parks Canada 24-hour dispatch is 1-877-852-3100, and cell coverage may be limited in some areas of the park. Advice on moose, black bears, ticks and water is not on the pages read."
          },
          {
            "label": "Getting there",
            "text": "Route 1 (the Trans-Canada Highway) runs past the park, and Route 310 leads to Malady Head, Mill Cove and Louil Hill. Park admission is required for hiking and paddling. How far the park is from St. John’s or Gander is not stated on the pages read."
          },
          {
            "label": "Fees",
            "text": "Daily admission: adult $7.25, senior $6.25, family or group $15.00, youth free. Annual pass: adult $36.75. Discovery Pass: adult $83.50. The fee page was modified June 2025 and states no year for the rates, so confirm before you go."
          },
          {
            "label": "Contact",
            "text": "Administration office 709-533-2801, terranova@pc.gc.ca, open year round Monday to Friday 8:30 to 4:30 (excluding holidays). Visitor Centre 709-533-2942. General Delivery, Glovertown NL A0G 2L0. General park information 1-888-773-8888."
          }
        ],
        "link": {
          "label": "Parks Canada: paddling and tours",
          "url": "https://parks.canada.ca/pn-np/nl/terranova/activ/can-pad"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Dark Sky Preserve',
      icon: '🌌',
      tag: 'Stargazing',
      tagLevel: 'purple',
      meta: 'Designated February 2018 · First in Newfoundland and Labrador, twentieth in Canada · Night Sky Kits and Night Watch bat walk',
      details: {
        "lead": "The Royal Astronomical Society of Canada designated Terra Nova a dark sky preserve in February 2018, the first in Newfoundland and Labrador and the twentieth in Canada.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Best viewing spots",
                "text": "Parks Canada names Sandy Pond, which has the darkest skies in the park, plus Ochre Hill, Blue Hill (the highest point in the park) and the Visitor Centre."
              },
              {
                "title": "Programs",
                "text": "Night Sky Kits, a Night Watch bat walk, and a Night Sky Celebration with the St. John’s chapter of the RASC."
              },
              {
                "title": "Evening theatre",
                "text": "The home page mentions an evening of theatre under the stars."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Night Sky Kits",
                "text": "Borrow a kit with binoculars from the Visitor Centre. ID is required to sign one out."
              },
              {
                "title": "Summer events",
                "text": "Public programs and events run in the summer, listed on the Tours and Programs page."
              },
              {
                "title": "Sandy Pond",
                "text": "Sandy Pond is also a 3 km hiking loop of about 1 hour."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Program dates, times and fees are not stated, and the Tours and Programs page was not read. The page was modified March 2025."
          },
          {
            "label": "Season",
            "text": "The park’s 2027 hours are May 21 to October 10, but Parks Canada does not say whether stargazing is limited to that period."
          },
          {
            "label": "Emergency",
            "text": "Dial 911. Parks Canada 24-hour dispatch is 1-877-852-3100, and cell coverage may be limited in some areas of the park. Advice on moose, black bears, ticks and water is not on the pages read."
          },
          {
            "label": "Getting there",
            "text": "Route 1 (the Trans-Canada Highway) runs past the park, and Route 310 leads to Malady Head, Mill Cove and Louil Hill. Park admission is required for hiking and paddling. How far the park is from St. John’s or Gander is not stated on the pages read."
          },
          {
            "label": "Fees",
            "text": "Daily admission: adult $7.25, senior $6.25, family or group $15.00, youth free. Annual pass: adult $36.75. Discovery Pass: adult $83.50. The fee page was modified June 2025 and states no year for the rates, so confirm before you go."
          },
          {
            "label": "Contact",
            "text": "Administration office 709-533-2801, terranova@pc.gc.ca, open year round Monday to Friday 8:30 to 4:30 (excluding holidays). Visitor Centre 709-533-2942. General Delivery, Glovertown NL A0G 2L0. General park information 1-888-773-8888."
          }
        ],
        "link": {
          "label": "Parks Canada: dark sky preserve",
          "url": "https://parks.canada.ca/pn-np/nl/terranova/nature/ciel-sky"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Salton’s Brook',
      icon: 'ℹ️',
      tag: 'Visitor Centre',
      tagLevel: 'safe',
      meta: 'Terra Nova Visitor Centre on Newman Sound · Touch tank and programs · Showers, laundry, water fill-up · Starts the Coastal Trail',
      status: {label:'Season over',level:'caution',until:'2027-05-21'},
      details: {
        "lead": "The park’s Visitor Centre stands along the gentle shoreline of Newman Sound, with a touch tank, guided and self-guided programs, and shower, laundry and washroom facilities. The Coastal Trail and the Goowiddy Path both start here.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Touch tank",
                "text": "The Visitor Centre has a touch tank and offers guided and self-guided programs."
              },
              {
                "title": "Services",
                "text": "Shower, laundry (a fee applies) and washrooms open 24/7, plus electrical hook-ups and water fill-up."
              },
              {
                "title": "Paddling kiosk",
                "text": "A Happy Adventure Tours kiosk offers kayak rentals and marine tours."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Hours 2027",
                "text": "May 21 to June 25, Thursday to Monday 10 to 4. June 26 to September 6, daily 9 to 5 (subject to change). September 7 to October 10, Thursday to Monday 10 to 4."
              },
              {
                "title": "Sensory-friendly hour",
                "text": "The last hour each Thursday is a sensory-friendly hour."
              },
              {
                "title": "Trail starts",
                "text": "The Goowiddy Path starts just outside the Visitor Centre, and the Coastal Trail starts across the Salton’s Brook bridge."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "Parks Canada gives hours of May 21 to October 10, 2027, and a backcountry operating season of May 21 to October 11, 2027. Badge dates use May 21, 2027. No 2026 dates are stated."
          },
          {
            "label": "Conflict",
            "text": "The backcountry page says May 21 to October 10, 2027, 10 am to 4 pm, while the hours page gives daily 9 am to 5 pm from June 26 to September 6. Use the hours page and confirm by phone, 709-533-2942."
          },
          {
            "label": "Name",
            "text": "The earlier text called this Salton’s Brook, a name from Wikipedia. Parks Canada’s pages call it the Visitor Centre and name a Salton’s Brook bridge on the Coastal Trail."
          },
          {
            "label": "Not found",
            "text": "The café’s hours are listed as TBD. Mooring at the Visitor Centre is temporarily closed."
          },
          {
            "label": "Emergency",
            "text": "Dial 911. Parks Canada 24-hour dispatch is 1-877-852-3100, and cell coverage may be limited in some areas of the park. Advice on moose, black bears, ticks and water is not on the pages read."
          },
          {
            "label": "Getting there",
            "text": "Route 1 (the Trans-Canada Highway) runs past the park, and Route 310 leads to Malady Head, Mill Cove and Louil Hill. Park admission is required for hiking and paddling. How far the park is from St. John’s or Gander is not stated on the pages read."
          },
          {
            "label": "Fees",
            "text": "Daily admission: adult $7.25, senior $6.25, family or group $15.00, youth free. Annual pass: adult $36.75. Discovery Pass: adult $83.50. The fee page was modified June 2025 and states no year for the rates, so confirm before you go."
          },
          {
            "label": "Contact",
            "text": "Administration office 709-533-2801, terranova@pc.gc.ca, open year round Monday to Friday 8:30 to 4:30 (excluding holidays). Visitor Centre 709-533-2942. General Delivery, Glovertown NL A0G 2L0. General park information 1-888-773-8888."
          }
        ],
        "link": {
          "label": "Parks Canada: Visitor Centre",
          "url": "https://parks.canada.ca/pn-np/nl/terranova/activ/cen-cen"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Malady Head',
      icon: '⛰️',
      tag: 'Lookout',
      tagLevel: 'olive',
      meta: 'Moderate to difficult · 3.4 km return · 1–1.5 hours · Steep climb to a cliff view over Southwest Arm and Alexander Bay',
      details: {
        "lead": "Parks Canada lists Malady Head as a moderate to difficult 3.4 km return hike of 1 to 1.5 hours. It has a steep climb through mature black spruce to a summit cliff with views of Southwest Arm, the Eastport Causeway and Alexander Bay.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Summit view",
                "text": "The summit cliff looks over Southwest Arm, the Eastport Causeway and Alexander Bay."
              },
              {
                "title": "Black spruce",
                "text": "The climb passes through mature black spruce."
              },
              {
                "title": "Hurricane damage",
                "text": "The forest on the first climb shows hurricane damage."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Finding the trailhead",
                "text": "The trail is inside Malady Head Campground, about 5 km from Route 1 on Route 310, and the trailhead is hard to find. Drive up the hill at the campground entrance and turn right."
              },
              {
                "title": "The campground",
                "text": "Malady Head Campground has 89 campsites and 10 oTENTiks, with showers and flush toilets."
              },
              {
                "title": "Kiosk",
                "text": "The Malady Head kiosk is open June 24 to September 6, 2027, 709-533-6774."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The hiking index rates it Moderate to Difficult in one table and Moderate in another. The trail page was modified January 2026."
          },
          {
            "label": "Not found",
            "text": "Opening dates of the campground, winter access, pets and closures are not stated for this trail."
          },
          {
            "label": "Reservations",
            "text": "For 2027, long-term Newman Sound camping opens February 10 at 8:30 am NT and can only be booked by phone, 1-877-737-3783. All other camping opens February 11 at 8:30 am NT, online at reservation.pc.gc.ca or by phone. Reservation fees are $11.50 online and $13.50 by phone."
          },
          {
            "label": "Emergency",
            "text": "Dial 911. Parks Canada 24-hour dispatch is 1-877-852-3100, and cell coverage may be limited in some areas of the park. Advice on moose, black bears, ticks and water is not on the pages read."
          },
          {
            "label": "Getting there",
            "text": "Route 1 (the Trans-Canada Highway) runs past the park, and Route 310 leads to Malady Head, Mill Cove and Louil Hill. Park admission is required for hiking and paddling. How far the park is from St. John’s or Gander is not stated on the pages read."
          },
          {
            "label": "Fees",
            "text": "Daily admission: adult $7.25, senior $6.25, family or group $15.00, youth free. Annual pass: adult $36.75. Discovery Pass: adult $83.50. The fee page was modified June 2025 and states no year for the rates, so confirm before you go."
          },
          {
            "label": "Contact",
            "text": "Administration office 709-533-2801, terranova@pc.gc.ca, open year round Monday to Friday 8:30 to 4:30 (excluding holidays). Visitor Centre 709-533-2942. General Delivery, Glovertown NL A0G 2L0. General park information 1-888-773-8888."
          }
        ],
        "link": {
          "label": "Parks Canada: Malady Head",
          "url": "https://parks.canada.ca/pn-np/nl/terranova/activ/ran-hik/malady"
        },
        "checked": "December 2026"
      },
    },
  ],

  wildlifeWarning:
    'Moose are common in Terra Nova and on the Trans-Canada Highway that runs through the park — drive slowly, especially at dawn and dusk. Newfoundland black bears also live here: store food properly and keep a clean campsite.',
  wildlife: [
    { name: 'Moose', level: 'caution', chance: '★★★★☆ Forest & highway' },
    { name: 'Humpback Whale', level: 'safe', chance: '★★★☆☆ Bonavista Bay' },
    { name: 'Lynx', level: 'safe', chance: '★☆☆☆☆ Rarely seen' },
    { name: 'Black Bear', level: 'danger', chance: '★★☆☆☆ Forest' },
    { name: 'Beaver', level: 'safe', chance: '★★★☆☆ Ponds' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'June — August',
      level: 'safe',
      text: 'The main season: camping, paddling, freshwater swimming, evening theatre, and whale watching in the bay.',
      rating: 5,
      note: 'Main season',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September — October',
      level: 'danger',
      text: 'Quieter trails and fall colour. Parks Canada gives October 10, 2027 as the end of the operating season (backcountry October 11).',
      rating: 4,
      note: 'Season ends',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'May',
      level: 'olive',
      text: 'Parks Canada gives May 21, 2027 as the start of the operating season. Expect cool, changeable weather.',
      rating: 2,
      note: 'Season opens',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'November — April',
      level: 'caution',
      text: 'Snowshoeing, cross-country skiing, and winter camping for well-prepared visitors.',
      rating: 2,
      note: 'Snow sports',
    },
  ],

  trailsNote: {
    title: 'Check Conditions, Stay On Trail',
    text: 'Parks Canada does not rank its trails by popularity, so this list starts with the walks that begin at the Visitor Centre and Malady Head, then the short lookouts, the Outport Trail and paddling. Several pages disagree on lengths and ratings, and some are dated 2023.',
  },

  trailsUrl: 'https://parks.canada.ca/pn-np/nl/terranova/activ/ran-hik',
  trailsLinkLabel: 'All Trails On Parks Canada',
  trails: [
    {
      "name": "Coastal Trail",
      "length": "9.5 km return",
      "time": "3.25 hours",
      "area": "Newman Sound shore",
      "difficulty": "Easy–Moderate",
      "level": "safe",
      "details": {
        "lead": "Parks Canada lists the Coastal Trail as an easy to moderate 9.5 km return walk of about 3.25 hours (the trail page says 3 to 4 hours). It starts at the Visitor Centre across the Salton’s Brook bridge, or at the Newman Sound Day Use Area, and runs to Pissamere Falls.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Pissamere Falls",
                "text": "The trail leads to Pissamere Falls."
              },
              {
                "title": "Mud flats and birds",
                "text": "Mud flats draw shorebirds and waterfowl, with eagles and osprey also named by Parks Canada."
              },
              {
                "title": "Midpoint access",
                "text": "You can join the trail at Headquarters Wharf, at its midpoint."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Two starts",
                "text": "Start at the Visitor Centre or the Newman Sound Day Use Area."
              },
              {
                "title": "Shorter option",
                "text": "Headquarters Wharf gives a shorter out-and-back from the middle of the route."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The hiking index gives 3.25 hours, while the trail page says 3 to 4 hours. The trail page was modified in May 2024."
          },
          {
            "label": "Not found",
            "text": "Pets, bikes, winter use and closures are not stated on the trail page."
          },
          {
            "label": "Emergency",
            "text": "Dial 911. Parks Canada 24-hour dispatch is 1-877-852-3100, and cell coverage may be limited in some areas of the park. Advice on moose, black bears, ticks and water is not on the pages read."
          },
          {
            "label": "Getting there",
            "text": "Route 1 (the Trans-Canada Highway) runs past the park, and Route 310 leads to Malady Head, Mill Cove and Louil Hill. Park admission is required for hiking and paddling. How far the park is from St. John’s or Gander is not stated on the pages read."
          },
          {
            "label": "Fees",
            "text": "Daily admission: adult $7.25, senior $6.25, family or group $15.00, youth free. Annual pass: adult $36.75. Discovery Pass: adult $83.50. The fee page was modified June 2025 and states no year for the rates, so confirm before you go."
          },
          {
            "label": "Contact",
            "text": "Administration office 709-533-2801, terranova@pc.gc.ca, open year round Monday to Friday 8:30 to 4:30 (excluding holidays). Visitor Centre 709-533-2942. General Delivery, Glovertown NL A0G 2L0. General park information 1-888-773-8888."
          }
        ],
        "link": {
          "label": "Parks Canada: Coastal Trail",
          "url": "https://parks.canada.ca/pn-np/nl/terranova/activ/ran-hik/coastal"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Malady Head",
      "length": "3.4 km return",
      "time": "1–1.5 hours",
      "area": "Malady Head Campground",
      "difficulty": "Moderate–Difficult",
      "level": "caution",
      "details": {
        "lead": "A steep climb through mature black spruce to a summit cliff, rated moderate to difficult on the hiking index. The summit looks over Southwest Arm, the Eastport Causeway and Alexander Bay.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Summit cliff",
                "text": "The view takes in Southwest Arm, the Eastport Causeway and Alexander Bay."
              },
              {
                "title": "Storm-hit forest",
                "text": "The forest on the first climb shows hurricane damage."
              },
              {
                "title": "Short but steep",
                "text": "It is only 3.4 km return, but the climb is steep."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Finding it",
                "text": "The trailhead is hard to find: drive up the hill at the entrance of Malady Head Campground and turn right."
              },
              {
                "title": "Location",
                "text": "The campground is about 5 km from Route 1, on Route 310."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The hiking index gives two different rating tables, so difficulty labels may differ between them."
          },
          {
            "label": "Not found",
            "text": "Winter access, pets and closures are not stated. The trail page was modified January 2026."
          },
          {
            "label": "Emergency",
            "text": "Dial 911. Parks Canada 24-hour dispatch is 1-877-852-3100, and cell coverage may be limited in some areas of the park. Advice on moose, black bears, ticks and water is not on the pages read."
          },
          {
            "label": "Getting there",
            "text": "Route 1 (the Trans-Canada Highway) runs past the park, and Route 310 leads to Malady Head, Mill Cove and Louil Hill. Park admission is required for hiking and paddling. How far the park is from St. John’s or Gander is not stated on the pages read."
          },
          {
            "label": "Fees",
            "text": "Daily admission: adult $7.25, senior $6.25, family or group $15.00, youth free. Annual pass: adult $36.75. Discovery Pass: adult $83.50. The fee page was modified June 2025 and states no year for the rates, so confirm before you go."
          },
          {
            "label": "Contact",
            "text": "Administration office 709-533-2801, terranova@pc.gc.ca, open year round Monday to Friday 8:30 to 4:30 (excluding holidays). Visitor Centre 709-533-2942. General Delivery, Glovertown NL A0G 2L0. General park information 1-888-773-8888."
          }
        ],
        "link": {
          "label": "Parks Canada: Malady Head",
          "url": "https://parks.canada.ca/pn-np/nl/terranova/activ/ran-hik/malady"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Goowiddy Path",
      "length": "8 km loop",
      "time": "2.5–3.5 hours",
      "area": "Visitor Centre",
      "difficulty": "Moderate–Difficult",
      "level": "caution",
      "details": {
        "lead": "An 8 km loop of 2.5 to 3.5 hours that starts just outside the Visitor Centre, about 1 km off Route 1. Parks Canada rates it moderate to difficult and says it can be wet in places.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Red chairs",
                "text": "Red chairs sit at Buckley’s Cove."
              },
              {
                "title": "Blue Hill Pond",
                "text": "The loop passes Blue Hill Pond and has a boardwalk."
              },
              {
                "title": "Buckley’s Cove camping",
                "text": "The trail page mentions backcountry camping at Buckley’s Cove, a single site 3 km away."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Wet spots",
                "text": "Parks Canada says the trail can be wet in places."
              },
              {
                "title": "Start",
                "text": "The start is next to the Visitor Centre."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Pets, bikes and closures are not stated. The trail page was modified in January 2023."
          },
          {
            "label": "Emergency",
            "text": "Dial 911. Parks Canada 24-hour dispatch is 1-877-852-3100, and cell coverage may be limited in some areas of the park. Advice on moose, black bears, ticks and water is not on the pages read."
          },
          {
            "label": "Getting there",
            "text": "Route 1 (the Trans-Canada Highway) runs past the park, and Route 310 leads to Malady Head, Mill Cove and Louil Hill. Park admission is required for hiking and paddling. How far the park is from St. John’s or Gander is not stated on the pages read."
          },
          {
            "label": "Fees",
            "text": "Daily admission: adult $7.25, senior $6.25, family or group $15.00, youth free. Annual pass: adult $36.75. Discovery Pass: adult $83.50. The fee page was modified June 2025 and states no year for the rates, so confirm before you go."
          },
          {
            "label": "Contact",
            "text": "Administration office 709-533-2801, terranova@pc.gc.ca, open year round Monday to Friday 8:30 to 4:30 (excluding holidays). Visitor Centre 709-533-2942. General Delivery, Glovertown NL A0G 2L0. General park information 1-888-773-8888."
          }
        ],
        "link": {
          "label": "Parks Canada: Goowiddy Path",
          "url": "https://parks.canada.ca/pn-np/nl/terranova/activ/ran-hik/goowiddy"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Louil Hill",
      "length": "3.7 km loop",
      "time": "1–1.5 hours",
      "area": "Route 310",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "A moderate loop that climbs through an alder bed and insect-damaged balsam fir, then up a staircase to a granite barren with a view of Alexander Bay. Parks Canada calls it a multi-use trail for both hiking and cycling.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Granite barren",
                "text": "A stair climb leads to a granite barren with a view of Alexander Bay."
              },
              {
                "title": "Cycling allowed",
                "text": "Louil Hill is multi-use, so it can be used for both hiking and cycling."
              },
              {
                "title": "Forest change",
                "text": "Parks Canada notes the impact of moose and rabbits on balsam fir."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Trailhead",
                "text": "It is off Route 310, opposite the Traytown Access Road, about 1 km from Route 1 and 8 km from the Visitor Centre."
              },
              {
                "title": "Stay on trail",
                "text": "An old note on the hiking index says to stay on the trail."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The length is 3.5 km on the hiking index and 3.7 km on the trail page. The rating is Moderate on both, but a second table calls it Easy."
          },
          {
            "label": "Not found",
            "text": "Pets and closures are not stated. The trail page was modified in May 2024."
          },
          {
            "label": "Emergency",
            "text": "Dial 911. Parks Canada 24-hour dispatch is 1-877-852-3100, and cell coverage may be limited in some areas of the park. Advice on moose, black bears, ticks and water is not on the pages read."
          },
          {
            "label": "Getting there",
            "text": "Route 1 (the Trans-Canada Highway) runs past the park, and Route 310 leads to Malady Head, Mill Cove and Louil Hill. Park admission is required for hiking and paddling. How far the park is from St. John’s or Gander is not stated on the pages read."
          },
          {
            "label": "Fees",
            "text": "Daily admission: adult $7.25, senior $6.25, family or group $15.00, youth free. Annual pass: adult $36.75. Discovery Pass: adult $83.50. The fee page was modified June 2025 and states no year for the rates, so confirm before you go."
          },
          {
            "label": "Contact",
            "text": "Administration office 709-533-2801, terranova@pc.gc.ca, open year round Monday to Friday 8:30 to 4:30 (excluding holidays). Visitor Centre 709-533-2942. General Delivery, Glovertown NL A0G 2L0. General park information 1-888-773-8888."
          }
        ],
        "link": {
          "label": "Parks Canada: Louil Hill",
          "url": "https://parks.canada.ca/pn-np/nl/terranova/activ/ran-hik/louil"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Mill Cove Lookout",
      "length": "1.5 km return",
      "time": "30 min",
      "area": "Route 310",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "A short moderate walk of 1.5 km return and about 30 minutes: a boardwalk, then a staircase to a rock barren, with lichen and flora along the way.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Boardwalk and stairs",
                "text": "The path starts on a boardwalk and climbs a staircase to a rock barren."
              },
              {
                "title": "Lichen and flora",
                "text": "Parks Canada notes the lichen and flora on the barren."
              },
              {
                "title": "Quick stop",
                "text": "It takes about 30 minutes."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Slippery rock",
                "text": "Tread carefully, as the rocks can be slippery."
              },
              {
                "title": "Trailhead",
                "text": "It is off Route 310, past the Traytown Access Road, about 1.3 km from Route 1 and 8 km from the Visitor Centre."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "The view, pets, bikes and closures are not described. The trail page was modified in January 2023."
          },
          {
            "label": "Emergency",
            "text": "Dial 911. Parks Canada 24-hour dispatch is 1-877-852-3100, and cell coverage may be limited in some areas of the park. Advice on moose, black bears, ticks and water is not on the pages read."
          },
          {
            "label": "Getting there",
            "text": "Route 1 (the Trans-Canada Highway) runs past the park, and Route 310 leads to Malady Head, Mill Cove and Louil Hill. Park admission is required for hiking and paddling. How far the park is from St. John’s or Gander is not stated on the pages read."
          },
          {
            "label": "Fees",
            "text": "Daily admission: adult $7.25, senior $6.25, family or group $15.00, youth free. Annual pass: adult $36.75. Discovery Pass: adult $83.50. The fee page was modified June 2025 and states no year for the rates, so confirm before you go."
          },
          {
            "label": "Contact",
            "text": "Administration office 709-533-2801, terranova@pc.gc.ca, open year round Monday to Friday 8:30 to 4:30 (excluding holidays). Visitor Centre 709-533-2942. General Delivery, Glovertown NL A0G 2L0. General park information 1-888-773-8888."
          }
        ],
        "link": {
          "label": "Parks Canada: Mill Cove Lookout",
          "url": "https://parks.canada.ca/pn-np/nl/terranova/activ/ran-hik/mill"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Sandy Pond Loop",
      "length": "3 km loop",
      "time": "1 hour",
      "area": "Sandy Pond",
      "difficulty": "Easy",
      "level": "safe",
      "details": {
        "lead": "The hiking index lists Sandy Pond as an easy 3 km loop of about 1 hour. Parks Canada names Sandy Pond the best place for dark skies in the park.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Darkest skies",
                "text": "Parks Canada’s dark sky page names Sandy Pond as having the darkest skies in the park."
              },
              {
                "title": "Paddling start",
                "text": "Sandy Pond is the start of three canoe routes: a 2 km loop, 6 km to Beachy Pond with a 400 m portage, and 20 km to Dunphy’s Pond with a 400 m portage."
              },
              {
                "title": "Easy walk",
                "text": "It is rated easy."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Combine",
                "text": "Pair a daytime loop with stargazing at Sandy Pond."
              },
              {
                "title": "Ochre Hill",
                "text": "Ochre Hill, a 5 km trail of 1 to 1.5 hours rated moderate, is also named for dark sky viewing."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The hiking index gives two different rating tables, so difficulty labels may differ between them."
          },
          {
            "label": "Not found",
            "text": "Trail description, trailhead, pets, bikes and closures are not stated, because the Sandy Pond trail page was not read."
          },
          {
            "label": "Emergency",
            "text": "Dial 911. Parks Canada 24-hour dispatch is 1-877-852-3100, and cell coverage may be limited in some areas of the park. Advice on moose, black bears, ticks and water is not on the pages read."
          },
          {
            "label": "Getting there",
            "text": "Route 1 (the Trans-Canada Highway) runs past the park, and Route 310 leads to Malady Head, Mill Cove and Louil Hill. Park admission is required for hiking and paddling. How far the park is from St. John’s or Gander is not stated on the pages read."
          },
          {
            "label": "Fees",
            "text": "Daily admission: adult $7.25, senior $6.25, family or group $15.00, youth free. Annual pass: adult $36.75. Discovery Pass: adult $83.50. The fee page was modified June 2025 and states no year for the rates, so confirm before you go."
          },
          {
            "label": "Contact",
            "text": "Administration office 709-533-2801, terranova@pc.gc.ca, open year round Monday to Friday 8:30 to 4:30 (excluding holidays). Visitor Centre 709-533-2942. General Delivery, Glovertown NL A0G 2L0. General park information 1-888-773-8888."
          }
        ],
        "link": {
          "label": "Parks Canada: dark sky preserve",
          "url": "https://parks.canada.ca/pn-np/nl/terranova/nature/ciel-sky"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Outport Trail",
      "status": {
        "label": "Season over",
        "level": "caution",
        "until": "2027-05-21"
      },
      "length": "35 km return",
      "time": "11 hours or multi-day",
      "area": "Newman Sound to Minchins Cove",
      "difficulty": "Difficult",
      "level": "danger",
      "details": {
        "lead": "Terra Nova’s longest trail: a difficult 35 km return from Newman Sound Campground, past a suspension bridge at Big Brook, former settlements and a Mount Stamford look-off, to the ghost settlement of Minchins Cove.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Mount Stamford",
                "text": "A branch about 9 km in climbs Mount Stamford, 1.2 km one way."
              },
              {
                "title": "Ghost settlement",
                "text": "The trail continues to Minchins Cove, a former outport."
              },
              {
                "title": "Camp at Minchins Cove",
                "text": "Eight backcountry sites with communal fire pits, 14 km by hike or boat."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Plan as multi-day",
                "text": "The trail page calls it a multi-day hike. The hiking index says 11 hours or multi-day."
              },
              {
                "title": "Reserve camping",
                "text": "Backcountry camping is reservable through the Parks Canada Reservation Service, and you must still collect your permit at a campground kiosk."
              },
              {
                "title": "Max stay",
                "text": "One tent and up to four people per site, for up to 21 nights."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Season",
            "text": "The backcountry operating season is May 21 to October 11, 2027, so the badge date is May 21, 2027."
          },
          {
            "label": "Not found",
            "text": "The backcountry fee per night and trail conditions are not stated. The trail page was modified in May 2024."
          },
          {
            "label": "Reservations",
            "text": "For 2027, long-term Newman Sound camping opens February 10 at 8:30 am NT and can only be booked by phone, 1-877-737-3783. All other camping opens February 11 at 8:30 am NT, online at reservation.pc.gc.ca or by phone. Reservation fees are $11.50 online and $13.50 by phone."
          },
          {
            "label": "Emergency",
            "text": "Dial 911. Parks Canada 24-hour dispatch is 1-877-852-3100, and cell coverage may be limited in some areas of the park. Advice on moose, black bears, ticks and water is not on the pages read."
          },
          {
            "label": "Getting there",
            "text": "Route 1 (the Trans-Canada Highway) runs past the park, and Route 310 leads to Malady Head, Mill Cove and Louil Hill. Park admission is required for hiking and paddling. How far the park is from St. John’s or Gander is not stated on the pages read."
          },
          {
            "label": "Fees",
            "text": "Daily admission: adult $7.25, senior $6.25, family or group $15.00, youth free. Annual pass: adult $36.75. Discovery Pass: adult $83.50. The fee page was modified June 2025 and states no year for the rates, so confirm before you go."
          },
          {
            "label": "Contact",
            "text": "Administration office 709-533-2801, terranova@pc.gc.ca, open year round Monday to Friday 8:30 to 4:30 (excluding holidays). Visitor Centre 709-533-2942. General Delivery, Glovertown NL A0G 2L0. General park information 1-888-773-8888."
          }
        ],
        "link": {
          "label": "Parks Canada: Outport Trail",
          "url": "https://parks.canada.ca/pn-np/nl/terranova/activ/ran-hik/outport"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Paddle Newman Sound",
      "length": "11–19 km",
      "time": "5–7.5 hours",
      "area": "Newman Sound & Southwest Arm",
      "difficulty": "Moderate",
      "level": "caution",
      "details": {
        "lead": "Parks Canada lists self-guided kayak routes on saltwater: Inner Newman Sound (12 km, about 5 hours), Outer Newman Sound (19 km return, about 7.5 hours, for experienced paddlers) and Southwest Arm (11 km, about 5 hours, by canoe or kayak).",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Inner Newman Sound",
                "text": "A 12 km loop from the Visitor Centre or the Newman Sound Day-use beach."
              },
              {
                "title": "Outer Newman Sound",
                "text": "A 19 km return from South Broad Cove, listed for experienced paddlers."
              },
              {
                "title": "Southwest Arm",
                "text": "An 11 km loop from the Eastport Causeway boat launch or the Southwest Arm backcountry area."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Rentals",
                "text": "Happy Adventure Tours rents kayaks and runs marine tours from a Visitor Centre kiosk."
              },
              {
                "title": "Low tides",
                "text": "Tides can be low in Inner Newman Sound."
              },
              {
                "title": "Pond routes",
                "text": "Sandy Pond offers a 2 km canoe loop, 6 km to Beachy Pond, and 20 km to Dunphy’s Pond."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Boating rules, rental prices, a Happy Adventure phone number and whale-watching trips are not stated on the paddling page, which was modified in May 2023."
          },
          {
            "label": "Admission",
            "text": "Park admission is required for paddling, and boat launching is included in daily or annual admission and the Discovery Pass."
          },
          {
            "label": "Emergency",
            "text": "Dial 911. Parks Canada 24-hour dispatch is 1-877-852-3100, and cell coverage may be limited in some areas of the park. Advice on moose, black bears, ticks and water is not on the pages read."
          },
          {
            "label": "Getting there",
            "text": "Route 1 (the Trans-Canada Highway) runs past the park, and Route 310 leads to Malady Head, Mill Cove and Louil Hill. Park admission is required for hiking and paddling. How far the park is from St. John’s or Gander is not stated on the pages read."
          },
          {
            "label": "Fees",
            "text": "Daily admission: adult $7.25, senior $6.25, family or group $15.00, youth free. Annual pass: adult $36.75. Discovery Pass: adult $83.50. The fee page was modified June 2025 and states no year for the rates, so confirm before you go."
          },
          {
            "label": "Contact",
            "text": "Administration office 709-533-2801, terranova@pc.gc.ca, open year round Monday to Friday 8:30 to 4:30 (excluding holidays). Visitor Centre 709-533-2942. General Delivery, Glovertown NL A0G 2L0. General park information 1-888-773-8888."
          }
        ],
        "link": {
          "label": "Parks Canada: paddling",
          "url": "https://parks.canada.ca/pn-np/nl/terranova/activ/can-pad"
        },
        "checked": "December 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '🚗',
      title: 'By Car',
      text: 'The Trans-Canada Highway runs through the park, between Port Blandford and Glovertown on the northeast coast of Newfoundland.',
      time: 'Glovertown, NL',
    },
    {
      icon: '✈️',
      title: 'By Plane',
      text: 'Fly into St. John’s or Gander, then drive along the Trans-Canada Highway.',
      time: 'Then continue by car',
    },
    {
      icon: '🛶',
      title: 'By Water',
      text: 'Backcountry campsites can be reached on foot, or by canoe or kayak.',
      time: 'Reserve ahead',
    },
  ],

  entryPass: {
    title: 'Entry Pass Required',
    text: 'Daily visitor fees apply, or use a Parks Canada Discovery Pass. Youth 17 and under enter free.',
    buyText: 'Long-term camping at Newman Sound can only be booked by phone: 1-877-737-3783.',
    url: 'https://reservation.pc.gc.ca',
  },

  stay: [
    {
      icon: '🏕️',
      title: 'Newman Sound',
      text: 'The park’s main campground, set in old-growth forest by the sea, with oTENTiks and long-term camping.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '⛺',
      title: 'Malady Head',
      text: 'A second frontcountry campground near the Malady Head trail.',
      links: [{ label: 'Parks Canada', url: 'https://reservation.pc.gc.ca', level: 'safe' }],
    },
    {
      icon: '🏘️',
      title: 'Glovertown & Clarenville',
      text: 'Towns near the park with hotels, restaurants, and supplies.',
      links: [
        { label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Glovertown+Newfoundland', level: 'blue' },
        { label: 'Airbnb', url: 'https://www.airbnb.ca/s/Glovertown--Newfoundland-and-Labrador', level: 'danger' },
      ],
    },
  ],

  practical: [
    {
      icon: '📞',
      title: 'Emergency',
      lines: ['911', 'Park office:', '709-533-2801'],
    },
    {
      icon: 'ℹ️',
      title: 'Park Information',
      lines: ['709-533-2801', 'terranova@pc.gc.ca'],
    },
    {
      icon: '📍',
      title: 'Mailing Address',
      text: 'General Delivery, Glovertown, NL A0G 2L0',
    },
    {
      icon: '🫎',
      title: 'Moose On The Road',
      text: 'Drive slowly through the park, especially at dawn and dusk.',
    },
    {
      icon: '🔥',
      title: 'Fire Safety',
      text: 'Check the fire danger rating and use only designated fire pits.',
    },
    {
      icon: '🌦️',
      title: 'Weather',
      text: 'Coastal weather changes quickly — bring rain gear and warm layers.',
    },
  ],

  gallery: [],
};

export default TERRA_NOVA;
