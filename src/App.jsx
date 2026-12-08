import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { COUPLE, HERO_COVER } from './data/couple';
import { ALBUMS } from './data/albums';
import { PHOTOS } from './data/photos';
import { LETTERS } from './data/letters';
import { TICKETS } from './data/tickets';
import { INITIAL_WISHES } from './data/wishes';
import { PLAYLIST } from './data/playlist';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import SpringGate from './components/SpringGate';
import TopNav from './components/TopNav';
import AudioDrawer from './components/AudioDrawer';
import HeroSection from './components/HeroSection';
import MilestonesStrip from './components/MilestonesStrip';
import AlbumShelf from './components/AlbumShelf';
import AlbumViewerModal from './components/AlbumViewerModal';
import PhotoLightbox from './components/PhotoLightbox';
import TicketLedger from './components/TicketLedger';
import LetterShelf from './components/LetterShelf';
import LetterReaderModal from './components/LetterReaderModal';
import WishJournal from './components/WishJournal';
import MemoryPlayroom from './components/MemoryPlayroom';

const SESSION_UNLOCK_KEY = 'hj_jingjing2_unlocked_v1';
const STORAGE_FAVS_KEY = 'hj_jingjing2_favs_v1';
const STORAGE_WISH_PATCH_KEY = 'hj_jingjing2_wish_patch_v1';

function readJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function getInitialUnlocked() {
  if (!COUPLE.password) return true;
  try {
    return window.sessionStorage.getItem(SESSION_UNLOCK_KEY) === '1';
  } catch {
    return false;
  }
}

