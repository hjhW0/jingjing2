import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CaretLeft, CaretRight, MapPin, X } from '@phosphor-icons/react';

export default function PhotoLightbox({ photos, activeId, onClose, onSelect }) {
  const currentIndex = activeId ? photos.findIndex((p) => p.id === activeId) : -1;
  const activePhoto = currentIndex >= 0 ? photos[currentIndex] : null;

  useEffect(() => {
    if (!activePhoto) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      } else if (e.key === 'ArrowLeft' && photos.length > 1) {
        const prevIdx = (currentIndex - 1 + photos.length) % photos.length;
        onSelect(photos[prevIdx].id);
      } else if (e.key === 'ArrowRight' && photos.length > 1) {
        const nextIdx = (currentIndex + 1) % photos.length;
        onSelect(photos[nextIdx].id);
      }
    };

    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [activePhoto, currentIndex, onClose, onSelect, photos]);

  const handlePrev = () => {
    if (photos.length <= 1) return;
    const prevIdx = (currentIndex - 1 + photos.length) % photos.length;
    onSelect(photos[prevIdx].id);
  };

  const handleNext = () => {
    if (photos.length <= 1) return;
    const nextIdx = (currentIndex + 1) % photos.length;
    onSelect(photos[nextIdx].id);
  };

  return (
    <AnimatePresence>
      {activePhoto && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={onClose}
          className="fixed inset-0 z-[60] bg-[#0F181B]/94 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-6"
        >
          {/* 顶部栏 */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full mx-auto flex items-center justify-between text-white/85"
          >
            <span className="font-mono text-xs tabular-nums tracking-wider">
              {String(currentIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="关闭大图"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* 居中原图与左右切换 */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full mx-auto flex-1 min-h-0 flex items-center justify-center my-4"
          >
            {photos.length > 1 && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label="上一张"
                className="hidden sm:flex absolute left-0 z-10 w-11 h-11 rounded-full bg-white/12 hover:bg-white/22 text-white items-center justify-center transition-colors"
              >
                <CaretLeft size={20} />
              </button>
            )}

            <motion.img
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              src={activePhoto.src}
              alt={activePhoto.title}
              className="max-h-[70dvh] max-w-full sm:max-w-[calc(100%-7rem)] object-contain rounded-[6px]"
            />

            {photos.length > 1 && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="下一张"
                className="hidden sm:flex absolute right-0 z-10 w-11 h-11 rounded-full bg-white/12 hover:bg-white/22 text-white items-center justify-center transition-colors"
              >
                <CaretRight size={20} />
              </button>
            )}
          </div>

          {/* 底部说明与移动端切换 */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full mx-auto text-center text-white"
          >
            <h3 className="text-base sm:text-lg font-medium">{activePhoto.title}</h3>
            <p className="mt-1 font-mono text-xs text-white/65 inline-flex items-center gap-1.5 tabular-nums">
              <MapPin size={12} />
              {activePhoto.date} · {activePhoto.place}
            </p>
            <p className="mt-2 text-sm text-white/80 leading-relaxed max-w-xl mx-auto">
              {activePhoto.note}
            </p>

            {photos.length > 1 && (
              <div className="mt-4 flex sm:hidden items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="px-4 py-1.5 rounded-full bg-white/12 text-xs text-white"
                >
                  上一张
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-4 py-1.5 rounded-full bg-white/12 text-xs text-white"
                >
                  下一张
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
