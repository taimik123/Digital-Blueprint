import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Play, Pause, Volume2, VolumeX, RotateCcw, Maximize, Loader2, Sparkles } from 'lucide-react';

/* Minimal YouTube IFrame API surface (loaded lazily at runtime). */
type YTPlayer = {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getCurrentTime: () => number;
  getPlayerState: () => number;
  getIframe: () => HTMLIFrameElement;
  destroy: () => void;
};

type YTPlayerOptions = {
  videoId: string;
  width?: string | number;
  height?: string | number;
  playerVars: {
    autoplay: 0 | 1;
    controls: 0 | 1;
    rel: 0 | 1;
    modestbranding: 1;
    playsinline: 0 | 1;
    enablejsapi: 1;
    origin?: string;
    iv_load_policy: 1 | 3;
    fs: 0 | 1;
  };
  events: {
    onReady: (event: { target: YTPlayer }) => void;
    onStateChange: (event: { data: number; target: YTPlayer }) => void;
    onError: (event: { data: number }) => void;
  };
};

declare global {
  interface Window {
    YT?: { Player: new (el: string | HTMLElement, opts: YTPlayerOptions) => YTPlayer };
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<void> | null = null;

/** Loads the YouTube IFrame API once, shared across any callers. */
function loadYouTubeApi(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.YT?.Player) return Promise.resolve();
  if (apiPromise) return apiPromise;
  apiPromise = new Promise<void>((resolve) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      resolve();
    };
    if (!document.getElementById('yt-iframe-api')) {
      const tag = document.createElement('script');
      tag.id = 'yt-iframe-api';
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      document.body.appendChild(tag);
    }
  });
  return apiPromise;
}

export function extractYouTubeId(url: string): string | null {
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|v\/))([\w-]{11})/);
  return m ? m[1] : null;
}

type Props = {
  videoUrl: string;
  title?: string;
  watchLabel?: string;
  className?: string;
};

/**
 * Premium, brand-matched YouTube introduction video.
 * - Lazy-loads only when scrolled near the viewport (fast first paint).
 * - Attempts muted autoplay; falls back to a "Watch Introduction" button.
 * - Custom navy/gold controls: unmute, pause/resume, replay, fullscreen.
 * - Gracefully degrades to a native YouTube iframe if the API fails.
 */
