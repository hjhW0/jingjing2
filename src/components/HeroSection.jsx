import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, MusicNotes } from '@phosphor-icons/react';
import { COUPLE } from '../data/couple';

function computeElapsed(startIso) {
  const start = new Date(startIso).getTime();
  const diff = Math.max(0, Date.now() - start);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export default function HeroSection({ heroCover, onOpenHeroPhoto, onOpenAudio, isPlaying }) {
  const [elapsed, setElapsed] = useState(() => computeElapsed(COUPLE.startDate));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setElapsed(computeElapsed(COUPLE.startDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="top"
      className="min-h-[calc(100dvh-4rem)] flex items-center py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center">
        {/* 左侧：克制凝练的叙事开篇 */}
        <motion.div
          initial={{ opacity: 0.92, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 order-2 lg:order-1"
        >
          <p className="font-mono text-xs tracking-[0.14em] text-[var(--accent)] tabular-nums">
            {COUPLE.startDateLabel} — NOW
          </p>

          <h1 className="mt-4 text-[clamp(2.1rem,4vw,3.45rem)] font-semibold leading-[1.16] tracking-[-0.025em] text-[var(--ink-primary)]">
            {COUPLE.title}
          </h1>

          <p className="mt-4 text-base text-[var(--ink-secondary)] leading-relaxed max-w-[38ch]">
            {COUPLE.subtitle}
          </p>

          {/* 相恋实时计时器 */}
          <div className="mt-7 pt-6 border-t border-[var(--line-subtle)]">
            <p className="text-xs text-[var(--ink-secondary)]">
              从重庆初见起，我们已一起走过
            </p>
            <div className="mt-2 flex items-baseline gap-2.5 flex-wrap tabular-nums">
              <span className="font-mono text-4xl sm:text-[2.75rem] font-semibold tracking-tight text-[var(--accent)] leading-none">
                {elapsed.days}
              </span>
              <span className="text-sm font-medium text-[var(--ink-primary)]">天</span>
              <span className="font-mono text-base sm:text-lg text-[var(--ink-secondary)] ml-1">
                {String(elapsed.hours).padStart(2, '0')}:
                {String(elapsed.minutes).padStart(2, '0')}:
                {String(elapsed.seconds).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* 操作按钮组 */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#albums"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white px-5 py-2.5 text-sm font-medium active:scale-[0.98] transition whitespace-nowrap"
            >
              <span>翻开相册集</span>
              <ArrowDownRight size={16} weight="regular" />
            </a>
            <button
              type="button"
              onClick={onOpenAudio}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] bg-white hover:border-[var(--accent)] text-[var(--ink-primary)] px-5 py-2.5 text-sm font-medium active:scale-[0.98] transition whitespace-nowrap"
            >
              <MusicNotes size={16} weight={isPlaying ? 'fill' : 'regular'} className="text-[var(--accent)]" />
              <span>{isPlaying ? '切换轻音乐' : '播放轻音乐'}</span>
            </button>
          </div>
        </motion.div>

        {/* 右侧：海边白色灯塔竖幅风景封面（完整保留灯塔与海浪，适配首屏高度） */}
        <motion.div
          initial={{ opacity: 0.92, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 order-1 lg:order-2 flex justify-center lg:justify-end"
        >
          <figure className="photo-mount w-full max-w-[440px] lg:max-w-[460px] p-3 sm:p-4 rounded-[8px]">
            <button
              type="button"
              onClick={onOpenHeroPhoto}
              className="group block w-full overflow-hidden rounded-[4px] bg-[var(--bg-tint)] focus-visible:outline-2"
              aria-label={`查看大图：${heroCover.title}`}
            >
              <img
                src={heroCover.src}
                alt={heroCover.title}
                className="w-full aspect-[4/5] max-h-[68dvh] object-cover object-top group-hover:scale-[1.018] transition-transform duration-700 ease-out"
              />
            </button>
            <figcaption className="mt-3 px-1 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-secondary)]">
              <span className="font-medium text-[var(--ink-primary)]">
                {heroCover.title}
              </span>
              <span className="font-mono tabular-nums text-[var(--ink-muted)]">
                {heroCover.date} · {heroCover.place}
              </span>
            </figcaption>
          </figure>
        </motion.div>
      </div>
    </section>
  );
}
