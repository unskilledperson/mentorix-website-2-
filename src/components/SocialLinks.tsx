import { siteConfig } from "@/data/site";

type SocialId =
  | "instagram"
  | "facebook"
  | "x"
  | "youtube"
  | "pinterest"
  | "whatsapp";

const BRAND_CLASS_MAP: Record<SocialId, string> = {
  instagram: "ig",
  facebook: "fb",
  x: "x",
  youtube: "yt",
  pinterest: "pin",
  whatsapp: "wa",
};

function SocialBrandIcon({ id, className }: { id: SocialId; className?: string }) {
  switch (id) {
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14c-.29-.04-1.31-.13-2.49-.13-2.46 0-4.15 1.5-4.15 4.26v2.33H7.36v3.2h2.79V22h3.35Z" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M23.5 6.2a3.01 3.01 0 0 0-2.12-2.13C19.5 3.56 12 3.56 12 3.56s-7.5 0-9.38.51A3.01 3.01 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3.01 3.01 0 0 0 2.12 2.13c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.01 3.01 0 0 0 2.12-2.13A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.6 15.57V8.43L15.85 12 9.6 15.57Z" />
        </svg>
      );
    case "pinterest":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12.02 2C6.49 2 2.99 5.95 2.99 9.93c0 2.18 1.24 4.12 3.16 4.85.3.11.46.01.53-.28.05-.21.33-1.36.46-1.88.04-.17.02-.31-.09-.46-.61-.79-1.01-2.21-1.01-3.48 0-3.37 2.52-6.51 6.77-6.51 3.68 0 6.22 2.5 6.22 5.94 0 4.02-2.06 6.84-4.74 6.84-1.48 0-2.59-1.22-2.24-2.73.42-1.79 1.25-3.73 1.25-5.02 0-1.16-.62-2.13-1.91-2.13-1.51 0-2.74 1.57-2.74 3.68 0 1.34.45 2.25.45 2.25l-1.82 7.72c-.35 1.49-.05 3.31-.02 3.5.02.11.15.14.22.05.1-.13 1.32-1.74 1.66-2.99.13-.47.69-2.67.69-2.67.35.68 1.4 1.25 2.51 1.25 3.3 0 5.71-3.04 5.71-6.96C20.99 5.39 17.1 2 12.02 2Z" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12.04 2C6.52 2 2.04 6.48 2.04 12c0 1.77.46 3.49 1.34 5.01L2 22l5.12-1.34A9.94 9.94 0 0 0 12.04 22c5.52 0 10-4.48 10-10S17.56 2 12.04 2Zm5.84 14.12c-.25.7-1.45 1.34-2 1.42-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.37-5.15-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.6-.38.8-.38h.58c.19 0 .44-.07.69.52.25.6.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.16 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.75.83 2.05.98.3.15.5.23.57.35.08.13.08.73-.17 1.43Z" />
        </svg>
      );
  }
}

interface SocialLinksProps {
  size?: "sm" | "md";
  tone?: "dark-header" | "footer" | "light";
  divided?: boolean;
  className?: string;
}

export function SocialLinks({
  size = "md",
  tone = "footer",
  divided = false,
  className = "",
}: SocialLinksProps) {
  const sizeModifier = size === "md" ? "top-bar-social-link--md" : "";
  const toneModifier = tone === "light" ? "top-bar-social-link--light" : "";
  const iconSize = size === "sm" ? "h-3.5 w-3.5" : "h-[17px] w-[17px]";

  return (
    <div
      className={`top-bar-socials ${divided ? "top-bar-socials--divided" : ""} ${
        size === "md" ? "gap-2" : ""
      } ${className}`}
    >
      {siteConfig.socialLinks.map((item) => {
        const id = item.id as SocialId;
        const brandClass = BRAND_CLASS_MAP[id];
        const tileClass = `top-bar-social-link ${brandClass} ${sizeModifier} ${toneModifier}`.trim();

        if (!item.href) {
          return (
            <span
              key={item.id}
              title={item.title}
              aria-label={item.title}
              className={`${tileClass} cursor-default opacity-80`}
            >
              <SocialBrandIcon id={id} className={iconSize} />
            </span>
          );
        }

        return (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.title}
            title={item.title}
            className={tileClass}
          >
            <SocialBrandIcon id={id} className={iconSize} />
          </a>
        );
      })}
    </div>
  );
}
