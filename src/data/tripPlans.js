// Готовые маршруты за разовую плату. СЕЙЧАС ЭТО МАКЕТ: планы ещё не написаны,
// цены — плановые (идея: $5–15), оплаты на сайте нет. Названия, длительность
// и описания — задумка продукта, а не данные о дорогах: цифры (время в пути,
// остановки) появятся только когда план будет реально составлен и проверен.
// status: 'soon' — в работе; позже 'ready' + ссылка на оплату.

export const TRIP_PLANS = [
  {
    id: 'jasper-3-days-family',
    audience: 'Family',
    title: 'Jasper In 3 Days — With Kids',
    area: 'Jasper National Park',
    days: 3,
    price: 9,
    icon: 'Baby',
    tint: '56, 161, 105',
    color: '#6ee7a1',
    blurb: 'Short drives, kid-friendly stops and a safe wildlife-viewing plan for the whole family.',
    status: 'soon',
  },
  {
    id: 'gentle-pace',
    audience: 'Seniors',
    title: 'The Gentle Pace Route',
    area: 'Banff & Lake Louise',
    days: 4,
    price: 9,
    icon: 'Armchair',
    tint: '198, 173, 122',
    color: '#d8c6a0',
    blurb: 'A calm route built around easy stops, rest time and short walks — no rush, no steep trails.',
    status: 'soon',
  },
  {
    id: 'weekend-for-two',
    audience: 'Couples',
    title: 'Weekend For Two',
    area: 'Banff National Park',
    days: 2,
    price: 7,
    icon: 'Heart',
    tint: '217, 107, 50',
    color: '#e08a4a',
    blurb: 'Two unhurried days: sunrise and sunset spots, quiet viewpoints and one good dinner stop.',
    status: 'soon',
  },
  {
    id: 'wildlife-spotters-drive',
    audience: 'Wildlife Lovers',
    title: "The Wildlife Spotter's Drive",
    area: 'Canadian Rockies',
    days: 3,
    price: 12,
    icon: 'Binoculars',
    tint: '74, 136, 207',
    color: '#8fbdf0',
    blurb: 'Where and when to look for wildlife from your car — and how to watch it safely and legally.',
    status: 'soon',
  },
];

export const PLAN_INCLUDES = [
  { icon: 'CalendarDays', title: 'Day-by-day schedule', text: 'What to do each day, in order, with realistic timing.' },
  { icon: 'Car', title: 'Drive times & fuel gaps', text: 'How long each leg takes and where to fill up.' },
  { icon: 'ShieldCheck', title: 'Wildlife safety notes', text: 'Safe distances and rules for the animals on your route.' },
  { icon: 'Backpack', title: 'Packing list', text: 'What to bring for that season and that kind of trip.' },
  { icon: 'Download', title: 'PDF you keep', text: 'One file for your phone, to use offline. Pay once, no subscription.' },
];

export const PLAN_STEPS = [
  { n: 1, title: 'Pick a plan', text: 'Choose the one that fits who is travelling.' },
  { n: 2, title: 'Pay once', text: 'A single payment — no account, no subscription.' },
  { n: 3, title: 'Get your PDF', text: 'Download it right away and take it on the road.' },
];

export const TRAVELLER_TYPES = ['Family with kids', 'Couple', 'Seniors', 'Solo', 'Friends'];
