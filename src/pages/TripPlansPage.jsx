import { useState } from 'react';
import {
  Armchair,
  Backpack,
  Baby,
  Binoculars,
  CalendarDays,
  Car,
  Check,
  Download,
  Heart,
  Info,
  Mail,
  Map as MapIcon,
  ShieldCheck,
} from 'lucide-react';
import SiteNav from '../components/SiteNav';
import SiteFooter from '../components/SiteFooter';
import SectionTag from '../components/SectionTag';
import { navigate } from '../router';
import { TRIP_PLANS, PLAN_INCLUDES, PLAN_STEPS, TRAVELLER_TYPES } from '../data/tripPlans';

const ICONS = { Baby, Armchair, Heart, Binoculars, CalendarDays, Car, ShieldCheck, Backpack, Download };

// Демо-режим, как у формы наблюдений: пока нет сервера, заявки лежат только
// в этом браузере (localStorage) и никуда не отправляются.
function saveLocal(key, entry) {
  try {
    const list = JSON.parse(window.localStorage.getItem(key) ?? '[]');
    window.localStorage.setItem(key, JSON.stringify([...list, { ...entry, at: new Date().toISOString() }]));
  } catch {
    /* хранилище недоступно — вернём false, форма покажет ошибку */
    return false;
  }
  return true;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass =
  'w-full rounded-lg border border-white/15 bg-white/[0.04] px-3 py-2.5 text-sm text-white placeholder:text-gray-500 focus:border-white/40 focus:outline-none';

function PlanCard({ plan }) {
  const Icon = ICONS[plan.icon];
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError('Please enter a valid email.');
      return;
    }
    if (!saveLocal('stillwilds:plan-waitlist', { plan: plan.id, email: email.trim() })) {
      setError('Could not save in this browser. Please try again.');
      return;
    }
    setError('');
    setDone(true);
  };

  return (
    <article className="glass glass--sm flex flex-col gap-4 rounded-2xl p-6" style={{ '--glass-tint': plan.tint }}>
      <div className="flex items-start justify-between gap-3">
        <span
          className="flex h-11 w-11 items-center justify-center rounded-xl border"
          style={{ color: plan.color, borderColor: `rgba(${plan.tint}, 0.45)`, background: `rgba(${plan.tint}, 0.12)` }}
        >
          <Icon className="h-5 w-5" />
        </span>
        <span className="type-tag rounded-full border border-white/15 px-3 py-1 text-[11px] tracking-[0.12em] text-gray-400">
          Coming soon
        </span>
      </div>

      <div className="space-y-1.5">
        <p className="type-tag text-[12px] tracking-[0.14em]" style={{ color: plan.color }}>
          {plan.audience} · {plan.days} {plan.days === 1 ? 'day' : 'days'}
        </p>
        <h3 className="type-stat text-xl text-white">{plan.title}</h3>
        <p className="text-xs text-gray-500">{plan.area}</p>
      </div>

      <p className="text-sm leading-relaxed text-gray-400">{plan.blurb}</p>

      <div className="mt-auto space-y-3 pt-2">
        <div className="flex items-end justify-between">
          <p className="type-stat text-3xl text-white">
            ${plan.price}
            <span className="ml-1.5 text-xs font-normal text-gray-500">planned price · one time</span>
          </p>
        </div>

        {done ? (
          <p className="flex items-center gap-2 text-sm" style={{ color: plan.color }}>
            <Check className="h-4 w-4" /> You are on the list for this plan.
          </p>
        ) : open ? (
          <form onSubmit={submit} className="space-y-2" noValidate>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              aria-label={`Email for ${plan.title}`}
              className={inputClass}
            />
            {error && <p className="text-xs text-sw-gold">{error}</p>}
            <button
              type="submit"
              className="type-button w-full rounded-full px-5 py-2.5 text-white transition-transform hover:-translate-y-0.5"
              style={{ background: `rgb(${plan.tint})` }}
            >
              Tell me when it is out
            </button>
          </form>
        ) : (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="type-button inline-flex w-full items-center justify-center gap-2 rounded-full border px-5 py-2.5 transition-transform hover:-translate-y-0.5"
            style={{ color: plan.color, borderColor: `rgba(${plan.tint}, 0.6)` }}
          >
            <Mail className="h-4 w-4" />
            Notify me
          </button>
        )}
      </div>
    </article>
  );
}

