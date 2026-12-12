import { useState } from 'react';
import { CheckCircle2, Circle, RotateCcw } from 'lucide-react';
import { READINESS_QUESTIONS } from '../data/hikersGuide';

// «Ready to hike?»: десять отметок. Не отмеченное остаётся в списке
// «Still to do» со ссылкой на нужный раздел страницы. Ответы нигде не
// хранятся — это быстрая проверка перед выходом, а не профиль.
export default function ReadinessCheck() {
  const [done, setDone] = useState(() => new Set());
  const total = READINESS_QUESTIONS.length;
  const missing = READINESS_QUESTIONS.filter((q) => !done.has(q.id));

  const toggle = (id) =>
    setDone((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div className="glass glass--sm rounded-2xl p-6 space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-white">Ready To Hike?</p>
          <p className="text-[12px] text-gray-400">Tick everything that is true right now.</p>
        </div>
        <button
          type="button"
          onClick={() => setDone(new Set())}
          disabled={done.size === 0}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-[12px] text-gray-300 transition-colors hover:border-white/35 disabled:opacity-40"
          aria-label="Clear all answers"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      <ul className="space-y-2">
        {READINESS_QUESTIONS.map((q) => {
          const on = done.has(q.id);
          const Icon = on ? CheckCircle2 : Circle;
          return (
            <li key={q.id}>
              <button
                type="button"
                role="checkbox"
                aria-checked={on}
                onClick={() => toggle(q.id)}
                className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-left transition-colors hover:border-white/25 hover:bg-white/[0.06]"
              >
                <Icon className={`h-4 w-4 shrink-0 ${on ? 'text-[#6ee7a1]' : 'text-gray-500'}`} />
                <span className={`text-[13px] ${on ? 'text-white' : 'text-gray-300'}`}>{q.text}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-2" role="status">
        <p className="type-stat text-lg" style={{ color: missing.length === 0 ? '#6ee7a1' : '#F0B828' }}>
          {done.size} / {total}
        </p>
        {missing.length === 0 ? (
          <p className="text-[13px] text-[#a8e6c1]">You are ready. Enjoy the trail.</p>
        ) : done.size === 0 ? (
          <p className="text-[13px] text-gray-400">Nothing ticked yet.</p>
        ) : (
          <>
            <p className="text-[12px] uppercase tracking-wide text-gray-400">Still to do</p>
            <ul className="space-y-1">
              {missing.map((q) => (
                <li key={q.id} className="text-[13px] text-gray-300">
                  • {q.text}{' '}
                  <a href={`#${q.anchor}`} className="font-semibold text-[#F0B828] underline">
                    → open
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
