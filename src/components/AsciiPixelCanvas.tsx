"use client";

import { useEffect, useRef, useState } from "react";

export type AsciiMode = "color" | "mono" | "rose" | "gold" | "cyan" | "emerald";

const TINT_RGB: Record<Exclude<AsciiMode, "color" | "mono">, [number, number, number]> = {
  rose: [255, 92, 138],
  gold: [251, 191, 36],
  cyan: [0, 229, 255],
  emerald: [52, 211, 153],
};

interface AsciiPixelCanvasProps {
  /** Video URL (defaults to /demos/ascii-pixel/eye.mp4) or image URL */
  src?: string;
  /** Render algorithm: "color" (colour_eye.py) or "mono" (eye.py) */
  mode?: AsciiMode;
  /** Target column count (110 for color, 140 for mono by default) */
  cols?: number;
  /** Custom ASCII brightness ramp (dark -> bright) */
  asciiChars?: string;
  /** Whether playback is active */
  playing?: boolean;
  /** Extra CSS classes for the outer wrapper */
  className?: string;
  /** Compact mode for small phone/card previews */
  compact?: boolean;
  /** Optional rotation in degrees (0, 90, 180, 270) */
  rotation?: number;
}

const DEFAULT_VIDEO_SRC = "/demos/ascii-pixel/eye.mp4";
const DEFAULT_ASCII_CHARS = " .,:;-=+*#%@";

function isVideoSource(url: string): boolean {
  const clean = url.split("?")[0].split("#")[0].toLowerCase();
  if (clean.startsWith("data:video/")) return true;
  if (clean.startsWith("data:image/")) return false;
  return /\.(mp4|webm|mov|m4v|ogv)$/.test(clean);
}

/**
 * Shared HTML5 Canvas port of Ascii-Pixel-main:
 * - "color" mirrors colour_eye.py (per-pixel original RGB, COLS=110)
 * - "mono"  mirrors eye.py (min-max brightness normalize, white glyphs, COLS=140)
 *
 * Video element lifecycle is tied only to `effectiveSrc` so toggling mode,
 * sliding resolution, or pausing never re-buffers or flickers in production.
 */
