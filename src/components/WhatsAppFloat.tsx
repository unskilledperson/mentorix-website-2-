import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";

export function WhatsAppFloat() {
  return (
    <a
      href={siteConfig.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Mentorix Institute on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-white/20 bg-[var(--t-dark-band)] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--t-accent)] text-[var(--t-accent-fg)]">
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="hidden sm:inline">WhatsApp Advisor</span>
    </a>
  );
}
