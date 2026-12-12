import { useState } from 'react';
import BaseSectionTag from './SectionTag';
import { ROUTE_STYLES, accentOf } from './routeStyles';
import { AlertTriangle, Check, Feather, Info, Lock, MapPin } from 'lucide-react';

// Секции маршрута, общие для /route/:slug и /road-trips. Живут в одном
// месте, чтобы вёрстка не разъехалась между страницами: на странице
// маршрута они идут подряд, на Road Trips — перерисовываются при смене
// выбора в форме.


// Пилюля секции маршрута — общий SectionTag в синем цвете маршрутов
export function SectionTag(props) {
  return <BaseSectionTag color="var(--sw-blue)" {...props} />;
}

// ---------------------------------------------------------------------
// Предупреждения и выживание
// ---------------------------------------------------------------------
export function RouteWarnings({ route }) {
  return (
    <section className="space-y-7">
      <SectionTag icon={AlertTriangle}>Honest Warnings</SectionTag>
      <h2 className="text-[28px] tracking-wide md:text-[34px]">
        What <span style={{ color: ROUTE_STYLES.danger.text }}>Nobody Tells You</span>
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {route.seasonalNotes.map((note) => (
          <div key={note.title} className="glass glass--sm rounded-2xl p-5">
            <p className="text-2xl">{note.icon}</p>
            <p className="type-stat mt-3 text-sm text-white">{note.title}</p>
            <p className="mt-2 text-xs leading-relaxed text-gray-500">{note.text}</p>
          </div>
        ))}
      </div>

      <div className="flex items-start gap-3 rounded-2xl border border-sw-ember-light/30 bg-sw-ember-light/[0.06] p-5 text-sm leading-relaxed text-[#f0b98a]">
        <AlertTriangle className="h-5 w-5 shrink-0" />
        <div>
          <p className="type-stat text-sm text-[#f0b98a]">{route.wildlifeSafety.title}</p>
          <p className="mt-2 text-xs leading-relaxed text-[#f0b98a]/90">{route.wildlifeSafety.text}</p>
          {route.wildlifeSafety.rules?.length > 0 && (
            <ul className="mt-3 space-y-1.5">
              {route.wildlifeSafety.rules.map((rule) => (
                <li key={rule} className="flex items-start gap-2 text-xs text-[#f0b98a]/90">
                  <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-[#f0b98a]" />
                  {rule}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------
// Культурный и исторический контекст
// ---------------------------------------------------------------------
export function RouteCulture({ route }) {
  return (
    <section className="space-y-7">
      <SectionTag icon={Feather}>{route.culture.tag}</SectionTag>
      <h2 className="text-[28px] tracking-wide md:text-[34px]">
        Whose <span style={{ color: ROUTE_STYLES.terracotta.text }}>Land You're Driving On</span>
      </h2>

      <div className="glass glass--sm rounded-2xl p-6 md:p-7" style={{ '--glass-tint': '217, 122, 82' }}>
        <p className="type-stat text-base" style={{ color: ROUTE_STYLES.terracotta.text }}>{route.culture.title}</p>
        <p className="mt-3 text-sm leading-relaxed text-gray-400">{route.culture.text}</p>

        {route.culture.nations?.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {route.culture.nations.map((nation) => (
              <span
                key={nation}
                className="type-tag rounded-full border px-3 py-1.5 text-[12px] tracking-[0.06em]"
                style={{ color: ROUTE_STYLES.terracotta.text, borderColor: ROUTE_STYLES.terracotta.border, background: ROUTE_STYLES.terracotta.bg }}
              >
                {nation}
              </span>
            ))}
          </div>
        )}
      </div>

      {route.culture.authenticStop && (
        <div className="glass glass--sm flex flex-col gap-5 rounded-2xl p-6 sm:flex-row sm:items-center">
          <p className="shrink-0 text-5xl">🪶</p>
          <div>
            <p className="type-tag text-[12px] tracking-[0.14em] text-gray-500">Stop for an Authentic Experience</p>
            <p className="type-stat mt-1.5 text-sm text-white">{route.culture.authenticStop.name}</p>
            <p className="mt-2 text-xs leading-relaxed text-gray-400">{route.culture.authenticStop.text}</p>
          </div>
        </div>
      )}

      {route.culture.note && (
        <p className="flex items-start gap-2 text-xs leading-relaxed text-gray-500">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          {route.culture.note}
        </p>
      )}
    </section>
  );
}

// ---------------------------------------------------------------------
// Остановки по пути
// ---------------------------------------------------------------------
// Остановки: первая открыта всем, остальные размыты за формой email.
// Разблокировка запоминается в браузере (localStorage) и действует на все
// маршруты сразу. Это «email-стена», а не защита: текст лежит в коде страницы,
// пока нет сервера — для платного доступа контент должен приходить с него.
// Адрес сохраняется только в этом браузере (демо-режим, как у форм сайта).
// Email-стена временно выключена (по просьбе): все остановки открыты всем.
// Чтобы вернуть — поставить true; остальной код формы и localStorage не тронут.
const STOPS_GATE_ENABLED = false;
const UNLOCK_KEY = 'stillwilds:stops-unlocked';
const EMAIL_KEY = 'stillwilds:stops-emails';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Сколько закрытых остановок показываем размытыми — остальные не рисуем,
// чтобы длинный маршрут не давал экран пустого блюра.
const BLURRED_PREVIEW = 2;

function readUnlocked() {
  try {
    return window.localStorage.getItem(UNLOCK_KEY) === '1';
  } catch {
    return false;
  }
}

function StopRow({ stop, idx, total, accent }) {
  return (
    <div className="flex gap-3 sm:gap-4">
      {/* Линия маршрута: узел-километр + сегмент до следующей остановки */}
      <div className="relative flex w-7 shrink-0 flex-col items-center sm:w-9">
        <span
          className="z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 bg-sw-bg text-[12px] font-bold"
          style={{ borderColor: accent.text, color: accent.text }}
        >
          {idx + 1}
        </span>
        {idx < total - 1 && (
          <span
            className="mt-1 w-[2px] flex-1 rounded-full"
            style={{ background: `linear-gradient(to bottom, ${accent.text}66, ${accent.text}1a)` }}
          />
        )}
      </div>

      <div className="glass glass--sm flex-1 rounded-2xl p-5">
        <div>
          <div className="flex items-center gap-2">
            <span
              className="type-tag rounded-full border px-2.5 py-0.5 text-[12px] tracking-[0.1em]"
              style={{ color: accent.text, borderColor: accent.border, background: accent.bg }}
            >
              {idx === 0 ? 'Start' : `${stop.km} km`}
            </span>
          </div>
          <p className="type-stat mt-2 text-sm text-white">{stop.name}</p>
          <p className="mt-1.5 text-xs leading-relaxed text-gray-500">{stop.text}</p>
        </div>
      </div>
    </div>
  );
}

function UnlockStops({ count, accent, onUnlock }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const value = email.trim();
    if (!EMAIL_RE.test(value)) {
      setError('Please enter a valid email.');
      return;
    }
    try {
      const list = JSON.parse(window.localStorage.getItem(EMAIL_KEY) ?? '[]');
      window.localStorage.setItem(EMAIL_KEY, JSON.stringify([...list, { email: value, at: new Date().toISOString() }]));
      window.localStorage.setItem(UNLOCK_KEY, '1');
    } catch {
      setError('Could not save in this browser. Please try again.');
      return;
    }
    onUnlock();
  };

  return (
    <form
      onSubmit={submit}
      noValidate
      className="glass glass--sm mx-auto w-full max-w-md space-y-3 rounded-2xl p-6 text-center"
      style={{ '--glass-tint': '72, 140, 220' }}
    >
      <span
        className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border"
        style={{ color: accent.text, borderColor: accent.border, background: accent.bg }}
      >
        <Lock className="h-4 w-4" />
      </span>
      <p className="type-stat text-lg text-white">Unlock all stops</p>
      <p className="text-xs leading-relaxed text-gray-400">
        {count} more {count === 1 ? 'stop' : 'stops'} on this drive. Enter your email to see them — it is free, and it
        unlocks every route.
      </p>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        aria-label="Email to unlock all stops"
        className="w-full rounded-lg border border-white/15 bg-white/[0.04] px-3 py-2.5 text-sm text-white placeholder:text-gray-500 focus:border-white/40 focus:outline-none"
      />
      {error && <p className="text-xs text-sw-gold">{error}</p>}
      <button
        type="submit"
        className="type-button w-full rounded-full px-5 py-2.5 text-white transition-transform hover:-translate-y-0.5"
        style={{ background: '#3a71b3' }}
      >
        Show Me The Stops
      </button>
      <p className="text-[12px] text-gray-600">Demo mode — saved only in this browser.</p>
    </form>
  );
}

export function RouteStops({ route }) {
  const accent = accentOf(route);
  const [unlocked, setUnlocked] = useState(readUnlocked);
  const total = route.stops.length;
  // Одна остановка (или ни одной) — закрывать нечего
  const locked = STOPS_GATE_ENABLED && !unlocked && total > 1;
  const open = locked ? route.stops.slice(0, 1) : route.stops;
  const hidden = locked ? route.stops.slice(1, 1 + BLURRED_PREVIEW) : [];

  return (
    <section className="space-y-7">
      <SectionTag icon={MapPin}>Along the Way</SectionTag>
      <h2 className="text-[28px] tracking-wide md:text-[34px]">
        Stops <span style={{ color: accent.text }}>Worth the Brakes</span>
      </h2>

      <div className="space-y-3">
        {open.map((stop, idx) => (
          <StopRow key={stop.name} stop={stop} idx={idx} total={total} accent={accent} />
        ))}

        {locked && (
          <div className="relative">
            {/* inert + aria-hidden: размытое нельзя ни выделить, ни дойти до него Tab-ом */}
            <div className="pointer-events-none select-none space-y-3 blur-[6px]" aria-hidden="true" inert>
              {hidden.map((stop, i) => (
                <StopRow key={stop.name} stop={stop} idx={i + 1} total={total} accent={accent} />
              ))}
            </div>
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-transparent via-sw-bg/40 to-sw-bg/80 p-2">
              <UnlockStops count={total - 1} accent={accent} onUnlock={() => setUnlocked(true)} />
            </div>
          </div>
        )}
      </div>
      {STOPS_GATE_ENABLED && unlocked && total > 1 && (
        <p className="flex items-center gap-2 text-xs text-gray-500">
          <Check className="h-3.5 w-3.5" /> All stops unlocked on this browser.
        </p>
      )}
    </section>
  );
}
