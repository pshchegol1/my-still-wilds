import { useEffect, useRef, useState } from 'react';
import './PawTrail.css';

// Следы медвежьих лап: медведь идёт вниз по странице вместе с прокруткой.
// Следы лежат в «мире» страницы с лёгким параллаксом по извилистой тропе во всю
// ширину экрана; каждый отпечатывается (вспыхивает и чуть «вдавливается»), когда
// доходит до линии у нижнего края экрана, и тает, уходя вверх. Левая и правая
// лапы чередуются (чётный — левая), курс следов повторяет изгиб тропы.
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

export default function PawTrail({ rgb = '224, 138, 74', prints, peak = PEAK }) {
  const pawRefs = useRef([]);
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
        if (screenY < -140 || screenY > vh + 140) {
          el.style.visibility = 'hidden';
          continue;
        }
        const centerX = vw / 2 + Math.sin(i * SWAY) * amp;
        const foot = i % 2 === 0 ? -1 : 1;
        // курс по изгибу тропы: dx/dy между соседними следами
        const dx = Math.cos(i * SWAY) * amp * SWAY;
        const heading = (Math.atan2(dx, -STEP) * 180) / Math.PI;
        const x = centerX + foot * 46 * scale;
        // 0 -> 1 по мере того, как след проходит линию отпечатка
        const stamp = Math.min(1, Math.max(0, (vh * STAMP_LINE - screenY) / 110 + 1));
        // тает при подъёме к верху экрана
        const fade = Math.min(1, Math.max(0, (screenY + 100) / (vh * 0.32)));
        const press = (1.28 - 0.28 * stamp) * scale; // «вдавливается»: от крупного к обычному
        el.style.visibility = 'visible';
        el.style.opacity = (stamp * fade * peak).toFixed(3);
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${screenY.toFixed(1)}px, 0) translate(-50%, -50%) rotate(${heading.toFixed(1)}deg) scale(${press.toFixed(3)})`;
      }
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
