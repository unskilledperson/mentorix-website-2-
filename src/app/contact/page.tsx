import type { Metadata } from "next";
import { InnerPageHero } from "@/components/InnerPageHero";
import { Suspense } from "react";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import { ConsultationForm } from "@/components/ConsultationForm";
import { LocationMapCard } from "@/components/LocationMapCard";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Contact & Enquiry",
  description:
    "Contact Mentorix Institute at Office No. 102, Block No. 1, Office Land Building, Al Karama, Dubai, UAE. Call or WhatsApp +971 50 435 2021.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact & Enquiry | Mentorix Institute",
    description:
      "Book a free consultation with Mentorix Institute in Al Karama, Dubai or online.",
    url: "/contact",
    images: ["/images/heroes/hero-contact.jpg"],
  },
};

export default function ContactPage() {
  return (
    <>
      <InnerPageHero
        breadcrumbLabel="Contact"
        eyebrow="Contact Mentorix Institute"
        title="Begin Your Journey with Honest, Practical Guidance"
        imageSrc="/images/heroes/hero-contact.jpg"
        imageAlt="Mentorix Institute counselor welcoming a student and parent in Al Karama Dubai consultation lounge"
        description="Visit our Al Karama office in Dubai, call us, or request a callback for corporate AI & logistics training, NRI & online university admissions, study abroad, tuition, or attestation."
      />

      <section className="bg-[var(--t-card)] py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-3xl border border-[var(--t-border)] bg-[var(--t-surface-soft)] p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-[var(--t-ink)]">
                Direct Contact Details
              </h2>
              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--t-accent-text)]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[var(--t-ink)]">Dubai Office</p>
                    <p className="mt-0.5 text-[var(--t-muted)]">{siteConfig.address}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[var(--t-accent-text)]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[var(--t-ink)]">Phone &amp; WhatsApp</p>
                    <a
                      href={siteConfig.phoneHref}
                      className="mt-0.5 inline-block font-semibold text-[var(--t-accent-text)] hover:underline"
                    >
                      {siteConfig.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[var(--t-accent-text)]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[var(--t-ink)]">Email</p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="mt-0.5 inline-block font-semibold text-[var(--t-accent-text)] hover:underline"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[var(--t-accent-text)]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[var(--t-ink)]">Working Hours</p>
                    <p className="mt-0.5 text-[var(--t-muted)]">{siteConfig.workingHours}</p>
                  </div>
                </li>
              </ul>

              <a
                href={siteConfig.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[var(--t-accent)] px-5 py-3 text-sm font-semibold text-[var(--t-accent-fg)] transition-colors hover:bg-[var(--t-accent-hover)]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Message Us on WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="h-[520px] animate-pulse rounded-3xl border border-[var(--t-border)] bg-[var(--t-card)]" />
              }
            >
              <ConsultationForm />
            </Suspense>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--t-border)] bg-[var(--t-page-bg)] py-16">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6">
          <LocationMapCard />
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-6 text-center font-display text-3xl font-bold text-[var(--t-ink)]">
              Common Questions
            </h2>
            <FaqAccordion items={siteConfig.faqs} />
          </div>
        </div>
      </section>
    </>
  );
}
