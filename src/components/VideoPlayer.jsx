import { useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

function Bar({ value, max, onScrub, label, className = "" }) {
  const barRef = useRef(null);
  const pct = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;

  const scrub = (clientX) => {
    const rect = barRef.current.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    onScrub(ratio);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      onScrub(Math.min(1, (value + (max || 0) * 0.05) / (max || 1)));
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      onScrub(Math.max(0, (value - (max || 0) * 0.05) / (max || 1)));
    }
  };

  return (
    <div
      ref={barRef}
      role="slider"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={Math.round(max || 0)}
      aria-valuenow={Math.round(value || 0)}
      tabIndex={0}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        scrub(e.clientX);
      }}
      onPointerMove={(e) => {
        if (e.buttons === 1) scrub(e.clientX);
      }}
      onKeyDown={onKeyDown}
      className={`group/bar relative h-3 cursor-pointer touch-none ${className}`}
    >
      <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-white/30">
        <div
          className="h-full rounded-full bg-white"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div
        className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-0 shadow transition-opacity group-hover/bar:opacity-100 group-focus/bar:opacity-100"
        style={{ left: `${pct}%` }}
      />
    </div>
  );
}

export function VideoPlayer({ src, className = "" }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [started, setStarted] = useState(false);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  const setVol = (ratio) => {
    const video = videoRef.current;
    if (!video) return;
    video.volume = ratio;
    video.muted = ratio === 0;
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
  };

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-slate-200/80 bg-black shadow-lg shadow-slate-900/5 ${className}`}
      onContextMenu={(e) => e.preventDefault()}
    >
      <video
        ref={videoRef}
        src={src}
        playsInline
        preload="metadata"
        className="block aspect-[9/16] w-full"
        onClick={togglePlay}
        onPlay={() => {
          setPlaying(true);
          setStarted(true);
        }}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onVolumeChange={(e) => {
          setMuted(e.currentTarget.muted);
          setVolume(e.currentTarget.volume);
        }}
        onEnded={() => setPlaying(false)}
      />

      {/* Botão central de play (antes do primeiro toque) */}
      {!started && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label="Reproduzir vídeo"
          className="absolute inset-0 grid place-items-center bg-black/20 transition-colors hover:bg-black/30"
        >
          <span className="grid h-16 w-16 place-items-center rounded-full bg-white/95 text-[#111827] shadow-xl transition-transform hover:scale-105 sm:h-20 sm:w-20">
            <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" />
          </span>
        </button>
      )}

      {/* Barra de controles: play, progresso e volume */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-3 pt-8 pb-2.5 sm:px-4 sm:pb-3">
        <div className="pointer-events-auto flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? "Pausar" : "Reproduzir"}
            className="shrink-0 text-white/90 transition-colors hover:text-white"
          >
            {playing ? (
              <Pause className="h-5 w-5 fill-current sm:h-6 sm:w-6" />
            ) : (
              <Play className="h-5 w-5 fill-current sm:h-6 sm:w-6" />
            )}
          </button>

          <Bar
            value={current}
            max={duration}
            label="Barra de progresso"
            className="flex-1"
            onScrub={(ratio) => {
              const video = videoRef.current;
              if (!video || !duration) return;
              video.currentTime = ratio * duration;
              setCurrent(ratio * duration);
            }}
          />

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted || volume === 0 ? "Ativar som" : "Silenciar"}
              className="text-white/90 transition-colors hover:text-white"
            >
              {muted || volume === 0 ? (
                <VolumeX className="h-5 w-5 sm:h-6 sm:w-6" />
              ) : (
                <Volume2 className="h-5 w-5 sm:h-6 sm:w-6" />
              )}
            </button>
            <Bar
              value={muted ? 0 : volume}
              max={1}
              label="Volume"
              className="w-14 sm:w-16 lg:w-20"
              onScrub={(ratio) => setVol(ratio)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