export default function IntroVideo({ videoUrl, title, watchLabel = 'Watch Introduction', className = '' }: Props) {
  const videoId = extractYouTubeId(videoUrl);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const playerHostRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const autoplayTimerRef = useRef<number | null>(null);
  const apiTimeoutRef = useRef<number | null>(null);

  const [activated, setActivated] = useState(false);
  const [apiFailed, setApiFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [showButton, setShowButton] = useState(true);
  const [posterSrc, setPosterSrc] = useState<string | null>(null);

  // Resolve the best poster thumbnail (maxres → hq fallback).
  useEffect(() => {
    if (!videoId) return;
    const maxRes = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
    const hq = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
    const img = new Image();
    img.onload = () => setPosterSrc(img.naturalWidth > 120 ? maxRes : hq);
    img.onerror = () => setPosterSrc(hq);
    img.src = maxRes;
  }, [videoId]);

  // Lazy-activate when the section nears the viewport.
  useEffect(() => {
    if (!videoId) return;
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActivated(true);
            io.disconnect();
          }
        });
      },
      { rootMargin: '300px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [videoId]);

  // Create the player once activated.
  useEffect(() => {
    if (!activated || !videoId || playerRef.current || apiFailed) return;
    let cancelled = false;

    apiTimeoutRef.current = window.setTimeout(() => {
      if (!window.YT?.Player) setApiFailed(true);
    }, 4000);

    loadYouTubeApi()
      .then(() => {
        if (cancelled || !playerHostRef.current) return;
        const YT = window.YT;
        if (!YT?.Player) {
          setApiFailed(true);
          return;
        }
        if (apiTimeoutRef.current) window.clearTimeout(apiTimeoutRef.current);

        playerRef.current = new YT.Player(playerHostRef.current, {
          videoId,
          width: '100%',
          height: '100%',
          playerVars: {
            autoplay: 1,
            controls: 0,
            rel: 0,
            modestbranding: 1,
            playsinline: 1,
            enablejsapi: 1,
            origin: window.location.origin,
            iv_load_policy: 3,
            fs: 0,
          },
          events: {
            onReady: (e) => {
              const p = e.target;
              const iframe = p.getIframe();
              iframe.allow = 'autoplay; fullscreen; encrypted-media; picture-in-picture';
              iframe.setAttribute('allowfullscreen', '');
              iframe.loading = 'lazy';
              iframe.style.width = '100%';
              iframe.style.height = '100%';
              setReady(true);
              try {
                p.mute();
                p.playVideo();
              } catch {
                /* ignore */
              }
              autoplayTimerRef.current = window.setTimeout(() => {
                if (playerRef.current && playerRef.current.getPlayerState() !== 1) {
                  setShowButton(true);
                }
              }, 1200);
            },
            onStateChange: (e) => {
              if (e.data === 1) {
                setStarted(true);
                setPlaying(true);
                setShowButton(false);
              } else if (e.data === 2 || e.data === 0) {
                setPlaying(false);
              }
            },
            onError: () => setShowButton(true),
          },
        });
      })
      .catch(() => setApiFailed(true));

    return () => {
      cancelled = true;
      if (apiTimeoutRef.current) window.clearTimeout(apiTimeoutRef.current);
      if (autoplayTimerRef.current) window.clearTimeout(autoplayTimerRef.current);
    };
  }, [activated, videoId, apiFailed]);

  // Destroy the player on unmount.
  useEffect(() => {
    return () => {
      try {
        playerRef.current?.destroy();
      } catch {
        /* ignore */
      }
      playerRef.current = null;
    };
  }, []);

  const handleWatchClick = () => {
    const p = playerRef.current;
    if (!p) {
      setActivated(true);
      return;
    }
    try {
      p.mute();
      setMuted(true);
      p.seekTo(0, true);
      p.playVideo();
      setStarted(true);
      setShowButton(false);
    } catch {
      setApiFailed(true);
    }
  };

  const togglePlay = () => {
    const p = playerRef.current;
    if (!p) return;
    if (playing) p.pauseVideo();
    else p.playVideo();
  };

  const toggleMute = () => {
    const p = playerRef.current;
    if (!p) return;
    if (muted) {
      p.unMute();
      setMuted(false);
      if (!playing) p.playVideo();
    } else {
      p.mute();
      setMuted(true);
    }
  };

  const replay = () => {
    const p = playerRef.current;
    if (!p) return;
    p.seekTo(0, true);
    p.playVideo();
  };

  const goFullscreen = () => {
    const p = playerRef.current;
    if (!p) return;
    p.getIframe().requestFullscreen?.().catch(() => {});
  };

  if (!videoId) return null;

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <div className="mb-4 flex items-center justify-center gap-2">
        <span className="eyebrow flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5" /> Official Introduction
        </span>
      </div>

      <div className="relative mx-auto w-full max-w-4xl">
        {/* Gold glow halo */}
        <div className="absolute -inset-1 -z-10 rounded-[2rem] bg-gradient-to-r from-gold-500/30 via-gold-400/10 to-gold-500/30 blur-lg" />

        <div className="relative overflow-hidden rounded-3xl border border-gold-500/40 bg-navy-950 shadow-deep ring-1 ring-white/5">
          <div className="relative aspect-video w-full bg-navy-950">
            {/* Player host (replaced by the YouTube iframe) */}
            {!apiFailed && <div ref={playerHostRef} className="absolute inset-0" aria-label={title ?? 'Introduction video'} />}

            {/* Fallback native iframe if the IFrame API fails to load */}
            {apiFailed && (
              <iframe
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=1&rel=0&modestbranding=1&playsinline=1`}
                title={title ?? 'Introduction video'}
                allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            )}

            {/* Poster + Watch Introduction button (until the video starts) */}
            {(!started || showButton) && !apiFailed && (
              <button
                type="button"
                onClick={handleWatchClick}
                className="group absolute inset-0 z-10 flex flex-col items-center justify-center"
                aria-label={watchLabel}
              >
                {posterSrc && (
                  <img
                    src={posterSrc}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-500 group-hover:scale-105 group-hover:opacity-90"
                    loading="lazy"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-navy-950/20" />
                <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-b from-gold-400 to-gold-600 text-navy-950 shadow-gold transition group-hover:scale-110 animate-pulseGlow">
                  <Play className="h-9 w-9 translate-x-0.5" fill="currentColor" />
                </span>
                <span className="relative mt-5 text-center">
                  <span className="block font-display text-2xl font-extrabold text-white sm:text-3xl">
                    {watchLabel}
                  </span>
                  {title && <span className="mt-1 block text-sm text-gold-300">{title}</span>}
                </span>
              </button>
            )}

            {/* Loading indicator before the player is ready */}
            {activated && !ready && !apiFailed && !started && (
              <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-gold-400" />
              </div>
            )}

            {/* Custom branded controls — visible once the video has started */}
            {started && !apiFailed && (
              <div className="absolute inset-x-0 bottom-0 z-20 flex items-center gap-2 bg-gradient-to-t from-navy-950/95 to-transparent px-4 pb-3 pt-10">
                <CtrlButton onClick={togglePlay} label={playing ? 'Pause' : 'Play'}>
                  {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </CtrlButton>
                <CtrlButton onClick={toggleMute} label={muted ? 'Unmute' : 'Mute'}>
                  {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </CtrlButton>
                <CtrlButton onClick={replay} label="Replay">
                  <RotateCcw className="h-4 w-4" />
                </CtrlButton>
                <div className="ml-auto" />
                <CtrlButton onClick={goFullscreen} label="Fullscreen">
                  <Maximize className="h-4 w-4" />
                </CtrlButton>
              </div>
            )}

            {/* Brand badge */}
            <div className="pointer-events-none absolute left-3 top-3 z-20 flex items-center gap-1.5 rounded-full bg-navy-950/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-gold-300 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-400 animate-pulse" />
              Official Video
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CtrlButton({ onClick, label, children }: { onClick: () => void; label: string; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 backdrop-blur transition hover:border-gold-500/50 hover:bg-gold-500/15 hover:text-gold-300"
    >
      {children}
    </button>
  );
}
