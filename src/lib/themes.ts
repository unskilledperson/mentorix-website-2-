export type ThemeId =
  | "ice-coral"
  | "mentorix-signature"
  | "midnight-coral"
  | "ivory-editorial";

export interface ThemeOption {
  id: ThemeId;
  name: string;
  subtitle: string;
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
    fontLabel: "Newsreader",
    swatches: {
      main: "#FFFFFF",
      second: "#0F1E3C",
      loud: "#E8544A",
    },
  },
];

export const DEFAULT_THEME: ThemeId = "ice-coral";
