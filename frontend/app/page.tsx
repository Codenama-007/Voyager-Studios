import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import ClosingCta from "@/components/closing-cta";
import { Probe } from "@/components/icons";
import Intro from "@/components/intro";
import Process from "@/components/process";
import Trajectory from "@/components/trajectory";
import WorkList from "@/components/work-list";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const software = [
  {
    title: "CRM systems",
    description: "A CRM built around how your sales team already works.",
  },
  {
    title: "HRMS",
    description: "Hiring, attendance, leave and payroll in one system your HR team controls.",
  },
  {
    title: "Billing systems",
    description: "Invoices, payments and records, built around the way you bill.",
  },
  {
    title: "Mobile apps",
    description: "iOS and Android apps for your customers or your teams in the field.",
  },
  {
    title: "AI-integrated apps",
    description: "Search, chat and automation added to software you already run.",
  },
  {
    title: "Custom AI on your data",
    description: "AI that answers from your own documents and records, privately.",
  },
  {
    title: "Websites",
    description: "Fast, considered websites that explain what you do and bring in enquiries.",
  },
];

const brand = [
  {
    title: "Brand identity & cards",
    description: "Logo, colours and visiting cards that give your company its look.",
  },
  {
    title: "Brand posts & creatives",
    description: "Posts, carousels and creatives designed in your brand colours and fonts.",
  },
  {
    title: "X & LinkedIn handling",
    description: "Regular posting and replies on X and LinkedIn, handled for you.",
  },
];

