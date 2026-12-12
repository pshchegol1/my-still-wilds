// Hiker's Guide — данные страницы /hikers-guide

export const GUIDE_STATS = [
  { value: '48', label: 'National Parks' },
  { value: '10K+', label: 'km of Trails' },
  { value: '4', label: 'Seasons to Prepare' },
];

export const NAV_TAGS = [
  { id: 'day-hike', label: 'Day Hike', icon: '/icons/hike/si_sun-line.svg' },
  { id: 'multi-day', label: 'Multi-Day', icon: '/icons/hike/ph_tent-light.svg' },
  { id: 'what-to-wear', label: 'What To Wear', icon: '/icons/hike/iconoir_shirt.svg' },
  { id: 'essentials', label: '10 Essentials', icon: '/icons/hike/ph_first-aid-kit-light.svg' },
  { id: 'safety-rules', label: 'Safety Tips', icon: '/icons/hike/tdesign_secured.svg' },
];

// icon — файл из /icons/hike. Там, где картинки нет (Fully Charged
// Phone), поле опущено и карточка рисует галочку вместо снимка.
export const PACK_LISTS = {
  dayHike: {
    title: 'Day Hike',
    subtitle: 'Perfect for a few hours — up to a full day',
    icon: '/icons/hike/day-hike.png',
    items: [
      { label: 'Bear Spray', icon: '/icons/hike/bear-spray.png', priority: 'must' },
      { label: 'Water — 2L Minimum', icon: '/icons/hike/water-bottle.png', priority: 'must' },
      { label: 'Trail Map + Compass', icon: '/icons/hike/map-compass.png', priority: 'must' },
      { label: 'First Aid Kit', icon: '/icons/hike/first-aid-kit.png', priority: 'must' },
      { label: 'Headlamp + Extra Batteries', icon: '/icons/hike/headlamp.png', priority: 'must' },
      { label: 'Food + Extra Snacks', icon: '/icons/hike/snacks.png', priority: 'must' },
      { label: 'Rain Jacket', icon: '/icons/hike/rain-jacket.png', priority: 'must' },
      { label: 'Sunscreen + Sunglasses', icon: '/icons/hike/sunscreen-sunglasses.png', priority: 'recommended' },
      { label: 'Bug Spray / DEET', icon: '/icons/hike/bug-spray.png', priority: 'recommended' },
      { label: 'Fully Charged Phone', priority: 'recommended' },
      { label: 'Bear Bell', icon: '/icons/hike/bear-bell.png', priority: 'recommended' },
      { label: 'Daypack 20–35L', icon: '/icons/hike/backpack.png', priority: 'optional' },
    ],
  },
  multiDay: {
    title: 'Multi-Day Hike',
    subtitle: 'Overnight backcountry trips',
    icon: '/icons/hike/multi-day-hike.png',
    items: [
      { label: 'Bear Spray', icon: '/icons/hike/bear-spray.png', priority: 'must' },
      { label: 'Tent + Sleeping Bag / Pad', icon: '/icons/hike/tent-sleeping-bag.png', priority: 'must' },
      { label: 'Water Filter / Purification Tablets', icon: '/icons/hike/water-filter.png', priority: 'must' },
      { label: 'Bear Canister For Food', icon: '/icons/hike/bear-canister.png', priority: 'must' },
      { label: 'Satellite Communicator (SPOT/Garmin)', icon: '/icons/hike/satellite-communicator.png', priority: 'must' },
      { label: 'Topographic Map + Compass + GPS', icon: '/icons/hike/topo-map-gps.png', priority: 'must' },
      { label: 'Camp Stove + Fuel + Cookware', icon: '/icons/hike/camp-stove.png', priority: 'must' },
      { label: 'Comprehensive First Aid Kit', icon: '/icons/hike/first-aid-kit.png', priority: 'must' },
      { label: 'Headlamp + Backup Light', icon: '/icons/hike/headlamp.png', priority: 'must' },
      { label: 'Full Clothing Layers System', icon: '/icons/hike/clothing-layers.png', priority: 'must' },
      { label: 'Solar Charger / Power Bank', icon: '/icons/hike/solar-charger.png', priority: 'recommended' },
      { label: 'Trowel + Waste Bags (Leave No Trace)', icon: '/icons/hike/trowel-waste-bags.png', priority: 'recommended' },
    ],
  },
};

