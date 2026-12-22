"use client";

import { useCallback, useEffect, useRef } from "react";

type LoveLetterPortraitFrameProps = {
  photoUrl?: string;
  className?: string;
};

export default function LoveLetterPortraitFrame({ photoUrl, className = "" }: LoveLetterPortraitFrameProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const sendPhoto = useCallback(() => {
    iframeRef.current?.contentWindow?.postMessage(
      { type: "love-letter-portrait:set-photo", photoUrl: photoUrl || "" },
      window.location.origin,
    );
  }, [photoUrl]);

  useEffect(() => {
    sendPhoto();
  }, [sendPhoto]);

  return (
    <iframe
      ref={iframeRef}
      src="/demos/love-letter-portrait/index.html"
      title="Love Letter Portrait recipient preview"
      className={`block h-full w-full border-0 ${className}`}
      allow="autoplay; fullscreen"
      onLoad={sendPhoto}
    />
  );
}