function CustomRequest() {
  const [form, setForm] = useState({ who: TRAVELLER_TYPES[0], days: '3', from: '', notes: '', email: '' });
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (!EMAIL_RE.test(form.email.trim())) {
      setError('Please enter a valid email so we can reply.');
      return;
    }
    if (!saveLocal('stillwilds:plan-requests', { ...form, email: form.email.trim() })) {
      setError('Could not save in this browser. Please try again.');
      return;
    }
    setError('');
    setDone(true);
  };

  return (
    <section id="custom" className="glass rounded-2xl p-6 md:p-8" style={{ '--glass-tint': '74, 136, 207' }}>
      <div className="grid gap-8 md:grid-cols-[1fr_1.1fr]">
        <div className="space-y-4">
          <SectionTag icon={MapIcon} color="#8fbdf0">Made For You</SectionTag>
          <h2 className="text-[28px] leading-[1.1] tracking-wide text-white md:text-[34px]">Need Something Different?</h2>
          <p className="text-sm leading-relaxed text-gray-400">
            Tell us who is travelling, for how long and where you start. We will reply with whether we can plan it and
            what it would cost — you only pay if you say yes.
          </p>
          <p className="flex items-start gap-2 text-xs leading-relaxed text-gray-500">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            Custom plans are quoted one by one, so there is no fixed price here.
          </p>
        </div>

        {done ? (
          <div className="flex items-center gap-3 self-center rounded-xl border border-white/15 p-5 text-sm text-gray-300">
            <Check className="h-5 w-5 shrink-0 text-sw-green" />
            Thank you — your request is saved. We will reply by email.
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-3" noValidate>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="space-y-1.5 text-xs text-gray-400">
                Who is travelling
                <select value={form.who} onChange={set('who')} className={inputClass}>
                  {TRAVELLER_TYPES.map((t) => (
                    <option key={t} value={t} className="bg-sw-bg">{t}</option>
                  ))}
                </select>
              </label>
              <label className="space-y-1.5 text-xs text-gray-400">
                Number of days
                <input type="number" min="1" max="21" value={form.days} onChange={set('days')} className={inputClass} />
              </label>
            </div>
            <label className="block space-y-1.5 text-xs text-gray-400">
              Starting city
              <input type="text" value={form.from} onChange={set('from')} placeholder="e.g. Calgary" className={inputClass} />
            </label>
            <label className="block space-y-1.5 text-xs text-gray-400">
              Anything we should know (pace, mobility, wildlife you hope to see)
              <textarea rows={3} maxLength={1000} value={form.notes} onChange={set('notes')} className={inputClass} />
            </label>
            <label className="block space-y-1.5 text-xs text-gray-400">
              Your email
              <input type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" className={inputClass} />
            </label>
            {error && <p className="text-xs text-sw-gold">{error}</p>}
            <button
              type="submit"
              className="type-button w-full rounded-full px-5 py-3 text-white transition-transform hover:-translate-y-0.5"
              style={{ background: '#3a71b3' }}
            >
              Send My Request
            </button>
            <p className="text-center text-[12px] text-gray-600">Demo mode — saved only in this browser.</p>
          </form>
        )}
      </div>
    </section>
  );
}

export default function TripPlansPage() {
  return (
    <div className="trip-plans-page min-h-screen bg-sw-bg text-sw-text selection:bg-white/20 selection:text-white">
      <SiteNav backLabel="Back to Home" onBack={() => navigate('/')} />
      <main className="mx-auto max-w-[1180px] space-y-12 px-6 pb-14 pt-[102px]">
        <header className="space-y-5">
          <SectionTag icon={MapIcon} color="#6ee7a1">Trip Plans</SectionTag>
          <h1 className="text-[38px] leading-[1.05] tracking-wide text-white md:text-[52px]">
            Ready-Made Road Trips, <span style={{ color: '#6ee7a1' }}>Planned For You</span>
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-gray-400">
            Skip the hours of research. Each plan is a complete road trip for one kind of traveller — what to do each
            day, how long the drives take, and how to watch wildlife safely. Pay once, keep the PDF.
          </p>
          <p className="flex max-w-2xl items-start gap-2 text-xs leading-relaxed text-sw-gold">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            The plans below are being written. Join the list for the ones you want and we will tell you when they are out.
          </p>
        </header>

        <section className="grid gap-5 md:grid-cols-2">
          {TRIP_PLANS.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </section>

        <hr className="border-white/10" />

        <section className="space-y-6">
          <div className="space-y-3">
            <SectionTag icon={Check} color="#6ee7a1">What You Get</SectionTag>
            <h2 className="text-[28px] leading-[1.1] tracking-wide text-white md:text-[34px]">Inside Every Plan</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PLAN_INCLUDES.map((item) => {
              const Icon = ICONS[item.icon];
              return (
                <div key={item.title} className="glass glass--sm glass--forest space-y-2 rounded-xl p-4">
                  <Icon className="h-5 w-5 text-sw-green" />
                  <p className="type-stat text-sm text-white">{item.title}</p>
                  <p className="text-xs leading-relaxed text-gray-400">{item.text}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {PLAN_STEPS.map((s) => (
            <div key={s.n} className="flex items-start gap-4">
              <span className="type-stat flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-sm text-white">
                {s.n}
              </span>
              <div>
                <p className="type-stat text-base text-white">{s.title}</p>
                <p className="text-sm leading-relaxed text-gray-400">{s.text}</p>
              </div>
            </div>
          ))}
        </section>

        <hr className="border-white/10" />

        <CustomRequest />

        <p className="flex max-w-3xl items-start gap-2 text-xs leading-relaxed text-gray-500">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          Plans are written from published information and can go out of date. Always check road, weather and park
          conditions before you drive.
        </p>
      </main>
      <SiteFooter note="Trip plans are in preparation" accent="var(--sw-green)" />
    </div>
  );
}