// accent — зеленый у однодневных размеров, желтый у многодневных.
export const BACKPACK_SIZES = [
  { size: '10–20L', name: 'Hydration Pack', desc: 'Short walks under 2 hours', accent: '#6ee7a1' },
  { size: '20–35L', name: 'Day Pack', desc: 'Full-day hike or 2 hikes', accent: '#6ee7a1' },
  { size: '40–55L', name: 'Weekend Pack', desc: '1–3 nights out', accent: '#F0B828' },
  { size: '60–80L', name: 'Expedition Pack', desc: '4+ nights backcountry', accent: '#F0B828' },
];

// Все шесть карточек секции "3-Layer Clothing System" устроены
// одинаково, поэтому лежат одним массивом: кикер-подпись, заголовок,
// картинка, описание, список и цвет акцента (точка, буллиты, рамка).
export const CLOTHING_CARDS = [
  {
    label: 'Layer 1 — Base Layer',
    title: 'Moisture Wicking Base',
    icon: '/icons/hike/layer-base.png',
    accent: '#6ee7a1',
    desc: 'The layer closest to your skin. Moves sweat away from your body to keep you dry. Never use cotton — it stays wet and makes you cold.',
    items: [
      'Merino wool t-shirt or long sleeve',
      'Synthetic (polyester) athletic shirt',
      'Moisture-wicking underwear',
      'Merino wool or synthetic socks',
      'Compression tights (optional — cold weather)',
    ],
  },
  {
    label: 'Layer 2 — Mid Layer',
    title: 'Insulation Layer',
    icon: '/icons/hike/layer-mid.png',
    accent: '#F0B828',
    desc: "Traps warm air close to your body. You can remove this layer when you heat up on the trail. Essential in Canada's variable mountain weather.",
    items: [
      'Fleece jacket or pullover',
      'Down or synthetic insulated jacket',
      'Fleece or softshell pants (cold weather)',
      'Light insulated vest (shoulder seasons)',
      'Wool mid-layer sweater (alternative)',
    ],
  },
  {
    label: 'Layer 3 — Outer Shell',
    title: 'Weather Protection',
    icon: '/icons/hike/layer-shell.png',
    accent: '#4a88cf',
    desc: 'Protects you from wind and rain. Should be waterproof and breathable. Mountain weather in Canada can change within minutes — always have this layer accessible.',
    items: [
      'Hardshell waterproof jacket (Gore-Tex)',
      'Waterproof rain pants',
      'Windbreaker (lighter option for summer)',
      'Pack cover for your backpack',
      'Gaiters (muddy or snowy trails)',
    ],
  },
  {
    label: 'Footwear',
    title: 'Hiking Boots And Socks',
    icon: '/icons/hike/footwear.png',
    accent: '#F0B828',
    desc: 'Your boots are your most important gear. Always break in new boots before a long hike. Wet feet cause blisters — waterproof boots are essential in Canada.',
    items: [
      'Waterproof hiking boots (ankle support)',
      'Trail runners (day hikes, dry trails)',
      'Merino wool hiking socks x2 pairs',
      'Blister prevention patches',
      'Camp shoes or sandals (overnight trips)',
    ],
  },
  {
    label: 'Head And Hands',
    title: 'Head · Neck · Hands',
    icon: '/icons/hike/head-hands.png',
    accent: '#e08a4a',
    desc: 'You lose 40% of body heat through your head. Always pack a warm hat even in summer — mountain temperatures drop fast in the afternoon and evening.',
    items: [
      'Sun hat or wide brim hat (summer)',
      'Warm wool or fleece beanie (always)',
      'Neck gaiter or balaclava (cold weather)',
      'Light liner gloves + waterproof mitts',
      'UV-protection sunglasses',
    ],
  },
  {
    label: 'Never Wear These',
    title: 'What NOT To Wear',
    icon: '/icons/hike/never-wear.png',
    accent: '#e08a4a',
    // Единственная карточка-предупреждение: рамка и текст списка красятся
    // акцентом, а не остаются серыми.
    danger: true,
    desc: 'These items can cause hypothermia, blisters, and dangerous situations on the trail. Avoid them regardless of conditions.',
    items: [
      'Cotton T-shirts or jeans — stays wet',
      'Sandals or flip-flops on trails',
      'Hoodies instead of proper layers',
      'New unworn boots on long hikes',
      'Bright scented perfume or cologne',
      'Dark colours in bear country at dawn',
    ],
  },
];

