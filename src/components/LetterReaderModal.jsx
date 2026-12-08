import { useEffect, useMemo } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BookmarkSimple, Heart, Trash, X } from '@phosphor-icons/react';

export default function LetterReaderModal({
  letterId,
  letters,
  favorites,
  onSelectLetter,
  onToggleFavorite,
  onClose,
}) {
  const activeLetter = letters.find((l) => l.id === letterId) || null;
  const isOpen = Boolean(activeLetter);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const favoriteItems = useMemo(() => {
    const result = [];
    for (const key of favorites) {
      const [lid, idxStr] = key.split(':');
      const idx = Number(idxStr);
      const letter = letters.find((l) => l.id === lid);
      if (letter && letter.paragraphs[idx]) {
        result.push({
          key,
          letterTitle: letter.title,
          date: letter.date,
          text: letter.paragraphs[idx],
        });
      }
    }
    return result;
  }, [favorites, letters]);

  return (
    <AnimatePresence>
      {activeLetter && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          role="dialog"
          aria-modal="true"
          aria-label={activeLetter.title}
          className="fixed inset-0 z-50 bg-[var(--bg-canvas)] flex flex-col"
        >
          {/* 顶部阅读导航栏 */}
          <div className="shrink-0 h-16 bg-[var(--bg-canvas)]/95 backdrop-blur-md border-b border-[var(--line-subtle)] px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto h-full flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 overflow-x-auto">
                {letters.map((item) => {
                  const active = item.id === activeLetter.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectLetter(item.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition whitespace-nowrap ${
                        active
                          ? 'bg-[var(--accent)] text-white'
                          : 'bg-white border border-[var(--line-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {item.date} · {item.title}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="收起信纸"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line-strong)] bg-white hover:border-[var(--accent)] text-[var(--ink-primary)] px-3.5 py-1.5 text-sm font-medium active:scale-[0.98] transition shrink-0"
              >
                <X size={16} />
                <span>收起信纸</span>
              </button>
            </div>
          </div>

          {/* 信纸正文 + 右侧收藏金句 */}
          <div className="flex-1 overflow-y-auto gentle-scroll px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* 主信纸 */}
              <motion.article
                key={activeLetter.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-8 bg-white border border-[var(--line-subtle)] rounded-[8px] px-6 py-8 sm:px-11 sm:py-12"
              >
                <header className="pb-6 border-b border-[var(--line-subtle)] flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[var(--accent)]">
                      {activeLetter.direction} · {activeLetter.occasion}
                    </p>
                    <h2 className="mt-2 font-serif-cn text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)]">
                      {activeLetter.title}
                    </h2>
                    <p className="mt-2 font-mono text-xs tabular-nums text-[var(--ink-muted)]">
                      写于 {activeLetter.date} · 单击任意段落可划下收藏
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="w-11 h-11 rounded-full bg-[var(--seal)] text-white font-serif-cn text-base font-semibold flex items-center justify-center shrink-0"
                  >
                    {activeLetter.sealText}
                  </span>
                </header>

                <div className="mt-8 space-y-5 max-w-[62ch]">
                  {activeLetter.paragraphs.map((para, idx) => {
                    const lineKey = `${activeLetter.id}:${idx}`;
                    const saved = favorites.includes(lineKey);
                    return (
                      <button
                        key={lineKey}
                        type="button"
                        onClick={() => onToggleFavorite(lineKey)}
                        className="group block w-full text-left rounded-[4px] py-1 px-1.5 -mx-1.5 hover:bg-[var(--bg-canvas)] transition-colors"
                        aria-pressed={saved}
                      >
                        <p className="font-serif-cn text-[15.5px] sm:text-[16.5px] leading-[2.05] text-[var(--ink-primary)]">
                          <span className={saved ? 'letter-highlight px-0.5' : ''}>
                            {para}
                          </span>
                          <span
                            className={`inline-flex align-middle ml-2 transition-opacity ${
                              saved
                                ? 'opacity-100 text-[var(--seal)]'
                                : 'opacity-0 group-hover:opacity-60 text-[var(--ink-muted)]'
                            }`}
                            aria-hidden="true"
                          >
                            <Heart size={14} weight={saved ? 'fill' : 'regular'} />
                          </span>
                        </p>
                      </button>
                    );
                  })}
                </div>

                <footer className="mt-10 pt-6 border-t border-[var(--line-subtle)] flex justify-end">
                  <p className="font-serif-cn text-base leading-relaxed text-[var(--ink-primary)] whitespace-pre-line text-right">
                    {activeLetter.signOff}
                  </p>
                </footer>
              </motion.article>

              {/* 右侧：划下的金句夹 */}
              <aside className="lg:col-span-4 lg:sticky lg:top-6 bg-white border border-[var(--line-subtle)] rounded-[8px] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-[var(--line-subtle)]">
                  <div className="flex items-center gap-2 text-[var(--ink-primary)]">
                    <BookmarkSimple size={17} className="text-[var(--accent)]" />
                    <h3 className="text-sm font-semibold">划下的金句</h3>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-[var(--ink-muted)]">
                    {favoriteItems.length} 句
                  </span>
                </div>

                {favoriteItems.length === 0 ? (
                  <p className="mt-4 text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                    读到让你心动的句子时，轻轻点一下那一段，它会用松青色划线收进这里。
                  </p>
                ) : (
                  <ul className="mt-4 space-y-3.5 max-h-[54vh] overflow-y-auto gentle-scroll pr-1">
                    {favoriteItems.map((item) => (
                      <li
                        key={item.key}
                        className="pb-3.5 border-b border-[var(--line-subtle)] last:border-b-0 last:pb-0"
                      >
                        <p className="font-serif-cn text-sm text-[var(--ink-primary)] leading-relaxed">
                          “{item.text}”
                        </p>
                        <div className="mt-2 flex items-center justify-between text-[11px] text-[var(--ink-muted)]">
                          <span>
                            {item.date} · {item.letterTitle}
                          </span>
                          <button
                            type="button"
                            onClick={() => onToggleFavorite(item.key)}
                            aria-label="取消收藏该句"
                            className="hover:text-[var(--seal)] transition-colors p-1"
                          >
                            <Trash size={13} />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </aside>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
