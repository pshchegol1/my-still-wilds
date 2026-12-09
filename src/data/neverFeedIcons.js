// Тонкие линейные иконки (в стиле сайта) для блока «Never Feed» на страницах
// животных. В данных у пунктов лежат эмодзи или PNG вида /icons/wildlife/🥩.png:
// по самому эмодзи подбираем SVG из public/icons/attractions, а если подходящей
// нет — страница показывает прежнюю иконку. Явный item.iconSrc важнее.
const DIR = '/icons/attractions/';

const BY_EMOJI = {
  '🗑': 'ph_trash-thin.svg',
  '🍞': 'ph_bread-thin.svg',
  '🍬': 'candy-thin.svg',
  '🍫': 'candy-thin.svg',
  '🍎': 'ph_cherries-thin.svg',
  '🐟': 'ph_fish-thin.svg',
  '🥩': 'drumstick-thin.svg',
  '🍖': 'drumstick-thin.svg',
  '🥕': 'ph_carrot-thin.svg',
  '🥛': 'ph_cheese-thin.svg',
  '🧀': 'ph_cheese-thin.svg',
  '🐾': 'ph_paw-print-thin.svg',
  '🦌': 'ph_paw-print-thin.svg',
  '🎣': 'hook-thin.svg',
  '🪢': 'hook-thin.svg',
  '🪝': 'hook-thin.svg',
  '🧂': 'ph_cube-thin.svg',
  '🛍': 'ph_shopping-bag-thin.svg',
  '🌽': 'ph_grains-thin.svg',
  '🌾': 'ph_grains-thin.svg',
  '🥨': 'ph_cookie-thin.svg',
  '🍟': 'ph_cookie-thin.svg',
  '🍿': 'ph_popcorn-thin.svg',
  '🌻': 'ph_flower-thin.svg',
  '🥜': 'ph_acorn-thin.svg',
  '🥚': 'ph_egg-thin.svg',
  '🌱': 'ph_plant-thin.svg',
  '🌿': 'ph_leaf-thin.svg',
  '🌲': 'ph_tree-evergreen-thin.svg',
  '🦴': 'ph_bone-thin.svg',
  '🦠': 'ph_bug-thin.svg',
  '🐇': 'ph_rabbit-thin.svg',
  '🐁': 'ph_mouse-thin.svg',
  '🐦': 'ph_bird-thin.svg',
  '🥤': 'ph_pint-glass-thin.svg',
  '🎯': 'ph_target-thin.svg',
  '🎒': 'ph_backpack-thin.svg',
};

// icon — эмодзи или путь к PNG с эмодзи в имени файла; возвращает путь к SVG или null
export function neverFeedIconSrc(icon) {
  if (!icon) return null;
  const base = icon.startsWith('/') ? icon.split('/').pop().replace(/\.[a-z]+$/i, '') : icon;
  const key = base.replace(/\uFE0F/g, '');
  return BY_EMOJI[key] ? DIR + BY_EMOJI[key] : null;
}
