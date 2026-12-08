import { useCallback, useEffect, useRef, useState } from 'react';

export function useAudioPlayer(tracks) {
  const audioRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.72);
  const [error, setError] = useState('');

  const currentTrack = tracks[currentIndex] || tracks[0];

  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'metadata';
    audio.volume = volume;
    audioRef.current = audio;

    const handleTime = () => setCurrentTime(audio.currentTime || 0);
    const handleMeta = () => {
      setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
      setError('');
    };
    const handleEnded = () => {
      setCurrentIndex((prev) => (prev + 1) % tracks.length);
    };
    const handleError = () => {
      setIsPlaying(false);
      setError('当前曲目加载失败，请切换其他曲目重试');
    };

    audio.addEventListener('timeupdate', handleTime);
    audio.addEventListener('loadedmetadata', handleMeta);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', handleTime);
      audio.removeEventListener('loadedmetadata', handleMeta);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      audio.src = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tracks.length]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    const wasPlaying = isPlaying;
    audio.src = currentTrack.src;
    audio.load();
    setCurrentTime(0);
    setDuration(0);
    setError('');

    if (wasPlaying) {
      audio.play().catch(() => {
        setIsPlaying(false);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex, currentTrack?.src]);

  const togglePlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    if (!audio.src) {
      audio.src = currentTrack.src;
    }

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
        setError('');
      } catch {
        setIsPlaying(false);
        setError('浏览器限制了自动播放，请再次点击播放');
      }
    }
  }, [currentTrack, isPlaying]);

  const pause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    setIsPlaying(false);
  }, []);

  const selectTrack = useCallback(async (index) => {
    const audio = audioRef.current;
    if (!audio || index < 0 || index >= tracks.length) return;

    if (index === currentIndex) {
      await togglePlay();
      return;
    }

    setCurrentIndex(index);
    audio.src = tracks[index].src;
    audio.load();
    try {
      await audio.play();
      setIsPlaying(true);
      setError('');
    } catch {
      setIsPlaying(false);
    }
  }, [currentIndex, togglePlay, tracks]);

  const next = useCallback(() => {
    const nextIdx = (currentIndex + 1) % tracks.length;
    selectTrack(nextIdx);
  }, [currentIndex, selectTrack, tracks.length]);

  const prev = useCallback(() => {
    const prevIdx = (currentIndex - 1 + tracks.length) % tracks.length;
    selectTrack(prevIdx);
  }, [currentIndex, selectTrack, tracks.length]);

  const seek = useCallback((nextTime) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(nextTime)) return;
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  }, []);

  const setVolume = useCallback((nextVol) => {
    const clamped = Math.max(0, Math.min(1, nextVol));
    setVolumeState(clamped);
    if (audioRef.current) {
      audioRef.current.volume = clamped;
    }
  }, []);

  return {
    tracks,
    currentIndex,
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    error,
    togglePlay,
    pause,
    selectTrack,
    next,
    prev,
    seek,
    setVolume,
  };
}
