import {
  Eye, Ban, Maximize2, Megaphone, Shield, TreePine, Calendar, Mountain, Ruler, Dog,
  Wind, Shirt, Layers, BedDouble, Coffee, House, Hand, Thermometer, Bandage, Umbrella,
  Droplet, Droplets, Snowflake, Pause, ArrowDown, TrendingUp, SprayCan, ShowerHead,
  Search, Pointer, Clock, Package, Ticket, MapPin, Users, TriangleAlert, HeartPulse,
  Backpack, PhoneCall, Sunrise, ArrowUpFromLine, Footprints, Undo2, Radio, CloudSnow,
  GraduationCap, Bike, FlaskConical, Phone, Check, ExternalLink, Bug, Flame, Tent,
} from 'lucide-react';
import { navigate } from '../router';
import {
  WILDLIFE_DISTANCES,
  WILDLIFE_ENCOUNTERS,
  HEALTH_CARDS,
  WATER_CARDS,
  TICK_CARDS,
  PERMIT_CARDS,
  DISPATCH_TIPS,
  DISPATCH_NUMBERS,
  MOUNTAIN_CARDS,
  TRAIL_MANNERS,
} from '../data/hikersGuide';
import HikeTimeCalculator from './HikeTimeCalculator';
import ReadinessCheck from './ReadinessCheck';

// Новые разделы Hiker's Guide. Строка из данных -> иконка lucide, чтобы
// hikersGuide.js не импортировал React. Обёртки <section> и заголовки
// остаются на странице (HikersGuidePage.jsx), здесь только содержимое.
const ICONS = {
  Eye, Ban, Maximize2, Megaphone, Shield, TreePine, Calendar, Mountain, Ruler, Dog,
  Wind, Shirt, Layers, BedDouble, Coffee, House, Hand, Thermometer, Bandage, Umbrella,
  Droplet, Droplets, Snowflake, Pause, ArrowDown, TrendingUp, SprayCan, ShowerHead,
  Search, Pointer, Clock, Package, Ticket, MapPin, Users, TriangleAlert, HeartPulse,
  Backpack, PhoneCall, Sunrise, ArrowUpFromLine, Footprints, Undo2, Radio, CloudSnow,
  GraduationCap, Bike, FlaskConical, Bug, Flame, Tent,
};

// Файлы-круги из /icons/hike: season-*, hypothermia, frostbite, heat, altitude.
const CIRCLE_ART = ['season-', 'hypothermia', 'frostbite', 'heat.png', 'altitude', 'backcountry', 'firebans', 'river.png', 'avalanche'];

const ACCENT = '#e08a4a';
const GOLD = '#F0B828';
// do — зелёный, dont — красный, info — золотой: цвет значка читается
// раньше текста («что делать / чего нельзя / что знать»).
const KIND = {
  do: '#6ee7a1',
  dont: '#ef4444',
  info: GOLD,
};

function Icon({ name, className = 'h-4 w-4', style }) {
  const Cmp = ICONS[name] || Bug;
  return <Cmp className={className} style={style} />;
}

// Круглая иллюстрация (готовые круги из /icons/hike) или значок-замена.
function RoundArt({ image, icon, color = ACCENT, size = 'h-20 w-20' }) {
  if (image) {
    // Готовые круги (сезоны, руки, горы) режем по кругу; предметы (бутылка,
    // огонь, аптечка) показываем целиком, без обрезки.
    const isCircle = CIRCLE_ART.some((name) => image.includes(name));
    return (
      <img
        loading="lazy"
        src={image}
        alt=""
        className={`${size} shrink-0 ${isCircle ? 'rounded-full object-cover' : 'object-contain'}`}
      />
    );
  }
  return (
    <span
      className={`${size} flex shrink-0 items-center justify-center rounded-full border`}
      style={{ borderColor: `${color}55`, background: `${color}1a`, color }}
    >
      <Icon name={icon} className="h-1/2 w-1/2" />
    </span>
  );
}

// Несколько круглых фото животных внахлёст.
function Avatars({ images, size = 'h-14 w-14' }) {
  return (
    <span className="flex shrink-0 items-center">
      {images.map((src, i) => (
        <img
          key={src}
          loading="lazy"
          src={src}
          alt=""
          className={`${size} rounded-full border-2 border-[#0a1424] object-cover`}
          style={{ marginLeft: i === 0 ? 0 : -14 }}
        />
      ))}
    </span>
  );
}

// Шаг: цветной значок-плитка + жирное начало + пояснение.
function StepList({ steps }) {
  return (
    <ul className="space-y-2">
      {steps.map((step) => {
        const color = KIND[step.kind] || GOLD;
        return (
          <li key={step.lead} className="flex items-start gap-3">
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border"
              style={{ borderColor: `${color}55`, background: `${color}1f`, color }}
            >
              <Icon name={step.icon} className="h-4 w-4" />
            </span>
            <p className="text-[13px] leading-snug text-gray-400">
              <strong className="block text-[13px] text-white">{step.lead}</strong>
              {step.text}
            </p>
          </li>
        );
      })}
    </ul>
  );
}

