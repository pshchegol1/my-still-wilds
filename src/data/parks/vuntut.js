// Vuntut National Park — данные страницы /park/vuntut
//
// Фото: снимок от пользователя (/yt/parks/vuntut.jpg) — озеро с песчаными косами
// и сосны на переднем плане. ВНИМАНИЕ: по виду это не Vuntut (там арктическая
// тундра, без сосновых боров); место не подтверждено — сказано пользователю.
// Галереи нет.
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ:
// - Parks Canada, Vuntut (главная): удалённая нетронутая арктическая
//   глушь, история первых наций за тысячелетия; одна из великих миграций
//   животных планеты — стадо карибу Porcupine, одно из крупнейших в
//   Северной Америке, центр культуры вунтут-гвичин; ~50 км по воздуху или
//   190 км по реке к северу от Old Crow; John Tizya Centre в Old Crow —
//   выставки, записи рассказов старейшин, орудия, карибу и ледниковая
//   Берингия; Old Crow Flats — мелкие озёра и ручьи, важны для охоты
//   вунтут-гвичин; нужна полная самостоятельность; 867-966-3622 (пн-пт
//   8:30-17:00 PST); pc.vuntutinfo.pc@canada.ca; Box 19, Old Crow YT Y0B 1N0;
//   кооперативное управление.
// - Wikipedia: основан в 1995 по Vuntut Gwitchin First Nation Final
//   Agreement; 4,345 км²; «vuntut» на гвичин — «среди озёр»; меньше 25
//   посетителей в год; летом — самолёт или лодка, зимой — самолёт или
//   по земле; лучшее время — июнь-август, открыт круглый год; никаких
//   объектов и троп; разрешение на бэккантри и кемпинг обязательно;
//   спортивная рыбалка запрещена; карибу, лисы, сапсаны, лоси, гризли и
//   чёрные медведи, волки, росомахи, кречеты, овцебыки, беркуты, рыси;
//   граничит с Ivvavik, через границу — Arctic National Wildlife Refuge.
// - НЕ использовано: Рамсарский статус Old Crow Flats, окаменелости,
//   расписание авиарейсов в Old Crow, цены.

const IMAGE = '/yt/parks/vuntut.jpg';

