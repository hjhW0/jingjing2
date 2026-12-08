import { useCallback, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle, Eye, Shuffle, Sparkle } from '@phosphor-icons/react';
import { MEMORY_SLIPS } from '../data/letters';

const GRID = 3;
const SOLVED = [0, 1, 2, 3, 4, 5, 6, 7, 8]; // 8 代表空格

function getNeighbors(emptyIndex) {
  const row = Math.floor(emptyIndex / GRID);
  const col = emptyIndex % GRID;
  const result = [];
  if (row > 0) result.push(emptyIndex - GRID);
  if (row < GRID - 1) result.push(emptyIndex + GRID);
  if (col > 0) result.push(emptyIndex - 1);
  if (col < GRID - 1) result.push(emptyIndex + 1);
  return result;
}

// 从还原状态执行合法随机移动，数学上 100% 保证可解
function createSolvableBoard(steps = 36) {
  const board = [...SOLVED];
  let emptyIdx = 8;
  let prevEmpty = -1;

  for (let i = 0; i < steps; i += 1) {
    const candidates = getNeighbors(emptyIdx).filter((n) => n !== prevEmpty);
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    board[emptyIdx] = board[pick];
    board[pick] = 8;
    prevEmpty = emptyIdx;
    emptyIdx = pick;
  }

  // 防止偶然回到已完成态
  if (board.every((v, idx) => v === SOLVED[idx])) {
    board[8] = board[7];
    board[7] = 8;
  }
  return board;
}

function isBoardSolved(board) {
  return board.every((v, idx) => v === SOLVED[idx]);
}