export const SEASON_PACKS = {
  summer: {
    label: 'Summer',
    months: 'June – August',
    items: ['Light breathable layers', 'Sun hat + SPF 30+', 'Extra water — heat + altitude', 'Bug spray / DEET', 'Lightweight rain shell'],
  },
  fall: {
    label: 'Fall',
    months: 'September – October',
    items: ['Insulated mid layer', 'Waterproof shell', 'Warm hat + gloves', 'Headlamp — shorter days', 'Traction device for early frost'],
  },
  winter: {
    label: 'Winter',
    months: 'November – March',
    items: ['Full insulated layering system', 'Insulated waterproof boots', 'Snowshoes or microspikes', 'Avalanche gear if backcountry', 'Emergency bivy / space blanket'],
  },
  spring: {
    label: 'Spring',
    months: 'April – May',
    items: ['Waterproof boots — mud season', 'Layered clothing for swings', 'Trekking poles for slippery trails', 'Bear spray — bears wake up hungry', 'Extra socks — wet trail conditions'],
  },
};

// icon — файл из /icons/hike (прозрачный PNG с отдельным предметом,
// как в списках Day Hike/Multi-Day). iconFallback — компонент
// lucide-react на случай, если для пункта картинки не найдётся.
export const TEN_ESSENTIALS = [
  { title: 'Navigation', icon: '/icons/hike/map-compass.png', iconFallback: 'Compass', desc: 'Topographic map + compass or GPS. Know how to use them before you go.' },
  { title: 'Sun Protection', icon: '/icons/hike/sunscreen-sunglasses.png', iconFallback: 'Sun', desc: 'Sunscreen SPF 30+, sunglasses, and a hat. UV exposure is higher at altitude.' },
  { title: 'Insulation', icon: '/icons/hike/clothing-layers.png', iconFallback: 'Layers2', desc: 'Extra layers beyond what the forecast suggests. Weather changes fast in the backcountry.' },
  { title: 'Illumination', icon: '/icons/hike/headlamp.png', iconFallback: 'Flashlight', desc: 'Headlamp with extra batteries — never plan around your phone flashlight alone.' },
  { title: 'First Aid Kit', icon: '/icons/hike/first-aid-kit.png', iconFallback: 'Stethoscope', desc: 'Blister treatment, bandages, medication, personal medications, and emergency contacts.' },
  { title: 'Fire Starter', icon: '/icons/hike/fire-starter.png', iconFallback: 'Flame', desc: 'Waterproof matches, lighter, and tinder. Practice starting a fire before you need one.' },
  { title: 'Repair Tools & Knife', icon: '/icons/hike/repair-tools-knife.png', iconFallback: 'Wrench', desc: 'Multi-tool or knife, duct tape, cord, and gear repair kit.' },
  { title: 'Nutrition', icon: '/icons/hike/snacks.png', iconFallback: 'Utensils', desc: 'Extra food beyond planned meals — high-calorie, non-perishable snacks.' },
  { title: 'Hydration', icon: '/icons/hike/water-bottle.png', iconFallback: 'Droplet', desc: 'Extra water or a filter/purification method. Dehydration is the #1 hiker mistake.' },
  { title: 'Emergency Shelter', icon: '/icons/hike/tent-sleeping-bag.png', iconFallback: 'Tent', desc: 'Emergency bivy or space blanket. Even for short day hikes, plan for an unplanned night out.' },
  { title: 'Bear Spray', icon: '/icons/hike/bear-spray.png', iconFallback: 'PawPrint', desc: 'Canada-specific, properly rated. Holstered where you can reach it in under 2 seconds.' },
  { title: 'Communication', icon: '/icons/hike/satellite-communicator.png', iconFallback: 'Radio', desc: 'Satellite communicator where cell service is not guaranteed — most Canadian backcountry.' },
];

