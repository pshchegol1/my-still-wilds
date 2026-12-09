// Страница «Totem Poles» (/totem-poles). Данные собраны 2026-12-07 по страницам
// музеев, Parks Canada, Indigenous Tourism BC и статьям Wikipedia (источники —
// в SOURCES внизу). Правила, как везде на сайте:
//  - только то, что есть на прочитанных страницах; чего не нашли — помечено
//    «Not found» (в note), конфликты — «Conflict»;
//  - часы и цены — «as shown on the site», проверяются перед поездкой;
//  - значения резных фигур НЕ даём: у каждого рода/дома они свои.
// Фото: пока нет (градиентные заглушки) — присылает пользователь.

export const TOTEM_HERO = {
  tag: 'Culture · Pacific Coast',
  title: 'Totem Poles',
  subtitle: 'Carved cedar stories of the Pacific Northwest Coast',
  description:
    'Totem poles are carved by Indigenous nations of the Pacific Northwest Coast. Each pole belongs to a family or house and carries its crests, stories and history. Here is what they are, who makes them, where to see them in Canada, and how to buy a piece made by an Indigenous artist.',
  glance: [
    { label: 'Region', value: 'Pacific Northwest Coast' },
    { label: 'Usual wood', value: 'Western red cedar' },
    { label: 'Main types', value: '6' },
    { label: 'Places on this page', value: '8' },
  ],
};

export const TOTEM_INTRO = {
  title: 'A pole is a story, not an idol',
  text:
    'Poles are not worshipped. They record who a family is, what has happened to it and who is being honoured. The word “totem” comes from the Anishinaabe word odoodem, “(his) kinship group”, and the poles of the Northwest Coast belong to a different tradition from the modern idea of a personal totem animal.',
  noteTitle: 'Meanings belong to the family',
  noteText:
    'The meanings of the designs on totem poles are as varied as the cultures that make them. An animal on one pole does not have a fixed meaning that applies to every pole, so no “animal = meaning” list is given here.',
};

export const TOTEM_PURPOSES = [
  { title: 'Lineage', text: 'Poles can show clan lineages and honour ancestors.', icon: 'lineage' },
  { title: 'Stories', text: 'Carved figures recount familiar legends and notable events.', icon: 'story' },
  { title: 'Memory', text: 'A memorial pole honours a person who has died and names the relative who takes over as successor.', icon: 'memory' },
  { title: 'Welcome', text: 'Welcome poles stand at the edge of a stream or beach to greet guests to the community.', icon: 'welcome' },
];

// Регионы — как в вводной части статьи «Totem pole» (Wikipedia)
export const TOTEM_NATIONS = [
  { name: 'Haida', region: 'Haida Gwaii (BC) and Southeast Alaska', href: 'https://www.haidaheritagecentre.com/', hrefLabel: 'Haida Heritage Centre' },
  { name: 'Tlingit', region: 'Southeast Alaska' },
  { name: 'Tsimshian', region: 'Northern BC and Southeast Alaska' },
  { name: 'Kwakwaka’wakw', region: 'Southern BC, northern Vancouver Island', href: 'https://umista.ca/', hrefLabel: 'U’mista Cultural Centre' },
  { name: 'Nuu-chah-nulth', region: 'Southern BC, west coast of Vancouver Island' },
  { name: 'Coast Salish', region: 'Washington State and BC' },
];
export const TOTEM_NATIONS_ALSO = ['Nuxalk', 'Gitxsan', 'Nisga’a'];
export const TOTEM_NATIONS_NOTE =
  'Each nation has its own language, style and rules. Poles by Gitxsan carvers stand in Thunderbird Park in Victoria, and the Nisga’a Museum in Laxgalts’ap received the Sim’oogit Laay’ pole in 2025.';

export const TOTEM_TYPES = [
  { title: 'House frontal pole', text: 'The most decorative type. Its carvings tell the story of the family, clan or village that owns it. Also called a crest or family pole.' },
  { title: 'House post', text: 'An interior pole that supports the roof beam of a clan house.' },
  { title: 'Mortuary pole', text: 'A mortuary structure with grave boxes and carved supporting poles. Haida and Tlingit raise them when important people die.' },
  { title: 'Memorial pole', text: 'Raised about a year after a person has died, to honour them and name the relative taking over as successor.' },
  { title: 'Welcome pole', text: 'Placed at the edge of a stream or saltwater beach to welcome guests. Associated with Kwakwaka’wakw, Salish and Nuu-chah-nulth communities.' },
  { title: 'Shame pole', text: 'Made to embarrass individuals or groups for unpaid debts or for wrongdoing.' },
];