export const VUNTUT = {
  slug: 'vuntut',
  name: 'Vuntut National Park',
  shortName: 'Vuntut',
  province: 'Yukon',
  tag: 'Among The Lakes · Est. 1995',
  heroImage: IMAGE,
  heroCaption: 'Vuntut National Park · YT',
  description:
    'Vuntut means “among the lakes” in Gwich’in. One of Canada’s least-visited parks, it protects Arctic wilderness on the path of the Porcupine caribou migration — land the Vuntut Gwitchin have lived on for countless generations. No roads, no trails, no facilities.',

  actions: [
    { label: 'Plan Your Visit', href: '#getting-there' },
    { label: 'See Trails', href: '#trails' },
  ],

  quickFacts: [
    { label: 'Established', value: '1995' },
    { label: 'Area', value: '4,345 km²' },
    { label: 'Rating', value: '4.5 ★' },
    { label: 'Visitors', value: 'Under 25 / Year' },
    { label: 'From Old Crow', value: '~50 km By Air' },
    { label: 'Facilities', value: 'None' },
  ],

  badges: ['Caribou Migration', 'Gwich’in Culture', 'True Wilderness'],

  bestSeasons: [
    { icon: '☀️', label: 'Summer', level: 'safe', rating: 5 },
    { icon: '🍂', label: 'Fall', level: 'danger', rating: 2 },
    { icon: '❄️', label: 'Winter', level: 'caution', rating: 1 },
    { icon: '🌸', label: 'Spring', level: 'olive', rating: 2 },
  ],

  spotlight: {
    tag: 'People Of The Lakes',
    emoji: '🦌',
    title: 'The Caribou And The Vuntut Gwitchin',
    text: 'The Porcupine caribou herd — one of the largest in North America — travels through this land on one of the planet’s great animal migrations. For the Vuntut Gwitchin of Old Crow, the herd is at the heart of their culture and way of life. The park was created in 1995 through the Vuntut Gwitchin First Nation Final Agreement and is managed cooperatively.',
    stats: [
      { value: '<25', label: 'Visitors per year', level: 'danger' },
      { value: '1995', label: 'Vuntut Gwitchin Agreement', level: 'gold' },
      { value: '4,345 km²', label: 'Of Arctic wilderness', level: 'blue' },
      { value: '0', label: 'Roads, trails, or facilities', level: 'olive' },
    ],
  },

  attractions: [
    {
      name: 'Porcupine Caribou',
      icon: '🦌',
      tag: 'Iconic',
      tagLevel: 'gold',
      meta: 'Part of the herd’s spring and fall migration range · Central to Vuntut Gwitchin culture · Calving grounds are in Ivvavik and Alaska',
      details: {
        "lead": "Parks Canada calls the Porcupine caribou herd one of the largest in North America and central to the culture and way of life of the Vuntut Gwitchin. The park protects part of its spring and fall migration range.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Seasonal movement",
                "text": "In spring the herd moves north through Vuntut into Ivvavik. By August most are in Alaska, and they drift back into Vuntut as the weather cools, then leave south across Old Crow Flats."
              },
              {
                "title": "Culture",
                "text": "The herd provides food, clothing, tools and shelter for Gwitchin and Inuvialuit peoples, with a multi-week harvest in Old Crow."
              },
              {
                "title": "Where it ranges",
                "text": "Northern Yukon, northeastern Alaska and the northwestern fringe of the Northwest Territories."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Keep away from calves",
                "text": "Parks Canada lists caribou and moose with calves as encounter risks. It is illegal to approach wildlife."
              },
              {
                "title": "Predators follow",
                "text": "Grizzly bears, wolves and wolverines often follow caribou closely."
              },
              {
                "title": "Learn in town",
                "text": "The John Tizya Centre has exhibits on the herd."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no herd size, no visitor rules specific to caribou and no viewing distance. Ivvavik, not Vuntut, protects the Canadian calving grounds, and the main calving grounds are in Alaska."
          },
          {
            "label": "Getting there",
            "text": "Old Crow is the closest community. The park is about 50 km by air or 190 km by river north of Old Crow, and Air North flies to Old Crow from Whitehorse, Dawson City and Inuvik. The park has no established access routes. Parks Canada says the best time to visit is June to August; mosquitoes and black flies are numerous in July."
          },
          {
            "label": "Permits",
            "text": "A Backcountry Use Permit is required for all overnight activities, and overnight visitors must register before they start and de-register when they finish, in person at the John Tizya Centre in Old Crow or by phone. A Superintendent’s Order requires a permit for camping, aircraft landings, fuel and food caching, commercial filming and open fires."
          },
          {
            "label": "Rules",
            "text": "All park waters are closed to fishing. Firearms are not permitted. It is illegal to hunt, feed, harass, approach or stress wildlife. Pack out all garbage and do not remove natural or cultural objects."
          },
          {
            "label": "Fees",
            "text": "The fees page was not read, so entry and permit prices are not stated here."
          },
          {
            "label": "Contact",
            "text": "Parks Canada 867-966-3622, Monday to Friday 8:30 am to 5:00 pm (printed as PST), pc.vuntutinfo.pc@canada.ca, Box 19, Old Crow YT Y0B 1N0. The page lists 867-667-3910 as the contact for permits and does not say which number to use."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada 24 Hour Emergency Dispatch 1-780-852-3100, which can be dialled from a satellite phone. Parks Canada says basic rescue services may take days to arrive. It suggests a SPOT device, satellite phone or satellite pager with back-up power."
          }
        ],
        "link": {
          "label": "Parks Canada: Porcupine caribou herd",
          "url": "https://parks.canada.ca/pn-np/yt/vuntut/nature/caribou"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Old Crow Flats',
      icon: '💧',
      tag: 'Wetlands',
      tagLevel: 'blue',
      meta: 'Ramsar wetland since 1982 · Half a million birds a year · Van Tat, “among the lakes”',
      details: {
        "lead": "Van Tat, the Old Crow Flats, is a vast wetland complex of shallow lakes and small streams. It dominates the southern third of Vuntut National Park and is the northern extent of the wider flats.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "International wetland",
                "text": "Designated under the Ramsar Convention in 1982 as a wetland of international importance."
              },
              {
                "title": "Birds",
                "text": "Half a million birds use the flats each year to breed, moult or gather before fall migration."
              },
              {
                "title": "Wildlife",
                "text": "Muskrats are plentiful, with healthy populations of moose, black and grizzly bears, marten, wolverine, lynx, foxes and wolves."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "People of the lakes",
                "text": "Vuntut Gwitchin means “people of the lakes”. The flats are a network of two thousand or more shallow lakes and are vital for hunting and traditional practices."
              },
              {
                "title": "Insects",
                "text": "Mosquitoes and black flies occur in great numbers in July."
              },
              {
                "title": "Weather",
                "text": "Weather is the most significant hazard and can change quickly."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no area for the flats in square kilometres, no routes and no bird-watching spots. The habitats page was last modified in April 2018."
          },
          {
            "label": "Getting there",
            "text": "Old Crow is the closest community. The park is about 50 km by air or 190 km by river north of Old Crow, and Air North flies to Old Crow from Whitehorse, Dawson City and Inuvik. The park has no established access routes. Parks Canada says the best time to visit is June to August; mosquitoes and black flies are numerous in July."
          },
          {
            "label": "Permits",
            "text": "A Backcountry Use Permit is required for all overnight activities, and overnight visitors must register before they start and de-register when they finish, in person at the John Tizya Centre in Old Crow or by phone. A Superintendent’s Order requires a permit for camping, aircraft landings, fuel and food caching, commercial filming and open fires."
          },
          {
            "label": "Rules",
            "text": "All park waters are closed to fishing. Firearms are not permitted. It is illegal to hunt, feed, harass, approach or stress wildlife. Pack out all garbage and do not remove natural or cultural objects."
          },
          {
            "label": "Self-reliance",
            "text": "Vuntut has no facilities, services, designated landing areas or developed trails, and Parks Canada says help could be days away. It advises seeking local knowledge from the Vuntut Gwitchin of Old Crow."
          },
          {
            "label": "Fees",
            "text": "The fees page was not read, so entry and permit prices are not stated here."
          },
          {
            "label": "Contact",
            "text": "Parks Canada 867-966-3622, Monday to Friday 8:30 am to 5:00 pm (printed as PST), pc.vuntutinfo.pc@canada.ca, Box 19, Old Crow YT Y0B 1N0. The page lists 867-667-3910 as the contact for permits and does not say which number to use."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada 24 Hour Emergency Dispatch 1-780-852-3100, which can be dialled from a satellite phone. Parks Canada says basic rescue services may take days to arrive. It suggests a SPOT device, satellite phone or satellite pager with back-up power."
          }
        ],
        "link": {
          "label": "Parks Canada: the land",
          "url": "https://parks.canada.ca/pn-np/yt/vuntut/nature/habitats"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'John Tizya Centre',
      icon: '🏛️',
      tag: 'In Old Crow',
      tagLevel: 'purple',
      meta: 'Guided exhibit tour · Elders’ stories · Beringian ice-age landscapes · Monday to Friday in Old Crow',
      details: {
        "lead": "Built through a partnership between Parks Canada and the Vuntut Gwitchin Government, with support from the Yukon Government, the centre lets visitors to Old Crow experience the park from afar and learn about Vuntut Gwitchin culture.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Exhibits",
                "text": "Take a guided tour of the exhibits, listen to audio recordings of elders’ stories and admire traditional bone and stone tools."
              },
              {
                "title": "Caribou and Beringia",
                "text": "Learn about the Porcupine Caribou Herd and what life was like in the ancient Beringian landscapes of the last ice age."
              },
              {
                "title": "John Tizya",
                "text": "Named for a respected Vuntut Gwitchin Elder, educator, trapper, catechist and hunter who built one of the first cabins at the site of Old Crow."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Register here",
                "text": "Overnight park visitors can register and de-register at the centre in person."
              },
              {
                "title": "Downtown",
                "text": "It stands in the heart of old downtown Old Crow, originally a seasonal fishing camp."
              },
              {
                "title": "Solar-clad",
                "text": "The building is lined with solar panels and designed for a sub-arctic, permafrost setting."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Hours",
            "text": "Monday to Friday, 9 am to 12 noon and 1 pm to 4:30 pm (page dated April 2024; seasonal changes are not stated)."
          },
          {
            "label": "Also inside",
            "text": "It houses the Vuntut Gwitchin Government Heritage offices, where oral history research and traditional land mapping take place, plus Parks Canada and the North Yukon Renewable Resources Council offices."
          },
          {
            "label": "Not found",
            "text": "The centre’s street address, its own phone number, admission fees and who operates it are not stated on the pages read."
          },
          {
            "label": "Getting there",
            "text": "Old Crow is the closest community. The park is about 50 km by air or 190 km by river north of Old Crow, and Air North flies to Old Crow from Whitehorse, Dawson City and Inuvik. The park has no established access routes. Parks Canada says the best time to visit is June to August; mosquitoes and black flies are numerous in July."
          },
          {
            "label": "Contact",
            "text": "Parks Canada 867-966-3622, Monday to Friday 8:30 am to 5:00 pm (printed as PST), pc.vuntutinfo.pc@canada.ca, Box 19, Old Crow YT Y0B 1N0. The page lists 867-667-3910 as the contact for permits and does not say which number to use."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada 24 Hour Emergency Dispatch 1-780-852-3100, which can be dialled from a satellite phone. Parks Canada says basic rescue services may take days to arrive. It suggests a SPOT device, satellite phone or satellite pager with back-up power."
          }
        ],
        "link": {
          "label": "Parks Canada: John Tizya Centre",
          "url": "https://parks.canada.ca/pn-np/yt/vuntut/visit/serv/tizya"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Old Crow Community',
      icon: '🏘️',
      tag: 'Gateway',
      tagLevel: 'safe',
      meta: 'Closest community to the park · Air North flights from Whitehorse, Dawson City and Inuvik · Parks Canada office',
      details: {
        "lead": "Parks Canada says the closest community to the park is Old Crow, the home of the Vuntut Gwitchin First Nation and the nearest services. The park lies about 50 km by air or 190 km by river to the north.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Scheduled flights",
                "text": "Air North flies to Old Crow from Whitehorse and Dawson City in the Yukon and from Inuvik in the Northwest Territories."
              },
              {
                "title": "Vuntut Gwitchin home",
                "text": "The Vuntut Gwitchin have lived in the Old Crow Flats and Porcupine River areas for countless generations."
              },
              {
                "title": "Parks Canada office",
                "text": "The Parks Canada offices are in the John Tizya Centre, with mail to Box 19."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Plan in town",
                "text": "Parks Canada says charter air companies and local businesses help with trip planning."
              },
              {
                "title": "Ask locally",
                "text": "Parks Canada advises seeking local knowledge from the Vuntut Gwitchin of Old Crow."
              },
              {
                "title": "Best season",
                "text": "June to August, with 24 hours of daylight and the mildest temperatures."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no road-access statement for Old Crow, no flight costs, no boat-rental details and no list of town services beyond “the nearest services”. The orientation content is not stated."
          },
          {
            "label": "Landing",
            "text": "An Aircraft Landing Permit is required before any aircraft lands in the park, applied for three months before the trip. For landings in the Declared Wilderness Area Parks Canada says an environmental assessment takes 6 to 12 weeks."
          },
          {
            "label": "Permits",
            "text": "A Backcountry Use Permit is required for all overnight activities, and overnight visitors must register before they start and de-register when they finish, in person at the John Tizya Centre in Old Crow or by phone. A Superintendent’s Order requires a permit for camping, aircraft landings, fuel and food caching, commercial filming and open fires."
          },
          {
            "label": "Fees",
            "text": "The fees page was not read, so entry and permit prices are not stated here."
          },
          {
            "label": "Contact",
            "text": "Parks Canada 867-966-3622, Monday to Friday 8:30 am to 5:00 pm (printed as PST), pc.vuntutinfo.pc@canada.ca, Box 19, Old Crow YT Y0B 1N0. The page lists 867-667-3910 as the contact for permits and does not say which number to use."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada 24 Hour Emergency Dispatch 1-780-852-3100, which can be dialled from a satellite phone. Parks Canada says basic rescue services may take days to arrive. It suggests a SPOT device, satellite phone or satellite pager with back-up power."
          }
        ],
        "link": {
          "label": "Parks Canada: plan your visit",
          "url": "https://parks.canada.ca/pn-np/yt/vuntut/visit"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Arctic Wilderness',
      icon: '🏕️',
      tag: 'Self-Reliant',
      tagLevel: 'danger',
      meta: 'No trails, facilities or landing areas · Rescue may take days · Backcountry permit and registration required',
      details: {
        "lead": "Parks Canada calls Vuntut a remote wilderness park with no facilities, services, designated landing areas or developed trails, where basic rescue services may take days to arrive.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "British Mountains",
                "text": "The northern two-thirds of the park is the British Mountains: rolling hills and peaks, sparse spruce and shrub in the valleys, rocky tundra higher up and grassy tundra in wet valleys."
              },
              {
                "title": "Declared Wilderness Area",
                "text": "High ground makes up 75% of the park north of the Crow Flats wetland."
              },
              {
                "title": "Midnight sun",
                "text": "June to August brings the mildest temperatures and 24 hours of daylight."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Be self-reliant",
                "text": "You need the equipment, knowledge, skills and fitness to handle medical, wildlife and weather emergencies alone."
              },
              {
                "title": "Communicate",
                "text": "Carry a SPOT device, satellite phone or satellite pager with back-up power."
              },
              {
                "title": "Weather",
                "text": "Weather is the most significant hazard and is variable. Prepare for cold and inclement weather even in summer."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no drone rule, no bear-specific procedure and no wildlife viewing distance. The safety page was last modified in December 2018. The fees page was not read. Parks Canada states no opening dates or closed season."
          },
          {
            "label": "Permits",
            "text": "A Backcountry Use Permit is required for all overnight activities, and overnight visitors must register before they start and de-register when they finish, in person at the John Tizya Centre in Old Crow or by phone. A Superintendent’s Order requires a permit for camping, aircraft landings, fuel and food caching, commercial filming and open fires."
          },
          {
            "label": "Rules",
            "text": "All park waters are closed to fishing. Firearms are not permitted. It is illegal to hunt, feed, harass, approach or stress wildlife. Pack out all garbage and do not remove natural or cultural objects."
          },
          {
            "label": "Self-reliance",
            "text": "Vuntut has no facilities, services, designated landing areas or developed trails, and Parks Canada says help could be days away. It advises seeking local knowledge from the Vuntut Gwitchin of Old Crow."
          },
          {
            "label": "Getting there",
            "text": "Old Crow is the closest community. The park is about 50 km by air or 190 km by river north of Old Crow, and Air North flies to Old Crow from Whitehorse, Dawson City and Inuvik. The park has no established access routes. Parks Canada says the best time to visit is June to August; mosquitoes and black flies are numerous in July."
          },
          {
            "label": "Contact",
            "text": "Parks Canada 867-966-3622, Monday to Friday 8:30 am to 5:00 pm (printed as PST), pc.vuntutinfo.pc@canada.ca, Box 19, Old Crow YT Y0B 1N0. The page lists 867-667-3910 as the contact for permits and does not say which number to use."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada 24 Hour Emergency Dispatch 1-780-852-3100, which can be dialled from a satellite phone. Parks Canada says basic rescue services may take days to arrive. It suggests a SPOT device, satellite phone or satellite pager with back-up power."
          }
        ],
        "link": {
          "label": "Parks Canada: visitor safety",
          "url": "https://parks.canada.ca/pn-np/yt/vuntut/securite-safety"
        },
        "checked": "December 2026"
      },
    },
    {
      name: 'Arctic Wildlife',
      icon: '🦅',
      tag: 'Wildlife',
      tagLevel: 'olive',
      meta: 'Caribou, grizzly and black bears, wolves, wolverines, muskoxen · Half a million birds on the flats · Never approach wildlife',
      details: {
        "lead": "Parks Canada names porcupine caribou, grizzly and black bears, moose, muskrat, marten, wolverine, lynx, foxes, wolves and muskoxen, which are becoming more common on the tundra.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Predators follow caribou",
                "text": "Grizzly bears, wolves and wolverines often follow the Porcupine caribou herd closely."
              },
              {
                "title": "Muskoxen",
                "text": "Described as becoming more common in the tundra."
              },
              {
                "title": "Birds",
                "text": "Half a million birds use Old Crow Flats each year to breed, moult or gather before migration."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Illegal to approach",
                "text": "It is illegal to hunt, feed, harass, approach or stress wildlife."
              },
              {
                "title": "Calves",
                "text": "Parks Canada lists caribou and moose with calves, grizzly and black bears and muskoxen as encounter risks."
              },
              {
                "title": "No firearms",
                "text": "Firearms are not permitted in the park."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "This site listed golden eagles and gyrfalcons. Parks Canada’s pages read here name neither, so they were removed from the card. A peregrine falcon page is linked but was not read."
          },
          {
            "label": "Not found",
            "text": "No viewing distances in metres, no bear-safety procedure and no sighting odds are stated on the pages read."
          },
          {
            "label": "Getting there",
            "text": "Old Crow is the closest community. The park is about 50 km by air or 190 km by river north of Old Crow, and Air North flies to Old Crow from Whitehorse, Dawson City and Inuvik. The park has no established access routes. Parks Canada says the best time to visit is June to August; mosquitoes and black flies are numerous in July."
          },
          {
            "label": "Permits",
            "text": "A Backcountry Use Permit is required for all overnight activities, and overnight visitors must register before they start and de-register when they finish, in person at the John Tizya Centre in Old Crow or by phone. A Superintendent’s Order requires a permit for camping, aircraft landings, fuel and food caching, commercial filming and open fires."
          },
          {
            "label": "Fees",
            "text": "The fees page was not read, so entry and permit prices are not stated here."
          },
          {
            "label": "Contact",
            "text": "Parks Canada 867-966-3622, Monday to Friday 8:30 am to 5:00 pm (printed as PST), pc.vuntutinfo.pc@canada.ca, Box 19, Old Crow YT Y0B 1N0. The page lists 867-667-3910 as the contact for permits and does not say which number to use."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada 24 Hour Emergency Dispatch 1-780-852-3100, which can be dialled from a satellite phone. Parks Canada says basic rescue services may take days to arrive. It suggests a SPOT device, satellite phone or satellite pager with back-up power."
          }
        ],
        "link": {
          "label": "Parks Canada: the land and wildlife",
          "url": "https://parks.canada.ca/pn-np/yt/vuntut/nature/habitats"
        },
        "checked": "December 2026"
      },
    },
  ],

  wildlifeWarning:
    'Grizzly bears, black bears, and wolves live here, and help is very far away. Vuntut is remote Arctic wilderness: you must be fully self-reliant, with the equipment and skills to travel safely on your own.',
  wildlife: [
    { name: 'Caribou', level: 'safe', chance: '★★★☆☆ Migration' },
    { name: 'Grizzly Bear', level: 'danger', chance: '★★☆☆☆ Tundra' },
    { name: 'Moose', level: 'caution', chance: '★★☆☆☆ Wetlands' },
    { name: 'Wolverine', level: 'caution', chance: '★☆☆☆☆ Rare' },
    { name: 'Golden Eagle', level: 'safe', chance: '★★☆☆☆ Mountains' },
  ],

  seasons: [
    {
      icon: '☀️',
      name: 'Summer',
      months: 'June — August',
      level: 'safe',
      text: 'The best time to visit. Access by air or by boat on the river from Old Crow.',
      rating: 5,
      note: 'Best time',
    },
    {
      icon: '🍂',
      name: 'Fall',
      months: 'September',
      level: 'danger',
      text: 'A short Arctic autumn of golden tundra. Weather turns quickly.',
      rating: 2,
      note: 'Short season',
    },
    {
      icon: '❄️',
      name: 'Winter',
      months: 'October — April',
      level: 'caution',
      text: 'The park is open year-round. Winter access is by air or over land — for experienced Arctic travellers only.',
      rating: 1,
      note: 'Experts only',
    },
    {
      icon: '🌸',
      name: 'Spring',
      months: 'May',
      level: 'olive',
      text: 'Breakup season on the rivers. Plan your trip with the Parks Canada office in Old Crow.',
      rating: 2,
      note: 'Planning time',
    },
  ],

  trailsNote: {
    title: 'No Trails — Permit Required',
    text: 'Vuntut has no developed trails or facilities, and Parks Canada does not rank ways of reaching it, so this list starts with the scheduled flight to Old Crow and the charter to the park. A permit is required for backcountry travel and camping, sport fishing is not allowed, and you must register and de-register. Contact the Parks Canada office in Old Crow before planning a trip.',
  },

  trailsUrl: 'https://parks.canada.ca/pn-np/yt/vuntut',
  trailsLinkLabel: 'Plan Your Visit On Parks Canada',
  trailsTag: 'Ways To Visit',
  trailsTitle: { lead: 'How To', highlight: 'Reach Vuntut' },
  trails: [
    {
      "name": "Fly To Old Crow",
      "length": "Scheduled flights",
      "area": "Gateway community",
      "difficulty": "Scheduled",
      "level": "safe",
      "details": {
        "lead": "Old Crow is the closest community to the park and Yukon’s only fly-in community. Parks Canada says there is scheduled air service to Old Crow from Whitehorse, Dawson City and Inuvik.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Three departure points",
                "text": "Whitehorse and Dawson City in the Yukon, and Inuvik in the Northwest Territories."
              },
              {
                "title": "Air North",
                "text": "Air North is the only carrier Parks Canada names, 1-800-661-0407, flyairnorth.com. The page does not say whether it flies to the park itself."
              },
              {
                "title": "Why fly",
                "text": "The closest road, the Dempster Highway, is about 175 km from Old Crow, so most people fly."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Register in town",
                "text": "The Parks Canada office and the John Tizya Centre in Old Crow handle registration, Monday to Friday, 9 am to 12 noon and 1 pm to 4:30 pm."
              },
              {
                "title": "Last services",
                "text": "Old Crow, with a population of about 300, offers the nearest services: the Northern Store 867-966-3521, the nursing station 867-966-4444 and accommodation listed at oldcrow.ca."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Not found",
            "text": "Parks Canada’s pages read here give no flight times, fares or season schedule."
          },
          {
            "label": "Permits",
            "text": "A Backcountry Use Permit is required for all overnight activities. Overnight visitors must register before they start and de-register when they finish, in person at the John Tizya Centre in Old Crow or by phone. The northern park backcountry excursion or camping permit costs $37.00 per person per night or $259.00 annually (fee page dated September 2025, with no start date stated)."
          },
          {
            "label": "Self-reliance",
            "text": "Parks Canada says travellers must be entirely self-sufficient and able to handle any medical or wildlife emergency on their own. The park has no facilities, services, designated landing areas, or developed trails."
          },
          {
            "label": "Page dates",
            "text": "The directions page was last modified in November 2022, the aircraft guidance in April 2018 and the safety page in December 2018, so some details may be stale. Parks Canada states no seasons for travel to the park, and the best time to visit is June to August."
          },
          {
            "label": "Contact",
            "text": "Parks Canada 867-966-3622, Monday to Friday 8:30 am to 5:00 pm (printed as PST), pc.vuntutinfo.pc@canada.ca, Box 19, Old Crow YT Y0B 1N0. The Yukon Field Unit in Whitehorse is at 867-667-3910 or 1-800-661-0486."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada 24 Hour Emergency Dispatch 1-780-852-3100 (the page also lists a toll-free 1-877-852-3100; check which to use). Parks Canada says basic rescue services may take days to arrive and suggests a SPOT device, satellite phone or satellite pager with back-up power."
          }
        ],
        "link": {
          "label": "Parks Canada: how to get here",
          "url": "https://parks.canada.ca/pn-np/yt/vuntut/visit/directions"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Charter To The Park",
      "length": "~50 km by air",
      "area": "From Old Crow",
      "difficulty": "Charter",
      "level": "blue",
      "details": {
        "lead": "The park is about 50 km by air north of Old Crow. Parks Canada says to work with Parks Canada, local businesses and regional air charter companies, and that it has no established access routes or designated landing areas.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Short hop",
                "text": "About 50 km by air from Old Crow. A separate Parks Canada page gives 60 km, so the figures differ slightly."
              },
              {
                "title": "Landing operators",
                "text": "Parks Canada’s visitor guidelines list Canadian Helicopters, Capital Helicopters and Trans North Helicopters as licensed landing operators (the list is undated)."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Permit first",
                "text": "An Aircraft Landing Permit is required before any aircraft lands. Apply three months before the trip. Parks Canada’s aircraft page calls the document an Aircraft Access Permit."
              },
              {
                "title": "Wilderness area",
                "text": "For landings in the Declared Wilderness Area, Parks Canada says an environmental assessment takes 6 to 12 weeks (YESAB Dawson City 867-993-4040)."
              },
              {
                "title": "Caribou",
                "text": "Transport Canada recommends flying at least 2,000 ft above ground, and at least 2 km horizontally from wild sheep, goats and caribou. Caribou calving grounds should be avoided."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Drones",
            "text": "Recreational drones are prohibited in national parks."
          },
          {
            "label": "Not found",
            "text": "No charter company is named for Vuntut flights, and no flight costs are stated. The aircraft guidance page is a generic Yukon and northern BC brochure from 2018."
          },
          {
            "label": "Permits",
            "text": "A Backcountry Use Permit is required for all overnight activities. Overnight visitors must register before they start and de-register when they finish, in person at the John Tizya Centre in Old Crow or by phone. The northern park backcountry excursion or camping permit costs $37.00 per person per night or $259.00 annually (fee page dated September 2025, with no start date stated)."
          },
          {
            "label": "Self-reliance",
            "text": "Parks Canada says travellers must be entirely self-sufficient and able to handle any medical or wildlife emergency on their own. The park has no facilities, services, designated landing areas, or developed trails."
          },
          {
            "label": "Page dates",
            "text": "The directions page was last modified in November 2022, the aircraft guidance in April 2018 and the safety page in December 2018, so some details may be stale. Parks Canada states no seasons for travel to the park, and the best time to visit is June to August."
          },
          {
            "label": "Contact",
            "text": "Parks Canada 867-966-3622, Monday to Friday 8:30 am to 5:00 pm (printed as PST), pc.vuntutinfo.pc@canada.ca, Box 19, Old Crow YT Y0B 1N0. The Yukon Field Unit in Whitehorse is at 867-667-3910 or 1-800-661-0486."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada 24 Hour Emergency Dispatch 1-780-852-3100 (the page also lists a toll-free 1-877-852-3100; check which to use). Parks Canada says basic rescue services may take days to arrive and suggests a SPOT device, satellite phone or satellite pager with back-up power."
          }
        ],
        "link": {
          "label": "Parks Canada: visitor guidelines",
          "url": "https://parks.canada.ca/pn-np/yt/vuntut/visit/comportements-guidelines"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "By River",
      "length": "~190 km",
      "area": "From Old Crow",
      "difficulty": "Expert",
      "level": "danger",
      "details": {
        "lead": "Parks Canada gives the park as about 190 km by river north of Old Crow. It says access by land, water and air is possible, but a trip requires careful planning and independent travel skills.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Distance",
                "text": "About 190 km by river, against 50 km by air."
              },
              {
                "title": "Independent",
                "text": "Travel skills and self-reliance are required."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Ask locally",
                "text": "Parks Canada advises seeking local knowledge from the Vuntut Gwitchin of Old Crow."
              },
              {
                "title": "Weather",
                "text": "Weather is the most significant hazard and can change quickly. Prepare for cold and inclement weather even in summer."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "This site said river travel is a summer option. Parks Canada’s pages read here name no river and no season for river travel, so the label was dropped."
          },
          {
            "label": "Not found",
            "text": "No boat rentals, outfitters, launch points or river conditions are stated."
          },
          {
            "label": "Permits",
            "text": "A Backcountry Use Permit is required for all overnight activities. Overnight visitors must register before they start and de-register when they finish, in person at the John Tizya Centre in Old Crow or by phone. The northern park backcountry excursion or camping permit costs $37.00 per person per night or $259.00 annually (fee page dated September 2025, with no start date stated)."
          },
          {
            "label": "Self-reliance",
            "text": "Parks Canada says travellers must be entirely self-sufficient and able to handle any medical or wildlife emergency on their own. The park has no facilities, services, designated landing areas, or developed trails."
          },
          {
            "label": "Page dates",
            "text": "The directions page was last modified in November 2022, the aircraft guidance in April 2018 and the safety page in December 2018, so some details may be stale. Parks Canada states no seasons for travel to the park, and the best time to visit is June to August."
          },
          {
            "label": "Contact",
            "text": "Parks Canada 867-966-3622, Monday to Friday 8:30 am to 5:00 pm (printed as PST), pc.vuntutinfo.pc@canada.ca, Box 19, Old Crow YT Y0B 1N0. The Yukon Field Unit in Whitehorse is at 867-667-3910 or 1-800-661-0486."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada 24 Hour Emergency Dispatch 1-780-852-3100 (the page also lists a toll-free 1-877-852-3100; check which to use). Parks Canada says basic rescue services may take days to arrive and suggests a SPOT device, satellite phone or satellite pager with back-up power."
          }
        ],
        "link": {
          "label": "Parks Canada: how to get here",
          "url": "https://parks.canada.ca/pn-np/yt/vuntut/visit/directions"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Overland On Foot",
      "length": "No routes",
      "area": "From Old Crow",
      "difficulty": "Expert",
      "level": "danger",
      "details": {
        "lead": "Parks Canada says access by land is possible but needs careful planning and independent travel skills. Its adventure page invites experienced explorers to backpack in a spectacular arctic landscape.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Backpacking",
                "text": "There are no developed trails, so you pick your own route."
              },
              {
                "title": "British Mountains",
                "text": "The northern two-thirds of the park is mountain terrain with rocky and grassy tundra."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Insects",
                "text": "Mosquitoes and black flies occur in great numbers in July."
              },
              {
                "title": "Fishing closed",
                "text": "All park waters are closed to fishing, and firearms are not permitted."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "This site listed an “over land, winter only” option. Parks Canada’s pages read here give no winter-travel, snowmobile or walking-route details, so that wording was removed."
          },
          {
            "label": "Not found",
            "text": "No overland distance, route or season is stated."
          },
          {
            "label": "Permits",
            "text": "A Backcountry Use Permit is required for all overnight activities. Overnight visitors must register before they start and de-register when they finish, in person at the John Tizya Centre in Old Crow or by phone. The northern park backcountry excursion or camping permit costs $37.00 per person per night or $259.00 annually (fee page dated September 2025, with no start date stated)."
          },
          {
            "label": "Self-reliance",
            "text": "Parks Canada says travellers must be entirely self-sufficient and able to handle any medical or wildlife emergency on their own. The park has no facilities, services, designated landing areas, or developed trails."
          },
          {
            "label": "Page dates",
            "text": "The directions page was last modified in November 2022, the aircraft guidance in April 2018 and the safety page in December 2018, so some details may be stale. Parks Canada states no seasons for travel to the park, and the best time to visit is June to August."
          },
          {
            "label": "Contact",
            "text": "Parks Canada 867-966-3622, Monday to Friday 8:30 am to 5:00 pm (printed as PST), pc.vuntutinfo.pc@canada.ca, Box 19, Old Crow YT Y0B 1N0. The Yukon Field Unit in Whitehorse is at 867-667-3910 or 1-800-661-0486."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada 24 Hour Emergency Dispatch 1-780-852-3100 (the page also lists a toll-free 1-877-852-3100; check which to use). Parks Canada says basic rescue services may take days to arrive and suggests a SPOT device, satellite phone or satellite pager with back-up power."
          }
        ],
        "link": {
          "label": "Parks Canada: how to get here",
          "url": "https://parks.canada.ca/pn-np/yt/vuntut/visit/directions"
        },
        "checked": "December 2026"
      }
    },
    {
      "name": "Register In Old Crow",
      "length": "Before you go",
      "area": "John Tizya Centre",
      "difficulty": "Required",
      "level": "caution",
      "details": {
        "lead": "Every overnight visitor must register with Parks Canada before starting and de-register on completion, in person at the John Tizya Centre in Old Crow or by phone.",
        "columns": [
          {
            "title": "Highlights",
            "icon": "/icons/attractions/ph_sparkle-thin.svg",
            "items": [
              {
                "title": "Itinerary and hazards",
                "text": "You give your anticipated route and itinerary, and Parks Canada tells you about area closures or known hazards on it."
              },
              {
                "title": "Guided tour",
                "text": "The centre also offers a guided tour of its exhibits and audio recordings of elders’ stories."
              }
            ]
          },
          {
            "title": "Tips",
            "icon": "/icons/attractions/ph_lightbulb-thin.svg",
            "items": [
              {
                "title": "Always de-register",
                "text": "Failing to de-register is a violation of Park Regulations, and you may be financially responsible for the search."
              },
              {
                "title": "Hours",
                "text": "Centre: Monday to Friday, 9 am to 12 noon and 1 pm to 4:30 pm. Phone line: 8:30 am to 5:00 pm."
              }
            ]
          }
        ],
        "practical": [
          {
            "label": "Conflict",
            "text": "The permit contact in the Superintendent’s Order is 867-667-3910 (Whitehorse), while the park information line is 867-966-3622. Parks Canada does not say which to use for permits."
          },
          {
            "label": "Permits",
            "text": "A Backcountry Use Permit is required for all overnight activities. Overnight visitors must register before they start and de-register when they finish, in person at the John Tizya Centre in Old Crow or by phone. The northern park backcountry excursion or camping permit costs $37.00 per person per night or $259.00 annually (fee page dated September 2025, with no start date stated)."
          },
          {
            "label": "Self-reliance",
            "text": "Parks Canada says travellers must be entirely self-sufficient and able to handle any medical or wildlife emergency on their own. The park has no facilities, services, designated landing areas, or developed trails."
          },
          {
            "label": "Page dates",
            "text": "The directions page was last modified in November 2022, the aircraft guidance in April 2018 and the safety page in December 2018, so some details may be stale. Parks Canada states no seasons for travel to the park, and the best time to visit is June to August."
          },
          {
            "label": "Contact",
            "text": "Parks Canada 867-966-3622, Monday to Friday 8:30 am to 5:00 pm (printed as PST), pc.vuntutinfo.pc@canada.ca, Box 19, Old Crow YT Y0B 1N0. The Yukon Field Unit in Whitehorse is at 867-667-3910 or 1-800-661-0486."
          },
          {
            "label": "Emergency",
            "text": "Parks Canada 24 Hour Emergency Dispatch 1-780-852-3100 (the page also lists a toll-free 1-877-852-3100; check which to use). Parks Canada says basic rescue services may take days to arrive and suggests a SPOT device, satellite phone or satellite pager with back-up power."
          }
        ],
        "link": {
          "label": "Parks Canada: visitor guidelines",
          "url": "https://parks.canada.ca/pn-np/yt/vuntut/visit/comportements-guidelines"
        },
        "checked": "December 2026"
      }
    }
  ],

  gettingThere: [
    {
      icon: '🏘️',
      title: 'Start In Old Crow',
      text: 'Old Crow, Yukon, is the nearest community and home of the park office and John Tizya Centre.',
      time: 'Box 19, Old Crow',
    },
    {
      icon: '🛩️',
      title: 'By Air',
      text: 'About 50 km north of Old Crow by air — the most direct way in, in summer or winter.',
      time: '~50 km',
    },
    {
      icon: '🛶',
      title: 'By River',
      text: 'About 190 km by river from Old Crow in summer — for skilled, self-sufficient paddlers.',
      time: '~190 km',
    },
  ],

  entryPass: {
    title: 'Permit Required',
    text: 'A permit is required for backcountry travel and camping in the park. Sport fishing is not allowed.',
    buyText: 'Contact the Parks Canada office in Old Crow to arrange your permit.',
    url: 'https://parks.canada.ca/pn-np/yt/vuntut',
  },

  stay: [
    {
      icon: '🏕️',
      title: 'Backcountry Camping',
      text: 'Wilderness camping only, with a permit. There are no facilities in the park.',
      links: [{ label: 'Parks Canada', url: 'https://parks.canada.ca/pn-np/yt/vuntut', level: 'safe' }],
    },
    {
      icon: '🏘️',
      title: 'Old Crow, YT',
      text: 'Plan your stay in the community before and after your trip — contact the park office for advice.',
      links: [{ label: 'Parks Canada', url: 'https://parks.canada.ca/pn-np/yt/vuntut', level: 'safe' }],
    },
  ],

  practical: [
    {
      icon: '📞',
      title: 'Park Office',
      lines: ['867-966-3622', 'Mon–Fri, 8:30–5:00 PST', 'pc.vuntutinfo.pc@canada.ca'],
    },
    {
      icon: '📍',
      title: 'Address',
      text: 'Box 19, Old Crow, YT Y0B 1N0',
    },
    {
      icon: '🏛️',
      title: 'John Tizya Centre',
      text: 'Mon–Fri, 9:00–12:00 and 1:00–4:30, in Old Crow.',
    },
    {
      icon: '🎣',
      title: 'No Sport Fishing',
      text: 'Sport fishing is not permitted in Vuntut National Park.',
    },
    {
      icon: '🧭',
      title: 'Self-Reliance',
      text: 'Bring the equipment and skills to travel safely in an isolated Arctic environment.',
    },
    {
      icon: '🪶',
      title: 'Vuntut Gwitchin Land',
      text: 'The park is managed cooperatively with the Vuntut Gwitchin First Nation.',
    },
  ],

  gallery: [],
};

export default VUNTUT;