export default function MemoryPlayroom({ photos }) {
  const [selectedPhotoId, setSelectedPhotoId] = useState(photos[0]?.id || '');
  const [board, setBoard] = useState(() => createSolvableBoard(32));
  const [moves, setMoves] = useState(0);
  const [showHint, setShowHint] = useState(false);

  const [slipIndex, setSlipIndex] = useState(0);

  const selectedPhoto = useMemo(
    () => photos.find((p) => p.id === selectedPhotoId) || photos[0],
    [photos, selectedPhotoId]
  );

  const solved = useMemo(() => isBoardSolved(board), [board]);

  const handleReset = useCallback(() => {
    setBoard(createSolvableBoard(32));
    setMoves(0);
    setShowHint(false);
  }, []);

  const handleSelectPhoto = (id) => {
    setSelectedPhotoId(id);
    setBoard(createSolvableBoard(32));
    setMoves(0);
    setShowHint(false);
  };

  const handleTileClick = (index) => {
    if (solved) return;
    const emptyIdx = board.indexOf(8);
    if (!getNeighbors(emptyIdx).includes(index)) return;

    const next = [...board];
    next[emptyIdx] = next[index];
    next[index] = 8;
    setBoard(next);
    setMoves((m) => m + 1);
  };

  const handleDrawSlip = () => {
    if (MEMORY_SLIPS.length <= 1) return;
    let next = slipIndex;
    while (next === slipIndex) {
      next = Math.floor(Math.random() * MEMORY_SLIPS.length);
    }
    setSlipIndex(next);
  };

  const activeSlip = MEMORY_SLIPS[slipIndex];

  return (
    <section
      id="playroom"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[var(--bg-tint)]/55 border-t border-[var(--line-subtle)]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-xl">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--ink-primary)]">
            画册尾页 · 小彩蛋
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--ink-secondary)]">
            用我们的合照拼一幅九宫格，或者随手抽一张藏在信里的旧句。
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* 左侧：3×3 真实照片滑块拼图 */}
          <div className="lg:col-span-7 bg-white border border-[var(--line-subtle)] rounded-[8px] p-5 sm:p-7 flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold text-[var(--ink-primary)]">
                  合照九宫格拼图
                </h3>
                <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
                  点击空格旁边的图块即可滑动 · 当前步数{' '}
                  <span className="font-mono tabular-nums font-medium text-[var(--accent)]">
                    {moves}
                  </span>
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowHint((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition whitespace-nowrap ${
                    showHint
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                      : 'border-[var(--line-strong)] bg-white text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <Eye size={14} />
                  <span>{showHint ? '收起原图' : '对照原图'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line-strong)] bg-white hover:border-[var(--accent)] text-[var(--ink-primary)] px-3 py-1.5 text-xs font-medium active:scale-[0.98] transition whitespace-nowrap"
                >
                  <Shuffle size={14} />
                  <span>重新打乱</span>
                </button>
              </div>
            </div>

            {/* 选照片缩略条：移动端自适应网格，无横向滚动条 */}
            <div className="mt-4 grid grid-cols-6 sm:flex sm:flex-wrap items-center gap-2">
              {photos.map((photo) => {
                const active = photo.id === selectedPhoto?.id;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => handleSelectPhoto(photo.id)}
                    aria-label={`选择照片拼图：${photo.title}`}
                    className={`aspect-square w-full sm:w-11 sm:h-11 rounded-[6px] overflow-hidden shrink-0 border-2 transition ${
                      active
                        ? 'border-[var(--accent)] scale-[1.03]'
                        : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.title}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>

            {/* 拼图主体 */}
            <div className="mt-5 flex flex-col sm:flex-row items-center gap-5">
              <div className="relative w-full max-w-[300px] aspect-square rounded-[6px] overflow-hidden bg-[var(--bg-tint)] p-1.5 border border-[var(--line-subtle)] shrink-0">
                <div className="w-full h-full grid grid-cols-3 grid-rows-3 gap-1">
                  {board.map((tileValue, idx) => {
                    if (tileValue === 8 && !solved) {
                      return (
                        <div
                          key="empty"
                          className="rounded-[3px] bg-[var(--bg-canvas)] border border-dashed border-[var(--line-strong)]"
                          aria-hidden="true"
                        />
                      );
                    }

                    const origRow = Math.floor(tileValue / GRID);
                    const origCol = tileValue % GRID;
                    const bgPosX = (origCol / (GRID - 1)) * 100;
                    const bgPosY = (origRow / (GRID - 1)) * 100;

                    return (
                      <button
                        key={tileValue}
                        type="button"
                        onClick={() => handleTileClick(idx)}
                        aria-label={`拼图块 ${tileValue + 1}`}
                        className="relative rounded-[3px] overflow-hidden active:scale-[0.97] transition-transform focus-visible:outline-2"
                        style={{
                          backgroundImage: `url(${selectedPhoto?.src})`,
                          backgroundSize: '300% 300%',
                          backgroundPosition: `${bgPosX}% ${bgPosY}%`,
                        }}
                      />
                    );
                  })}
                </div>

                {/* 原图半透明对照层 */}
                {showHint && !solved && (
                  <div className="absolute inset-1.5 rounded-[4px] overflow-hidden pointer-events-none">
                    <img
                      src={selectedPhoto?.src}
                      alt="原图对照"
                      className="w-full h-full object-cover opacity-90"
                    />
                  </div>
                )}
              </div>

              <div className="flex-1 text-left w-full">
                <p className="text-xs font-mono tabular-nums text-[var(--ink-muted)]">
                  {selectedPhoto?.date} · {selectedPhoto?.place}
                </p>
                <p className="mt-1 text-base font-semibold text-[var(--ink-primary)]">
                  {selectedPhoto?.title}
                </p>
                <p className="mt-2 text-sm text-[var(--ink-secondary)] leading-relaxed">
                  {selectedPhoto?.note}
                </p>

                {solved && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-3.5 rounded-[6px] bg-[var(--accent-soft)] text-[var(--accent)] text-sm"
                  >
                    <p className="font-semibold flex items-center gap-1.5">
                      <CheckCircle size={17} weight="fill" />
                      <span>拼好啦，共用了 {moves} 步</span>
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-primary)]">
                      “在有你可选的所有选择里，我永远都选择你。”
                    </p>
                  </motion.div>
                )}
              </div>
            </div>
          </div>

          {/* 右侧：回忆签筒 */}
          <div className="lg:col-span-5 bg-white border border-[var(--line-subtle)] rounded-[8px] p-5 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-[var(--ink-primary)]">
                  回忆签筒
                </h3>
                <span className="font-mono text-xs tabular-nums text-[var(--ink-muted)]">
                  {String(slipIndex + 1).padStart(2, '0')} / {String(MEMORY_SLIPS.length).padStart(2, '0')}
                </span>
              </div>
              <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                随机重温一句写给彼此的话
              </p>
            </div>

            <div className="my-7 min-h-[168px] rounded-[6px] bg-[var(--bg-canvas)] border border-[var(--line-subtle)] p-6 flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={slipIndex}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="font-serif-cn text-lg leading-[1.9] text-[var(--ink-primary)]">
                    “{activeSlip.text}”
                  </p>
                  <p className="mt-4 text-xs text-[var(--ink-muted)] text-right">
                    {activeSlip.source}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={handleDrawSlip}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white px-5 py-2.5 text-sm font-medium active:scale-[0.98] transition"
            >
              <Sparkle size={16} weight="fill" />
              <span>再抽一张回忆签</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
