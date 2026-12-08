import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowsOutSimple, MapPin, X } from '@phosphor-icons/react';

export default function AlbumViewerModal({
  albumId,
  albums,
  photos,
  onSelectAlbum,
  onOpenPhoto,
  onClose,
}) {
  const isOpen = Boolean(albumId);
  const currentAlbum = albumId === 'all' ? null : albums.find((a) => a.id === albumId);
  const visiblePhotos =
    albumId === 'all' ? photos : photos.filter((p) => p.albumId === albumId);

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

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          role="dialog"
          aria-modal="true"
          aria-label={currentAlbum ? currentAlbum.title : '全部珍藏影像'}
          className="fixed inset-0 z-50 bg-[var(--bg-canvas)] flex flex-col"
        >
          {/* 顶部画册导航条 */}
          <div className="shrink-0 h-16 bg-[var(--bg-canvas)]/95 backdrop-blur-md border-b border-[var(--line-subtle)] px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto h-full flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs text-[var(--accent)] shrink-0">
                    {currentAlbum ? currentAlbum.volume : 'ALL VOLUMES'}
                  </span>
                  <h2 className="text-base sm:text-lg font-semibold text-[var(--ink-primary)] truncate">
                    {currentAlbum ? currentAlbum.title : '全部珍藏影像'}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="合上相册集"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line-strong)] bg-white hover:border-[var(--accent)] text-[var(--ink-primary)] px-3.5 py-1.5 text-sm font-medium active:scale-[0.98] transition shrink-0"
              >
                <X size={16} />
                <span>合上画册</span>
              </button>
            </div>
          </div>

          {/* 内容滚动区 */}
          <div className="flex-1 overflow-y-auto gentle-scroll px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <div className="max-w-6xl mx-auto">
              {/* 相册切换胶囊 + 本卷导言 */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-8 border-b border-[var(--line-subtle)]">
                <div className="max-w-xl">
                  <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {currentAlbum
                      ? `${currentAlbum.period} · ${currentAlbum.location} · ${currentAlbum.summary}`
                      : `按时间收录我们全部 ${photos.length} 张合照，点击任意照片可全屏细看。`}
                  </p>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => onSelectAlbum('all')}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition whitespace-nowrap ${
                      albumId === 'all'
                        ? 'bg-[var(--accent)] text-white'
                        : 'bg-white border border-[var(--line-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    全部（{photos.length}）
                  </button>
                  {albums.map((alb) => (
                    <button
                      key={alb.id}
                      type="button"
                      onClick={() => onSelectAlbum(alb.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition whitespace-nowrap ${
                        albumId === alb.id
                          ? 'bg-[var(--accent)] text-white'
                          : 'bg-white border border-[var(--line-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {alb.title}
                    </button>
                  ))}
                </div>
              </div>

              {/* 尊重横图 4:3 与竖图 3:4 真实比例，同时保证每行满幅平衡、绝无半屏空洞 */}
              <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-9 items-start">
                {(() => {
                  // 按成对智能分配 12 列宽度：横+竖=7+5，同朝向成对=6+6，落单居中
                  const spans = [];
                  for (let i = 0; i < visiblePhotos.length; i += 2) {
                    const a = visiblePhotos[i];
                    const b = visiblePhotos[i + 1];
                    if (!b) {
                      spans.push(
                        a.orientation === 'landscape'
                          ? 'md:col-span-8 md:col-start-3'
                          : 'md:col-span-6 md:col-start-4'
                      );
                    } else if (a.orientation !== b.orientation) {
                      spans.push(a.orientation === 'landscape' ? 'md:col-span-7' : 'md:col-span-5');
                      spans.push(b.orientation === 'landscape' ? 'md:col-span-7' : 'md:col-span-5');
                    } else {
                      spans.push('md:col-span-6');
                      spans.push('md:col-span-6');
                    }
                  }

                  return visiblePhotos.map((photo, idx) => {
                    const isLandscape = photo.orientation === 'landscape';
                    const aspectClass = isLandscape ? 'aspect-[4/3]' : 'aspect-[3/4]';

                    return (
                      <motion.figure
                        key={photo.id}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.48,
                          delay: Math.min(idx * 0.06, 0.3),
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={`${spans[idx]} photo-mount rounded-[8px] p-3 sm:p-4`}
                      >
                        <button
                          type="button"
                          onClick={() => onOpenPhoto(photo.id, visiblePhotos)}
                          className="group relative block w-full overflow-hidden rounded-[4px] bg-[var(--bg-tint)]"
                          aria-label={`全屏查看 ${photo.title}`}
                        >
                          <img
                            src={photo.src}
                            alt={photo.title}
                            className={`w-full ${aspectClass} object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-out`}
                          />
                          <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/90 text-[var(--ink-primary)] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <ArrowsOutSimple size={15} />
                          </span>
                        </button>

                        <figcaption className="mt-4 px-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="text-base font-semibold text-[var(--ink-primary)]">
                              {photo.title}
                            </h3>
                            <span className="font-mono text-xs tabular-nums text-[var(--ink-muted)] inline-flex items-center gap-1">
                              <MapPin size={12} className="text-[var(--accent)]" />
                              {photo.date} · {photo.place}
                            </span>
                          </div>
                          <p className="mt-2 text-sm text-[var(--ink-secondary)] leading-relaxed">
                            {photo.note}
                          </p>
                        </figcaption>
                      </motion.figure>
                    );
                  });
                })()}
              </div>

              {visiblePhotos.length === 0 && (
                <div className="py-20 text-center text-sm text-[var(--ink-secondary)]">
                  这本相册暂时还没有收录照片，准备好新合照后随时放进来吧。
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
