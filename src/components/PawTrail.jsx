import { useEffect, useRef, useState } from 'react';
import './PawTrail.css';

// Следы медвежьих лап: медведь идёт вниз по странице вместе с прокруткой.
// Следы лежат в «мире» страницы с лёгким параллаксом по извилистой тропе во всю
// ширину экрана; каждый отпечатывается, когда доходит до линии у нижнего края
// экрана, и тает, уходя вверх. Левая и правая лапы чередуются (чётный — левая),
// курс следов повторяет изгиб тропы.
//
// Появление — по времени, а не по расстоянию прокрутки: след плавно проявляется
// (≈0.6 с: из прозрачного и чуть крупного в обычный), а если за один рывок
// прокрутки «дошло» сразу несколько следов, они проявляются ПО ОЧЕРЕДИ, по одному
// (очередь с коротким шагом). Прокрутка вверх — след так же плавно гаснет.
//
// Рисунок лап — public/icons/wildlife/paw-print-left|right.png (рисунок
// пользователя), цвет задаётся маской из rgb. Слой лежит ПОД содержимым
// (z-index: -1 внутри изолированной страницы — isolate у корня AnimalPage).
//
// rgb — цвет следа строкой "r, g, b".
// prints — свои рисунки следа { left, right } (пути к PNG-маскам); без них —
// медвежьи лапы.
// peak — максимальная непрозрачность следа (по умолчанию PEAK).
const STEP = 170; // расстояние между следами по вертикали, px
const PARALLAX = 0.55; // след едет медленнее страницы
const STAMP_LINE = 0.86; // доля высоты экрана, где след «отпечатывается»
const PEAK = 0.36; // максимальная непрозрачность
const SWAY = 0.27; // «извилистость» тропы
const REVEAL_GAP = 170; // пауза между проявлением следов в очереди, мс
const REVEAL_GAP_FAST = 70; // то же, если в очереди много следов (быстрая прокрутка)
const FAST_QUEUE = 5; // сколько следов в очереди считается «быстрой прокруткой»

export default function PawTrail({ rgb = '224, 138, 74', prints, peak = PEAK }) {
  const pawRefs = useRef([]);
  const onRef = useRef([]); // какие следы уже проявлены
  const [count, setCount] = useState(0);
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  // сколько следов нужно на всю высоту страницы
  useEffect(() => {
    if (reduce) return undefined;
    const measure = () => {
      const doc = document.documentElement.scrollHeight;
      setCount(Math.ceil((doc * PARALLAX + window.innerHeight) / STEP) + 2);
    };
    measure();
    window.addEventListener('resize', measure);
    // высота страницы меняется, когда догружаются картинки/секции
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    ro?.observe(document.body);
    return () => {
      window.removeEventListener('resize', measure);
      ro?.disconnect();
    };
  }, [reduce]);

  useEffect(() => {
    if (reduce || !count) return undefined;
    let raf = null;
    let first = true; // первый кадр: следы, которые уже «пройдены», показываем сразу
    const queue = [];
    let pumpTimer = null;
    const setOn = (i, on, instant = false) => {
      const el = pawRefs.current[i];
      const shape = el?.firstElementChild;
      if (!shape) return;
      onRef.current[i] = on;
      if (instant) {
        shape.style.transition = 'none';
        shape.classList.toggle('is-on', on);
        void shape.offsetWidth; // применить без анимации
        shape.style.transition = '';
      } else {
        shape.classList.toggle('is-on', on);
      }
    };
    // по одному следу из очереди с короткой паузой
    const pump = () => {
      pumpTimer = null;
      const i = queue.shift();
      if (i !== undefined) setOn(i, true);
      if (queue.length) pumpTimer = setTimeout(pump, queue.length > FAST_QUEUE ? REVEAL_GAP_FAST : REVEAL_GAP);
    };
    const frame = () => {
      raf = null;
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const scale = vw < 768 ? 0.78 : 1;
      const amp = vw * 0.36;
      const sy = window.scrollY * PARALLAX;
      for (let i = 0; i < count; i += 1) {
        const el = pawRefs.current[i];
        if (!el) continue;
        const screenY = vh * 0.95 + i * STEP - sy;
        // след «дошёл» до линии отпечатка (и всё, что выше, — тоже пройдено)
        const reached = screenY <= vh * STAMP_LINE;
        const inView = screenY >= -140 && screenY <= vh + 140;
        const queued = queue.indexOf(i);
        if (reached && !onRef.current[i]) {
          if (first || !inView) {
            // не на экране или это загрузка страницы — без анимации
            if (queued !== -1) queue.splice(queued, 1);
            setOn(i, true, true);
          } else if (queued === -1) {
            queue.push(i);
          }
        } else if (!reached) {
          if (queued !== -1) queue.splice(queued, 1);
          if (onRef.current[i]) setOn(i, false);
        }
        if (!inView) {
          el.style.visibility = 'hidden';
          continue;
        }
        const centerX = vw / 2 + Math.sin(i * SWAY) * amp;
        const foot = i % 2 === 0 ? -1 : 1;
        // курс по изгибу тропы: dx/dy между соседними следами
        const dx = Math.cos(i * SWAY) * amp * SWAY;
        const heading = (Math.atan2(dx, -STEP) * 180) / Math.PI;
        const x = centerX + foot * 46 * scale;
        // тает при подъёме к верху экрана
        const fade = Math.min(1, Math.max(0, (screenY + 100) / (vh * 0.32)));
        el.style.visibility = 'visible';
        // проявление (opacity и «вдавливание») — на вложенной .paw-trail__shape
        el.style.opacity = (fade * peak).toFixed(3);
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${screenY.toFixed(1)}px, 0) translate(-50%, -50%) rotate(${heading.toFixed(1)}deg) scale(${scale})`;
      }
      if (!pumpTimer && queue.length) pumpTimer = setTimeout(pump, 0);
      first = false;
    };
    const onScroll = () => {
      if (raf === null) raf = requestAnimationFrame(frame);
    };
    frame();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf !== null) cancelAnimationFrame(raf);
      if (pumpTimer) clearTimeout(pumpTimer);
    };
  }, [count, reduce, peak]);

  if (reduce) return null;

  return (
    <div className="paw-trail" style={{
        '--paw-rgb': rgb,
        ...(prints ? { '--paw-left': `url('${prints.left}')`, '--paw-right': `url('${prints.right}')` } : null),
      }} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          ref={(el) => { pawRefs.current[i] = el; }}
          className="paw-trail__print"
        >
          <span className={`paw-trail__shape paw-trail__shape--${i % 2 === 0 ? 'left' : 'right'}`} />
        </span>
      ))}
    </div>
  );
}