export default function HomePage() {
  return (
    <>
      <Intro />

      <main data-home-main="true" className="relative">
        <section
          id="hero"
          className="hero-field relative isolate px-page pt-[calc(var(--nav-h)+clamp(56px,10svh,128px))]"
        >
          <div aria-hidden="true" className="vy-field vy-hero-field">
            <div className="vy-blob b-blue vy-drift" />
            <div className="vy-blob b-soft vy-drift" />
            <div className="vy-blob b-core" />
            <div className="vy-blob b-band" />
          </div>

          <div
            aria-hidden="true"
            data-nav-field-end="true"
            className="pointer-events-none absolute left-0 h-px w-px max-md:bottom-28 md:top-[36vw]"
          />

          <div className="pointer-events-none absolute right-5 top-[calc(var(--nav-h)+12px)] flex flex-col items-end gap-1 md:hidden">
            <Probe className="w-[56px]" />
            <span
              aria-hidden="true"
              className="block text-right text-[12px] leading-[1.45] tracking-[0.02em] text-paper"
            >
              <span className="block text-[13px] font-semibold tracking-[0.14em]">
                VOYAGER 1
              </span>
              <span className="block opacity-70">Since 1977.</span>
            </span>
          </div>

          <div className="pointer-events-none absolute left-[calc(100%-23.2vw)] top-[17vw] hidden items-start gap-3.5 md:flex">
            <span data-trajectory="probe" className="block">
              <Probe />
            </span>
            <span
              aria-hidden="true"
              className="hidden block pt-0.5 text-[12px] leading-[1.45] tracking-[0.02em] text-paper lg:block"
            >
              <span className="block text-[13px] font-semibold tracking-[0.14em]">
                VOYAGER 1
              </span>
              <span className="block opacity-70">Launched 1977. Still going.</span>
            </span>
          </div>

          <div className="grid-12">
            <h1
              data-trajectory="start"
              className="text-display col-span-12 row-start-1 max-sm:text-[3rem] md:col-span-11 md:col-start-2"
            >
              <span className="mask-line" style={{ "--i": 0 } as CSSProperties}>
                <span>Software that</span>
              </span>
              <span className="mask-line" style={{ "--i": 1 } as CSSProperties}>
                <span>goes the</span>
              </span>
              <span className="mask-line" style={{ "--i": 2 } as CSSProperties}>
                <span>distance.</span>
              </span>
            </h1>
            <p className="text-meta row-start-1 hidden max-w-[30ch] self-end pb-[0.2em] text-paper/85 lg:col-span-3 lg:col-start-10 lg:block">
              Custom CRMs, HRMS, business web apps and websites. Based in Mumbai, working
              worldwide.
            </p>
          </div>

          <div className="grid-12 mt-[clamp(64px,8vw,128px)] gap-y-6">
            <p className="text-meta col-span-12 max-w-[34ch] max-md:opacity-75 md:col-span-5 md:col-start-2 lg:hidden">
              Custom CRMs, HRMS, business web apps and websites. Based in Mumbai, working
              worldwide.
            </p>
            <p className="text-lead col-span-12 max-w-[50ch] md:col-span-9 md:col-start-2 lg:col-span-7 lg:col-start-2">
              We design, build and look after the software your business runs on, and stay
              with it long after launch.
            </p>
            <div
              aria-hidden="true"
              className="pointer-events-none col-span-12 -mt-3 ml-2 w-[200px] md:hidden"
            >
              <svg
                viewBox="0 0 200 14"
                className="block h-auto w-full overflow-visible"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M2 9 C 30 3, 62 3, 94 8 S 152 13, 198 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="col-span-12 md:col-start-2">
              <Link className="vy-link" href="/contact">
                <span className="vy-link-text">Start a project</span>
                <span aria-hidden="true" className="vy-link-arrow">
                  →
                </span>
              </Link>
            </div>
          </div>
        </section>

        <section className="relative isolate px-page pt-section">
          <div aria-hidden="true" className="vy-field vy-haze vy-drift" />
          <figure className="grid-12 items-end gap-y-6">
            <div className="col-span-12 w-full max-w-[900px] justify-self-end overflow-hidden md:col-span-8 md:col-start-5">
              <Image
                alt="Two hands holding an open laptop showing a product website."
                fetchPriority="high"
                loading="eager"
                width={1199}
                height={1387}
                className="h-auto w-full"
                sizes="(min-width: 1280px) 900px, (min-width: 768px) 66vw, calc(100vw - 32px)"
                src="/images/laptop-hand.jpg"
              />
            </div>
            <figcaption className="text-meta text-muted col-span-12 max-w-[28ch] md:col-span-3 md:col-start-2 md:row-start-1">
              Most of what we make lives on a screen like this one, opened every working day.
            </figcaption>
          </figure>
        </section>

        <section className="relative isolate px-page pt-section">
          <div aria-hidden="true" className="vy-topo" />
          <div className="grid-12 gap-y-12">
            <div className="col-span-12 flex flex-col items-start gap-6 md:col-span-4 md:col-start-2">
              <h2 className="text-heading">What we build</h2>
              <p className="text-muted max-w-[34ch]">
                Everything a company needs to exist, run and be seen: the systems behind it
                and the brand in front of it.
              </p>
              <Link className="vy-link" href="/about">
                <span className="vy-link-text">About the studio</span>
                <span aria-hidden="true" className="vy-link-arrow">
                  →
                </span>
              </Link>
            </div>

            <div className="col-span-12 flex flex-col gap-y-6 md:col-span-7 md:col-start-6">
              <section aria-labelledby="build-software">
                <div className="text-meta flex items-baseline justify-between gap-x-6 pb-3">
                  <h3 id="build-software">Software</h3>
                  <p className="text-muted text-right">The systems your business runs on</p>
                </div>
                <ul className="grid grid-cols-1 gap-x-(--gutter) sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                  {software.map((item) => (
                    <li key={item.title} className="border-t border-hairline pb-12 pt-5">
                      <h4 className="text-title">{item.title}</h4>
                      <p className="text-muted mt-3 max-w-[36ch]">{item.description}</p>
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="build-brand-presence">
                <div className="text-meta flex items-baseline justify-between gap-x-6 pb-3">
                  <h3 id="build-brand-presence">Brand &amp; presence</h3>
                  <p className="text-muted text-right">How the world sees you</p>
                </div>
                <ul className="grid grid-cols-1 gap-x-(--gutter) sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                  {brand.map((item) => (
                    <li key={item.title} className="border-t border-hairline pb-12 pt-5">
                      <h4 className="text-title">{item.title}</h4>
                      <p className="text-muted mt-3 max-w-[36ch]">{item.description}</p>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </section>

        <section id="work" className="px-page pt-section">
          <div className="grid-12 items-end gap-y-4">
            <h2 className="text-heading col-span-12 md:col-span-6 md:col-start-2">
              Selected work
            </h2>
            <p className="text-meta text-muted col-span-12 md:col-span-4 md:col-start-9 md:text-right">
              Recent launches. Each opens the live site.
            </p>
          </div>
          <WorkList />
        </section>

        <section className="px-page pt-section">
          <div className="grid-12 gap-y-12">
            <div className="col-span-12 md:col-span-5 md:col-start-2">
              <h2 className="text-heading">How we work</h2>
              <p className="text-muted mt-6 max-w-[44ch]">
                No hand-off at the end and no disappearing act. The people who scope your
                project are the ones who build it, launch it and look after it.
              </p>
            </div>
            <Process />
          </div>
        </section>

        <ClosingCta />
        <Trajectory />
      </main>
    </>
  );
}
