// American Coot — данные страницы /wildlife/american-coot
//
// Сделано самостоятельно без макета, по той же схеме, что Common Loon.
// Категория на /wildlife — Birds ("Safe to Observe"), поэтому level: 'safe'
// (раздела "How Close Is Too Close?" нет).
//
// ИСТОЧНИКИ И ВЕРИФИКАЦИЯ (проверено по открытым страницам):
// - Audubon Field Guide, "American Coot": длина 38 см (15"); тёмно-серая с
//   более чёрной головой, толстый белый клюв, белая с каштановым
//   "лобным щитком" пластинка вверх ко лбу; большие лапы с лопастями вдоль
//   пальцев; птенцы пушистые с красной головой; всеядна, в основном
//   растительная пища (стебли, листья, семена рдестов, осок, трав),
//   много водорослей, также насекомые, головастики, рыба, черви, улитки,
//   раки, яйца других птиц; гнездо — плавучая платформа из сухих рогоза,
//   камыша и осок, закреплённая за стоящие растения; кладка 6-11 (иногда
//   2-12); насиживают оба пола 21-25 дней; птенцы хорошо плавают вскоре
//   после вылупления; на ночь самец строит им отдельную платформу; летают,
//   вероятно, в 7-8 недель; 1-2 выводка в год; очень агрессивны в защите
//   гнездовой территории, встают на дыбы и бьют друг друга лапами; для
//   взлёта "must patter across the water, flapping their wings furiously";
//   голос — разные "clucks, cackles, grunts"; часть популяций оседлая,
//   часть перелётная, зимуют так далеко на севере, как позволяет открытая
//   вода; IUCN — Least Concern; во многих районах многочисленна, но на
//   востоке в последние десятилетия сократилась.
// - Ducks Unlimited, "American Coot": вес самцов 1.3-1.9 фунта (~0.6-0.9
//   кг), самок 0.9-1.4 фунта (~0.4-0.6 кг); красная радужка; лапы лопастные,
//   цвет "from green to greenish-gray" (то есть НЕ голубые — на странице
//   пишу "зеленоватые"); кладка 8-12 яиц; насиживание 23-27 дней; одна
//   кладка в год, но при потере гнезда откладывают снова; птенцы выводковые,
//   оба родителя кормят примерно до 2 недель; зимой могут собираться в
//   "rafts" в тысячи птиц; основное гнездовье — Prairie Pothole Region, на
//   севере до юга Северо-Западных территорий; осенью мигрируют с августа по
//   ноябрь, весной с февраля по апрель; зимуют на юг примерно до Панамы.
// - The Canadian Encyclopedia, "Coot": "white-billed, slaty black
//   chickenlike bird"; лопастные пальцы — приспособление к жизни на воде;
//   8-12 светло-коричневых яиц с тёмными пятнами на плавучей платформе из
//   растений; птенцы чёрные с оранжево-красными головой и плечами; качает
//   головой при плавании; драчливый нрав; кроме линьки, плавает, ныряет и
//   кормится на открытой воде; мигрирует вечером и ночью; гнездится в
//   "pothole marshes and sloughs" юга Канады и севернее до Большого
//   Невольничьего озера; зимует на озёрах, солоноватой воде и в
//   эстуариях юга и востока США.
// - Размах крыльев 58-71 см — Wikipedia и BioKIDS (вторичные источники,
//   в разных источниках совпадает).
// - Статус в Канаде: BC Conservation Data Centre указывает "Not at Risk"
//   (COSEWIC); на странице формулирую осторожно.
// - Конкретной рекомендуемой дистанции до гнёзд лысух в канадских
//   официальных источниках НЕ нашла — на странице без цифры.
// - Цвет лап: пользователь описал их как "голубые", но источники пишут
//   зелёные/зеленовато-серые — на странице "greenish".
//
// МЕДИА:
// - Видео шапки: `19177437-Uhd 3840 2160 25Fps.mp4` — ролик пользователя,
//   автор и место съёмки неизвестны, подписи нет.
// - Постер шапки /wildlife/American Coot/coot-hero.jpg пока не прислан
//   (файла нет — до старта видео шапка тёмная).
// - Картинка карточки coot-card.jpg — фото пользователя, подписи нет.
// - Галерея: coot-gallery-1..3.jpg — фото пользователя, автор, место и
//   лицензия неизвестны, подписей нет. Файлы обрезаны до 2:1 с птицей в
//   кадре.
// - ВИД: на фото и в видео чисто белый лобный щиток без красно-коричневого
//   пятна, розоватый клюв, красный глаз — признаки евразийской лысухи
//   (Fulica atra), а не американской (Fulica americana). По одному кадру
//   не уверена; для страницы про канадскую птицу лучше проверить.

