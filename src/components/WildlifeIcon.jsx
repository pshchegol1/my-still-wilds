import { PawPrint } from 'lucide-react';

// Глифы животных в стиле lucide: viewBox 24x24, только обводка.
// Ключ приходит из данных провинции (wildlife.items[].icon).
const GLYPHS = {
  wolf: (
    <>
      <path d="M3 3.2 6.6 8.2c-1.6 2.3-2.2 4.8-1.4 6.8L9 19.2 12 21l3-1.8 3.8-4.2c.8-2 .2-4.5-1.4-6.8L21 3.2l-4.4 2.4a13.6 13.6 0 0 0-9.2 0Z" />
      <path d="M12 16.4 10.9 15h2.2Z" />
      <path d="M9.2 11.5h.01M14.8 11.5h.01" />
    </>
  ),
  grizzly: (
    <>
      <circle cx="6.5" cy="6.6" r="2.8" />
      <circle cx="17.5" cy="6.6" r="2.8" />
      <path d="M12 20.8c-4.1 0-7-2.9-7-6.7s2.9-7.3 7-7.3 7 3.5 7 7.3-2.9 6.7-7 6.7Z" />
      <path d="M9.5 15.8c0-1.3 1.1-2.3 2.5-2.3s2.5 1 2.5 2.3-1.1 2.5-2.5 2.5-2.5-1.2-2.5-2.5Z" />
      <path d="M9.3 11.4h.01M14.7 11.4h.01M12 15.4h.01" />
    </>
  ),
  cougar: (
    <>
      <path d="M4.2 4.6 7.4 8.5C5.6 10.3 4.8 12.5 5.4 14.7 6.4 18.1 8.9 20.6 12 20.6s5.6-2.5 6.6-5.9c.6-2.2-.2-4.4-2-6.2l3.2-3.9-4.2 1.7a12 12 0 0 0-7.2 0Z" />
      <path d="M12 15.8 10.9 14.6h2.2Z" />
      <path d="M9 11.6h.01M15 11.6h.01" />
      <path d="M7.9 17.3h2.8M16.1 17.3h-2.8" />
    </>
  ),
  elk: (
    <>
      <path d="M9 8.6 7.2 5 4.2 4.4M7.2 5l-.6-2.6M9 8.6l.6-4.8" />
      <path d="M15 8.6 16.8 5l3-.6M16.8 5l.6-2.6M15 8.6l-.6-4.8" />
      <path d="M8.8 8.4c0-1.2 1.4-2 3.2-2s3.2.8 3.2 2c0 2.4-.5 4-1 5.4L13.4 18c-.2 1.2-.8 2-1.4 2s-1.2-.8-1.4-2l-.8-4.2c-.5-1.4-1-3-1-5.4Z" />
      <path d="M10.1 10.6h.01M13.9 10.6h.01M12 17.6h.01" />
    </>
  ),
  bison: (
    <>
      <path d="M6.6 8.4C4.4 7.8 3 5.8 3.4 3.8c1.6.2 3 1.2 3.8 2.6M17.4 8.4c2.2-.6 3.6-2.6 3.2-4.6-1.6.2-3 1.2-3.8 2.6" />
      <path d="M6.4 8.2C6.4 6 8.8 4.6 12 4.6s5.6 1.4 5.6 3.6c0 1.6-.4 3-1.2 4.2L15.4 17c-.6 1.8-1.9 3-3.4 3s-2.8-1.2-3.4-3l-1-4.6c-.8-1.2-1.2-2.6-1.2-4.2Z" />
      <path d="M9 7.6h6" />
      <path d="M9.4 10.6h.01M14.6 10.6h.01M11 16.2h.01M13 16.2h.01" />
    </>
  ),
  eagle: (
    <>
      <path d="M2.5 10.6c3-2.2 5.6-1.8 7.3-.2M21.5 10.6c-3-2.2-5.6-1.8-7.3-.2" />
      <path d="M12 3.4c2.3 0 4 1.7 4 3.9 0 1.4-.7 2.6-1.8 3.3v1.6h-4.4v-1.6C8.7 9.9 8 8.7 8 7.3c0-2.2 1.7-3.9 4-3.9Z" />
      <path d="m16 6.6 3 1.4-3 1.2" />
      <path d="m9.9 12.2 2.1 8.4 2.1-8.4" />
      <path d="M13.7 6.5h.01" />
    </>
  ),
  orca: (
    <>
      <path d="M2.6 14.6C5.2 10.8 9 8.8 13.2 8.8c3 0 5.8 1 8.2 2.9-2.2 3.6-6.2 5.9-10.6 5.9-3.2 0-6.2-1-8.2-3Z" />
      <path d="M12.2 8.9C12 6.4 13 4.2 15 3c-.4 2.2-.2 4.2.6 5.9" />
      <path d="M2.6 14.6 1 12.4M2.6 14.6 1 17" />
      <path d="M6.8 13.1h2.4" />
    </>
  ),
};

// Готовые иконки-картинки из public/icons/wildlife/.
// Цвет у них свой, поэтому style с цветом на них не влияет.
const GLYPH_FILES = {
  orca: '/icons/wildlife/orca.svg',
  eagle: '/icons/wildlife/eagle.png',
  wolf: '/icons/wildlife/wolf.png',
  grizzly: '/icons/wildlife/grizzly.png',
  cougar: '/icons/wildlife/cougar.svg',
  elk: '/icons/wildlife/elk.svg',
  bison: '/icons/wildlife/bison.svg',
  'river-otter': '/icons/wildlife/river-otter.svg',
  'white-tail-deer': '/icons/wildlife/white-tail-deer.svg',
  'beluga-whale': '/icons/wildlife/beluga-whale.svg',
  'pilot-whale': '/icons/wildlife/pilot-whale.svg',
  caribou: '/icons/wildlife/caribou.svg',
  'snowy-owl': '/icons/wildlife/snowy-owl.svg',
  'atlantic-salmon': '/icons/wildlife/atlantic-salmon.svg',
  'bison-manitoba': '/icons/wildlife/bison-manitoba.svg',
  'harbour-seal': '/icons/wildlife/harbour-seal.svg',
  lobster: '/icons/wildlife/lobster.svg',
  moose: '/icons/wildlife/moose.svg',
  osprey: '/icons/wildlife/osprey.svg',
  'mountain-goat': '/icons/wildlife/mountain-goat.svg',
  'bighorn-sheep': '/icons/wildlife/bighorn-sheep.svg',
  'tufted-puffin': '/icons/wildlife/tufted-puffin.png',
  dolphin: '/icons/wildlife/dolphin.png',
  'sea-lion': '/icons/wildlife/sea-lion.png',
  whale: '/icons/wildlife/whale.png',
  crab: '/icons/wildlife/crab.png',
  octopus: '/icons/wildlife/octopus.png',
};

export default function WildlifeIcon({ name, className = '', style }) {
  const file = GLYPH_FILES[name];
  if (file) {
    // Размер задаем по высоте, а не по квадрату: широкие иконки (орел)
    // иначе вписываются в 64px по ширине и выглядят вдвое мельче остальных.
    return (
      <img loading="lazy"
        src={file}
        alt=""
        className={`h-20 w-auto max-w-full object-contain ${className}`}
      />
    );
  }

  const glyph = GLYPHS[name];

  // Неизвестный вид — показываем след лапы из lucide
  if (!glyph) return <PawPrint className={`h-10 w-10 ${className}`} style={style} />;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-10 w-10 ${className}`}
      style={style}
      aria-hidden="true"
    >
      {glyph}
    </svg>
  );
}
