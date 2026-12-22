"use client"

import RomanticLoveTemplate from "./templates/RomanticLoveTemplate";
import NasamajhLakriTemplate from "./templates/NasamajhLakriTemplate";
import DatePlannerTemplate from "./templates/DatePlannerTemplate";
import BirthdayTemplate from "./templates/BirthdayTemplate";
import SheCantSayNoTemplate from "./templates/SheCantSayNoTemplate";
import ImSorryTemplate from "./templates/ImSorryTemplate";
import DurgaPujaTemplate from "./templates/DurgaPujaTemplate";
import SharodyaWhisperTemplate from "./templates/SharodyaWhisperTemplate";
import AsciiPixelTemplate from "./templates/AsciiPixelTemplate";
import CreativeReelTemplate from "./templates/CreativeReelTemplate";
import { RecipientActionBar } from "@/components/ui/RecipientActionBar";

type MediaItem = {
  id: string;
  url: string;
  type: string;
};

type ProposalClientProps = {
  slug: string;
  themeName: string;
  title?: string;
  question: string;
  acceptBtn: string;
  rejectBtn: string;
  loveMessage?: string;
  photoUrl?: string;
  audioUrl?: string;
  _photo?: string;
  _photo2?: string;
  _photo3?: string;
  _audio?: string;
  demoId?: string;
  recipientName?: string;
  dodgeMessages?: string;
  patternText?: string;
  customData?: Record<string, any>;
  media: MediaItem[];
};

export default function ProposalClient(props: ProposalClientProps) {
  const { demoId } = props;

  // Fallback if demoId is missing
  let content = <RomanticLoveTemplate {...props} />;
  
  if (demoId === "im-sorry" || demoId === "apology") {
    content = <ImSorryTemplate {...props} />;
  } else if (demoId === "she-cant-say-no") {
    content = <SheCantSayNoTemplate {...props} />;
  } else if (demoId === "nasamajh-lakri") {
    content = <NasamajhLakriTemplate {...props} />;
  } else if (demoId === "date-planner" || demoId === "jalpaiguri-planner") {
    content = <DatePlannerTemplate {...props} />;
  } else if (demoId === "birthday-wish") {
    content = <BirthdayTemplate {...props} />;
  } else if (demoId === "durga-puja" || demoId === "puja") {
    content = <DurgaPujaTemplate {...props} />;
  } else if (demoId === "puja-whisper" || demoId === "sharodya-whisper") {
    content = <SharodyaWhisperTemplate {...props} />;
  } else if (demoId === "ascii-pixel") {
    content = <AsciiPixelTemplate {...props} />;
  } else if (
    demoId === "christmas-tree-sentences" ||
    demoId === "love-letter-portrait" ||
    demoId === "sorry-portrait" ||
    demoId === "i-miss-you-universe" ||
    demoId === "gypsophila-golden" ||
    demoId === "code-sakura" ||
    demoId === "one-tree-four-seasons" ||
    demoId === "particle-rose-bouquet" ||
    demoId === "love-words-flower" ||
    demoId === "love-heart-td"
  ) {
    content = <CreativeReelTemplate {...props} />;
  } else if (demoId === "surprise") {
    content = <RomanticLoveTemplate {...props} />;
  }

  const url = typeof window !== "undefined" ? window.location.href : "";
  const isPuja = demoId === "durga-puja" || demoId === "puja";
  const isWhisper = demoId === "puja-whisper" || demoId === "sharodya-whisper";
  const isAscii = demoId === "ascii-pixel";

  const themeColors = isAscii
    ? { primary: "#00E5FF", secondary: "#7B68EE" }
    : isWhisper
    ? { primary: "#E8791A", secondary: "#F4B942" }
    : isPuja
    ? { primary: "#631726", secondary: "#D4AF37" }
    : { primary: "#e11d48", secondary: "#f43f5e" };

  return (
    <>
      {content}
      <RecipientActionBar 
        url={url} 
        recipientName={props.recipientName}
        title={props.title}
        themeColors={themeColors}
      />
    </>
  );
}
