import { Compass, Eye, Flame, Gift, Heart, HeartHandshake, Music } from "lucide-react";

export type DemoItem = {
  id: string;
  title: string;
  badge: string;
  badgeColor: string;
  description: string;
  previewUrl: string;
  builderTheme: string;
  image: string;
  icon: any;
  borderColor: string;
  hasInstantUse: boolean;
  price?: number;
  durationDays?: number;
};

export const demos: DemoItem[] = [
  {
    id: "surprise",
    title: "Romantic Love Surprise 💖",
    badge: "Instant Available",
    badgeColor: "bg-rose-500 text-white",
    description: "Interactive romantic surprise with floating heart animations, photo showcase, & love letter reveal.",
    previewUrl: "/demos/surprise/index.html",
    builderTheme: "Romantic",
    image: "/demos/surprise/thumb_surprise_1786296446260.jpg",
    icon: Heart,
    borderColor: "border-rose-200",
    hasInstantUse: false,
    price: 2100,
    durationDays: 7
  },
  {
    id: "birthday-wish",
    title: "Happy Birthday Surprise 🎂",
    badge: "Instant Available",
    badgeColor: "bg-amber-500 text-white",
    description: "Interactive birthday card with photo slideshow gallery, birthday music (hbd.mp3), confetti, & custom love message reveal.",
    previewUrl: "/demos/birthday-wish/index.html",
    builderTheme: "Romantic",
    image: "/demos/birthday-wish/thumb_birthday-wish_1786297523075.jpg",
    icon: Gift,
    borderColor: "border-amber-200",
    hasInstantUse: false,
    price: 2100,
    durationDays: 7,
  },
  {
    id: "im-sorry",
    title: "Apology Storybook & Love Battery 💌🔋",
    badge: "Instant Available",
    badgeColor: "bg-[#e11d48] text-white",
    description: "Heartwarming interactive storybook with typewriter apology note, Polaroid memory cards, Love Battery meter & Peace Contract stamp seal!",
    previewUrl: "/demos/im-sorry/index.html",
    builderTheme: "Romantic",
    image: "/demos/im-sorry/thumb_im-sorry_1787476191118.jpg",
    icon: HeartHandshake,
    borderColor: "border-rose-300",
    hasInstantUse: true,
    price: 2100,
    durationDays: 7
  },
  {
    id: "she-cant-say-no",
    title: "She Can't Say No Proposal 💖",
    badge: "Instant Available",
    badgeColor: "bg-rose-500 text-white",
    description: "Viral 'Ask Her Out' interactive proposal page with cute cat stickers & a dodging 'No' button that runs away from the cursor!",
    previewUrl: "/demos/she-cant-say-no/index.html",
    builderTheme: "Romantic",
    image: "/demos/she-cant-say-no/thumb_she-cant-say-no_1786438715530.jpg",
    icon: Heart,
    borderColor: "border-rose-300",
    hasInstantUse: true,
    price: 2500,
    durationDays: 7
  },
  {
    id: "nasamajh-lakri",
    title: "Nasamajh Lakri Proposal ❤️",
    badge: "Instant Available",
    badgeColor: "bg-pink-600 text-white",
    description: "Interactive Valentine proposal with romantic audio tracks (Start.mp3, yess.mp3, no.mp3), playful buttons, & gradient aesthetic.",
    previewUrl: "/demos/nasamajh-lakri/index.html",
    builderTheme: "Romantic",
    image: "/demos/birthday-wish/s0.jpeg",
    icon: Music,
    borderColor: "border-pink-200",
    hasInstantUse: true,
    price: 3400,
    durationDays: 7
  },
  {
    id: "date-planner",
    title: "Kolkata Date Night Planner 🌸",
    badge: "Instant Available",
    badgeColor: "bg-rose-500 text-white",
    description: "Pre-configured with default background music (Tum Se Hi), food menu (Biryani, Momo, Fuchka), date picker & summary card.",
    previewUrl: "/demos/date-planner/index.html",
    builderTheme: "Romantic",
    image: "/demos/date-planner/victoria_memorial_1785673658927.png",
    icon: Compass,
    borderColor: "border-rose-200",
    hasInstantUse: true,
    price: 1500,
    durationDays: 7
  },
  {
    id: "jalpaiguri-planner",
    title: "Jalpaiguri Date Night Planner 🌿",
    badge: "Instant Available",
    badgeColor: "bg-rose-500 text-white",
    description: "Pre-configured with default background music (Tum Se Hi), food menu (Biryani, Momo, Fuchka), date picker & summary card.",
    previewUrl: "/demos/jalpaiguri-planner/index.html",
    builderTheme: "Romantic",
    image: "/demos/jalpaiguri-planner/jalpaiguri_rajbari.png",
    icon: Compass,
    borderColor: "border-rose-200",
    hasInstantUse: true,
    price: 1500,
    durationDays: 7
  },
  {
    id: "durga-puja",
    title: "Durga Puja Invitation Experience 🌺",
    badge: "Instant Available",
    badgeColor: "bg-[#631726] text-[#FDFBF7]",
    description: "A cinematic digital Durga Puja invitation with falling shiuli flowers, dhak beats, and heartfelt personal choices.",
    previewUrl: "/demos/durga-puja/index.html",
    builderTheme: "Romantic",
    image: "/demos/durga-puja/thumb_durga_puja.jpg",
    icon: Flame,
    borderColor: "border-[#D4AF37]",
    hasInstantUse: true,
    price: 1500,
    durationDays: 14
  },
  {
    id: "puja-whisper",
    title: "Sharodiya Whisper 🌺",
    badge: "Instant Available",
    badgeColor: "bg-[#E8791A] text-white",
    description: "A bright, poetic, letter-style Durga Puja proposal experience that she explores step by step.",
    previewUrl: "/i/puja-whisper-demo",
    builderTheme: "Romantic",
    image: "/demos/durga-puja/thumb_durga_puja.jpg",
    icon: Flame,
    borderColor: "border-[#F4B942]",
    hasInstantUse: true,
    price: 1500,
    durationDays: 14
  },
  {
    id: "ascii-pixel",
    title: "ASCII Pixel Eyes 👁️",
    badge: "Instant Available",
    badgeColor: "bg-cyan-500 text-slate-950",
    description: "Turns pixels into live colourful RGB ASCII characters with Color/Mono toggle, detail control, & heartfelt letter reveal.",
    previewUrl: "/demos/ascii-pixel/index.html",
    builderTheme: "Romantic",
    image: "/demos/ascii-pixel/thumb_ascii-pixel.jpg",
    icon: Eye,
    borderColor: "border-cyan-300",
    hasInstantUse: false,
    price: 2100,
    durationDays: 7
  },
  {
    id: "christmas-tree-sentences",
    title: "Christmas Tree of Sentences",
    badge: "Instant Available",
    badgeColor: "bg-emerald-600 text-white",
    description: "A glowing 3D Christmas tree written with 'Merry Christmas' in 26 languages, lights, gifts, and snow.",
    previewUrl: "/demos/christmas-tree-sentences/index.html",
    builderTheme: "Romantic",
    image: "/demos/christmas-tree-sentences/thumb_christmas-tree-sentences.jpg",
    icon: Gift,
    borderColor: "border-emerald-300",
    hasInstantUse: true,
    price: 2100,
    durationDays: 7
  },
  {
    id: "love-letter-portrait",
    title: "Love Letter Portrait",
    badge: "Instant Available",
    badgeColor: "bg-rose-500 text-white",
    description: "Any photo rewritten using 'I love you' in 12 languages — hover or tap to reveal vibrant colour.",
    previewUrl: "/demos/love-letter-portrait/index.html",
    builderTheme: "Romantic",
    image: "/demos/love-letter-portrait/thumb_love-letter-portrait.jpg",
    icon: Heart,
    borderColor: "border-rose-300",
    hasInstantUse: true,
    price: 2100,
    durationDays: 7
  },
  {
    id: "sorry-portrait",
    title: "Sorry Portrait",
    badge: "Instant Available",
    badgeColor: "bg-rose-600 text-white",
    description: "A portrait woven from multilingual 'sorry' words that glow red with a beating forgiveness note.",
    previewUrl: "/demos/sorry-portrait/index.html",
    builderTheme: "Romantic",
    image: "/demos/sorry-portrait/thumb_sorry-portrait.jpg",
    icon: HeartHandshake,
    borderColor: "border-rose-300",
    hasInstantUse: true,
    price: 2100,
    durationDays: 7
  },
  {
    id: "i-miss-you-universe",
    title: "I Miss You Universe",
    badge: "Instant Available",
    badgeColor: "bg-indigo-600 text-white",
    description: "A tiny 3D universe where every orbiting dot is 'I miss you' — tap to form glowing rings around the sun.",
    previewUrl: "/demos/i-miss-you-universe/index.html",
    builderTheme: "Romantic",
    image: "/demos/i-miss-you-universe/thumb_i-miss-you-universe.jpg",
    icon: Compass,
    borderColor: "border-indigo-300",
    hasInstantUse: true,
    price: 2100,
    durationDays: 7
  }
];
