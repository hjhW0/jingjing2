import { useMemo } from 'react';
import { CalendarBlank } from '@phosphor-icons/react';
import { SPECIAL_DATES } from '../data/couple';

function getDaysUntilNext(month, day) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let target = new Date(now.getFullYear(), month - 1, day);
  if (target < today) {
    target = new Date(now.getFullYear() + 1, month - 1, day);
  }
  const diffDays = Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  return {
    diffDays,
    nextYear: target.getFullYear(),
    dateText: `${String(month).padStart(2, '0')}.${String(day).padStart(2, '0')}`,
  };
}

export default function MilestonesStrip() {
  const computed = useMemo(() => {
    const items = SPECIAL_DATES.map((item) => ({
      ...item,
      ...getDaysUntilNext(item.month, item.day),
    }));
    const minDays = Math.min(...items.map((i) => i.diffDays));
    return items.map((item) => ({
      ...item,
      isNext: item.diffDays === minDays,
    }));
  }, []);

  return (
    <section
      aria-label="重要纪念日与生日"
      className="w-full bg-[var(--bg-tint)] border-y border-[var(--line-subtle)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-7">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-6 lg:gap-0 lg:divide-x divide-[var(--line-subtle)]">
          {computed.map((item, idx) => (
            <div
              key={item.id}
              className={`py-3.5 sm:py-1 ${
                idx === 0 ? 'lg:pr-6' : idx === computed.length - 1 ? 'lg:pl-6' : 'lg:px-6'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs tabular-nums text-[var(--ink-secondary)] flex items-center gap-1.5">
                  <CalendarBlank size={13} className="text-[var(--accent)]" />
                  {item.dateText}
                </span>
                {item.isNext ? (
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[var(--seal)] text-white whitespace-nowrap">
                    {item.diffDays === 0 ? '就是今天' : `最近 · ${item.diffDays} 天后`}
                  </span>
                ) : (
                  <span className="font-mono text-xs tabular-nums text-[var(--ink-muted)]">
                    还有 {item.diffDays} 天
                  </span>
                )}
              </div>

              <h2 className="mt-2 text-base font-semibold text-[var(--ink-primary)]">
                {item.title}
              </h2>
              <p className="mt-1 text-xs text-[var(--ink-secondary)] leading-relaxed">
                {item.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
