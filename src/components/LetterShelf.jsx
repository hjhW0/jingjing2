import { motion } from 'motion/react';
import { EnvelopeSimpleOpen, Heart } from '@phosphor-icons/react';

export default function LetterShelf({ letters, favorites, onOpenLetter }) {
  return (
    <section
      id="letters"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[var(--bg-tint)]/55 border-t border-[var(--line-subtle)]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-xl">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--ink-primary)]">
            书信匣
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--ink-secondary)]">
            把写给彼此的长信仔细封存在信封里，想重温的时候再轻轻拆开。
          </p>
        </div>

        {/* 封存实体信封网格 */}
        <div className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-7">
          {letters.map((letter, idx) => {
            const favCount = favorites.filter((key) => key.startsWith(`${letter.id}:`)).length;

            return (
              <motion.article
                key={letter.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.52,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <button
                  type="button"
                  onClick={() => onOpenLetter(letter.id)}
                  className="album-book group w-full text-left rounded-[8px] overflow-hidden flex flex-col focus-visible:outline-2"
                >
                  {/* 顶部信封封口与火漆印章 */}
                  <div className="relative h-24 bg-[var(--bg-canvas)] border-b border-[var(--line-subtle)] px-6 pt-4 flex items-start justify-between overflow-hidden">
                    <span className="text-xs font-medium text-[var(--ink-secondary)]">
                      {letter.occasion}
                    </span>

                    {/* 邮戳框 */}
                    <span className="font-mono text-[11px] tabular-nums px-2 py-0.5 rounded-[4px] border border-[var(--line-strong)] text-[var(--ink-secondary)]">
                      {letter.stampText}
                    </span>

                    {/* 极简几何折痕线条 */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-14 opacity-45"
                      style={{
                        background:
                          'linear-gradient(to top right, transparent 49.4%, var(--line-strong) 49.8%, transparent 50.4%), linear-gradient(to top left, transparent 49.4%, var(--line-strong) 49.8%, transparent 50.4%)',
                      }}
                    />

                    {/* 中央朱砂火漆印章 */}
                    <span
                      aria-hidden="true"
                      className="absolute left-1/2 bottom-2.5 -translate-x-1/2 w-10 h-10 rounded-full bg-[var(--seal)] text-white font-serif-cn text-sm font-semibold flex items-center justify-center group-hover:scale-105 transition-transform"
                    >
                      {letter.sealText}
                    </span>
                  </div>

                  {/* 信封封面文案 */}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-[var(--accent)]">
                        {letter.direction}
                      </span>
                      <span className="font-mono tabular-nums text-[var(--ink-muted)]">
                        {letter.date}
                      </span>
                    </div>

                    <h3 className="mt-3 font-serif-cn text-xl sm:text-2xl font-semibold text-[var(--ink-primary)] group-hover:text-[var(--accent)] transition-colors">
                      {letter.title}
                    </h3>

                    <p className="mt-3 font-serif-cn text-sm sm:text-[15px] text-[var(--ink-secondary)] leading-relaxed">
                      “{letter.excerpt}”
                    </p>

                    <div className="mt-6 pt-4 border-t border-[var(--line-subtle)] flex items-center justify-between text-sm">
                      <span className="inline-flex items-center gap-1.5 font-medium text-[var(--accent)]">
                        <EnvelopeSimpleOpen size={16} />
                        <span>拆开这封信</span>
                      </span>

                      <span className="text-xs text-[var(--ink-muted)] inline-flex items-center gap-1">
                        {favCount > 0 ? (
                          <>
                            <Heart size={13} weight="fill" className="text-[var(--seal)]" />
                            <span>已划下 {favCount} 句</span>
                          </>
                        ) : (
                          <span>共 {letter.paragraphs.length} 段</span>
                        )}
                      </span>
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
