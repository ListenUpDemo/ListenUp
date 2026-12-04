import { useLanguage } from "../../app/providers/LanguageProvider";
import { useEffect, useImperativeHandle, useRef, useState } from "react";
import type { CSSProperties, ReactNode, RefObject } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  Volume2,
  Headphones,
} from "lucide-react";
import { useApp } from "../../app/providers/AppProvider";
import type { AudioClip, Lesson } from "../../types";
import { ErrorState } from "../ui";
export const formatTime = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

export interface AudioControls {
  playClip: (clip: AudioClip) => void;
  seek: (seconds: number) => void;
}

export default function AudioPlayer({
  src,
  controlsRef,
  clipScope,
  onTimeChange,
  pronunciation,
  renderProgressMarker,
}: {
  src: string;
  controlsRef: RefObject<AudioControls | null>;
  clipScope?: string;
  onTimeChange: (time: number) => void;
  pronunciation?: Lesson["pronunciation"];
  renderProgressMarker?: (playing: boolean) => ReactNode;
}) {
  const { t } = useLanguage();
  const { preferences, setPreferences } = useApp();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState("");
  const [waiting, setWaiting] = useState(false);
  const progress = duration > 0 ? Math.min(100, (current / duration) * 100) : 0;
  const playRequest = useRef(0);
  const clip = useRef<AudioClip | null>(null);
  const pendingClip = useRef<AudioClip | null>(null);
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = preferences.speed;
      audioRef.current.volume = preferences.volume;
    }
  }, [preferences.speed, preferences.volume, audioRef]);
  useEffect(() => {
    clip.current = null;
    pendingClip.current = null;
    playRequest.current++;
    setCurrent(0);
    setDuration(0);
    setPlaying(false);
    setError("");
  }, [src]);
  useEffect(() => {
    pendingClip.current = null;
    if (clip.current) {
      clip.current = null;
      playRequest.current++;
      audioRef.current?.pause();
    }
  }, [clipScope]);
  const seek = (value: number) => {
    if (audioRef.current && duration) {
      clip.current = null;
      pendingClip.current = null;
      audioRef.current.currentTime = Math.max(0, Math.min(duration, value));
      setCurrent(audioRef.current.currentTime);
      onTimeChange(audioRef.current.currentTime);
    }
  };
  const play = async (audio: HTMLAudioElement) => {
    const request = ++playRequest.current;
    try {
      await audio.play();
    } catch (e) {
      if (
        request === playRequest.current &&
        (!(e instanceof DOMException) || e.name !== "AbortError")
      ) {
        clip.current = null;
        setError(
          t(
            "Không thể phát audio. Hãy thử tải lại.",
            "Could not play the audio. Try reloading it.",
          ),
        );
      }
    }
  };
  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    clip.current = null;
    pendingClip.current = null;
    if (audio.paused) void play(audio);
    else {
      playRequest.current++;
      audio.pause();
    }
  };
  const playClip = (segment: AudioClip) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.error || !Number.isFinite(audio.duration)) {
      pendingClip.current = segment;
      if (audio.error) {
        setError("");
        audio.load();
      }
      return;
    }
    const end = Math.min(segment.end, audio.duration);
    if (segment.start < 0 || segment.start >= end) return;
    clip.current = { start: segment.start, end };
    audio.currentTime = segment.start;
    void play(audio);
  };
  useImperativeHandle(controlsRef, () => ({ playClip, seek }));

  useEffect(() => {
    if (!playing || !clip.current) return;
    let frame = 0;
    const stopAtEnd = () => {
      const audio = audioRef.current;
      const segment = clip.current;
      if (!audio || !segment || audio.paused) return;
      if (audio.currentTime >= segment.end) {
        clip.current = null;
        audio.pause();
        audio.currentTime = segment.end;
      } else {
        frame = requestAnimationFrame(stopAtEnd);
      }
    };
    frame = requestAnimationFrame(stopAtEnd);
    return () => cancelAnimationFrame(frame);
  }, [playing, current]);
  return (
    <div className="audio-player card">
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration);
          setError("");
          const segment = pendingClip.current;
          pendingClip.current = null;
          if (segment) playClip(segment);
        }}
        onTimeUpdate={(e) => {
          const audio = e.currentTarget;
          if (clip.current && audio.currentTime >= clip.current.end) {
            const { end } = clip.current;
            clip.current = null;
            audio.pause();
            audio.currentTime = end;
          }
          setCurrent(audio.currentTime);
          onTimeChange(audio.currentTime);
        }}
        onSeeking={(e) => {
          const time = e.currentTarget.currentTime;
          setCurrent(time);
          if (
            clip.current &&
            (time < clip.current.start - 0.01 || time > clip.current.end)
          )
            clip.current = null;
        }}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          clip.current = null;
          setPlaying(false);
          setWaiting(false);
        }}
        onWaiting={() => setWaiting(true)}
        onCanPlay={() => setWaiting(false)}
        onPlaying={() => setWaiting(false)}
        onError={() => {
          clip.current = null;
          pendingClip.current = null;
          setPlaying(false);
          setWaiting(false);
          setError(
            t(
              "Không tải được audio. Kiểm tra kết nối và thử lại.",
              "Could not load the audio. Check your connection and try again.",
            ),
          );
        }}
      />
      <div className="flex-between">
        <span className="audio-label">
          <Headphones size={18} />
          {t(" LẮNG NGHE VÀ KHÁM PHÁ", " LISTEN AND EXPLORE")}
        </span>
        <span className="badge neutral">
          {pronunciation
            ? t("Tiếng Anh · Giọng tổng hợp", "English · Synthetic voice")
            : t("Hội thoại tiếng Anh", "English conversation")}
        </span>
      </div>
      <div className="audio-timeline">
        <span>{formatTime(current)}</span>
        <div
          className="audio-seek"
          style={{ "--audio-progress": `${progress}%` } as CSSProperties}
        >
          <div className="audio-seek-guide" aria-hidden="true" />
          <input
            type="range"
            aria-label={t("Vị trí phát audio", "Playback position")}
            aria-valuetext={t(
              `${formatTime(current)} trên ${formatTime(duration)}`,
              `${formatTime(current)} of ${formatTime(duration)}`,
            )}
            min="0"
            max={duration || 1}
            step="any"
            value={current}
            disabled={!duration || !!error}
            onChange={(e) => seek(Number(e.target.value))}
          />
          {renderProgressMarker && (
            <div className="audio-progress-marker" aria-hidden="true">
              {renderProgressMarker(playing && !waiting && !error)}
            </div>
          )}
        </div>
        <span>{formatTime(duration)}</span>
      </div>
      <div className="audio-controls">
        <div className="speed-control">
          <label htmlFor="playback-speed">{t("Tốc độ", "Speed")}</label>
          <select
            id="playback-speed"
            value={preferences.speed}
            onChange={(e) =>
              setPreferences({ ...preferences, speed: Number(e.target.value) })
            }
          >
            {[0.5, 0.75, 1, 1.25, 1.5, 2].map((speed) => (
              <option key={speed} value={speed}>
                {speed}×
              </option>
            ))}
          </select>
        </div>
        <div className="play-controls">
          <button
            className="icon-btn replay-button"
            aria-label={t("Tua lùi 10 giây", "Back 10 seconds")}
            disabled={!duration || !!error}
            onClick={() => seek(current - 10)}
          >
            <RotateCcw size={23} />
            <small>10</small>
          </button>
          <button
            className="main-play"
            aria-label={
              playing ? t("Tạm dừng", "Pause") : t("Phát audio", "Play audio")
            }
            onClick={toggle}
            disabled={!!error}
          >
            {playing ? (
              <Pause size={25} fill="currentColor" />
            ) : (
              <Play size={25} fill="currentColor" />
            )}
          </button>
          <button
            className="icon-btn replay-button"
            aria-label={t("Tua tiến 10 giây", "Forward 10 seconds")}
            disabled={!duration || !!error}
            onClick={() => seek(current + 10)}
          >
            <RotateCw size={23} />
            <small>10</small>
          </button>
        </div>
        <div className="volume-control">
          <Volume2 size={19} />
          <input
            aria-label={t("Âm lượng", "Volume")}
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={preferences.volume}
            onChange={(e) =>
              setPreferences({ ...preferences, volume: Number(e.target.value) })
            }
          />
        </div>
      </div>
      {pronunciation && (
        <details className="pronunciation-panel">
          <summary>
            {t("Luyện phát âm tiếng Anh", "Pronunciation practice")}
          </summary>
          <div>
            <p>
              <strong lang="en-US">{pronunciation.phrase}</strong>{" "}
              <span>{pronunciation.ipa}</span>
            </p>
            <p>
              {t(pronunciation.tip, pronunciation.tipEn ?? pronunciation.tip)}
              {t(
                " Nghe mẫu rồi nhắc lại thành tiếng.",
                " Listen to the sample and repeat it aloud.",
              )}
            </p>
            <button
              className="btn btn-secondary btn-small"
              onClick={() => playClip(pronunciation)}
              disabled={!duration || !!error}
            >
              <Volume2 size={16} />
              {t(" Nghe mẫu phát âm", " Play pronunciation sample")}
            </button>
          </div>
        </details>
      )}
      {waiting && (
        <p role="status" className="muted">
          {t("Đang tải audio…", "Loading audio…")}
        </p>
      )}
      {error && (
        <ErrorState
          message={error}
          retry={() => {
            setError("");
            audioRef.current?.load();
          }}
        />
      )}
    </div>
  );
}
