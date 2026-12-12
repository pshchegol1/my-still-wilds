import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

// Поле с подсказками вместо <select>: можно открыть список и выбрать мышью,
// а можно начать печатать — список сразу сузится до подходящих вариантов
// (достаточно первой буквы). ↑/↓ двигают по списку, Enter выбирает, Esc
// закрывает. Если ввести название целиком и уйти из поля, оно выберется само;
// если напечатано что-то неподходящее — вернётся прежнее значение.
//
// options: [{ value, label, group, mark }] — group это заголовок раздела
// (провинция), mark — пометка справа ("✓" готовый маршрут, "(fly-in)").

// Без регистра и без диакритики: "quebec" находит "Québec City".
const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

// Чем раньше совпадение, тем выше в списке: название начинается с набранного →
// слово в названии начинается с него → набранное внутри названия → совпала
// провинция. 99 — не подходит.
function rank(opt, q) {
  const label = norm(opt.label);
  if (label.startsWith(q)) return 0;
  if (label.split(/[\s\-—(/&]+/).some((w) => w.startsWith(q))) return 1;
  if (label.includes(q)) return 2;
  if (opt.group && norm(opt.group).includes(q)) return 3;
  return 99;
}

export default function Combobox({ icon: Icon, label, value, onChange, options, placeholder = 'Start typing…', disabled }) {
  const uid = useId();
  const inputId = `${uid}-input`;
  const listId = `${uid}-list`;
  const wrapRef = useRef(null);
  const inputRef = useRef(null);

  const selected = options.find((o) => o.value === value) ?? null;
  const [open, setOpen] = useState(false);
  // null — пользователь не печатает, в поле показано выбранное название
  const [query, setQuery] = useState(null);
  const [active, setActive] = useState(0);

  const q = query == null ? '' : norm(query);
  const filtering = q !== '';

  const list = useMemo(() => {
    if (!filtering) return options;
    return options
      .map((o, i) => ({ o, r: rank(o, q), i }))
      .filter((x) => x.r < 99)
      .sort((a, b) => a.r - b.r || a.i - b.i)
      .map((x) => x.o);
  }, [options, q, filtering]);

  // Активный пункт всегда в пределах списка (список мог сузиться)
  const safeActive = list.length ? Math.min(active, list.length - 1) : -1;

  useEffect(() => {
    if (!open || safeActive < 0) return;
    document.getElementById(`${uid}-opt-${safeActive}`)?.scrollIntoView({ block: 'nearest' });
  }, [open, safeActive, uid]);

  const openList = () => {
    if (disabled) return;
    setOpen(true);
  };

  const pick = (opt) => {
    onChange(opt.value);
    setQuery(null);
    setOpen(false);
  };

  const finishTyping = () => {
    if (query != null) {
      const exact = options.find((o) => norm(o.label) === q);
      if (exact) onChange(exact.value);
    }
    setQuery(null);
    setOpen(false);
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) {
        setActive(Math.max(0, options.findIndex((o) => o.value === value)));
        openList();
        return;
      }
      if (!list.length) return;
      const step = e.key === 'ArrowDown' ? 1 : -1;
      setActive((safeActive + step + list.length) % list.length);
    } else if (e.key === 'Enter') {
      if (open && safeActive >= 0) {
        e.preventDefault(); // Enter в открытом списке выбирает пункт, а не отправляет форму
        pick(list[safeActive]);
      }
    } else if (e.key === 'Escape') {
      if (open) {
        e.preventDefault();
        setQuery(null);
        setOpen(false);
      }
    }
  };

  // Дерево заголовков групп — только когда список не отфильтрован
  const rows = [];
  list.forEach((opt, idx) => {
    if (!filtering && opt.group && opt.group !== list[idx - 1]?.group) {
      rows.push(
        <li key={`g-${opt.group}`} role="presentation" className="type-tag px-4 pb-1 pt-3 text-[11px] tracking-[0.14em] text-gray-500 first:pt-2">
          {opt.group}
        </li>,
      );
    }
    rows.push(
      <li
        key={opt.value}
        id={`${uid}-opt-${idx}`}
        role="option"
        aria-selected={opt.value === value}
        // mouseDown, а не click: иначе поле теряет фокус раньше, чем срабатывает выбор
        onMouseDown={(e) => { e.preventDefault(); pick(opt); }}
        onMouseEnter={() => setActive(idx)}
        className={`flex cursor-pointer items-center justify-between gap-3 px-4 py-2 text-sm ${
          idx === safeActive ? 'bg-sw-blue/25 text-white' : 'text-gray-200'
        } ${opt.value === value ? 'font-semibold' : ''}`}
      >
        <span className="min-w-0 truncate">{opt.label}</span>
        <span className="flex shrink-0 items-center gap-2 text-[12px] text-gray-500">
          {filtering && opt.group ? <span>{opt.group}</span> : null}
          {opt.mark ? <span className={opt.mark === '✓' ? 'text-sw-blue' : ''}>{opt.mark}</span> : null}
        </span>
      </li>,
    );
  });

  return (
    <div ref={wrapRef} className={`group relative flex min-w-0 flex-1 flex-col gap-1.5 ${disabled ? 'opacity-50' : ''}`}>
      <label htmlFor={inputId} className="type-tag flex items-center gap-1.5 text-[12px] tracking-[0.14em] text-gray-500">
        {Icon ? <Icon className="h-3.5 w-3.5" /> : null}
        {label}
      </label>
      <div className="relative">
        <input
          ref={inputRef}
          id={inputId}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={open && safeActive >= 0 ? `${uid}-opt-${safeActive}` : undefined}
          autoComplete="off"
          spellCheck={false}
          disabled={disabled}
          placeholder={placeholder}
          value={query ?? selected?.label ?? ''}
          onChange={(e) => { setQuery(e.target.value); setActive(0); setOpen(true); }}
          onFocus={(e) => {
            e.currentTarget.select(); // сразу можно печатать поверх выбранного
            setActive(Math.max(0, options.findIndex((o) => o.value === value)));
            openList();
          }}
          onBlur={finishTyping}
          onKeyDown={onKeyDown}
          className="trip-select w-full rounded-xl border border-white/12 bg-[#0b1526]/80 py-3 pl-4 pr-16 text-sm text-white outline-none transition-colors placeholder:text-gray-600 hover:border-white/30 focus:border-sw-blue disabled:cursor-not-allowed"
        />
        {selected?.mark === '✓' && query == null && (
          <span aria-hidden="true" className="pointer-events-none absolute right-10 top-1/2 -translate-y-1/2 text-sm text-sw-blue">✓</span>
        )}
        <button
          type="button"
          tabIndex={-1}
          aria-label={open ? `Close ${label} list` : `Open ${label} list`}
          // mouseDown не отдаёт фокус кнопке, поэтому поле не «мигает» закрытием
          onMouseDown={(e) => {
            e.preventDefault();
            if (open) { setQuery(null); setOpen(false); } else { inputRef.current?.focus(); openList(); }
          }}
          className="absolute right-0 top-0 flex h-full w-11 items-center justify-center text-gray-500 hover:text-gray-300"
        >
          <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>

        {open && (
          <ul
            id={listId}
            role="listbox"
            aria-label={label}
            className="absolute left-0 right-0 top-full z-40 mt-2 max-h-72 overflow-y-auto [color-scheme:dark] rounded-xl border border-white/15 bg-[#0b1526] py-1 shadow-2xl shadow-black/60"
          >
            {rows}
            {!list.length && <li role="presentation" className="px-4 py-3 text-sm text-gray-500">No matches — try another spelling</li>}
          </ul>
        )}
      </div>
    </div>
  );
}
