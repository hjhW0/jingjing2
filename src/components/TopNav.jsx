import { LockSimple, MusicNotes, Pause, Play } from '@phosphor-icons/react';
import { COUPLE } from '../data/couple';

const NAV_ITEMS = [
  { href: '#albums', label: '相册集' },
  { href: '#tickets', label: '车票' },
  { href: '#letters', label: '书信匣' },
  { href: '#wishes', label: '清单' },
  { href: '#playroom', label: '彩蛋' },
];

export default function TopNav({ player, audioOpen, onToggleAudio, onLock }) {
  return (
    <header className="sticky top-0 z-30 h-16 w-full bg-[var(--bg-canvas)]/92 backdrop-blur-md border-b border-[var(--line-subtle)]">
      <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        {/* 左侧标识 */}
        <a
          href="#top"
          className="flex items-center gap-2.5 shrink-0 text-[var(--ink-primary)] hover:text-[var(--accent)] transition-colors"
        >
          <span
            className="w-2 h-2 rounded-full bg-[var(--accent)]"
            aria-hidden="true"
          />
          <span className="font-semibold tracking-tight text-sm sm:text-base whitespace-nowrap">
            {COUPLE.brandMark}
          </span>
        </a>

        {/* 中间单行导航（桌面与大屏平板） */}
        <nav
          aria-label="主导航"
          className="hidden md:flex items-center gap-7 text-sm text-[var(--ink-secondary)]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[var(--ink-primary)] transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* 右侧：迷你音乐胶囊 + 重新上锁 */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center rounded-full border border-[var(--line-subtle)] bg-white p-1 pr-2.5">
            <button
              type="button"
              onClick={player.togglePlay}
              aria-label={player.isPlaying ? '暂停音乐' : '播放音乐'}
              className="w-7 h-7 rounded-full bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)] active:scale-[0.96] transition flex items-center justify-center shrink-0"
            >
              {player.isPlaying ? (
                <Pause size={13} weight="fill" />
              ) : (
                <Play size={13} weight="fill" className="translate-x-[0.5px]" />
              )}
            </button>
            <button
              type="button"
              onClick={onToggleAudio}
              aria-expanded={audioOpen}
              className="ml-2 flex items-center gap-1.5 text-xs font-medium text-[var(--ink-primary)] hover:text-[var(--accent)] transition-colors whitespace-nowrap"
            >
              <MusicNotes
                size={14}
                weight={player.isPlaying ? 'fill' : 'regular'}
                className={player.isPlaying ? 'text-[var(--accent)]' : 'text-[var(--ink-secondary)]'}
              />
              <span className="max-w-[78px] sm:max-w-[110px] truncate">
                {player.currentTrack?.title}
              </span>
            </button>
          </div>

          {COUPLE.password && (
            <button
              type="button"
              onClick={onLock}
              title="重新锁上画册"
              aria-label="重新锁上画册"
              className="w-9 h-9 rounded-full border border-[var(--line-subtle)] bg-white text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--line-strong)] active:scale-[0.97] transition flex items-center justify-center"
            >
              <LockSimple size={16} weight="regular" />
            </button>
          )}
        </div>
      </div>

      {/* 移动端紧凑横向锚点条 */}
      <nav
        aria-label="移动端导航"
        className="md:hidden w-full bg-[var(--bg-canvas)]/95 border-b border-[var(--line-subtle)] px-4 py-2 flex items-center justify-between text-xs text-[var(--ink-secondary)] overflow-x-auto"
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="px-2 py-0.5 whitespace-nowrap hover:text-[var(--accent)] transition-colors"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