// icon — файл из /icons/hike; iconFallback — компонент lucide-react
// (см. RULE_ICONS в HikersGuidePage.jsx) на случай, если картинки нет.
export const GOLDEN_RULES = [
  { title: 'Always Tell Someone Your Plan', icon: '/icons/hike/rule-tell-plan.png', iconFallback: 'MessageSquare', desc: 'Before every hike — tell a trusted contact your route and expected return time. Leave a copy at the trailhead register if available.' },
  { title: 'Never Hike Alone In Bear Country', icon: '/icons/hike/rule-not-alone.png', iconFallback: 'Users', desc: 'Solo hikers are far more vulnerable. Always hike in groups of 3 or more where possible — bears avoid noisy, larger groups.' },
  { title: 'Check The Weather Before Every Hike', icon: '/icons/hike/rule-weather.png', iconFallback: 'CloudSun', desc: 'Mountain weather in Canada can change rapidly and without warning. Check the forecast right before you leave — not the night before.' },
  { title: 'Know When To Turn Back', icon: '/icons/hike/rule-turn-back.png', iconFallback: 'Undo2', desc: 'Most accidents happen when pushing past your turnaround time. If the weather, daylight, or your energy turns — turn back.' },
  // iconSize — wide/short source canvas (1024x559), the bottle itself
  // is a narrow tall object inside it, so the default box makes it look
  // tiny; a bigger box compensates without touching the file.
  { title: 'Drink Water Before You\'re Thirsty', icon: '/icons/hike/rule-drink-water.png', iconSize: 'h-12 w-12', iconFallback: 'Droplet', desc: 'By the time you feel thirsty, you\'re already dehydrated. Drink small amounts often throughout the hike, not just at breaks.' },
  { title: 'Never Rely Only On Your Phone', icon: '/icons/hike/rule-phone.png', iconSize: 'h-10 w-10', iconFallback: 'Smartphone', desc: 'Phone batteries die, screens crack, and signal disappears fast in the backcountry. Always carry a paper map and compass as backup.' },
  { title: 'Leave No Trace', icon: '/icons/hike/rule-leave-no-trace.png', iconFallback: 'Recycle', desc: 'Pack out everything you pack in. Stay on marked trails. Never pick plants or disturb wildlife. Camp only in designated areas.' },
  { title: 'Respect River Crossings', icon: '/icons/hike/rule-river-crossing.png', iconFallback: 'Waves', desc: 'Glacial rivers are colder and stronger than they look. Never cross alone, unbuckle your backpack straps, and use trekking poles for stability.' },
];

// subtitle — маленькая серая строка под action. link — вместо неё для
// карточки с медведем, ведёт на будущий отдельный гайд по спрею.
export const EMERGENCIES = [
  {
    title: 'Emergency In A National Park',
    tag: 'SOS',
    desc: 'Call Parks Canada Dispatch immediately. If no cell service — activate your satellite communicator. Stay calm, stay put, and make yourself visible to rescuers.',
    action: '1-877-852-3100',
    subtitle: 'Parks Canada Emergency Line',
  },
  {
    title: 'If You Get Lost',
    tag: 'STAY PUT',
    desc: 'STOP — Stop, Think, Observe, Plan. Do not wander further. Stay where you are — it is much easier to be found. Blow a whistle 3 times (universal distress signal). Stay warm and dry.',
    action: '3 Whistle Blasts',
    subtitle: 'Universal distress signal',
  },
  {
    title: 'Bear Encounter',
    tag: "DON'T RUN",
    desc: 'Do not run. Stand your ground. Speak firmly. Deploy bear spray at 7–9 metres. Different responses for grizzly vs black bear. Read the Bear Spray Guide for full details.',
    action: "Stay Calm · Don't Run",
    link: 'Read the Bear Spray Guide',
  },
];

// ─────────────────────────────────────────────────────────────────────
// Расширение гайда (декабрь 2026). Все факты ниже — из официальных
// источников, найденных поиском; сами числа в тексте (дистанции, штрафы,
// минуты) взяты оттуда же. Что откуда:
//  • Дикие животные — Parks Canada: Banff / Jasper / Kootenay (дистанции
//    30 м и 100 м, пума, вапити), Forillon / Kouchibouguac / Cape Breton
//    Highlands (лось). По бизонам нашлась только дистанция — советов по
//    встрече там нет, поэтому их в тексте нет.
//  • Здоровье — Canadian Red Cross (жара, переохлаждение, обморожение),
//    Health Canada («Extreme cold», индекс ветрового охлаждения), MyHealth
//    Alberta, Harvard Health / Cleveland Clinic / MedlinePlus (горная
//    болезнь).
//  • Вода — Public Health Agency of Canada, HealthLink BC, Alberta Health
//    Services. Клещи — Public Health Agency of Canada (Lyme disease).
//  • Пропуска, ночёвки, костры и закрытия — Parks Canada (Banff, Yoho,
//    Waterton, Glacier, Kejimkujik, Terra Nova). Конкретные цены не
//    указаны: у каждого парка они свои и меняются.
//  • Лавины — Avalanche Canada. Реки — Parks Canada (Kluane, Tuktut
//    Nogait, Ivvavik, Waterton, Pacific Rim). Этикет — Parks Canada
//    (Waterton, Forillon, Yoho, Prince Albert, Banff). Собаки — Parks
//    Canada, «Dogs in Parks Canada's protected places».
//  • Калькулятор — правило Нейсмита (1892): 1 час на 5 км + 1 час на
//    600 м подъёма; это нижняя оценка без отдыха.
//  • Блок «Что сказать диспетчеру» — общий совет, а не цитата источника.
// Правила и закрытия у каждого парка свои — на странице везде отправляем
// смотреть актуальную страницу конкретного парка.
//
// Формат карточек: короткие шаги вместо абзацев. Шаг = { icon, kind, lead,
// text }: icon — имя иконки lucide (карта в GuideSections.jsx), kind —
// do (зелёный) / dont (красный) / info (золотой), lead — жирное начало,
// text — пояснение. Картинки — готовые круги из /icons/hike и карточки
// животных из /wildlife (картинки пользовательницы, новых не рисовали).

