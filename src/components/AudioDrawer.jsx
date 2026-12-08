import { AnimatePresence, motion } from 'motion/react';
import {
  Pause,
  Play,
  SkipBack,
  SkipForward,
  SpeakerHigh,
  SpeakerSlash,
  X,
} from '@phosphor-icons/react';

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec <= 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function AudioDrawer({ open, player, onClose }) {
  const progress = player.duration > 0 ? (player.currentTime / player.duration) * 100 : 0;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-x-0 top-16 bottom-0 z-20 bg-[var(--ink-primary)]/15"
          />

          <motion.aside
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-[74px] right-4 sm:right-6 z-40 w-[calc(100vw-2rem)] max-w-[360px] rounded-[10px] bg-white border border-[var(--line-strong)] p-5"
            aria-label="轻音乐歌单"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-[var(--ink-primary)]">
                  画册伴奏
                </p>
                <p className="text-xs text-[var(--ink-secondary)]">
                  翻阅照片与读信时的轻柔纯音乐
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="关闭播放器"
                className="w-8 h-8 rounded-full hover:bg-[var(--bg-tint)] text-[var(--ink-secondary)] flex items-center justify-center transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* 当前曲目 */}
            <div className="mt-4 flex items-center gap-3.5 p-3 rounded-[8px] bg-[var(--bg-canvas)] border border-[var(--line-subtle)]">
              <div className="w-14 h-14 rounded-[6px] overflow-hidden shrink-0 bg-[var(--bg-tint)]">
                <img
                  src={player.currentTrack.cover}
                  alt={player.currentTrack.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[var(--ink-primary)] truncate">
                  {player.currentTrack.title}
                </p>
                <p className="text-xs text-[var(--ink-secondary)] truncate mt-0.5">
                  {player.currentTrack.subtitle}
                </p>
                <p className="text-[11px] text-[var(--ink-muted)] truncate mt-1">
                  {player.currentTrack.note}
                </p>
              </div>
            </div>

            {/* 进度条 */}
            <div className="mt-4">
              <input
                type="range"
                min={0}
                max={player.duration || 100}
                step={0.5}
                value={player.currentTime}
                onChange={(e) => player.seek(Number(e.target.value))}
                aria-label="播放进度"
                className="film-range w-full"
                style={{
                  background: `linear-gradient(to right, var(--accent) ${progress}%, var(--bg-tint) ${progress}%)`,
                  height: '3px',
                  borderRadius: '9999px',
                }}
              />
              <div className="mt-1.5 flex items-center justify-between font-mono text-[11px] tabular-nums text-[var(--ink-muted)]">
                <span>{formatTime(player.currentTime)}</span>
                <span>{formatTime(player.duration)}</span>
              </div>
            </div>

            {/* 播放控制与音量 */}
            <div className="mt-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={player.prev}
                  aria-label="上一首"
                  className="w-9 h-9 rounded-full border border-[var(--line-subtle)] hover:border-[var(--accent)] text-[var(--ink-primary)] flex items-center justify-center transition-colors"
                >
                  <SkipBack size={16} weight="fill" />
                </button>
                <button
                  type="button"
                  onClick={player.togglePlay}
                  aria-label={player.isPlaying ? '暂停' : '播放'}
                  className="w-10 h-10 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white active:scale-[0.97] transition flex items-center justify-center"
                >
                  {player.isPlaying ? (
                    <Pause size={17} weight="fill" />
                  ) : (
                    <Play size={17} weight="fill" className="translate-x-[1px]" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={player.next}
                  aria-label="下一首"
                  className="w-9 h-9 rounded-full border border-[var(--line-subtle)] hover:border-[var(--accent)] text-[var(--ink-primary)] flex items-center justify-center transition-colors"
                >
                  <SkipForward size={16} weight="fill" />
                </button>
              </div>

              <div className="flex items-center gap-2 w-28">
                <button
                  type="button"
                  onClick={() => player.setVolume(player.volume > 0 ? 0 : 0.72)}
                  aria-label={player.volume > 0 ? '静音' : '恢复音量'}
                  className="text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                >
                  {player.volume === 0 ? <SpeakerSlash size={16} /> : <SpeakerHigh size={16} />}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={player.volume}
                  onChange={(e) => player.setVolume(Number(e.target.value))}
                  aria-label="音量调节"
                  className="film-range w-full"
                  style={{
                    background: `linear-gradient(to right, var(--ink-secondary) ${player.volume * 100}%, var(--bg-tint) ${player.volume * 100}%)`,
                    height: '3px',
                    borderRadius: '9999px',
                  }}
                />
              </div>
            </div>

            {player.error && (
              <p className="mt-3 text-xs text-[var(--seal)]">{player.error}</p>
            )}

            {/* 曲目列表 */}
            <div className="mt-4 pt-3 border-t border-[var(--line-subtle)] space-y-1">
              {player.tracks.map((track, idx) => {
                const active = idx === player.currentIndex;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => player.selectTrack(idx)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-[6px] text-left transition-colors ${
                      active
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'hover:bg-[var(--bg-canvas)] text-[var(--ink-primary)]'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">{track.title}</p>
                      <p className="text-[11px] text-[var(--ink-secondary)] truncate">
                        {track.subtitle}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] shrink-0 ml-2 opacity-80">
                      {active && player.isPlaying ? '播放中' : track.mood}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
