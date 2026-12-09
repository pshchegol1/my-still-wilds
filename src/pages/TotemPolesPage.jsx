import { useRef } from 'react';
import { BookOpen, ExternalLink, Flame, Hand, MapPin, ShieldAlert, Users } from 'lucide-react';
import SiteNav from '../components/SiteNav';
import SiteFooter from '../components/SiteFooter';
import SectionTag from '../components/SectionTag';
import { navigate } from '../router';
import { useMagicReveal } from '../hooks/useMagicReveal';
import {
  TOTEM_HERO,
  TOTEM_INTRO,
  TOTEM_PURPOSES,
  TOTEM_NATIONS,
  TOTEM_NATIONS_ALSO,
  TOTEM_NATIONS_NOTE,
  TOTEM_TYPES,
  TOTEM_WOOD,
  TOTEM_TIMELINE,
  TOTEM_PLACES,
  TOTEM_SHOPPING,
  TOTEM_SOURCES,
} from '../data/totemPoles';
import './TotemPolesPage.css';

const POLE_ICON = '/icons/attractions/totem-pole-thin.svg';
const SAND = '#d8c6a0';
const MINT = '#6ee7a1';
const GOLD = '#e0b84a';

const PURPOSE_ICONS = { lineage: Users, story: BookOpen, memory: Flame, welcome: Hand };

function ExtLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-sm text-sw-mint transition-colors hover:text-white"
    >
      {children}
      <ExternalLink className="h-3.5 w-3.5" />
    </a>
  );
}

function PoleBadge({ className = 'h-6 w-6', color = MINT }) {
  return (
    <span
      className={`icon-mask shrink-0 ${className}`}
      style={{ '--icon-src': `url('${POLE_ICON}')`, color }}
      aria-hidden="true"
    />
  );
}