export const EXTENDED_NAV_TAGS = [
  { id: 'wildlife-safety', label: 'Wildlife', icon: '/icons/hike/tdesign_secured.svg' },
  { id: 'first-aid', label: 'First Aid', icon: '/icons/hike/ph_first-aid-kit-light.svg' },
  { id: 'permits', label: 'Permits', icon: '/icons/hike/mdi-light_calendar.svg' },
  { id: 'plan-your-day', label: 'Plan Your Day', icon: '/icons/hike/si_sun-line.svg' },
];

// Расстояния, одинаковые для Banff и Kootenay (Parks Canada).
export const WILDLIFE_DISTANCES = [
  {
    value: '100 m',
    label: 'Bears, wolves, cougars, coyotes, bison',
    note: 'about 10 bus lengths',
    avatars: ['/wildlife/grey-wolf.jpg', '/wildlife/cougar.jpg', '/wildlife/Bison/Rectangle 188.png'],
  },
  {
    value: '30 m',
    label: 'Moose, elk, deer, sheep, goats',
    note: 'about 3 bus lengths',
    avatars: ['/wildlife/moose.jpg', '/wildlife/Elk/Rectangle 204.png'],
  },
];

// slug — страница животного на сайте; avatars — круглые фото в шапке.
export const WILDLIFE_ENCOUNTERS = [
  {
    title: 'Cougar',
    tag: "DON'T RUN",
    tint: 'glass--sand',
    avatars: ['/wildlife/cougar.jpg'],
    steps: [
      { icon: 'Eye', kind: 'do', lead: 'Face it', text: 'Back away slowly, keep eye contact.' },
      { icon: 'Ban', kind: 'dont', lead: "Don't run", text: 'No crouching, no playing dead.' },
      { icon: 'Maximize2', kind: 'do', lead: 'Look big', text: 'Raise arms or an object. Pick up children.' },
      { icon: 'Megaphone', kind: 'do', lead: 'Fight back', text: 'Shout, throw sticks and stones. Bear spray if it escalates.' },
    ],
    note: 'Prevention: hike in groups, make noise, avoid dawn and dusk, leash dogs.',
    links: [{ label: 'Cougar page', slug: 'cougar' }],
  },
  {
    title: 'Moose',
    tag: 'USE COVER',
    tint: 'glass--forest',
    avatars: ['/wildlife/moose.jpg'],
    steps: [
      { icon: 'Ban', kind: 'dont', lead: "Don't run", text: 'Stay calm, keep it in sight.' },
      { icon: 'TreePine', kind: 'do', lead: 'Use cover', text: 'Put a big tree between you and the moose.' },
      { icon: 'Megaphone', kind: 'do', lead: 'Speak loudly', text: 'Show it you are not prey.' },
      { icon: 'Shield', kind: 'info', lead: 'If knocked down', text: 'Curl up, protect head and neck.' },
    ],
    note: 'Cows with calves are most dangerous: mid-May to end of June.',
    links: [{ label: 'Moose page', slug: 'moose' }],
  },
  {
    title: 'Elk',
    tag: 'RUT SEASON',
    tint: 'glass--ember',
    avatars: ['/wildlife/Elk/Rectangle 204.png'],
    steps: [
      { icon: 'Calendar', kind: 'info', lead: 'Know the season', text: 'Rut in fall (Jasper: Sept 1 – Oct 15). Calves in May and June.' },
      { icon: 'Ban', kind: 'dont', lead: "Don't split them", text: 'Never get between a bull and his cows.' },
      { icon: 'Mountain', kind: 'do', lead: 'Detour high', text: 'Go around on the high side of a slope.' },
      { icon: 'Shield', kind: 'info', lead: 'If charged', text: 'Look big, back away, get behind a tree or vehicle. Do not play dead.' },
    ],
    note: 'Jasper asks 50 m from cows in calving season and bulls in the rut.',
    links: [{ label: 'Elk page', slug: 'elk' }],
  },
  {
    title: 'Bison, Wolves & Coyotes',
    tag: 'KEEP 100 M',
    tint: 'glass--ice',
    avatars: ['/wildlife/Bison/Rectangle 188.png', '/wildlife/grey-wolf.jpg', '/wildlife/CAYOTE/Rectangle 191.png'],
    steps: [
      { icon: 'Ruler', kind: 'do', lead: 'Keep 100 m', text: 'From bison, wolves, cougars and coyotes.' },
      { icon: 'Ban', kind: 'dont', lead: 'Never feed', text: 'Fed wildlife loses its fear of people.' },
      { icon: 'Dog', kind: 'info', lead: 'Leash your dog', text: 'Predators may treat it as prey and follow it back to you.' },
    ],
    note: 'Parks Canada gives distances for these animals; see the park page for encounter advice.',
    links: [
      { label: 'Wood Bison', slug: 'wood-bison' },
      { label: 'Gray Wolf', slug: 'gray-wolf' },
      { label: 'Coyote', slug: 'coyote' },
    ],
  },
];

