import './SunRays.css';

// Солнечные лучи: из самого верхнего правого угла кадра веером по диагонали
// вниз-влево (примерно под 45°) идут мягкие полосы света.
// Каждый слой — один conic-градиент из нескольких «горбов» (гауссов профиль
// по углу), поэтому края у лучей плавные, без чётких границ. Два слоя с
// разными углами и скоростями медленно качаются навстречу друг другу — лучи
// расходятся и сходятся, как в воздухе с лёгкой дымкой.
//
// Угол в conic-gradient считается по часовой стрелке от направления «вверх»:
// 270° — строго влево, 180° — строго вниз, 225° — по диагонали вниз-влево.
const PAD = 25; // слой больше шапки на 25% с каждой стороны — запас при покачивании
const HERO_X = 99.5; // источник света в % шапки: правый верхний угол
const HERO_Y = -2;
const SRC_X = ((HERO_X + PAD) / (100 + PAD * 2)) * 100; // то же в % слоя
const SRC_Y = ((HERO_Y + PAD) / (100 + PAD * 2)) * 100;

// c — направление луча, s — ширина (сигма, градусы), a — яркость.
const LOBES_A = [
  { c: 251, s: 1.5, a: 0.45 },
  { c: 245.5, s: 2.0, a: 0.55 },
  { c: 240, s: 1.6, a: 0.5 },
  { c: 234.5, s: 2.3, a: 0.6 },
  { c: 229, s: 1.7, a: 0.55 },
  { c: 223.5, s: 2.2, a: 0.52 },
  { c: 218, s: 1.6, a: 0.5 },
  { c: 212.5, s: 2.0, a: 0.5 },
  { c: 207.5, s: 1.7, a: 0.45 },
];
const LOBES_B = [
  { c: 248, s: 3.0, a: 0.3 },
  { c: 241.5, s: 3.4, a: 0.34 },
  { c: 235, s: 2.8, a: 0.34 },
  { c: 228.5, s: 3.6, a: 0.38 },
  { c: 222, s: 3.0, a: 0.34 },
  { c: 215.5, s: 3.4, a: 0.32 },
  { c: 209, s: 3.0, a: 0.3 },
];

// Ширину полос и яркость пучка подкручивать здесь: чем больше WIDEN, тем шире
// каждая полоса и тем меньше тёмных промежутков между ними; AMP уравновешивает
// яркость, чтобы более широкие полосы не стали светлее.
const WIDEN = 1.1;
const AMP = 1;

// Плавное затухание на краях веера: лучи не обрываются резкой границей, а
// постепенно гаснут — снизу (к отвесной линии вниз) и сверху (к горизонту).
const smooth = (x) => { const t = Math.min(Math.max(x, 0), 1); return t * t * (3 - 2 * t); };
const edgeFade = (ang) => smooth((ang - 200) / 32) * smooth((266 - ang) / 22);

function conic(lobes, layerAmp = 1) {
  const stops = [];
  for (let ang = 184; ang <= 270; ang += 0.75) {
    let alpha = 0;
    for (const l of lobes) {
      const d = (ang - l.c) / (l.s * WIDEN);
      alpha += l.a * AMP * layerAmp * Math.exp((-d * d) / 2);
    }
    alpha *= edgeFade(ang);
    stops.push(`rgba(255,212,148,${Math.min(alpha, 0.85).toFixed(3)}) ${ang}deg`);
  }
  return `conic-gradient(from 0deg at ${SRC_X}% ${SRC_Y}%, rgba(255,212,148,0) 0deg, ${stops.join(',')}, rgba(255,212,148,0) 360deg)`;
}

const BEAMS_A = conic(LOBES_A);
const BEAMS_B = conic(LOBES_B, 0.5); // широкий слой — только лёгкая подсветка между лучами

export default function SunRays() {
  const origin = `${SRC_X}% ${SRC_Y}%`;
  return (
    <div className="sun-rays" aria-hidden="true" style={{ '--pad': `-${PAD}%`, '--origin': origin, '--src-x': `${SRC_X}%`, '--src-y': `${SRC_Y}%`, '--hero-x': `${HERO_X}%`, '--hero-y': `${HERO_Y}%` }}>
      <div className="sun-rays__glow" />
      <div className="sun-rays__beams sun-rays__beams--b" style={{ backgroundImage: BEAMS_B }} />
      <div className="sun-rays__beams sun-rays__beams--a" style={{ backgroundImage: BEAMS_A }} />
    </div>
  );
}
