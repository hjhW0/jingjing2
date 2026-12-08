import { useState } from 'react';
import { Check, Plus, Trash } from '@phosphor-icons/react';

export default function WishJournal({ wishes, onToggleWish, onAddWish, onRemoveWish }) {
  const [draft, setDraft] = useState('');
  const [error, setError] = useState('');

  const doneCount = wishes.filter((w) => w.done).length;
  const percent = wishes.length > 0 ? Math.round((doneCount / wishes.length) * 100) : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) {
      setError('先写下一件想一起做的小事吧');
      return;
    }
    onAddWish(trimmed);
    setDraft('');
    setError('');
  };

  return (
    <section
      id="wishes"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-[var(--line-subtle)]"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* 左侧：进度与随手记下一件 */}
        <div className="lg:col-span-4">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--ink-primary)]">
            恋爱清单
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
            把画过的饼一件件慢慢实现，完成时就替它盖上那年那月的日期。
          </p>

          {/* 进度条 */}
          <div className="mt-6">
            <div className="flex items-baseline justify-between text-sm">
              <span className="text-[var(--ink-secondary)]">已共同完成</span>
              <span className="font-mono font-medium tabular-nums text-[var(--accent)]">
                {doneCount} / {wishes.length}
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full rounded-full bg-[var(--bg-tint)] overflow-hidden">
              <div
                className="h-full rounded-full bg-[var(--accent)] transition-all duration-500"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>

          {/* 新增一条 */}
          <form onSubmit={handleSubmit} className="mt-7 space-y-2">
            <label
              htmlFor="wish-input"
              className="block text-xs font-medium text-[var(--ink-primary)]"
            >
              临时记下一件新约定
            </label>
            <div className="flex gap-2">
              <input
                id="wish-input"
                type="text"
                value={draft}
                onChange={(e) => {
                  setDraft(e.target.value);
                  if (error) setError('');
                }}
                placeholder="例如：一起去看一次海边日出"
                className="flex-1 min-w-0 rounded-[6px] border border-[var(--line-strong)] bg-white px-3.5 py-2 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 rounded-[6px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white px-3.5 py-2 text-sm font-medium active:scale-[0.98] transition whitespace-nowrap shrink-0"
              >
                <Plus size={15} />
                <span>记下</span>
              </button>
            </div>
            {error ? (
              <p className="text-xs text-[var(--seal)]">{error}</p>
            ) : (
              <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                网页添加会保存在当前浏览器；想跨设备永久同步，可写入 `src/data/wishes.js`。
              </p>
            )}
          </form>
        </div>

        {/* 右侧：干净手账清单列表 */}
        <div className="lg:col-span-8 bg-white border border-[var(--line-subtle)] rounded-[8px] divide-y divide-[var(--line-subtle)]">
          {wishes.map((item) => {
            const isCustom = item.id.startsWith('custom-');
            return (
              <div
                key={item.id}
                className="group flex items-center justify-between gap-4 px-5 py-4 hover:bg-[var(--bg-canvas)]/70 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onToggleWish(item.id)}
                  className="flex items-start sm:items-center gap-3.5 text-left flex-1 min-w-0"
                >
                  <span
                    className={`mt-0.5 sm:mt-0 w-5 h-5 rounded-[4px] border flex items-center justify-center shrink-0 transition-colors ${
                      item.done
                        ? 'bg-[var(--accent)] border-[var(--accent)] text-white'
                        : 'bg-white border-[var(--line-strong)] group-hover:border-[var(--accent)]'
                    }`}
                  >
                    {item.done && <Check size={13} weight="bold" />}
                  </span>
                  <span
                    className={`text-sm sm:text-[15px] leading-relaxed transition-colors ${
                      item.done
                        ? 'line-through text-[var(--ink-muted)]'
                        : 'text-[var(--ink-primary)]'
                    }`}
                  >
                    {item.text}
                  </span>
                </button>

                <div className="flex items-center gap-2 shrink-0">
                  {item.done && item.date && (
                    <span className="font-mono text-xs tabular-nums px-2 py-0.5 rounded-[4px] bg-[var(--accent-soft)] text-[var(--accent)]">
                      {item.date}
                    </span>
                  )}
                  {isCustom && (
                    <button
                      type="button"
                      onClick={() => onRemoveWish(item.id)}
                      aria-label={`删除心愿：${item.text}`}
                      className="p-1.5 text-[var(--ink-muted)] hover:text-[var(--seal)] transition-colors"
                    >
                      <Trash size={14} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
