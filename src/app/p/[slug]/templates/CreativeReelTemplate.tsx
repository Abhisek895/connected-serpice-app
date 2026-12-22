"use client";

import { useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import OurStoryWatermark from "./OurStoryWatermark";
import LoveLetterPortraitFrame from "@/components/ui/LoveLetterPortraitFrame";
import ChristmasTreeFrame from "@/components/ui/ChristmasTreeFrame";
import type { ProposalClientProps } from "./RomanticLoveTemplate";

/**
 * Reusable full-screen iframe wrapper for standalone Creative Code Reels.
 * Guarantees 100% parity between /demos/<id>/index.html and /p/[slug]
 * with zero extra Next.js bundle weight.
 */
export default function CreativeReelTemplate(props: ProposalClientProps) {
  const { demoId = "love-letter-portrait", title, _photo, photoUrl, _audio, audioUrl, media = [] } = props;
  const resolvedAudio = _audio || audioUrl || media.find((m) => m.type === "AUDIO")?.url || null;
  const resolvedPhoto = _photo || photoUrl || media.find((m) => m.type === "IMAGE")?.url || "";
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleAudio = () => {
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

  return (
    <div className="fixed inset-0 w-full h-[100dvh] bg-black overflow-hidden">
      {demoId === "christmas-tree-sentences" ? (
        <ChristmasTreeFrame audioUrl={resolvedAudio || undefined} />
      ) : demoId === "love-letter-portrait" ? (
        <LoveLetterPortraitFrame photoUrl={resolvedPhoto} className="h-[100dvh]" />
      ) : (
        <iframe
          src={`/demos/${demoId}/index.html`}
          title={title || demoId}
          className="w-full h-full border-0 block"
          allow="autoplay; fullscreen"
        />
      )}

      {resolvedAudio && demoId !== "christmas-tree-sentences" && (
        <>
          <audio ref={audioRef} src={resolvedAudio} loop preload="auto" muted={isMuted} />
          <button
            type="button"
            onClick={toggleAudio}
            aria-label={isMuted ? "Play music" : "Mute music"}
            className="fixed top-3 right-3 z-50 p-2.5 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-white hover:bg-black/80 transition cursor-pointer"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </>
      )}

      <OurStoryWatermark templateId={demoId} />
    </div>
  );
}

