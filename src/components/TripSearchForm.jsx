import { useState } from 'react';
import { ArrowRight, Flag, Mountain, Search } from 'lucide-react';
import Combobox from './Combobox';
import { navigate } from '../router';
import './RouteExplorer.css';
import { TRIP_PROVINCES, TRIP_CITIES, ROUTE_SELECTION, findTripRoute, listTripRoutes } from '../data/routes/tripSearch';

const READY_ROUTES = listTripRoutes();

// Города сгруппированы по своей провинции для заголовков в списке — независимо
// от того, какая провинция выбрана как "куда" (парк).
const CITIES_BY_PROVINCE = TRIP_CITIES.reduce((acc, city) => {
  (acc[city.provinceId] ??= []).push(city);
  return acc;
}, {});

const CITY_OPTIONS = TRIP_PROVINCES.flatMap((p) =>
  (CITIES_BY_PROVINCE[p.id] ?? []).map((c) => ({ value: c.id, label: c.name, group: p.name })),
);

// Форма "Plan Your Drive": провинция → город (откуда) → парк (куда).
// Если для комбинации есть готовая страница — ведёт на неё; если это
// текущая страница — прокручивает к карте (#trail-map). Для остальных
// комбинаций показывает честное "Coming soon".

// Значение поля "Destination" — "провинция|место": все места всех
// провинций в одном списке (сгруппированы), поэтому межпровинциальные
// поездки (Edmonton → Vancouver) выбираются напрямую, без отдельного
// поля провинции, которое раньше сужало список.
const destKey = (provinceId, parkId) => `${provinceId}|${parkId}`;

// onSelect — для страниц, которые показывают маршрут у себя же
// (Road Trips): вместо перехода на /route/:slug отдаём slug наверх.
export default function TripSearchForm({ currentSlug, provinceId, onSelect, title = 'Plan Your Drive' }) {
  const initial = ROUTE_SELECTION[currentSlug] ?? {};
  const startProvince = initial.province ?? provinceId ?? TRIP_PROVINCES[0].id;
  const provinceData = TRIP_PROVINCES.find((p) => p.id === startProvince) ?? TRIP_PROVINCES[0];

  const [city, setCity] = useState(
    initial.city
      ?? CITIES_BY_PROVINCE[startProvince]?.[0]?.id
      ?? TRIP_CITIES[0]?.id
      ?? '',
  );
  const [dest, setDest] = useState(destKey(provinceData.id, initial.park ?? provinceData.parks[0]?.id ?? ''));
  // missing: false | 'soon' (маршрута пока нет) | 'fly-in' (дороги нет вообще)
  const [missing, setMissing] = useState(false);

  const [province, park] = dest.split('|');
  const activePark = TRIP_PROVINCES.find((p) => p.id === province)?.parks.find((p) => p.id === park);

  // Места назначения всех провинций; ✓ — готовый маршрут из выбранного города.
  const destOptions = TRIP_PROVINCES.flatMap((p) =>
    p.parks.map((place) => {
      const ready = findTripRoute({ province: p.id, city, park: place.id });
      return {
        value: destKey(p.id, place.id),
        label: place.name,
        group: p.name,
        mark: ready ? '✓' : place.access === 'fly-in' ? '(fly-in)' : '',
      };
    }),
  );

  // Город меняется независимо от места назначения: выбранное место
  // остаётся, а галочки в списке показывают, куда из этого города уже
  // есть готовый маршрут.
  const changeCity = (id) => {
    setCity(id);
    setMissing(false);
  };

  const submit = (e) => {
    e.preventDefault();
    // До парков без дорог автомаршрута не будет никогда — говорим это
    // прямо, а не "coming soon".
    if (activePark?.access === 'fly-in') {
      setMissing('fly-in');
      return;
    }
    const slug = findTripRoute({ province, city, park });
    if (!slug) {
      setMissing('soon');
      return;
    }
    setMissing(false);
    if (onSelect) {
      onSelect(slug);
    } else if (slug === currentSlug) {
      document.getElementById('trail-map')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigate(`/route/${slug}`);
    }
  };

  return (
    <form onSubmit={submit} className="glass glass--ice glass--sm relative z-20 rounded-2xl p-5 md:p-6">
      <div className="mb-4 flex items-center gap-2">
        <Search className="h-4 w-4 text-sw-blue" />
        <p className="type-stat text-sm tracking-wide text-white">{title}</p>
      </div>

      <div className="flex flex-col gap-4 md:flex-row md:items-end">
        <Combobox icon={Flag} label="From City" value={city} onChange={changeCity} options={CITY_OPTIONS} placeholder="Type a city…" />
        <Combobox
          icon={Mountain}
          label="Destination"
          value={dest}
          onChange={(v) => { setDest(v); setMissing(false); }}
          options={destOptions}
          placeholder="Type a park or place…"
        />

        <button
          type="submit"
          className="type-button inline-flex h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl bg-sw-blue px-6 text-white transition-colors hover:bg-[#3a71b3]"
        >
          Show Route
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {missing === 'fly-in' && activePark && (
        <div className="mt-4 space-y-2 text-xs leading-relaxed text-sw-gold">
          <p>
            <span className="type-stat">No road goes there.</span> {activePark.how}
          </p>
          {activePark.parkSlug && (
            <button
              type="button"
              onClick={() => navigate(`/park/${activePark.parkSlug}`)}
              className="inline-flex items-center gap-1.5 text-[#8fc0f0] underline-offset-2 hover:underline"
            >
              How to get to {activePark.name}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      )}

      {missing === 'soon' && (
        <div className="mt-4 text-xs leading-relaxed text-sw-gold">
          <p>This drive is coming soon. Destinations marked ✓ are ready from your city. All ready drives:</p>
          <ul className="mt-2 space-y-1">
            {READY_ROUTES.map(({ province, drives }) => (
              <li key={province}>
                <span className="type-stat">{province}</span> — {drives.join(' · ')}
              </li>
            ))}
          </ul>
        </div>
      )}
    </form>
  );
}
