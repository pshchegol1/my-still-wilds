// «Частые вопросы» страницы животного — собираются из данных самого
// животного (дистанция, шаги при встрече, правила, парки), без отдельных
// выдуманных текстов: ответы всегда совпадают с тем, что написано выше на
// странице, и обновляются вместе с данными.
//
// Вопрос показываем только если для него есть данные. Ответ — либо строка
// (a), либо список строк (list).

// Как называть животное в вопросе: множественное число, без заглавных —
// «bald eagles», а не «Bald Eagle» (так вопрос читается как обычный, а не
// как шаблон). Нет в списке — берём название из данных как есть.
const SUBJECT = {
  'arctic-fox': 'Arctic foxes',
  'atlantic-puffin': 'Atlantic puffins',
  'american-coot': 'American coots',
  'atlantic-walrus': 'Atlantic walruses',
  'bald-eagle': 'bald eagles',
  beaver: 'beavers',
  'beluga-whale': 'beluga whales',
  'bighorn-sheep': 'bighorn sheep',
  'black-bear': 'black bears',
  'black-billed-magpie': 'black-billed magpies',
  'blue-jay': 'blue jays',
  'blue-whale': 'blue whales',
  'bowhead-whale': 'bowhead whales',
  'canada-goose': 'Canada geese',
  'canada-lynx': 'Canada lynx',
  caribou: 'caribou',
  chipmunk: 'chipmunks',
  'common-loon': 'common loons',
  cougar: 'cougars',
  coyote: 'coyotes',
  elk: 'elk',
  'gray-wolf': 'gray wolves',
  'grizzly-bear': 'grizzly bears',
  'ground-squirrel': 'ground squirrels',
  'harbour-seal': 'harbour seals',
  'harp-seal': 'harp seals',
  'humpback-whale': 'humpback whales',
  moose: 'moose',
  'mountain-goat': 'mountain goats',
  'mule-deer': 'mule deer',
  'musk-ox': 'muskoxen',
  muskrat: 'muskrats',
  narwhal: 'narwhals',
  orca: 'orcas',
  'peregrine-falcon': 'peregrine falcons',
  'polar-bear': 'polar bears',
  porcupine: 'porcupines',
  pronghorn: 'pronghorn',
  raccoon: 'raccoons',
  'red-fox': 'red foxes',
  'red-squirrel': 'red squirrels',
  'river-otter': 'river otters',
  'snowshoe-hare': 'snowshoe hares',
  'snowy-owl': 'snowy owls',
  'striped-skunk': 'striped skunks',
  'white-tailed-deer': 'white-tailed deer',
  'whooping-crane': 'whooping cranes',
  'wild-boar': 'wild boars',
  wolverine: 'wolverines',
  'wood-bison': 'wood bison',
};

// Ответ на вопрос о дистанции, когда заголовок предупреждения не про
// дистанцию. Тексты — только из данных страницы животного (distanceLabels,
// distanceZones, minDistanceWarning).
const DISTANCE_ANSWER = {
  'polar-bear':
    'The recommended distance in Churchill is 300 metres or more, and 100 metres is the legal minimum. Within 50 metres is extreme danger. Observe from vehicles or bear-proof shelters only. The polar bear is the only bear species that actively hunts humans, and bear spray alone may not be sufficient.',
};

const ensureDot = (s) => {
  const t = String(s ?? '').trim();
  return /[.!?…]$/.test(t) ? t : `${t}.`;
};

// «Заголовок. Описание.» — так же, как читается карточка на странице
const titled = (item) => [item.title, item.description].filter(Boolean).map(ensureDot).join(' ');

export function buildAnimalFaq(animal) {
  const name = SUBJECT[animal.slug] ?? animal.name;
  const faq = [];

  const w = animal.minDistanceWarning;
  const distance = DISTANCE_ANSWER[animal.slug] ?? (typeof w === 'string' ? w : w ? [w.title, w.text].filter(Boolean).map(ensureDot).join(' ') : '');
  if (distance) faq.push({ q: `How close should I get to ${name}?`, a: distance });

  if (animal.encounterSteps?.length) {
    faq.push({
      q: `What should I do if I come across ${name}?`,
      list: animal.encounterSteps.map(titled),
    });
  }

  if (animal.neverFeed?.warning) {
    faq.push({ q: `Is it okay to feed ${name}?`, a: animal.neverFeed.warning });
  }

  if (animal.neverDo?.length) {
    faq.push({ q: `What should I never do around ${name}?`, list: animal.neverDo.map(titled) });
  }

  if (animal.alwaysDo?.length) {
    faq.push({ q: `What should I always do around ${name}?`, list: animal.alwaysDo.map(titled) });
  }

  const spots = (animal.spotParks ?? []).filter((p) => p.name);
  if (spots.length) {
    faq.push({
      q: `Where can I see ${name}${name.includes('Canada') ? '' : ' in Canada'}?`,
      list: spots.map((p) => {
        const place = p.province ? `${p.name} (${p.province})` : p.name;
        return p.season ? `${place} — ${p.season}` : place;
      }),
    });
  }

  return faq;
}

// Текст ответа без разметки — для структурированных данных FAQPage
export const faqAnswerText = (item) => item.a ?? item.list.join(' ');
