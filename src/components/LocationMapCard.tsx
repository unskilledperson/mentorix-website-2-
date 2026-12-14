import { MapPin, Clock, Phone, Mail, ExternalLink } from "lucide-react";
import { siteConfig } from "@/data/site";

export function LocationMapCard() {
  const googleMapsUrl =
    "https://www.google.com/maps/search/?api=1&query=Office+Land+Building+Al+Karama+Dubai+UAE";

  return (
    <div className="overflow-hidden rounded-3xl border border-[var(--t-border)] bg-[var(--t-card)] shadow-sm">
      <div className="grid lg:grid-cols-12">
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
          <div>
            <span className="inline-flex rounded-full bg-[var(--t-surface)] px-3 py-1 text-xs font-semibold text-[var(--t-ink)]">
              Visit Us in Dubai
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold text-[var(--t-ink)]">
              Al Karama Campus &amp; Advisory Centre
            </h2>
            <p className="mt-2 text-sm text-[var(--t-muted)]">
              Conveniently located in Al Karama for working professionals, students, and
              parents across Dubai.
            </p>

            <dl className="mt-6 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--t-accent-text)]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-[var(--t-ink)]">Office Address</dt>
                  <dd className="text-[var(--t-muted)]">{siteConfig.address}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[var(--t-accent-text)]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-[var(--t-ink)]">Working Hours</dt>
                  <dd className="text-[var(--t-muted)]">{siteConfig.workingHours}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[var(--t-accent-text)]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-[var(--t-ink)]">Phone &amp; WhatsApp</dt>
                  <dd>
                    <a
                      href={siteConfig.phoneHref}
                      className="font-semibold text-[var(--t-accent-text)] hover:underline"
                    >
                      {siteConfig.phone}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[var(--t-accent-text)]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-[var(--t-ink)]">Email</dt>
                  <dd>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="font-semibold text-[var(--t-accent-text)] hover:underline"
                    >
                      {siteConfig.email}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-[44px] w-fit items-center gap-2 rounded-full bg-[var(--t-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--t-accent-fg)] transition-colors hover:bg-[var(--t-accent-hover)]"
          >
            Get Directions in Google Maps
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="min-h-[300px] border-t border-[var(--t-border)] bg-[var(--t-surface-soft)] lg:col-span-7 lg:min-h-[380px] lg:border-l lg:border-t-0">
          <iframe
            title="Mentorix Institute Location — Al Karama, Dubai"
            src="https://www.openstreetmap.org/export/embed.html?bbox=55.2940%2C25.2360%2C55.3180%2C25.2520&layer=mapnik&marker=25.2440%2C55.3060"
            className="h-full min-h-[320px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}
