// Заголовок вкладки и описание для поиска — отдельно для каждой страницы.
//
// Сайт — одностраничное приложение: без этого у всех адресов был один и тот
// же <title>Still Wilds</title>, и в выдаче Google, и в закладках, и в
// превью ссылок (Telegram, Facebook) каждая страница выглядела одинаково.
// Тексты берём из данных страницы (названия, описания), а для разделов без
// данных в пропсах — короткие тексты ниже. Выдуманных цифр здесь нет.
//
// Применяется из Root один раз на смену страницы (applyPageMeta).

const SITE = 'Still Wilds';
const DEFAULT_TITLE = `${SITE} — Canada's Wildlife, Parks & Road Trips`;
const DEFAULT_DESCRIPTION =
  "Still Wilds — honest guides to Canada's wildlife, national parks, road trips and cities: safe distances, real conditions and what to know before you go.";

const STATIC_META = {
  '/wildlife': {
    title: `Canadian Wildlife Guide — Bears, Moose, Elk & More | ${SITE}`,
    description:
      "A guide to Canada's wildlife — what each animal is like, how to watch it safely and what to do if you meet one on the road or the trail.",
  },
  '/parks': {
    title: `Canada's National Parks | ${SITE}`,
    description:
      "A guide to Canada's national parks — wildlife, what to see and what to know before you visit, park by park.",
  },
  '/hikers-guide': {
    title: `Hiker's Guide to Canada | ${SITE}`,
    description: 'Everything you need to know before hitting the trails in Canada.',
  },
  '/bear-spray': {
    title: `Bear Spray in Canada — How To Use It, When & What To Buy | ${SITE}`,
    description:
      'How to use bear spray, when to use it and what to buy. Every hiker in bear country should carry one and know how to use it before they need it.',
  },
  '/totem-poles': {
    title: `Totem Poles — Carved Cedar Stories of the Pacific Northwest Coast | ${SITE}`,
    description:
      'What totem poles are, who makes them, where to see them in Canada, and how to buy a piece made by an Indigenous artist.',
  },
  '/map': {
    title: `Interactive Map of Canada | ${SITE}`,
    description: 'Click a province or territory to zoom in and see its cities.',
  },
  '/road-trips': {
    title: `Road Trips Through Canada — Drive Times, Fuel Gaps & Stops | ${SITE}`,
    description:
      'Honest road trip guides — real drive times, fuel gaps, cell-service dead zones and the land these highways actually cross.',
  },
  '/trip-plans': {
    title: `Ready-Made Road Trip Plans | ${SITE}`,
    description:
      'Complete road trip plans for families, couples and seniors: a day-by-day schedule, drive times and wildlife safety notes. Pay once, keep the PDF.',
  },
  // Служебная страница — в поиск не нужна
  '/moderation': { title: `Moderation | ${SITE}`, description: '', noindex: true },
};

// Описание для поиска — до ~155 знаков, обрезаем по границе предложения или слова.
function clip(text, max = 155) {
  const clean = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const sentenceEnd = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '));
  if (sentenceEnd > max * 0.5) return cut.slice(0, sentenceEnd + 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:—-]+$/, '')}…`;
}

function dynamicMeta(props) {
  if (props.animal) {
    return { title: `${props.animal.name} — Wildlife Guide | ${SITE}`, description: props.animal.description };
  }
  if (props.park) {
    return { title: `${props.park.name} — Park Guide | ${SITE}`, description: props.park.description };
  }
  if (props.city) {
    return { title: `${props.city.name} — City Guide | ${SITE}`, description: props.city.description };
  }
  if (props.route) {
    return { title: `${props.route.name} — Road Trip Guide | ${SITE}`, description: props.route.description };
  }
  if (props.province) {
    return { title: `${props.province.name} — Province Guide | ${SITE}`, description: props.province.heroDescription };
  }
  return null;
}

export function metaFor(path, props = {}) {
  const key = path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path;
  const found = Object.hasOwn(STATIC_META, key) ? STATIC_META[key] : dynamicMeta(props);
  return {
    title: found?.title ?? DEFAULT_TITLE,
    description: clip(found?.description || (found?.noindex ? '' : DEFAULT_DESCRIPTION)),
    noindex: Boolean(found?.noindex),
  };
}

function setMetaTag(attr, name, content) {
  let el = document.head.querySelector(`meta[${attr}="${name}"]`);
  if (!content) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function applyPageMeta(path, props) {
  const { title, description, noindex } = metaFor(path, props);
  document.title = title;
  setMetaTag('name', 'description', description);
  setMetaTag('property', 'og:title', title);
  setMetaTag('property', 'og:description', description);
  setMetaTag('name', 'robots', noindex ? 'noindex, nofollow' : '');
}
