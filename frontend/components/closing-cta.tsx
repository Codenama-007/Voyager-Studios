import Link from "next/link";
import { Probe } from "@/components/icons";

export default function ClosingCta() {
  return (
    <section className="vy-closing on-field relative isolate px-page">
      <div aria-hidden="true" className="vy-field vy-closing-field">
        <div className="vy-blob b-soft vy-drift" />
        <div className="vy-blob b-core" />
      </div>

      <div className="vy-closing-probe pointer-events-none absolute right-5 flex flex-col items-start gap-2 md:right-[10.8vw]">
        <Probe className="w-[52px] md:w-[84px]" />
        <span
          aria-hidden="true"
          className="hidden text-[12px] leading-[1.45] tracking-[0.02em] text-paper md:block"
        >
          <span className="block text-[13px] font-semibold tracking-[0.14em]">VOYAGER 1</span>
          <span className="block opacity-70">Since 1977, still sending signals home.</span>
        </span>
      </div>

      <div className="grid-12">
        <p
          data-trajectory="exit"
          className="text-title col-span-12 flex flex-wrap items-center gap-x-[0.35em] md:col-span-9 md:col-start-2"
        >
          <span>Have a project in mind?</span>
          <Link className="vy-link" href="/contact">
            <span className="vy-link-text">Let’s talk</span>
            <span aria-hidden="true" className="vy-link-arrow">
              →
            </span>
          </Link>
        </p>

        <div aria-hidden="true" className="relative col-span-12 mt-8 ml-2 w-[180px] md:hidden">
          <svg
            viewBox="0 0 180 16"
            className="block h-auto w-full overflow-visible"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M2 12 C 50 13, 96 3, 172 8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span
            data-doodle-dot="true"
            className="absolute block rounded-full bg-current"
            style={{ left: 168, top: 4, width: 8, height: 8 }}
          />
        </div>
      </div>
    </section>
  );
}
