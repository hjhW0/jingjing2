import { motion } from 'motion/react';
import { ArrowUpRight, Images } from '@phosphor-icons/react';

export default function AlbumShelf({ albums, photos, onOpenAlbum }) {
  const photoMap = Object.fromEntries(photos.map((p) => [p.id, p]));

  return (
    <section id="albums" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* 板块头部：纵向堆栈，不滥用 eyebrow */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--ink-primary)]">
              相册集
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--ink-secondary)] max-w-[46ch]">
              把不同季节和城市的合照装订成册，点开一本，慢慢翻看那一程的光影。
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenAlbum('all')}
            className="self-start sm:self-auto inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] bg-white hover:border-[var(--accent)] hover:text-[var(--accent)] text-[var(--ink-primary)] px-4 py-2 text-sm font-medium active:scale-[0.98] transition whitespace-nowrap"
          >
            <Images size={16} />
            <span>全部影像（{photos.length} 张）</span>
          </button>
        </div>

        {/* 精装相册封面网格 */}
        <div className="mt-9 grid grid-cols-1 md:grid-cols-3 gap-7">
          {albums.map((album, idx) => {
            const albumPhotos = photos.filter((p) => p.albumId === album.id);
            const cover = photoMap[album.coverPhotoId] || albumPhotos[0] || photos[0];

            return (
              <motion.article
                key={album.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.52,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full"
              >
                <button
                  type="button"
                  onClick={() => onOpenAlbum(album.id)}
                  className="album-book group w-full h-full text-left rounded-[8px] overflow-hidden flex flex-col focus-visible:outline-2"
                >
                  {/* 顶部色条模拟精装书脊 */}
                  <div
                    className="h-1.5 w-full"
                    style={{ backgroundColor: album.spineTone }}
                    aria-hidden="true"
                  />

                  {/* 装裱封面图 */}
                  <div className="p-3.5 pb-0">
                    <div className="overflow-hidden rounded-[4px] aspect-[4/3] bg-[var(--bg-tint)]">
                      {cover && (
                        <img
                          src={cover.src}
                          alt={album.title}
                          loading="lazy"
                          className={`w-full h-full object-cover ${
                            cover.orientation === 'portrait' ? 'object-[center_26%]' : 'object-center'
                          } group-hover:scale-[1.03] transition-transform duration-700 ease-out`}
                        />
                      )}
                    </div>
                  </div>

                  {/* 相册元信息 */}
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 font-mono text-xs tabular-nums text-[var(--ink-muted)]">
                      <span>{album.volume}</span>
                      <span>{albumPhotos.length} 张</span>
                    </div>

                    <h3 className="mt-2.5 text-lg font-semibold text-[var(--ink-primary)] group-hover:text-[var(--accent)] transition-colors">
                      {album.title}
                    </h3>

                    <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                      {album.period} · {album.location}
                    </p>

                    <p className="mt-3 text-sm text-[var(--ink-secondary)] leading-relaxed flex-1">
                      {album.summary}
                    </p>

                    <div className="mt-5 pt-3.5 border-t border-[var(--line-subtle)] flex items-center justify-between text-sm font-medium text-[var(--accent)]">
                      <span>翻开这本图集</span>
                      <ArrowUpRight
                        size={16}
                        className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      />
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