function Chips({ items, color = GOLD, icon: IconCmp }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li
          key={item}
          className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12px] leading-tight text-gray-200"
          style={{ borderColor: `${color}55`, background: `${color}14` }}
        >
          {IconCmp && <IconCmp className="h-3 w-3 shrink-0" style={{ color }} />}
          {item}
        </li>
      ))}
    </ul>
  );
}

function Callout({ children }) {
  return (
    <div
      className="flex items-start gap-2.5 rounded-xl border px-3 py-2.5"
      style={{ borderColor: '#ef444466', background: '#ef44441a' }}
    >
      <Phone className="mt-0.5 h-4 w-4 shrink-0" style={{ color: '#ef4444' }} />
      <p className="text-[13px] font-semibold leading-snug text-white">{children}</p>
    </div>
  );
}

function ExternalButton({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-[12px] font-semibold underline"
      style={{ color: GOLD }}
    >
      {children}
      <ExternalLink className="h-3 w-3" />
    </a>
  );
}

function AnimalLink({ slug, children }) {
  const to = `/wildlife/${slug}`;
  return (
    <a
      href={to}
      onClick={(e) => {
        e.preventDefault();
        navigate(to);
      }}
      className="inline-flex items-center gap-1 rounded-full border border-[#F0B828]/40 px-3 py-1 text-[12px] font-semibold transition-colors hover:border-[#F0B828] hover:bg-[#F0B828]/10"
      style={{ color: GOLD }}
    >
      → {children}
    </a>
  );
}

function SubHeading({ icon, children }) {
  return (
    <p className="flex items-center gap-2 text-base font-bold text-white">
      <Icon name={icon} className="h-4 w-4" style={{ color: GOLD }} />
      {children}
    </p>
  );
}

function SourceNote({ children }) {
  return <p className="text-[12px] leading-relaxed text-gray-500">{children}</p>;
}

function CardHead({ art, title, tag }) {
  return (
    <div className="flex items-center gap-3">
      {art}
      <div>
        <p className="text-base font-bold leading-tight" style={{ color: ACCENT }}>{title}</p>
        {tag && <p className="type-tag mt-0.5 text-[12px] tracking-wide text-gray-400">{tag}</p>}
      </div>
    </div>
  );
}