// image — круг из /icons/hike. signs — короткие метки симптомов,
// call — красная плашка «когда звонить».
export const HEALTH_CARDS = [
  {
    title: 'Hypothermia',
    tag: 'COLD',
    tint: 'glass--ice',
    image: '/icons/hike/hypothermia.png',
    signs: ['Shivering', 'Numb fingers and toes', 'Clumsy movements', 'Confusion', 'Shivering stops = danger'],
    steps: [
      { icon: 'Wind', kind: 'do', lead: 'Get out of the wind', text: 'Find shelter from wind and rain.' },
      { icon: 'Shirt', kind: 'do', lead: 'Dry off', text: 'Remove wet clothing in a sheltered spot.' },
      { icon: 'Layers', kind: 'do', lead: 'Insulate', text: 'Blanket over dry layers, not against bare skin.' },
      { icon: 'BedDouble', kind: 'do', lead: 'Keep them lying down', text: 'Warm slowly, move only if you must.' },
      { icon: 'Coffee', kind: 'info', lead: 'Warm drink', text: 'Only if the person is alert.' },
    ],
    call: 'Moderate to severe: call 911 or park dispatch.',
  },
  {
    title: 'Frostbite',
    tag: 'COLD',
    tint: 'glass--ice',
    image: '/icons/hike/frostbite.png',
    signs: ['Pale or shiny skin', 'Stinging, then numb', 'White, waxy or hard skin', 'No feeling'],
    steps: [
      { icon: 'House', kind: 'do', lead: 'Get into shelter', text: 'Take off wet or tight clothing and rings.' },
      { icon: 'Hand', kind: 'dont', lead: 'Do not rub', text: 'No rubbing or massaging the skin.' },
      { icon: 'Thermometer', kind: 'do', lead: 'Warm gradually', text: 'Body heat or warm, not hot, water — only if it will not refreeze.' },
      { icon: 'Bandage', kind: 'do', lead: 'Protect it', text: 'Loose dry dressings, leave blisters alone.' },
    ],
    call: 'Get medical help for any frostbite.',
    note: 'Risk rises fast once the wind chill index drops below -27 (Health Canada). On darker skin the colours may look different.',
  },
  {
    title: 'Heat Exhaustion & Stroke',
    tag: 'HEAT',
    tint: 'glass--ember',
    image: '/icons/hike/heat.png',
    signs: ['Headache', 'Nausea and dizziness', 'Warm moist skin = exhaustion', 'Hot dry skin = stroke', 'Confusion or seizures = stroke'],
    steps: [
      { icon: 'Umbrella', kind: 'do', lead: 'Stop and rest', text: 'Get into shade at the first signs.' },
      { icon: 'Droplet', kind: 'do', lead: 'Drink water', text: 'Sip while you cool down.' },
      { icon: 'Snowflake', kind: 'do', lead: 'Cool the person', text: 'Exhaustion can turn into stroke quickly.' },
    ],
    call: 'Confusion plus very hot, red skin: call 911 now.',
  },
  {
    title: 'Altitude Sickness',
    tag: 'HIGH',
    tint: 'glass--dusk',
    image: '/icons/hike/altitude.png',
    signs: ['Headache (usually first)', 'Nausea', 'Dizziness', 'Tiredness', 'Poor sleep', 'No appetite'],
    steps: [
      { icon: 'Pause', kind: 'do', lead: 'Stop climbing', text: 'Rest. Do not go higher until it passes.' },
      { icon: 'ArrowDown', kind: 'do', lead: 'Descend if worse', text: 'Symptoms improve quickly at lower altitude.' },
      { icon: 'TrendingUp', kind: 'info', lead: 'Climb gradually', text: 'Sleeping height should rise no more than 300–500 m per night.' },
    ],
    call: 'Severe breathing trouble, confusion or loss of coordination: descend now and get medical help.',
  },
];