export default function App() {
  const [unlocked, setUnlocked] = useState(getInitialUnlocked);
  const [audioOpen, setAudioOpen] = useState(false);
  const [activeAlbumId, setActiveAlbumId] = useState(null);
  const [activeLetterId, setActiveLetterId] = useState(null);
  const [lightbox, setLightbox] = useState({ photoId: null, scopePhotos: PHOTOS });

  const [favorites, setFavorites] = useState(() => readJson(STORAGE_FAVS_KEY, []));
  // 轻量交互补丁：仅记录本机勾选变化与临时新增项，代码里新增的 INITIAL_WISHES 始终自动出现
  const [wishPatch, setWishPatch] = useState(() =>
    readJson(STORAGE_WISH_PATCH_KEY, { overrides: {}, custom: [] })
  );

  const player = useAudioPlayer(PLAYLIST);

  const mergedWishes = useMemo(() => {
    const base = INITIAL_WISHES.map((item) => {
      const patch = wishPatch.overrides?.[item.id];
      return patch ? { ...item, ...patch } : item;
    });
    const custom = Array.isArray(wishPatch.custom) ? wishPatch.custom : [];
    return [...base, ...custom];
  }, [wishPatch]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_FAVS_KEY, JSON.stringify(favorites));
    } catch {
      // ignore
    }
  }, [favorites]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_WISH_PATCH_KEY, JSON.stringify(wishPatch));
    } catch {
      // ignore
    }
  }, [wishPatch]);

  const handleUnlock = () => {
    try {
      window.sessionStorage.setItem(SESSION_UNLOCK_KEY, '1');
    } catch {
      // ignore
    }
    setUnlocked(true);
  };

  const handleLock = () => {
    player.pause();
    setAudioOpen(false);
    setActiveAlbumId(null);
    setActiveLetterId(null);
    setLightbox({ photoId: null, scopePhotos: PHOTOS });
    try {
      window.sessionStorage.removeItem(SESSION_UNLOCK_KEY);
    } catch {
      // ignore
    }
    setUnlocked(false);
  };

  const handleOpenLightbox = (photoId, scopePhotos = PHOTOS) => {
    setLightbox({ photoId, scopePhotos });
  };

  const handleToggleFavorite = (lineKey) => {
    setFavorites((prev) =>
      prev.includes(lineKey) ? prev.filter((k) => k !== lineKey) : [...prev, lineKey]
    );
  };

  const handleToggleWish = (wishId) => {
    const now = new Date();
    const stamp = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}`;

    setWishPatch((prev) => {
      const isCustom = wishId.startsWith('custom-');
      if (isCustom) {
        return {
          ...prev,
          custom: (prev.custom || []).map((item) =>
            item.id === wishId
              ? { ...item, done: !item.done, date: !item.done ? stamp : '' }
              : item
          ),
        };
      }

      const baseItem = INITIAL_WISHES.find((w) => w.id === wishId);
      if (!baseItem) return prev;
      const currentDone =
        prev.overrides?.[wishId]?.done !== undefined
          ? prev.overrides[wishId].done
          : baseItem.done;
      const nextDone = !currentDone;

      return {
        ...prev,
        overrides: {
          ...(prev.overrides || {}),
          [wishId]: {
            done: nextDone,
            date: nextDone ? baseItem.date || stamp : '',
          },
        },
      };
    });
  };

  const handleAddWish = (text) => {
    setWishPatch((prev) => ({
      ...prev,
      custom: [
        ...(prev.custom || []),
        { id: `custom-${Date.now()}`, text, done: false, date: '' },
      ],
    }));
  };

  const handleRemoveWish = (wishId) => {
    setWishPatch((prev) => ({
      ...prev,
      custom: (prev.custom || []).filter((item) => item.id !== wishId),
    }));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100dvh] w-full bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
        <AnimatePresence mode="wait">
          {!unlocked ? (
            <SpringGate key="gate" onUnlock={handleUnlock} />
          ) : (
            <div key="main-app">
              <TopNav
                player={player}
                audioOpen={audioOpen}
                onToggleAudio={() => setAudioOpen((v) => !v)}
                onLock={handleLock}
              />

              <AudioDrawer
                open={audioOpen}
                player={player}
                onClose={() => setAudioOpen(false)}
              />

              <main>
                <HeroSection
                  heroCover={HERO_COVER}
                  onOpenHeroPhoto={() => handleOpenLightbox(HERO_COVER.id, [HERO_COVER])}
                  onOpenAudio={() => setAudioOpen(true)}
                  isPlaying={player.isPlaying}
                />

                <MilestonesStrip />

                <AlbumShelf
                  albums={ALBUMS}
                  photos={PHOTOS}
                  onOpenAlbum={setActiveAlbumId}
                />

                <TicketLedger
                  tickets={TICKETS}
                  onOpenPhoto={(id) => handleOpenLightbox(id, PHOTOS)}
                />

                <LetterShelf
                  letters={LETTERS}
                  favorites={favorites}
                  onOpenLetter={setActiveLetterId}
                />

                <WishJournal
                  wishes={mergedWishes}
                  onToggleWish={handleToggleWish}
                  onAddWish={handleAddWish}
                  onRemoveWish={handleRemoveWish}
                />

                <MemoryPlayroom photos={PHOTOS} />
              </main>

              <footer className="border-t border-[var(--line-subtle)] py-10 px-4 sm:px-6 lg:px-8 text-center">
                <p className="text-sm text-[var(--ink-secondary)]">
                  {COUPLE.boy} &amp; {COUPLE.girl} · 自 {COUPLE.startDateLabel} 起持续记录
                </p>
                <p className="mt-1.5 font-mono text-xs text-[var(--ink-muted)]">
                  慢慢又长长地爱你
                </p>
              </footer>

              {/* 点开式精装相册集展厅 */}
              <AlbumViewerModal
                albumId={activeAlbumId}
                albums={ALBUMS}
                photos={PHOTOS}
                onSelectAlbum={setActiveAlbumId}
                onOpenPhoto={(photoId, scope) => handleOpenLightbox(photoId, scope)}
                onClose={() => setActiveAlbumId(null)}
              />

              {/* 点开式静谧纸笺书信阅读室 */}
              <LetterReaderModal
                letterId={activeLetterId}
                letters={LETTERS}
                favorites={favorites}
                onSelectLetter={setActiveLetterId}
                onToggleFavorite={handleToggleFavorite}
                onClose={() => setActiveLetterId(null)}
              />

              {/* 全屏高清照片灯箱 */}
              <PhotoLightbox
                photos={lightbox.scopePhotos}
                activeId={lightbox.photoId}
                onClose={() => setLightbox((prev) => ({ ...prev, photoId: null }))}
                onSelect={(id) => setLightbox((prev) => ({ ...prev, photoId: id }))}
              />
            </div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
