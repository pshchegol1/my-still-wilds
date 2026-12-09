// Цвет свечения карточки животного = цвет его иконки (а не только уровень
// опасности). У иконок без файла (лапа / lucide-глиф) цвет берётся по
// уровню: safe — зелёный, caution — золотой, danger — оранжевый.
import { GLYPH_FILES } from '../data/wildlifeGlyphFiles';

const EMBER = '242, 132, 66';
const GOLD = '224, 184, 74';
const FOREST = '56, 161, 105';

const ORANGE_ICONS = new Set(['grizzly', 'cougar', 'coyote', 'massasauga', 'rattlesnake', 'polar-bear']);
const GOLD_ICONS = new Set(['wolf', 'orca', 'mule-deer', 'whooping-crane', 'elk', 'bison', 'bison-manitoba', 'moose', 'wolverine', 'horse']);
const BY_LEVEL = { safe: FOREST, caution: GOLD, danger: EMBER };

export function wildlifeTint(iconKey, level) {
  if (iconKey && GLYPH_FILES[iconKey]) {
    if (ORANGE_ICONS.has(iconKey)) return EMBER;
    if (GOLD_ICONS.has(iconKey)) return GOLD;
    return FOREST;
  }
  return BY_LEVEL[level] ?? FOREST;
}