export const AMERICAN_COOT = {
  slug: 'american-coot',
  name: 'American Coot',
  shortName: 'Coot',
  tag: 'Safe To Observe — Give Nesting Marshes Space',
  level: 'safe',
  image: '/wildlife/American Coot/coot-hero.jpg',
  heroVideo: '/wildlife/American Coot/19177437-Uhd 3840 2160 25Fps.mp4',
  description:
    'The marsh bird that looks like a duck but is not one. The American coot is slate-black with a white bill and a white shield up its forehead, and its toes have broad lobes instead of webbing. It nests on floating platforms of marsh plants across southern Canada, from British Columbia to Quebec.',

  actions: [
    { label: 'Where to See', href: '#parks' },
    { label: 'Viewing Guide', href: '#safety' },
  ],

  quickFacts: [
    { label: 'Length', value: '~38 CM' },
    { label: 'Weight', value: '~0.4 – 0.9 KG' },
    { label: 'Wingspan', value: '58 – 71 CM' },
    { label: 'Eggs', value: 'Usually 8 – 12' },
    { label: 'Incubation', value: '21 – 27 Days' },
    { label: 'Flies At', value: '~7 – 8 Weeks' },
  ],

  minDistanceWarning: {
    title: 'Keep Back From Nests And Chicks',
    text: 'Coots nest on floating platforms anchored to marsh plants. Paddle in open channels, keep wakes low, and avoid pushing through reeds where nests and chicks are hidden.',
  },

  behaviorSection: {
    tag: 'Coot Behaviour',
    title: 'The Marsh Bird',
    highlight: 'With Lobed Toes',
    accent: '#38a169',
    cards: [
      {
        title: 'Lobed Toes, Not Webbed',
        icon: 'Footprints',
        description:
          'Each long toe has a broad lobe of skin that helps the coot kick through the water. The lobes fold back when it lifts its foot, so it can also walk on land and soft mud.',
      },
      {
        title: 'A Duck Look-Alike',
        icon: 'Eye',
        description:
          'Coots swim like ducks, but they are rails: slate-black, chicken-like, with a white bill and a white frontal shield on the forehead. A coot bobs its head as it swims.',
      },
      {
        title: 'Floating Nests',
        icon: 'ShieldCheck',
        description:
          'Both parents build a floating platform of dead cattails, bulrushes and sedges, anchored to standing plants. A clutch is usually 8 to 12 eggs.',
      },
      {
        title: 'Orange-Headed Chicks',
        icon: 'Users',
        description:
          'Chicks are black with startling orange-red heads and shoulders. They swim well soon after hatching, and the male builds a separate platform for them to rest on at night.',
      },
      {
        title: 'Feisty Neighbours',
        icon: 'AlertTriangle',
        description:
          'Coots are very aggressive in defending a nesting territory. Rivals rear up and strike each other with their feet.',
      },
      {
        title: 'A Running Take-Off',
        icon: 'Wind',
        description:
          'To take off, a coot has to patter across the water, flapping its wings furiously, before it becomes airborne.',
      },
    ],
  },

  neverDo: [
    {
      title: 'Never Approach A Nest',
      icon: 'XCircle',
      description: 'Coot nests are hidden in marsh vegetation at the water’s edge. A frightened adult may leave its eggs exposed.',
    },
    {
      title: 'Never Chase Chicks Or Flocks',
      icon: 'Car',
      description: 'Boats and paddlers pushing through a marsh can scatter families and flocks.',
    },
    {
      title: 'Never Speed Through Marshes',
      icon: 'AlertTriangle',
      description: 'Fast boats and big wakes can swamp floating nests.',
    },
    {
      title: 'Never Trample Shoreline Reeds',
      icon: 'Footprints',
      description: 'Dense reeds and cattails along the margin are where coots nest and hide their chicks.',
    },
    {
      title: 'Never Fly Drones Low Over Marshes',
      icon: 'Volume2',
      description: 'Drones overhead can stress nesting birds and chicks.',
    },
  ],

  alwaysDo: [
    {
      title: 'Watch From A Distance',
      icon: 'Camera',
      description: 'Use binoculars or a long lens. If a coot changes its behaviour because of you, you’re too close.',
    },
    {
      title: 'Stay In Open Water',
      icon: 'Compass',
      description: 'Paddle open channels instead of pushing through reeds along the margin.',
    },
    {
      title: 'Slow Down Near Reeds',
      icon: 'Car',
      description: 'Keep wakes low near cattails and bulrushes, especially in spring and early summer.',
    },
    {
      title: 'Pack Out Fishing Line',
      icon: 'Trash2',
      description: 'Discarded line and hooks can tangle and injure waterbirds.',
    },
    {
      title: 'Look For The White Shield',
      icon: 'Eye',
      description: 'A white bill and white forehead shield on a slate-black bird tell a coot from a duck.',
    },
  ],

  neverFeed: {
    tag: 'Forbidden — Never Feed',
    warning:
      'Coots find all their own food in the marsh, mostly aquatic plants. Feeding them draws birds toward people, roads and docks, where they can be hurt.',
    items: [
      { name: 'Bread And Grains', icon: '/icons/wildlife/🍞.png', description: 'Poor food for coots' },
      { name: 'Candy And Sweets', icon: '/icons/wildlife/🍬.png', description: 'Harmful to wildlife' },
      { name: 'Fishing Line', icon: '🪢', description: 'Can tangle and injure birds' },
      { name: 'Plastic Bags', icon: '🛍️', description: 'Can be swallowed or tangle birds' },
      { name: 'Unsecured Garbage', icon: '/icons/wildlife/🗑️.png', description: 'Draws predators to nesting shores' },
    ],
  },

  parksSectionTag: 'Where To See',
  parksSectionHeading: { lead: 'Where To See', highlight: 'American Coots' },
  // Парки и водоёмы не проверены по источникам: Canadian Encyclopedia и
  // Ducks Unlimited называют только регион (потхол-болота прерий). Пока
  // без конкретных парков — список заполнить, когда будут проверенные места.
  spotParks: [],

  encounterSteps: [
    {
      title: 'Slow Down',
      description:
        'When you see coots, ease off the throttle or stop paddling and let them carry on.',
    },
    {
      title: 'Watch Their Behaviour',
      description:
        'If coots start calling, rear up or swim away from you, you are too close — back off.',
    },
    {
      title: 'Keep Families Together',
      description:
        'Never come between adults and chicks. Steer well around them.',
    },
    {
      title: 'Report Problems',
      description:
        'Report injured or tangled birds to a local wildlife rehabilitation centre.',
    },
  ],

  gallery: [
    '/wildlife/American Coot/coot-gallery-1.jpg',
    '/wildlife/American Coot/coot-gallery-2.jpg',
    '/wildlife/American Coot/coot-gallery-3.jpg',
  ],
};

export default AMERICAN_COOT;