export default function TotemPolesPage() {
  const rootRef = useRef(null);
  useMagicReveal(rootRef);

  return (
    <div ref={rootRef} className="totem-page min-h-screen bg-sw-bg text-sw-text">
      <SiteNav backLabel="Back to Home" onBack={() => navigate('/')} />

      {/* HERO */}
      <section className="tp-hero relative w-full overflow-hidden">
        <div className="tp-hero__pole" aria-hidden="true" />
        <div className="relative z-10 mx-auto flex max-w-[1180px] flex-col gap-10 px-6 pb-12 pt-[122px] md:flex-row md:items-center md:justify-between md:pb-36 md:pt-[138px]">
          <div className="max-w-lg space-y-4">
            <SectionTag iconSrc={POLE_ICON} color={SAND}>{TOTEM_HERO.tag}</SectionTag>
            <h1 className="text-[44px] leading-[1.02] tracking-wide text-white md:text-[60px]">{TOTEM_HERO.title}</h1>
            <p className="type-tag text-[12px] tracking-[0.14em]" style={{ color: SAND }}>{TOTEM_HERO.subtitle}</p>
            <p className="text-sm leading-relaxed text-gray-300">{TOTEM_HERO.description}</p>
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <a
                href="#where"
                className="type-button inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sw-bg transition-all hover:-translate-y-0.5"
                style={{ background: SAND }}
              >
                Where To See Them
              </a>
              <a
                href="#buying"
                className="type-button inline-flex items-center gap-2 rounded-full border border-white/25 bg-sw-bg/50 px-5 py-2.5 text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-white/50"
              >
                Buying Guide
              </a>
            </div>
          </div>

          <div className="glass glass--sm glass--sand w-full shrink-0 rounded-2xl p-4 md:w-72">
            <p className="type-display mb-2 text-sm text-white">At A Glance</p>
            <ul>
              {TOTEM_HERO.glance.map((row, idx) => (
                <li key={row.label} className={`py-2 ${idx > 0 ? 'border-t border-white/10' : ''}`}>
                  <p className="text-[12px] uppercase tracking-[0.1em] text-gray-400">{row.label}</p>
                  <p className="type-stat text-sm" style={{ color: SAND }}>{row.value}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-[1180px] space-y-16 px-6 py-14">
        {/* INTRO */}
        <section className="space-y-7">
          <SectionTag iconSrc={POLE_ICON} color={MINT}>Before You Start</SectionTag>
          <h2 className="text-[30px] tracking-wide md:text-[38px]">{TOTEM_INTRO.title}</h2>
          <p className="max-w-3xl text-sm leading-relaxed text-gray-300 md:text-base">{TOTEM_INTRO.text}</p>
          <div className="glass glass--sm glass--sand flex items-start gap-4 rounded-2xl p-5">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" style={{ color: GOLD }} />
            <div>
              <p className="type-display text-base" style={{ color: GOLD }}>{TOTEM_INTRO.noteTitle}</p>
              <p className="mt-1 text-sm leading-relaxed text-gray-300">{TOTEM_INTRO.noteText}</p>
            </div>
          </div>
        </section>

        <hr className="border-white/10" />

        {/* PURPOSES */}
        <section className="space-y-7">
          <SectionTag iconSrc={POLE_ICON} color={MINT}>The Basics</SectionTag>
          <h2 className="text-[30px] tracking-wide md:text-[38px]">What A Pole Can <span style={{ color: SAND }}>Say</span></h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TOTEM_PURPOSES.map((p) => {
              const Icon = PURPOSE_ICONS[p.icon];
              return (
                <div key={p.title} className="glass glass--sm glass--forest space-y-3 rounded-2xl p-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-sw-mint/40 text-sw-mint">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg tracking-wide text-white">{p.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-400">{p.text}</p>
                </div>
              );
            })}
          </div>
        </section>

        <hr className="border-white/10" />

        {/* NATIONS */}
        <section className="space-y-7">
          <SectionTag iconSrc={POLE_ICON} color={SAND}>Who Carves Them</SectionTag>
          <h2 className="text-[30px] tracking-wide md:text-[38px]">Nations Of The <span style={{ color: SAND }}>Pacific Coast</span></h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TOTEM_NATIONS.map((n) => (
              <div key={n.name} className="glass glass--sm glass--sand flex flex-col gap-2 rounded-2xl p-5">
                <h3 className="text-lg tracking-wide text-white">{n.name}</h3>
                <p className="flex items-start gap-1.5 text-sm text-gray-400">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: SAND }} />
                  {n.region}
                </p>
                {n.href && <div className="pt-1"><ExtLink href={n.href}>{n.hrefLabel}</ExtLink></div>}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2 text-sm text-gray-400">
            <span>Also named in the sources:</span>
            {TOTEM_NATIONS_ALSO.map((n) => (
              <span key={n} className="rounded-full border border-white/15 px-3 py-1 text-gray-300">{n}</span>
            ))}
          </div>
          <p className="max-w-3xl text-sm leading-relaxed text-gray-400">{TOTEM_NATIONS_NOTE}</p>
        </section>

        <hr className="border-white/10" />

        {/* TYPES */}
        <section className="space-y-7">
          <SectionTag iconSrc={POLE_ICON} color={MINT}>Kinds Of Poles</SectionTag>
          <h2 className="text-[30px] tracking-wide md:text-[38px]">Not All Poles Are <span style={{ color: SAND }}>The Same</span></h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TOTEM_TYPES.map((t) => (
              <div key={t.title} className="glass glass--sm glass--forest space-y-2 rounded-2xl p-5">
                <PoleBadge className="h-7 w-7" />
                <h3 className="text-lg tracking-wide text-white">{t.title}</h3>
                <p className="text-sm leading-relaxed text-gray-400">{t.text}</p>
              </div>
            ))}
          </div>
          <div className="glass glass--sm glass--sand rounded-2xl p-5">
            <p className="type-display text-base text-white">{TOTEM_WOOD.title}</p>
            <p className="mt-1 max-w-3xl text-sm leading-relaxed text-gray-300">{TOTEM_WOOD.text}</p>
          </div>
        </section>

        <hr className="border-white/10" />

        {/* HISTORY */}
        <section className="space-y-7">
          <SectionTag iconSrc={POLE_ICON} color={SAND}>History</SectionTag>
          <h2 className="text-[30px] tracking-wide md:text-[38px]">From The Coast To Museums <span style={{ color: SAND }}>— And Back</span></h2>
          <ol className="tp-timeline">
            {TOTEM_TIMELINE.map((e) => (
              <li key={e.year + e.title} className="tp-timeline__item">
                <span className="type-tag text-[12px] tracking-[0.14em]" style={{ color: MINT }}>{e.year}</span>
                <h3 className="text-lg tracking-wide text-white">{e.title}</h3>
                <p className="max-w-3xl text-sm leading-relaxed text-gray-400">{e.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <hr className="border-white/10" />

        {/* WHERE TO SEE */}
        <section id="where" className="scroll-mt-24 space-y-7">
          <SectionTag iconSrc={POLE_ICON} color={MINT}>On The Road</SectionTag>
          <h2 className="text-[30px] tracking-wide md:text-[38px]">Where To See <span style={{ color: SAND }}>Them</span></h2>
          <p className="max-w-3xl text-sm leading-relaxed text-gray-400">Hours and prices are as shown on each site on December 7, 2026. Confirm before travelling.</p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {TOTEM_PLACES.map((p) => (
              <article key={p.id} className="glass glass--sm glass--forest flex flex-col gap-3 rounded-2xl p-6">
                <div>
                  <h3 className="text-xl tracking-wide text-white">{p.name}</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-[13px] text-gray-400">
                    <MapPin className="h-3.5 w-3.5 shrink-0" style={{ color: SAND }} />
                    {p.where}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-gray-300">{p.text}</p>
                {p.facts?.length > 0 && (
                  <dl className="space-y-1.5 border-t border-white/10 pt-3 text-[13px]">
                    {p.facts.map((f) => (
                      <div key={f.label} className="flex gap-3">
                        <dt className="w-28 shrink-0 uppercase tracking-[0.08em] text-gray-500">{f.label}</dt>
                        <dd className="text-gray-200">{f.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {p.note && <p className="text-[13px] leading-relaxed text-gray-500">{p.note}</p>}
                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
                  {p.city && (
                    <a
                      href={p.city}
                      onClick={(e) => { e.preventDefault(); navigate(p.city); }}
                      className="text-sm text-sw-mint transition-colors hover:text-white"
                    >
                      {p.cityLabel} →
                    </a>
                  )}
                  {p.href && <ExtLink href={p.href}>{p.hrefLabel}</ExtLink>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <hr className="border-white/10" />

        {/* SOUVENIRS */}
        <section id="buying" className="scroll-mt-24 space-y-7">
          <SectionTag iconSrc={POLE_ICON} color={SAND}>Souvenirs</SectionTag>
          <h2 className="text-[30px] tracking-wide md:text-[38px]">{TOTEM_SHOPPING.title}</h2>
          <p className="max-w-3xl text-sm leading-relaxed text-gray-300 md:text-base">{TOTEM_SHOPPING.intro}</p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="glass glass--sm glass--forest space-y-3 rounded-2xl p-6">
              <h3 className="text-lg tracking-wide text-white">Good Signs</h3>
              <ul className="space-y-2.5">
                {TOTEM_SHOPPING.good.map((t) => (
                  <li key={t} className="flex gap-3 text-sm leading-relaxed text-gray-300">
                    <span className="mt-0.5 shrink-0" style={{ color: MINT }}>✓</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass glass--sm glass--sand space-y-3 rounded-2xl p-6">
              <h3 className="text-lg tracking-wide text-white">Be Careful</h3>
              <ul className="space-y-2.5">
                {TOTEM_SHOPPING.careful.map((t) => (
                  <li key={t} className="flex gap-3 text-sm leading-relaxed text-gray-300">
                    <span className="mt-0.5 shrink-0 font-bold" style={{ color: GOLD }}>!</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="max-w-3xl text-[13px] leading-relaxed text-gray-500">{TOTEM_SHOPPING.certification}</p>

          <div className="space-y-4 pt-2">
            <h3 className="text-xl tracking-wide text-white">{TOTEM_SHOPPING.placesTitle}</h3>
            <p className="text-sm text-gray-400">{TOTEM_SHOPPING.placesIntro}</p>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {TOTEM_SHOPPING.places.map((s) => (
                <li key={s.name} className="glass glass--sm rounded-xl px-4 py-3">
                  <p className="text-sm text-white">{s.name}</p>
                  <p className="text-[13px] text-gray-400">{s.town}</p>
                </li>
              ))}
            </ul>
            <ExtLink href={TOTEM_SHOPPING.placesSource.href}>{TOTEM_SHOPPING.placesSource.label}</ExtLink>
          </div>
        </section>

        <hr className="border-white/10" />

        {/* SOURCES */}
        <section className="space-y-4">
          <SectionTag iconSrc={POLE_ICON} color={MINT}>Sources</SectionTag>
          <p className="text-sm text-gray-400">{TOTEM_SOURCES.checked}</p>
          <ul className="flex flex-wrap gap-2">
            {TOTEM_SOURCES.items.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-full border border-white/15 px-3 py-1 text-[13px] text-gray-300 transition-colors hover:border-white/40 hover:text-white"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <SiteFooter accent={SAND} />
    </div>
  );
}
