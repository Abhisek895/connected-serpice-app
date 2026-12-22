"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Eye, Heart, Volume2, VolumeX, X, Check } from "lucide-react";
import AsciiPixelCanvas, { AsciiMode } from "@/components/AsciiPixelCanvas";
import { recordResponseAction } from "../actions";
import OurStoryWatermark from "./OurStoryWatermark";
import type { ProposalClientProps } from "./RomanticLoveTemplate";

const DEFAULT_VIDEO = "/demos/ascii-pixel/eye.mp4";
const DEFAULT_TITLE = "Your Eyes Tell a Story";
const DEFAULT_MESSAGE =
  "Every pixel tells a story, one character at a time — and somehow every frame still reminds me of your eyes.\n\nThank you for bringing colour into my black-and-white moments.";

export default function AsciiPixelTemplate(props: ProposalClientProps) {
  const {
    slug,
    title,
    recipientName,
    loveMessage,
    acceptBtn = "Loved It",
    rejectBtn = "Replay ASCII",
    _photo,
    photoUrl,
    _audio,
    audioUrl,
    customData,
    media = [],
  } = props;

  const initialMode: AsciiMode = customData?.asciiMode === "mono" ? "mono" : "color";
  const initialCols = Number(customData?.asciiCols) || (initialMode === "color" ? 160 : 180);

  const [stage, setStage] = useState<"cover" | "ascii">("cover");
  const [showLetter, setShowLetter] = useState(false);
  const [mode, setMode] = useState<AsciiMode>(initialMode);
  const [cols, setCols] = useState<number>(Math.max(80, Math.min(220, initialCols)));
  const [typedText, setTypedText] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const mediaUrl = useMemo(() => {
    const uploadedImage = _photo || photoUrl || media.find((m) => m.type === "IMAGE")?.url;
    const uploadedVideo = media.find((m) => m.type === "VIDEO")?.url;
    return uploadedVideo || uploadedImage || DEFAULT_VIDEO;
  }, [_photo, photoUrl, media]);

  const resolvedAudio = useMemo(() => {
    return _audio || audioUrl || media.find((m) => m.type === "AUDIO")?.url || null;
  }, [_audio, audioUrl, media]);

  const displayTitle = title || DEFAULT_TITLE;
  const displayRecipient = recipientName || "Someone Special";
  const displayMessage = loveMessage || DEFAULT_MESSAGE;

  // Drifting ambient ASCII glyphs (deterministic to avoid hydration mismatch)
  const glyphs = useMemo(() => {
    const chars = ["@", "#", "%", "*", "+", "=", ":", "-", "."];
    return Array.from({ length: 20 }, (_, i) => ({
      id: i,
      ch: chars[i % chars.length],
      left: `${((i * 19 + 7) % 94) + 2}%`,
      size: 10 + (i % 4) * 3,
      duration: 7 + (i % 5) * 1.8,
      delay: -(i * 0.9),
      violet: i % 3 === 0,
    }));
  }, []);

  // Typewriter effect when message drawer opens
  useEffect(() => {
    if (!showLetter) return;
    setTypedText("");
    let idx = 0;
    const timer = setInterval(() => {
      idx += 1;
      setTypedText(displayMessage.slice(0, idx));
      if (idx >= displayMessage.length) clearInterval(timer);
    }, 22);
    return () => clearInterval(timer);
  }, [showLetter, displayMessage]);

  const handleReveal = () => {
    setStage("ascii");
    if (audioRef.current && resolvedAudio) {
      audioRef.current.play().catch(() => {});
    }
  };

  const handleToggleAudio = () => {
    if (!audioRef.current) return;
    if (isMuted) {
      audioRef.current.muted = false;
      audioRef.current.play().catch(() => {});
      setIsMuted(false);
    } else {
      audioRef.current.muted = true;
      setIsMuted(true);
    }
  };

  const handleAccept = async () => {
    setAccepted(true);
    try {
      await recordResponseAction(slug, "ACCEPTED");
    } catch {
      // Non-blocking for recipient experience
    }
  };

  const handleReplay = () => {
    setShowLetter(false);
  };

  return (
    <div
      className="fixed inset-0 bg-black text-slate-50 overflow-hidden select-none"
      style={{ fontFamily: '"Fira Code", "Courier New", Courier, monospace' }}
    >
      {/* Ambient radial glow + drifting ASCII glyphs */}
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(0,229,255,0.16), rgba(123,104,238,0.08) 45%, #000000 78%)",
        }}
      >
        {glyphs.map((g) => (
          <motion.span
            key={g.id}
            initial={{ y: "105vh", opacity: 0 }}
            animate={{ y: "-10vh", opacity: [0, 0.7, 0.5, 0] }}
            transition={{
              duration: g.duration,
              delay: g.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute font-bold font-mono"
            style={{
              left: g.left,
              fontSize: g.size,
              color: g.violet ? "rgba(123,104,238,0.25)" : "rgba(0,229,255,0.24)",
            }}
          >
            {g.ch}
          </motion.span>
        ))}
      </div>

      {resolvedAudio && (
        <audio ref={audioRef} src={resolvedAudio} loop preload="auto" muted={isMuted} />
      )}

      {/* Stage 1: Cover Screen with live breathing ASCII eye behind it */}
      <AnimatePresence>
        {stage === "cover" && (
          <motion.section
            key="cover"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-10 flex flex-col items-center justify-center px-6 text-center overflow-hidden"
          >
            {/* Soft live ASCII backdrop so the screen feels alive immediately */}
            <div className="pointer-events-none absolute inset-0 opacity-45 scale-105">
              <AsciiPixelCanvas
                src={mediaUrl}
                mode={mode}
                cols={Math.min(cols, 130)}
                playing={!showLetter}
                className="w-full h-full"
              />
            </div>
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 48%, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.72) 55%, rgba(0,0,0,0.95) 100%)",
              }}
            />

            <div className="relative z-10 flex flex-col items-center max-w-lg">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] tracking-[0.16em] uppercase text-cyan-200 bg-black/55 backdrop-blur-md border border-cyan-300/35 mb-5">
                <Eye className="w-3.5 h-3.5" />
                For {displayRecipient}
              </div>
              <h1
                className="text-4xl sm:text-6xl font-bold leading-[1.12] mb-3 text-white drop-shadow-[0_4px_24px_rgba(0,229,255,0.28)]"
                style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
              >
                {displayTitle}
              </h1>
              <p className="text-sm sm:text-base text-slate-200/85 max-w-md leading-relaxed mb-8">
                Every pixel becomes a living character. Open the canvas to watch it come alive in full colour.
              </p>
              <button
                type="button"
                onClick={handleReveal}
                className="inline-flex items-center gap-2.5 px-8 py-4 min-h-[50px] rounded-full font-bold text-sm text-slate-950 bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300 border border-white/60 shadow-[0_0_40px_rgba(0,229,255,0.4)] hover:shadow-[0_0_54px_rgba(0,229,255,0.6)] hover:-translate-y-0.5 active:scale-95 transition cursor-pointer"
              >
                <Heart className="w-4 h-4 fill-slate-950 text-slate-950" />
                Open Canvas
              </button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Stage 2: Live ASCII Canvas Player */}
      <AnimatePresence>
        {stage === "ascii" && (
          <motion.section
            key="ascii"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-20 flex flex-col items-center justify-center bg-black px-3 pt-3 pb-24 gap-2.5"
          >
            <div className="w-full max-w-5xl flex items-center justify-between gap-2 text-xs text-slate-300">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/85 border border-cyan-400/30 text-[11px] text-cyan-300">
                {mode === "color" ? "RGB Color ASCII" : "Mono White ASCII"} · {cols} cols
              </span>
              <div className="flex items-center gap-2">
                {resolvedAudio && (
                  <button
                    type="button"
                    onClick={handleToggleAudio}
                    className="p-1.5 rounded-full bg-slate-900/80 border border-slate-700 text-cyan-300 hover:border-cyan-400/60 transition cursor-pointer"
                    aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                  >
                    {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  </button>
                )}
                <span className="hidden sm:inline text-[11px] text-slate-500">Live Canvas Engine</span>
              </div>
            </div>

            <div className="flex-1 w-full max-w-5xl min-h-0 flex items-center justify-center rounded-2xl border border-cyan-400/20 bg-black shadow-[0_0_60px_rgba(0,229,255,0.08)] overflow-hidden">
              <AsciiPixelCanvas
                src={mediaUrl}
                mode={mode}
                cols={cols}
                playing={!showLetter}
                className="w-full h-full"
              />
            </div>

            {/* Floating Control Bar */}
            <div className="fixed bottom-16 left-1/2 -translate-x-1/2 flex flex-wrap items-center justify-center gap-2 px-3 py-2 rounded-full bg-slate-950/90 backdrop-blur-md border border-slate-700/60 z-30 max-w-[calc(100vw-24px)]">
              <button
                type="button"
                onClick={() => setMode("color")}
                className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold transition cursor-pointer ${
                  mode === "color"
                    ? "bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950"
                    : "bg-slate-900 text-slate-200 border border-slate-700"
                }`}
              >
                Color RGB
              </button>
              <button
                type="button"
                onClick={() => setMode("mono")}
                className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold transition cursor-pointer ${
                  mode === "mono"
                    ? "bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950"
                    : "bg-slate-900 text-slate-200 border border-slate-700"
                }`}
              >
                Mono White
              </button>
              <label className="hidden sm:inline-flex items-center gap-1.5 text-[10px] text-slate-400 px-1">
                <span>Pixels</span>
                <input
                  type="range"
                  min={80}
                  max={220}
                  value={cols}
                  onChange={(e) => setCols(Number(e.target.value))}
                  className="w-24 accent-cyan-400 cursor-pointer"
                />
              </label>
              <button
                type="button"
                onClick={() => setShowLetter(true)}
                className="px-3.5 py-1.5 rounded-full text-[11px] font-semibold bg-cyan-400/15 border border-cyan-400/55 text-cyan-300 hover:bg-cyan-400/25 transition cursor-pointer"
              >
                Read My Message
              </button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Stage 3: Message Modal */}
      <AnimatePresence>
        {showLetter && (
          <motion.section
            key="letter"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex items-center justify-center bg-black/80 backdrop-blur-md p-5"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="relative w-full max-w-md rounded-3xl bg-gradient-to-br from-slate-900/95 to-slate-950/98 border border-cyan-400/35 p-6 sm:p-7 shadow-[0_24px_70px_rgba(0,229,255,0.16)] text-center"
            >
              <button
                type="button"
                onClick={() => setShowLetter(false)}
                className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full border border-slate-700 bg-slate-800/80 text-slate-300 flex items-center justify-center hover:text-white cursor-pointer"
                aria-label="Close message"
              >
                <X className="w-4 h-4" />
              </button>

              <h2
                className="text-2xl font-bold text-cyan-300 mb-3"
                style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
              >
                For {displayRecipient}
              </h2>

              <div className="text-sm leading-relaxed text-slate-200 whitespace-pre-line min-h-[84px] mb-5 text-left bg-black/40 border border-slate-700/50 rounded-xl p-4">
                {typedText}
              </div>

              <div className="flex flex-wrap gap-2.5 justify-center">
                <button
                  type="button"
                  onClick={handleAccept}
                  disabled={accepted}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 font-bold text-xs cursor-pointer disabled:opacity-80"
                >
                  {accepted ? <Check className="w-3.5 h-3.5" /> : <Heart className="w-3.5 h-3.5 fill-slate-950" />}
                  {accepted ? "Response Saved" : acceptBtn}
                </button>
                <button
                  type="button"
                  onClick={handleReplay}
                  className="px-5 py-2.5 rounded-full border border-slate-600 bg-slate-800/80 text-slate-200 font-semibold text-xs hover:bg-slate-700 transition cursor-pointer"
                >
                  {rejectBtn}
                </button>
              </div>

              {accepted && (
                <p className="mt-3 text-xs font-bold text-emerald-400">
                  Saved to our story — glad it made you smile.
                </p>
              )}
            </motion.div>
          </motion.section>
        )}
      </AnimatePresence>

      <OurStoryWatermark />
    </div>
  );
}