// image — круг из /icons/hike; если картинки нет, рисуется иконка lucide.
export const WATER_CARDS = [
  { title: 'Treat All Surface Water', image: '/icons/hike/water-bottle.png', desc: 'Streams, lakes and ponds can carry animal feces — even when clear.' },
  { title: 'Boil It', image: '/icons/hike/flame.png', desc: 'Rolling boil for at least 1 minute.' },
  { title: 'Filter, Then Boil', image: '/icons/hike/water-filter.png', desc: 'Alberta Health Services: filter first, then boil 1 minute. A filter alone is not enough.' },
  { title: 'Chemicals Are Backup', image: '/icons/hike/chemicals.png', desc: 'Chlorine and iodine do not kill every parasite.' },
];

export const TICK_CARDS = [
  {
    title: 'Before You Go',
    image: '/icons/hike/bug-spray.png',
    steps: [
      { icon: 'Shirt', kind: 'do', lead: 'Cover up', text: 'Long sleeves and pants, tucked into socks.' },
      { icon: 'SprayCan', kind: 'do', lead: 'Repellent', text: 'DEET or icaridin, as the label says.' },
    ],
  },
  {
    title: 'After The Hike',
    image: '/icons/hike/after-hike.png',
    steps: [
      { icon: 'ShowerHead', kind: 'do', lead: 'Shower', text: 'Within 2 hours of being outdoors.' },
      { icon: 'Search', kind: 'do', lead: 'Check', text: 'Look over your whole body every day.' },
    ],
  },
  {
    title: 'If You Find One',
    image: '/icons/hike/first-aid-kit.png',
    steps: [
      { icon: 'Pointer', kind: 'do', lead: 'Pull straight out', text: 'Fine-point tweezers, close to the skin, slow and steady. No twisting.' },
      { icon: 'Droplets', kind: 'do', lead: 'Wash', text: 'Soap and water. Never nail polish, petroleum jelly or heat.' },
      { icon: 'Clock', kind: 'info', lead: 'Be quick', text: 'An infected blacklegged tick usually needs 24+ hours attached.' },
      { icon: 'Package', kind: 'info', lead: 'Keep it', text: 'Sealed container with date and place. See a doctor if symptoms appear in 3–30 days.' },
    ],
  },
];

// chips — короткие пункты вместо абзаца.
export const PERMIT_CARDS = [
  {
    title: 'Park Pass',
    image: '/icons/hike/park-pass.png',
    chips: ['Daily admission or Discovery Pass', 'Fees differ by park'],
    link: { label: 'Passes, permits and fees', href: 'https://parks.canada.ca/voyage-travel/admission' },
  },
  {
    title: 'Backcountry Camping',
    image: '/icons/hike/backcountry.png',
    chips: ['Overnight permit needed', 'Many parks require reservations', 'Reserve: 1-877-737-3783', 'Booking opens months ahead', 'Random camping limited'],
    link: { label: 'Reservation policies', href: 'https://parks.canada.ca/termes-terms/reservation' },
  },
  {
    title: 'Fire Bans & Closures',
    image: '/icons/hike/firebans.png',
    chips: ['Bans at Very High and Extreme danger', 'Trails can close at any time', 'Fires only in metal rings', 'Gas stoves usually allowed', 'Fines up to $25,000'],
    link: { label: 'Wildfire management', href: 'https://parks.canada.ca/nature/science/conservation/feu-fire/incendies-wildfires' },
  },
];