export const TOTEM_WOOD = {
  title: 'Cedar, and time',
  text:
    'Poles are typically carved from the trunks of western red cedar (Thuja plicata), a highly rot-resistant tree. In the moist, rainy coastal climate they eventually decay. At SG̱ang Gwaay, the Haida allow the old poles standing in the village to return to the forest.',
};

export const TOTEM_TIMELINE = [
  { year: '1884', title: 'Potlatch made illegal', text: 'An amendment to the Indian Act makes potlatches illegal in Canada. The ban is repealed in 1951.' },
  { year: '1901', title: 'Carving nearly stops', text: 'By 1901 nearly all totem-pole making had ceased.' },
  { year: '1941', title: 'Thunderbird Park opens', text: 'Poles were first erected at the site in Victoria in 1940 to conserve deteriorating Indigenous art. The park opened in 1941.' },
  { year: '1947', title: 'A pole is sold', text: 'The University of British Columbia buys the Sim’oogit Laay’ pole during the potlatch ban. The pole was carved around 1860 for the Eagle-Halibut clan.' },
  { year: '1951', title: 'The ban ends', text: 'The potlatch ban is repealed. Potlatching, which persisted underground, re-emerges.' },
  { year: '1952–56', title: 'Carvers return to the work', text: 'In 1952 the Royal BC Museum begins a restoration program with Chief Mungo Martin as head carver. Mungo Martin House is built in 1953, and a 38.8 m pole is raised in Beacon Hill Park in 1956.' },
  { year: '1960s–70s', title: 'New poles', text: 'Renewed interest brings freshly carved poles raised again on the coast.' },
  { year: '2025', title: 'A pole goes home', text: 'The Sim’oogit Laay’ pole returns from UBC’s Museum of Anthropology to the Nisga’a Museum in Laxgalts’ap, with a raising ceremony.' },
  { year: 'Today', title: 'Carving continues', text: 'At the Haida Heritage Centre, monumental poles are carved in the Carving House, and the Skidegate Band Council has commissioned three more.' },
];

