import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-[#F4F8FC] py-24">
      <div className="mx-auto max-w-xl px-4 text-center">
        <span className="inline-flex rounded-full bg-white px-3.5 py-1 font-mono text-xs font-semibold text-[#0C66A8] ring-1 ring-[#DCE8F5]">
          404 · Page Not Found
        </span>
        <h1 className="mt-4 font-display text-3xl font-bold text-[#20354E] sm:text-4xl">
          We Could Not Find That Page
        </h1>
        <p className="mt-3 text-base text-[#4A5D73]">
          The page you requested may have moved. Return to Mentorix Institute Home or
          browse our five specialist divisions.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#20354E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0C66A8]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            href="/services"
            className="inline-flex min-h-[44px] items-center rounded-xl border border-[#DCE8F5] bg-white px-5 py-2.5 text-sm font-semibold text-[#20354E] hover:border-[#69BAF7]"
          >
            Explore Services
          </Link>
        </div>
      </div>
    </section>
  );
}