// «Что сказать диспетчеру» — общий совет (см. комментарий в шапке).
export const DISPATCH_TIPS = [
  { icon: 'MapPin', lead: 'Where', text: 'Trail name, landmark, GPS if you have it.' },
  { icon: 'Users', lead: 'Who', text: 'How many people are with you.' },
  { icon: 'TriangleAlert', lead: 'What happened', text: 'Keep it short and clear.' },
  { icon: 'HeartPulse', lead: 'Injuries', text: 'Who is hurt and how badly.' },
  { icon: 'Backpack', lead: 'What you have', text: 'Shelter, warm clothes, light, water.' },
  { icon: 'PhoneCall', lead: 'Stay on the line', text: 'Do not move unless you are in danger.' },
];

export const DISPATCH_NUMBERS = [
  { label: 'Emergency', value: '911' },
  { label: 'Parks Canada Dispatch', value: '1-877-852-3100' },
  { label: 'Satellite line (Banff, Kootenay)', value: '403-762-4506' },
];

export const MOUNTAIN_CARDS = [
  {
    title: 'River Crossings',
    tint: 'glass--ice',
    image: '/icons/hike/river.png',
    steps: [
      { icon: 'Sunrise', kind: 'do', lead: 'Cross early', text: 'Glacial melt makes rivers rise through the day.' },
      { icon: 'Backpack', kind: 'do', lead: 'Loosen the pack', text: 'Undo hip belt and chest strap so you can shed it.' },
      { icon: 'ArrowUpFromLine', kind: 'do', lead: 'Face upstream', text: 'Cross at a slight diagonal, pole on the upstream side.' },
      { icon: 'Footprints', kind: 'do', lead: 'Pick the spot', text: 'Widest, shallowest, below rapids. No hip waders.' },
      { icon: 'Undo2', kind: 'info', lead: 'Turn back', text: 'Too strong or deep? West Coast Trail: never above knee depth.' },
    ],
  },
  {
    title: 'Avalanche Terrain',
    tint: 'glass--dusk',
    image: '/icons/hike/avalanche.png',
    chips: ['Transceiver', 'Metal shovel', 'Probe'],
    chipsLabel: 'Everyone carries all three',
    steps: [
      { icon: 'Radio', kind: 'do', lead: 'Wear it', text: 'Transceiver on your body, in send mode.' },
      { icon: 'CloudSnow', kind: 'do', lead: 'Read the forecast', text: 'Daily bulletin at avalanche.ca.' },
      { icon: 'TriangleAlert', kind: 'info', lead: 'Back off', text: 'Cracking snow, hollow "whumpfing" sounds, a soft layer under firm snow.' },
      { icon: 'GraduationCap', kind: 'do', lead: 'Get trained', text: 'Avalanche Skills Training (AST 1: at least two days).' },
    ],
    link: { label: 'Avalanche Canada', href: 'https://avalanche.ca' },
  },
];

export const TRAIL_MANNERS = [
  { title: 'Horses First', icon: 'Footprints', desc: 'Step off, preferably downhill, stay calm and talk to the riders.' },
  { title: 'Cyclists Yield', icon: 'Bike', desc: 'Give way to hikers and horses; slow down when approaching from behind.' },
  { title: 'Dogs On A Leash', icon: 'Dog', desc: '3 m or shorter, by law. Fines up to $25,000.' },
  { title: 'Plan For The Weakest', icon: 'Users', desc: 'Choose a trail for the least experienced. Snow is possible in any month.' },
];

// Вопросы для «Ready to hike?» — каждый ведёт к разделу страницы.
export const READINESS_QUESTIONS = [
  { id: 'plan', text: 'Someone knows my route, return time and whom to call', anchor: 'plan-your-day' },
  { id: 'weather', text: 'I checked the weather and trail conditions today', anchor: 'safety-rules' },
  { id: 'permits', text: 'I have my park pass, permit and checked fire bans and closures', anchor: 'permits' },
  { id: 'essentials', text: 'I packed the 10 Essentials', anchor: 'essentials' },
  { id: 'clothing', text: 'I have layers and nothing made of cotton', anchor: 'what-to-wear' },
  { id: 'water', text: 'I have enough water and a way to treat more', anchor: 'first-aid' },
  { id: 'comm', text: 'I have a satellite communicator or know there is cell coverage', anchor: 'emergency' },
  { id: 'spray', text: 'I carry bear spray within reach, not in the pack', anchor: 'emergency' },
  { id: 'turn', text: 'I set a turn-around time and I will respect it', anchor: 'plan-your-day' },
  { id: 'wildlife', text: 'I know how far to stay from wildlife', anchor: 'wildlife-safety' },
];
