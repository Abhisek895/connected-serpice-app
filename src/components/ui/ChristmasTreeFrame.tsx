"use client";

import { useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

type ChristmasTreeFrameProps = {
  audioUrl?: string;
  className?: string;
};

export default function ChristmasTreeFrame({ audioUrl, className = "" }: ChristmasTreeFrameProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const demoUrl = `/demos/christmas-tree-sentences/index.html${audioUrl ? "?customAudio=1" : ""}`;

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
    <div className={`relative h-full w-full bg-[#07131b] ${className}`}>
      <iframe
        src={demoUrl}
        title="Christmas Tree of Sentences"
        className="block h-full w-full border-0"
        allow="autoplay; fullscreen"
      />
      {audioUrl && (
        <>
          <audio ref={audioRef} src={audioUrl} loop preload="auto" muted={isMuted} />
          <button
            type="button"
            onClick={toggleAudio}
            aria-label={isMuted ? "Play background music" : "Mute background music"}
            title={isMuted ? "Play background music" : "Mute background music"}
            className="absolute right-3 top-3 z-10 rounded-full border border-white/20 bg-black/55 p-2.5 text-white backdrop-blur-md transition hover:bg-black/80"
          >
            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </>
      )}
    </div>
  );
}