export function WildlifeBlock() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {WILDLIFE_DISTANCES.map((d) => (
          <div key={d.value} className="glass glass--sm flex items-center gap-4 rounded-2xl p-4">
            <Avatars images={d.avatars} size="h-12 w-12" />
            <p className="type-stat text-3xl" style={{ color: GOLD }}>{d.value}</p>
            <div>
              <p className="text-sm font-semibold text-white">{d.label}</p>
              <p className="text-[12px] text-gray-500">{d.note}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
        {WILDLIFE_ENCOUNTERS.map((item) => (
          <div key={item.title} className={`glass glass--sm ${item.tint} space-y-4 rounded-2xl p-5`}>
            <CardHead art={<Avatars images={item.avatars} size="h-16 w-16" />} title={item.title} tag={item.tag} />
            <StepList steps={item.steps} />
            <p className="text-[12px] leading-relaxed text-gray-500">{item.note}</p>
            <div className="flex flex-wrap gap-2">
              {item.links.map((l) => (
                <AnimalLink key={l.slug} slug={l.slug}>{l.label}</AnimalLink>
              ))}
            </div>
          </div>
        ))}
      </div>
      <SourceNote>Source: Parks Canada (Banff, Jasper, Kootenay, Forillon, Kouchibouguac). Advice differs a little by park — read the park's own wildlife page before you go.</SourceNote>
    </div>
  );
}

export function FirstAidBlock() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
        {HEALTH_CARDS.map((card) => (
          <div key={card.title} className={`glass glass--sm ${card.tint} space-y-4 rounded-2xl p-5`}>
            <CardHead art={<RoundArt image={card.image} />} title={card.title} tag={card.tag} />
            <div className="space-y-1.5">
              <p className="flex items-center gap-1.5 text-[12px] uppercase tracking-wide text-gray-400">
                <TriangleAlert className="h-3 w-3" style={{ color: ACCENT }} />
                Signs
              </p>
              <Chips items={card.signs} color={ACCENT} />
            </div>
            <StepList steps={card.steps} />
            <Callout>{card.call}</Callout>
            {card.note && <p className="text-[12px] leading-relaxed text-gray-500">{card.note}</p>}
          </div>
        ))}
      </div>

      <div className="space-y-3">
        <SubHeading icon="Droplet">Safe Water On The Trail</SubHeading>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {WATER_CARDS.map((w) => (
            <div key={w.title} className="glass glass--sm flex items-start gap-3 rounded-2xl p-4">
              <RoundArt image={w.image} icon={w.icon} color={GOLD} size="h-14 w-14" />
              <div className="space-y-1">
                <p className="text-sm font-semibold text-white">{w.title}</p>
                <p className="text-[13px] leading-snug text-gray-400">{w.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <SubHeading icon="Bug">Ticks And Lyme Disease</SubHeading>
        <div className="grid grid-cols-1 items-start gap-3 lg:grid-cols-3">
          {TICK_CARDS.map((t) => (
            <div key={t.title} className="glass glass--sm space-y-3 rounded-2xl p-4">
              <CardHead art={<RoundArt image={t.image} icon={t.icon} color={GOLD} size="h-14 w-14" />} title={t.title} />
              <StepList steps={t.steps} />
            </div>
          ))}
        </div>
      </div>

      <SourceNote>
        Sources: Canadian Red Cross, Health Canada, MyHealth Alberta, Harvard Health, Cleveland Clinic and MedlinePlus (health); Public Health Agency of Canada, HealthLink BC and Alberta Health Services (water, ticks). This is a quick guide, not medical advice — a Wilderness First Aid course is the real preparation.
      </SourceNote>
    </div>
  );
}

export function PermitsBlock() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-3">
        {PERMIT_CARDS.map((card) => (
          <div key={card.title} className="glass glass--sm space-y-4 rounded-2xl p-5">
            <CardHead art={<RoundArt image={card.image} icon={card.icon} color={GOLD} />} title={card.title} />
            <Chips items={card.chips} color="#6ee7a1" icon={Check} />
            <ExternalButton href={card.link.href}>{card.link.label}</ExternalButton>
          </div>
        ))}
      </div>
      <SourceNote>Source: Parks Canada. Prices, booking dates and closures are different in every park and change often — always check the park's own page and its "important bulletins" before you leave.</SourceNote>
    </div>
  );
}

export function PlanBlock() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
        <HikeTimeCalculator />
        <ReadinessCheck />
      </div>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
        {MOUNTAIN_CARDS.map((card) => (
          <div key={card.title} className={`glass glass--sm ${card.tint} space-y-4 rounded-2xl p-5`}>
            <CardHead art={<RoundArt image={card.image} />} title={card.title} />
            {card.chips && (
              <div className="space-y-1.5">
                <p className="text-[12px] uppercase tracking-wide text-gray-400">{card.chipsLabel}</p>
                <Chips items={card.chips} color={GOLD} icon={Check} />
              </div>
            )}
            <StepList steps={card.steps} />
            {card.link && <ExternalButton href={card.link.href}>{card.link.label}</ExternalButton>}
          </div>
        ))}
      </div>

      <div className="space-y-3">
        <SubHeading icon="Footprints">Trail Manners</SubHeading>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TRAIL_MANNERS.map((m) => (
            <div key={m.title} className="glass glass--sm flex items-start gap-3 rounded-2xl p-4">
              <RoundArt icon={m.icon} color={GOLD} size="h-12 w-12" />
              <div className="space-y-1">
                <p className="text-sm font-semibold text-white">{m.title}</p>
                <p className="text-[13px] leading-snug text-gray-400">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <SourceNote>Sources: Parks Canada (river crossings, trail sharing, dogs), Avalanche Canada, Naismith's rule (1892). River and avalanche conditions change daily — in winter, check the forecast and ask a park visitor centre.</SourceNote>
    </div>
  );
}

// Блок под «If Something Goes Wrong»: что сказать по телефону.
export function DispatchBlock() {
  return (
    <div className="glass glass--sm glass--ice space-y-5 rounded-2xl p-5">
      <div className="flex items-center gap-4">
        <RoundArt image="/icons/hike/satellite-communicator.png" size="h-20 w-20" />
        <div>
          <p className="text-base font-bold" style={{ color: ACCENT }}>When You Call For Help</p>
          <p className="text-[12px] text-gray-500">Cell coverage is unreliable in many parks — a satellite communicator works where a phone does not.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {DISPATCH_NUMBERS.map((n) => (
          <div key={n.label} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <p className="type-stat text-lg" style={{ color: ACCENT }}>{n.value}</p>
            <p className="text-[12px] text-gray-500">{n.label}</p>
          </div>
        ))}
      </div>
      <p className="text-[13px] font-semibold text-white">Be ready to say:</p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {DISPATCH_TIPS.map((tip) => (
          <div key={tip.lead} className="flex items-start gap-3">
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border"
              style={{ borderColor: `${GOLD}55`, background: `${GOLD}1f`, color: GOLD }}
            >
              <Icon name={tip.icon} className="h-4 w-4" />
            </span>
            <p className="text-[13px] leading-snug text-gray-400">
              <strong className="block text-[13px] text-white">{tip.lead}</strong>
              {tip.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