// Места. city — путь страницы города на сайте (если есть). note — что не нашли.
export const TOTEM_PLACES = [
  {
    id: 'brockton-point',
    name: 'Brockton Point',
    where: 'Stanley Park, Vancouver, BC',
    text: 'A group of totem poles beside the Stanley Park Seawall. Several are replicas, with the originals kept in museums.',
    facts: [{ label: 'Access', value: 'On the Seawall' }],
    note: 'Hours and the current number of poles: Not found on an official page (the City of Vancouver site could not be read).',
    city: '/city/vancouver',
    cityLabel: 'Vancouver page',
  },
  {
    id: 'thunderbird-park',
    name: 'Thunderbird Park',
    where: 'Beside the Royal BC Museum, Victoria, BC',
    text: 'A public park of carved poles, mostly Gitxsan, Haida and Kwakwaka’wakw, with Mungo Martin House (Wawaditła), a Kwakwaka’wakw big house built in 1953.',
    facts: [
      { label: 'Museum hours', value: '10–5 daily, closed Dec 25 and Jan 1' },
      { label: 'Museum admission', value: 'Adult $32 · Indigenous peoples free' },
    ],
    note: 'Hours and prices are for the museum, as shown on its site. Park access is not stated there.',
    href: 'https://rbcm.ca/exhibitions/cultural-precinct/',
    hrefLabel: 'Royal BC Museum',
    city: '/city/victoria',
    cityLabel: 'Victoria page',
  },
  {
    id: 'beacon-hill',
    name: 'Beacon Hill Park pole',
    where: 'Beacon Hill Park, Victoria, BC',
    text: 'A 38.8 m (127 ft) pole carved from a single cedar by Kwakwaka’wakw carver Chief Mungo Martin, his son David and Henry Hunt, raised in 1956. It was the tallest totem pole in the world when erected.',
    facts: [
      { label: 'Height', value: '38.8 m (127 ft)' },
      { label: 'Raised', value: '1956' },
    ],
    city: '/city/victoria',
    cityLabel: 'Victoria page',
  },
  {
    id: 'history-museum',
    name: 'Canadian Museum of History · Grand Hall',
    where: '100 Laurier Street, Gatineau, QC',
    text: 'A hall devoted to Indigenous cultures of Canada’s Pacific Northwest, with a large collection of historic monumental poles and a boardwalk of six house fronts, each by artisans from a different Northwest culture.',
    facts: [
      { label: 'Hours', value: '9–5, Thursday to 7 pm' },
      { label: 'Admission', value: 'Adult $25 · Senior $23 · 24 and under free' },
    ],
    note: 'A timed ticket is required. Closed Dec 25, 2026 and Jan 11–15, 2027 (as shown on the site).',
    href: 'https://www.historymuseum.ca/exhibitions/grand-hall/',
    hrefLabel: 'Grand Hall',
    city: '/city/gatineau',
    cityLabel: 'Gatineau page',
  },
  {
    id: 'moa',
    name: 'Museum of Anthropology at UBC',
    where: '6393 NW Marine Drive, Vancouver, BC',
    text: 'The Great Hall shows fragments of poles from Haida and other coastal First Nations villages. In 2025 the museum returned the Sim’oogit Laay’ pole to the Nisga’a Museum.',
    facts: [
      { label: 'Hours', value: 'Tue–Sun 10–5, Thu to 9' },
      { label: 'Admission', value: 'Adult $26 · Indigenous people free' },
    ],
    note: 'Closed Mondays October 15 – May 15. The current Great Hall pole displays: Not found on the museum’s pages.',
    href: 'https://moa.ubc.ca/',
    hrefLabel: 'moa.ubc.ca',
    city: '/city/vancouver',
    cityLabel: 'Vancouver page',
  },
  {
    id: 'haida-heritage-centre',
    name: 'Haida Heritage Centre at Ḵay Llnagaay',
    where: '60 Second Beach Road, Skidegate, Haida Gwaii, BC',
    text: 'A cultural centre on the ancestral village site of Ḵay Llnagaay (“Sea-Lion Town”). Monumental poles and canoes are carved in its Carving House, and the Haida Gwaii Museum holds monumental carved poles.',
    facts: [
      { label: 'Hours', value: 'Sep–Apr Tue–Sat 10–5 · May–Aug Mon–Sat 10–5' },
      { label: 'Admission', value: 'Adult $24 · Senior $20 · Student $16' },
    ],
    note: 'Closed on statutory holidays. Standing poles at the centre: Not found on the centre’s pages.',
    href: 'https://www.haidaheritagecentre.com/',
    hrefLabel: 'haidaheritagecentre.com',
  },
  {
    id: 'sgang-gwaay',
    name: 'SG̱ang Gwaay',
    where: 'Gwaii Haanas, Haida Gwaii, BC',
    text: 'A UNESCO World Heritage Site (inscribed in 1981). Visitors can explore upright and fallen poles, house pits, and standing posts and beams of longhouses in the Haida village of SG̱ang Gwaay Llnagaay.',
    facts: [
      { label: 'Access', value: 'Boat or seaplane only' },
      { label: 'Season', value: 'Peak June to September' },
      { label: 'Reservation', value: 'At least 5 business days ahead' },
      { label: 'Daily fee', value: 'Adult $29 · Senior $24.50 · 17 and under free' },
    ],
    note: 'An online orientation is mandatory. Check in with the Watchmen at the cabin before going to the site. Boats and kayaks are not permitted in the bay in front of the village. 2027 reservations open Feb 15, 2027.',
    href: 'https://parks.canada.ca/pn-np/bc/gwaiihaanas',
    hrefLabel: 'Parks Canada',
  },
  {
    id: 'umista',
    name: 'U’mista Cultural Centre',
    where: '1 Front Street, Alert Bay, BC',
    text: 'Run by the U’mista Cultural Society, whose mandate is the survival of all aspects of Kwakwa̱ka̱ʼwakw cultural heritage. The site features the Potlatch collection exhibit.',
    facts: [{ label: 'Hours', value: 'Mon–Fri 9–5 · Saturdays Dec 12 and 19, 9–5' }],
    note: 'Admission and any standing poles: Not found on the centre’s homepage.',
    href: 'https://umista.ca/',
    hrefLabel: 'umista.ca',
  },
];