export default function AsciiPixelCanvas({
  src = DEFAULT_VIDEO_SRC,
  mode = "color",
  cols,
  asciiChars = DEFAULT_ASCII_CHARS,
  playing = true,
  className = "",
  compact = false,
  rotation = 0,
}: AsciiPixelCanvasProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const offscreenRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const redrawRef = useRef<(() => void) | null>(null);
  const [hasError, setHasError] = useState(false);

  const effectiveCols = cols ?? (compact ? 72 : 220);
  const effectiveSrc = src && src.trim() ? src.trim() : DEFAULT_VIDEO_SRC;

  // Keep live render settings in refs to avoid reloading video on UI changes
  const settingsRef = useRef({
    mode,
    effectiveCols,
    asciiChars: asciiChars && asciiChars.length >= 2 ? asciiChars : DEFAULT_ASCII_CHARS,
    playing,
    compact,
  });

  useEffect(() => {
    settingsRef.current = {
      mode,
      effectiveCols,
      asciiChars: asciiChars && asciiChars.length >= 2 ? asciiChars : DEFAULT_ASCII_CHARS,
      playing,
      compact,
    };

    // Pause/resume existing video cleanly without tearing it down
    if (videoRef.current) {
      if (playing) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
    }

    // Re-render current frame immediately (for images or paused video)
    redrawRef.current?.();
  }, [mode, effectiveCols, asciiChars, playing, compact]);

  useEffect(() => {
    setHasError(false);

    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    if (!offscreenRef.current) {
      offscreenRef.current = document.createElement("canvas");
    }
    const offscreen = offscreenRef.current;
    const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
    if (!offCtx) return;

    const isVideo = isVideoSource(effectiveSrc);
    let cancelled = false;
    let rafId: number | null = null;
    let videoEl: HTMLVideoElement | null = null;
    let imgEl: HTMLImageElement | null = null;

    const renderFrame = (source: HTMLVideoElement | HTMLImageElement, srcW: number, srcH: number) => {
      if (cancelled || srcW <= 0 || srcH <= 0) return;

      const s = settingsRef.current;
      const maxIndex = s.asciiChars.length - 1;

      const wrapW = Math.max(120, wrapper.clientWidth || 320);
      const wrapH = Math.max(120, wrapper.clientHeight || 240);

      // Measure monospace Courier New bold cell ratio just like pygame.font.SysFont("Courier New", ...)
      const baseFontSize = s.compact ? 7 : 10;
      ctx.font = `bold ${baseFontSize}px "Courier New", Courier, monospace`;
      const baseCellW = Math.max(1, ctx.measureText("A").width);
      const baseCellH = baseFontSize * 1.1;

      // Auto-crop black letterbox bars from portrait videos like eye.mp4
      // so the actual eyes render BIG and fill the canvas cleanly!
      const isDefaultEye = effectiveSrc.includes("eye.mp4");
      const sx = isDefaultEye ? srcW * 0.0 : 0;
      const sy = isDefaultEye ? srcH * 0.34 : 0;
      const sw = isDefaultEye ? srcW * 1.0 : srcW;
      const sh = isDefaultEye ? srcH * 0.32 : srcH;

      // Adapt column count to viewport width for ultra-dense crisp ASCII pixels
      const targetCols = Math.max(48, Math.min(s.effectiveCols, Math.floor(wrapW / (s.compact ? 3.2 : 4.2))));
      const targetRows = Math.max(
        18,
        Math.round(targetCols * (sh / sw) * (baseCellW / baseCellH))
      );

      // Fit cropped content generously inside wrapper while preserving aspect ratio
      const cellW = Math.min(wrapW / targetCols, (wrapH / targetRows) * (baseCellW / baseCellH));
      const cellH = cellW * (baseCellH / baseCellW);
      const fontSize = Math.max(4, Math.floor(cellH * 0.98));

      const drawW = Math.max(1, Math.floor(targetCols * cellW));
      const drawH = Math.max(1, Math.floor(targetRows * cellH));

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.floor(drawW * dpr) || canvas.height !== Math.floor(drawH * dpr)) {
        canvas.width = Math.floor(drawW * dpr);
        canvas.height = Math.floor(drawH * dpr);
        canvas.style.width = `${drawW}px`;
        canvas.style.height = `${drawH}px`;
      }

      if (offscreen.width !== targetCols || offscreen.height !== targetRows) {
        offscreen.width = targetCols;
        offscreen.height = targetRows;
      }

      try {
        offCtx.drawImage(source, sx, sy, sw, sh, 0, 0, targetCols, targetRows);
      } catch {
        return;
      }

      let frameData: ImageData;
      try {
        frameData = offCtx.getImageData(0, 0, targetCols, targetRows);
      } catch {
        setHasError(true);
        return;
      }

      const data = frameData.data;
      const total = targetCols * targetRows;

      // For mono & tinted modes: compute min/max brightness for crisp normalization
      let minB = 255;
      let maxB = 0;
      const isSingleTint = s.mode !== "color";
      const grays = isSingleTint ? new Uint8Array(total) : null;

      if (grays) {
        for (let i = 0; i < total; i++) {
          const p = i * 4;
          const b = 0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2];
          grays[i] = b;
          if (b < minB) minB = b;
          if (b > maxB) maxB = b;
        }
      }
      const range = maxB > minB ? maxB - minB : 1;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, drawW, drawH);

      ctx.font = `bold ${fontSize}px "Courier New", Courier, monospace`;
      ctx.textBaseline = "top";
      ctx.textAlign = "left";

      if (isSingleTint && grays) {
        const [tr, tg, tb] = s.mode === "mono" ? [255, 255, 255] : TINT_RGB[s.mode as Exclude<AsciiMode, "color" | "mono">];
        for (let y = 0; y < targetRows; y++) {
          const py = y * cellH;
          for (let x = 0; x < targetCols; x++) {
            const norm = ((grays[y * targetCols + x] - minB) / range) * 255;
            const index = Math.min(maxIndex, Math.max(0, Math.floor((norm / 255) * maxIndex)));
            const ch = s.asciiChars[index];
            if (ch !== " ") {
              const intensity = 0.35 + 0.65 * (norm / 255);
              ctx.fillStyle = `rgb(${Math.round(tr * intensity)},${Math.round(tg * intensity)},${Math.round(tb * intensity)})`;
              ctx.fillText(ch, x * cellW, py);
            }
          }
        }
      } else {
        // Color mode (colour_eye.py): preserve original pixel RGB with subtle vibrancy & highlight lift
        for (let y = 0; y < targetRows; y++) {
          const py = y * cellH;
          for (let x = 0; x < targetCols; x++) {
            const p = (y * targetCols + x) * 4;
            let r = data[p];
            let g = data[p + 1];
            let b = data[p + 2];
            const brightness = 0.299 * r + 0.587 * g + 0.114 * b;
            const index = Math.min(maxIndex, Math.max(0, Math.floor((brightness / 255) * maxIndex)));
            const ch = s.asciiChars[index];
            if (ch !== " ") {
              // Subtle OLED vibrancy boost so iris colors glow naturally on pure black
              const boost = 1.18;
              r = Math.min(255, Math.round(brightness + (r - brightness) * boost));
              g = Math.min(255, Math.round(brightness + (g - brightness) * boost));
              b = Math.min(255, Math.round(brightness + (b - brightness) * boost));
              ctx.fillStyle = `rgb(${r},${g},${b})`;
              ctx.fillText(ch, x * cellW, py);
            }
          }
        }
      }

      ctx.restore();
    };

    if (isVideo) {
      videoEl = document.createElement("video");
      videoEl.src = effectiveSrc;
      videoEl.crossOrigin = "anonymous";
      videoEl.muted = true;
      videoEl.loop = true;
      videoEl.playsInline = true;
      videoEl.preload = "auto";
      videoRef.current = videoEl;

      const tick = () => {
        if (cancelled || !videoEl) return;
        if (videoEl.readyState >= 2) {
          renderFrame(videoEl, videoEl.videoWidth, videoEl.videoHeight);
        }
        rafId = requestAnimationFrame(tick);
      };

      redrawRef.current = () => {
        if (videoEl && videoEl.readyState >= 2) {
          renderFrame(videoEl, videoEl.videoWidth, videoEl.videoHeight);
        }
      };

      const onCanPlay = () => {
        if (cancelled || !videoEl) return;
        if (settingsRef.current.playing) {
          videoEl.play().catch(() => {
            renderFrame(videoEl!, videoEl!.videoWidth, videoEl!.videoHeight);
          });
        }
        if (rafId === null) {
          rafId = requestAnimationFrame(tick);
        }
      };

      const onError = () => {
        if (!cancelled) setHasError(true);
      };

      videoEl.addEventListener("canplay", onCanPlay);
      videoEl.addEventListener("loadeddata", onCanPlay);
      videoEl.addEventListener("error", onError);
      videoEl.load();

      return () => {
        cancelled = true;
        redrawRef.current = null;
        if (rafId !== null) cancelAnimationFrame(rafId);
        if (videoEl) {
          videoEl.removeEventListener("canplay", onCanPlay);
          videoEl.removeEventListener("loadeddata", onCanPlay);
          videoEl.removeEventListener("error", onError);
          videoEl.pause();
          videoEl.removeAttribute("src");
          videoEl.load();
          videoEl = null;
        }
        videoRef.current = null;
      };
    } else {
      imgEl = new Image();
      imgEl.crossOrigin = "anonymous";
      const drawImage = () => {
        if (!cancelled && imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
          renderFrame(imgEl, imgEl.naturalWidth, imgEl.naturalHeight);
        }
      };
      redrawRef.current = drawImage;
      imgEl.onload = drawImage;
      imgEl.onerror = () => {
        if (!cancelled) setHasError(true);
      };
      imgEl.src = effectiveSrc;

      window.addEventListener("resize", drawImage);

      return () => {
        cancelled = true;
        redrawRef.current = null;
        window.removeEventListener("resize", drawImage);
        imgEl = null;
      };
    }
  }, [effectiveSrc]);

  return (
    <div
      ref={wrapperRef}
      className={`relative flex items-center justify-center bg-black overflow-hidden ${className}`}
    >
      <canvas
        ref={canvasRef}
        className="block max-w-full max-h-full select-none transition-transform duration-300"
        style={rotation ? { transform: `rotate(${rotation}deg)` } : undefined}
      />
      {hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/90 text-cyan-300 font-mono text-xs text-center p-4">
          Unable to load ASCII media preview. Check that the photo or video URL is valid.
        </div>
      )}
    </div>
  );
}
