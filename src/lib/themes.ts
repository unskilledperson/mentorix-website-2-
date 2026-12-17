export type ThemeId =
  | "ice-coral"
  | "mentorix-signature"
  | "midnight-coral"
  | "ivory-editorial"
  | "desert-sandstone"
  | "obsidian-cyan"
  | "emerald-guild"
  | "parchment-gold"
  | "navy-sandal-orange";

export interface ThemeOption {
  id: ThemeId;
  name: string;
  subtitle: string;
  tone: "Light" | "Dark" | "High-Contrast";
  fontLabel: string;
  swatches: {
    main: string;
    second: string;
    loud: string;
  };
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: "ice-coral",
    name: "Ice, Navy & Coral",
    subtitle: "60% Ice · 30% Navy · 10% Coral",
    tone: "Light",
    fontLabel: "Newsreader",
    swatches: {
      main: "#B8D5E6",
      second: "#0F1E3C",
      loud: "#E8544A",
    },
  },
  {
    id: "mentorix-signature",
    name: "Mentorix Signature",
    subtitle: "Brand Navy · Sky · Ice Blue",
    tone: "Light",
    fontLabel: "Lexend",
    swatches: {
      main: "#F4F8FC",
      second: "#20354E",
      loud: "#69BAF7",
    },
  },
  {
    id: "midnight-coral",
    name: "Midnight Executive",
    subtitle: "Dark Navy · Ice · Coral",
    tone: "Dark",
    fontLabel: "Newsreader",
    swatches: {
      main: "#0F1E3C",
      second: "#1B315C",
      loud: "#E8544A",
    },
  },
  {
    id: "ivory-editorial",
    name: "Ivory Editorial",
    subtitle: "White · Navy · Coral",
    tone: "High-Contrast",
    fontLabel: "Newsreader",
    swatches: {
      main: "#FFFFFF",
      second: "#0F1E3C",
      loud: "#E8544A",
    },
  },
  {
    id: "desert-sandstone",
    name: "Dubai Sandstone",
    subtitle: "Warm Alabaster · Navy · Terracotta",
    tone: "Light",
    fontLabel: "Newsreader",
    swatches: {
      main: "#F7F3EC",
      second: "#16243B",
      loud: "#C44D29",
    },
  },
  {
    id: "obsidian-cyan",
    name: "Obsidian & Cyan",
    subtitle: "Obsidian Slate · Charcoal · Sky Cyan",
    tone: "Dark",
    fontLabel: "Lexend",
    swatches: {
      main: "#090E17",
      second: "#162135",
      loud: "#38BDF8",
    },
  },
  {
    id: "emerald-guild",
    name: "Emerald Guild",
    subtitle: "Botanical Frost · Deep Pine · Teal",
    tone: "Light",
    fontLabel: "Newsreader",
    swatches: {
      main: "#F2F8F6",
      second: "#0F2E2D",
      loud: "#0D7A6F",
    },
  },
  {
    id: "parchment-gold",
    name: "Parchment & Royal Gold",
    subtitle: "Cream Ivory · Indigo · Burnished Gold",
    tone: "High-Contrast",
    fontLabel: "Lexend",
    swatches: {
      main: "#FCFAF5",
      second: "#131C31",
      loud: "#9E5808",
    },
  },
  {
    id: "navy-sandal-orange",
    name: "Navy, Sandal & Orange",
    subtitle: "Warm Sandal · Deep Navy · Burnt Orange",
    tone: "Light",
    fontLabel: "Lexend",
    swatches: {
      main: "#E8D8BF",
      second: "#0F1F3D",
      loud: "#EA580C",
    },
  },
];

export const DEFAULT_THEME: ThemeId = "ice-coral";