export const TOTEM_SHOPPING = {
  title: 'Buying a piece made by an Indigenous artist',
  intro:
    'Many shop “totems” carry no information about who made them. A few questions at the counter show whether a piece is the work of an Indigenous artist.',
  good: [
    'The artist’s name and nation are on the piece or its tag.',
    'The seller can say who made it, and where.',
    'It is sold by an Indigenous-owned gallery or cultural centre, or by the artist.',
    'Carved pieces and printed items (mugs, tea towels, prints) are different things: ask which one it is.',
  ],
  careful: [
    '“Native style” with no maker named says nothing about who made it.',
    'Many identical pieces with the same “story”.',
    'A very low price for “hand carved” work is worth a question.',
  ],
  certification:
    'No official certification for “authentic Indigenous art” was found. The “Authentic Indigenous” label of Indigenous Tourism BC is a tourism-business designation, and its page does not describe a verification process.',
  placesTitle: 'Indigenous-owned places to shop in BC',
  placesIntro: 'Listed by Indigenous Tourism BC as Indigenous-owned or -operated. Hours and stock vary.',
  places: [
    { name: 'Bill Reid Gallery', town: 'Vancouver' },
    { name: 'Cedar Root Gallery', town: 'Vancouver' },
    { name: 'Spirit Gallery', town: 'West Vancouver' },
    { name: 'Squamish Lil’wat Cultural Centre', town: 'Whistler' },
    { name: 'Ruby Creek Art Gallery', town: 'Agassiz' },
    { name: 'Stó:lō Gift Shop', town: 'Chilliwack' },
    { name: 'I-HOS Gallery', town: 'Courtenay' },
    { name: 'Wei Wai Kum House of Treasures', town: 'Campbell River' },
    { name: 'Cedar House Gallery', town: 'Ucluelet' },
    { name: 'U’mista Cultural Centre', town: 'Alert Bay' },
  ],
  placesSource: { label: 'Indigenous Tourism BC', href: 'https://www.indigenousbc.com/stories/shop-indigenous/' },
};

export const TOTEM_SOURCES = {
  checked: 'Checked December 7, 2026. Hours and prices change: confirm before travelling.',
  items: [
    { label: 'Totem pole (Wikipedia)', href: 'https://en.wikipedia.org/wiki/Totem_pole' },
    { label: 'Potlatch (Wikipedia)', href: 'https://en.wikipedia.org/wiki/Potlatch' },
    { label: 'Mungo Martin (Wikipedia)', href: 'https://en.wikipedia.org/wiki/Mungo_Martin' },
    { label: 'Thunderbird Park, Victoria (Wikipedia)', href: 'https://en.wikipedia.org/wiki/Thunderbird_Park_(Victoria,_British_Columbia)' },
    { label: 'Beacon Hill Park (Wikipedia)', href: 'https://en.wikipedia.org/wiki/Beacon_Hill_Park' },
    { label: 'Brockton Point (Wikipedia)', href: 'https://en.wikipedia.org/wiki/Brockton_Point' },
    { label: 'Royal BC Museum', href: 'https://rbcm.ca/' },
    { label: 'Museum of Anthropology at UBC', href: 'https://moa.ubc.ca/' },
    { label: 'Home Again: The Sim’oogit Laay’ Pole (MOA)', href: 'https://moa.ubc.ca/2026/09/home-again-the-simoogit-laay-pole/' },
    { label: 'Canadian Museum of History', href: 'https://www.historymuseum.ca/exhibitions/grand-hall/' },
    { label: 'Haida Heritage Centre', href: 'https://www.haidaheritagecentre.com/' },
    { label: 'Parks Canada · Gwaii Haanas', href: 'https://parks.canada.ca/pn-np/bc/gwaiihaanas' },
    { label: 'U’mista Cultural Centre', href: 'https://umista.ca/' },
    { label: 'Indigenous Tourism BC', href: 'https://www.indigenousbc.com/' },
    { label: 'Destination Vancouver · Stanley Park', href: 'https://www.destinationvancouver.com/things-to-do/stanley-park' },
  ],
};
