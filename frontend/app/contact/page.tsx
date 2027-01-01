import type { Metadata } from "next";
import Link from "next/link";
import { Probe } from "@/components/icons";

export const metadata: Metadata = {
  title: "Contact Voyager | Start a Project",
  description:
    "Tell us what you need. We reply to every message within one working day. Custom CRMs, HRMS, billing systems, mobile apps, AI-integrated apps and websites.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Voyager | Start a Project",
    description:
      "Tell us what you need. We reply to every message within one working day. Custom CRMs, HRMS, billing systems, mobile apps, AI-integrated apps and websites.",
    url: "/contact",
  },
};

const details = [
  {
    label: "Email",
    content: (
      <a
        className="underline underline-offset-4 hover:no-underline"
        href="mailto:voyagertalk@gmail.com"
      >
        voyagertalk@gmail.com
      </a>
    ),
  },
  {
    label: "Studio",
    content: <>Mumbai, India</>,
  },
  {
    label: "Response time",
    content: <>Within one working day</>,
  },
  {
    label: "Working with",
    content: <>Clients in India, Canada and Europe</>,
  },
];

const include = [
  "The system or service you need, such as a CRM, HRMS, website or app.",
  "What your team uses today and what is not working.",
  "Any deadline or launch date you already have in mind.",
  "A rough budget, if you have one. If not, we will help you shape it.",
];

export default function ContactPage() {
  return (
    <main className="px-page pb-section relative">
      <section className="relative isolate pt-[calc(var(--nav-h)+clamp(56px,10svh,128px))]">
        <div aria-hidden="true" className="vy-field vy-page-field -mx-(--page-x)">
          <div className="vy-blob b-blue vy-drift" />
          <div className="vy-blob b-soft vy-drift" />
          <div className="vy-blob b-core" />
        </div>

        <div className="pointer-events-none absolute right-[9vw] top-[clamp(150px,10.5vw,200px)] hidden md:block">
          <Probe />
        </div>

        <div className="grid-12">
          <h1 className="text-display col-span-12 md:col-span-11 md:col-start-2">
            <span className="mask-line" style={{ "--i": 0 } as React.CSSProperties}>
              <span>Let’s talk</span>
            </span>
          </h1>
        </div>

        <div className="mt-16 grid-12 gap-y-4 md:mt-24">
          <p className="text-lead col-span-12 max-w-[34ch] md:col-span-6 md:col-start-2">
            Tell us what you need. We reply to every message within one working day.
          </p>
          <div className="col-span-12 md:col-span-6 md:col-start-2">
            <a href="mailto:voyagertalk@gmail.com" className="vy-link text-lead">
              <span className="vy-link-text">voyagertalk@gmail.com</span>
            </a>
          </div>
        </div>
      </section>

      <section className="mt-20 grid-12 gap-y-12 md:mt-32">
        <div className="col-span-12 md:col-span-6 md:col-start-2">
          <h2 className="text-meta text-muted">Studio details</h2>
          <dl className="text-meta mt-4 border-b border-hairline md:text-[15px]">
            {details.map((item) => (
              <div
                key={item.label}
                className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-x-6 border-t border-hairline py-4"
              >
                <dt className="text-muted">{item.label}</dt>
                <dd className="text-right">{item.content}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="col-span-12 md:col-span-4 md:col-start-9">
          <div className="border-t border-hairline pt-5">
            <h2 className="text-title max-w-[15ch]">What to include in your email</h2>
            <ul className="text-muted mt-6 space-y-4">
              {include.map((line) => (
                <li key={line} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.65em] size-[0.14em] shrink-0 rounded-full bg-current" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <Link className="vy-link mt-8" href="mailto:voyagertalk@gmail.com">
              <span className="vy-link-text">Start a project</span>
              <span aria-hidden="true" className="vy-link-arrow">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
