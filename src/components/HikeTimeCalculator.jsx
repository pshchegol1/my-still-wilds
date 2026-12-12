import { useState } from 'react';
import { Timer } from 'lucide-react';

// Калькулятор времени по правилу Нейсмита (1892): 1 час на каждые 5 км
// пути плюс 1 час на каждые 600 м подъёма. Это нижняя оценка: отдых,
// вес рюкзака, погода и тяжёлая тропа в формулу не входят.
function formatDuration(hours) {
  const totalMin = Math.round(hours * 60);
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return h > 0 ? `${h} h ${String(m).padStart(2, '0')} min` : `${m} min`;
}

function formatClock(minutes) {
  const m = ((Math.round(minutes) % 1440) + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
}

function toMinutes(value) {
  const [h, m] = value.split(':').map(Number);
  return h * 60 + m;
}

const FIELD =
  'w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-sm text-white outline-none transition-colors focus:border-[#F0B828]/70';

export default function HikeTimeCalculator() {
  const [km, setKm] = useState('10');
  const [ascent, setAscent] = useState('600');
  const [start, setStart] = useState('09:00');
  const [sunset, setSunset] = useState('');

  const distance = Number(km);
  const climb = Number(ascent);
  const valid = Number.isFinite(distance) && distance > 0 && Number.isFinite(climb) && climb >= 0 && /^\d{2}:\d{2}$/.test(start);
  const hours = valid ? distance / 5 + climb / 600 : 0;
  const back = valid ? toMinutes(start) + hours * 60 : 0;
  const hasSunset = /^\d{2}:\d{2}$/.test(sunset);
  // Если «быстрое» время заканчивается после заката — предупреждаем.
  const lateStart = valid && hasSunset && back > toMinutes(sunset);

  return (
    <div className="glass glass--sm rounded-2xl p-6 space-y-5">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F0B828]/40 bg-[#F0B828]/10 text-[#F0B828]">
          <Timer className="h-5 w-5" />
        </span>
        <div>
          <p className="text-sm font-bold text-white">How Long Will It Take?</p>
          <p className="text-[12px] text-gray-400">Naismith's rule: 1 hour per 5 km + 1 hour per 600 m of climbing</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <label className="space-y-1 text-[12px] text-gray-400">
          Distance (km, whole trip)
          <input className={FIELD} type="number" min="0" step="0.5" value={km} onChange={(e) => setKm(e.target.value)} />
        </label>
        <label className="space-y-1 text-[12px] text-gray-400">
          Total climbing (m)
          <input className={FIELD} type="number" min="0" step="50" value={ascent} onChange={(e) => setAscent(e.target.value)} />
        </label>
        <label className="space-y-1 text-[12px] text-gray-400">
          Start time
          <input className={FIELD} type="time" value={start} onChange={(e) => setStart(e.target.value)} />
        </label>
        <label className="space-y-1 text-[12px] text-gray-400">
          Sunset (optional)
          <input className={FIELD} type="time" value={sunset} onChange={(e) => setSunset(e.target.value)} />
        </label>
      </div>

      {valid ? (
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-2">
          <p className="type-stat text-2xl text-[#F0B828]">{formatDuration(hours)}</p>
          <p className="text-[13px] text-gray-300">
            Fastest time without stops. Back at about <strong className="text-white">{formatClock(back)}</strong> if you never rest.
          </p>
          {lateStart && (
            <p className="text-[13px] font-semibold text-[#e08a4a]">
              This finishes after sunset. Start earlier, pick a shorter trail, or carry a headlamp and turn around sooner.
            </p>
          )}
          <p className="text-[12px] text-gray-500">
            Add time for breaks, photos, a heavy pack, bad weather and rough ground. Decide your turn-around time before you start, and keep to it.
          </p>
        </div>
      ) : (
        <p className="text-[13px] text-gray-500">Enter distance, climbing and a start time to see the estimate.</p>
      )}
    </div>
  );
}
