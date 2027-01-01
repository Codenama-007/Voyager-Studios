import type { Metadata } from "next";
import Image from "next/image";
import ClipReveal from "@/components/clip-reveal";
import ClosingCta from "@/components/closing-cta";

export const metadata: Metadata = {
  title: "About Voyager | Software Studio in Mumbai",
  description:
    "A Mumbai software studio building CRMs, HRMS, apps and websites for clients in India, Canada and Europe. Why we are named after Voyager 1, and how we work.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Voyager | Software Studio in Mumbai",
    description:
      "A Mumbai software studio building CRMs, HRMS, apps and websites for clients in India, Canada and Europe. Why we are named after Voyager 1, and how we work.",
    url: "/about",
  },
};

const services = [
  "CRM systems",
  "HRMS",
  "Billing systems",
  "Mobile apps",
  "AI-integrated apps",
  "Custom AI on your data",
  "Websites",
  "Brand identity & cards",
  "Brand posts & creatives",
  "X & LinkedIn handling",
];

const detailGroups = [
  {
    title: "Software",
    caption: "The systems your business runs on",
    items: [
      {
        title: "CRM systems",
        body: "We map your pipeline, hand-offs and the reports your managers actually read, then build a CRM that fits them. Leads, deals, follow-ups and customer history sit in one place, connected to the tools you already use.",
      },
      {
        title: "HRMS",
        body: "An HR system shaped around your policies rather than a vendor’s defaults. Employee records, attendance, leave, payroll inputs and approvals, with the access rules and audit trail your company needs.",
      },
      {
        title: "Billing systems",
        body: "Billing software that follows the way you actually charge: quotes, invoices, part payments, credit notes and reminders. Every payment is recorded against the right customer.",
      },
      {
        title: "Mobile apps",
        body: "Apps for customers or for staff on the move, built once for iOS and Android and connected to your existing systems. We handle store submission and keep the app current.",
      },
      {
        title: "AI-integrated apps",
        body: "We add AI where it saves real time: search across your records, assistants inside your tools, and automations that draft, sort and summarise.",
      },
      {
        title: "Custom AI on your data",
        body: "Assistants that answer from your company’s own documents, policies and records, so replies sound like your team and cite where they came from. Your data stays in an environment you control.",
      },
      {
        title: "Websites",
        body: "Websites that load quickly, read clearly and are easy for your team to update. Design, copy structure, development and launch, plus the analytics to see what is working.",
      },
    ],
  },
  {
    title: "Brand & presence",
    caption: "How the world sees you",
    items: [
      {
        title: "Brand identity & cards",
        body: "A logo, colour palette and typeface chosen for your company, then applied to the things people actually hold and see: visiting cards, letterheads and email signatures.",
      },
      {
        title: "Brand posts & creatives",
        body: "Posts, carousels and campaign creatives designed in your colours and fonts, so everything you publish looks like one company. We set up templates your team can reuse, or design each piece for you.",
      },
      {
        title: "X & LinkedIn handling",
        body: "We plan, write and publish for your company on X and LinkedIn, and reply to the comments and messages that come in. You approve the plan each month and see what reached people.",
      },
    ],
  },
];

export default function AboutPage() {
  return (
    <main className="relative">
      <div className="relative isolate">
        <div aria-hidden="true" className="vy-topo" />

        <section className="relative isolate px-page pt-[calc(var(--nav-h)+clamp(56px,10svh,128px))]">
          <div aria-hidden="true" className="vy-field vy-page-field">
            <div className="vy-blob b-blue vy-drift" />
            <div className="vy-blob b-soft vy-drift" />
            <div className="vy-blob b-core" />
          </div>

          <div className="grid-12">
            <h1 className="text-display col-span-12 md:col-span-11 md:col-start-2">
              <span className="mask-line" style={{ "--i": 0 } as React.CSSProperties}>
                <span>About</span>
              </span>
            </h1>
          </div>

          <dl className="grid-12 mt-20 gap-y-8 md:mt-28">
            <div className="col-span-12 grid grid-cols-subgrid content-start md:col-span-5 md:col-start-2 md:row-span-2 md:row-start-1">
              <dt className="text-meta text-muted col-span-4 pt-0.5 md:col-span-2">Services</dt>
              <dd className="col-span-8 md:col-span-3">
                <ul>
                  {services.map((service) => (
                    <li key={service}>{service}</li>
                  ))}
                </ul>
              </dd>
            </div>

            <div className="col-span-12 grid grid-cols-subgrid content-start md:col-span-5 md:col-start-8 md:row-start-1">
              <dt className="text-meta text-muted col-span-4 pt-0.5 md:col-span-2">Based</dt>
              <dd className="col-span-8 md:col-span-3">
                <ul>
                  <li>Mumbai, India</li>
                </ul>
              </dd>
            </div>

            <div className="col-span-12 grid grid-cols-subgrid content-start md:col-span-5 md:col-start-8 md:row-start-2">
              <dt className="text-meta text-muted col-span-4 pt-0.5 md:col-span-2">
                Working with
              </dt>
              <dd className="col-span-8 md:col-span-3">
                <ul>
                  <li>Clients in India, Canada and Europe</li>
                </ul>
              </dd>
            </div>
          </dl>
        </section>

        <section className="px-page pt-section">
          <div className="grid-12 gap-y-10">
            <div className="col-span-12 md:col-span-5 md:col-start-2">
              <p aria-hidden="true" className="text-display tabular-nums">
                1977
              </p>
              <p className="text-meta text-muted mt-4 max-w-[30ch]">
                Voyager 1 launches from Cape Canaveral, 5 September 1977.
              </p>
            </div>
            <div className="col-span-12 md:col-span-5 md:col-start-8 md:pt-4">
              <p className="text-lead max-w-[38ch]">
                We named the studio after Voyager 1. It left Earth in 1977 on a mission planned
                for a few years. Nearly fifty years later it is more than 25 billion kilometres
                away and still sending signals home.
              </p>
              <p className="text-muted mt-8 max-w-[52ch]">
                That is how we want to work. We build CRMs, HRMS, business web apps and websites
                for companies that will rely on them for years, and we stay with each one after
                launch, fixing, improving and adding what the business needs next.
              </p>
            </div>
          </div>
        </section>

        <section className="px-page pt-section">
          <div className="grid-12">
            <h2 className="text-heading col-span-12 md:col-span-9 md:col-start-2">
              What we build, in detail
            </h2>
          </div>

          {detailGroups.map((group) => (
            <section key={group.title} className="mt-12 md:mt-20">
              <div className="grid-12">
                <div className="text-meta col-span-12 flex items-baseline justify-between gap-x-6 pb-3 md:col-span-11 md:col-start-2">
                  <h3>{group.title}</h3>
                  <p className="text-muted text-right">{group.caption}</p>
                </div>
              </div>
              <ul>
                {group.items.map((item) => (
                  <li key={item.title} className="grid-12 gap-y-6 pb-14">
                    <div
                      aria-hidden="true"
                      className="col-span-12 mb-0 border-t border-hairline md:col-span-11 md:col-start-2"
                    />
                    <h4 className="text-title col-span-12 md:col-span-4 md:col-start-2">
                      {item.title}
                    </h4>
                    <div className="col-span-12 md:col-span-6 md:col-start-7">
                      <p className="max-w-[60ch]">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </section>

        <section className="px-page pt-section">
          <div className="grid-12">
            <h2 className="text-heading col-span-12 md:col-span-9 md:col-start-2">
              Work abroad
            </h2>
          </div>

          <article className="mt-12 grid-12 gap-y-8 md:mt-20">
            <ClipReveal className="col-span-12 self-start bg-hairline md:col-span-7 md:col-start-2">
              <Image
                alt="The Ceragres website home page"
                loading="lazy"
                width={2880}
                height={1556}
                className="h-auto w-full"
                sizes="(min-width: 768px) 58vw, calc(100vw - 32px)"
                src="/projects/ceragres.png"
              />
            </ClipReveal>
            <div className="col-span-12 md:col-span-4 md:col-start-9">
              <h3 className="text-heading">Ceragres</h3>
              <p className="mt-5 max-w-[46ch]">
                Ceragres sells tiles, countertops and kitchen and bathroom fittings across
                Quebec. We designed and built a new website that presents the full range clearly
                and makes it easy for homeowners and trade buyers to get in touch.
              </p>
              <dl className="text-meta mt-8 border-b border-hairline">
                {[
                  ["Industry", "Home improvement and building materials"],
                  ["Location", "Quebec, Canada"],
                  ["Scope", "Website design and development"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-x-6 border-t border-hairline py-2.5"
                  >
                    <dt className="text-muted">{label}</dt>
                    <dd className="text-right">{value}</dd>
                  </div>
                ))}
              </dl>
              <a
                className="vy-link text-meta mt-4"
                href="https://www.ceragres.ca/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="vy-link-text">Visit ceragres.ca</span>
                <span aria-hidden="true" className="vy-link-arrow">
                  ↗
                </span>
                <span className="sr-only">, opens in a new tab</span>
              </a>
            </div>
          </article>

          <article className="mt-20 grid-12 gap-y-8 md:mt-32">
            <ClipReveal className="col-span-12 self-start bg-hairline md:col-span-7 md:col-start-2">
              <Image
                alt="The Internest Realty website home page"
                loading="lazy"
                width={2880}
                height={1552}
                className="h-auto w-full"
                sizes="(min-width: 768px) 58vw, calc(100vw - 32px)"
                src="/projects/internest-realty.png"
              />
            </ClipReveal>
            <div className="col-span-12 md:col-span-4 md:col-start-9">
              <h3 className="text-heading">Internest Realty</h3>
              <p className="mt-5 max-w-[46ch]">
                Internest Realty helps international buyers find property in Hungary. We built a
                clear, considered website that puts listings, locations and the buying process
                within easy reach.
              </p>
              <dl className="text-meta mt-8 border-b border-hairline">
                {[
                  ["Industry", "Real estate"],
                  ["Location", "Hungary"],
                  ["Scope", "Website design and development"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-x-6 border-t border-hairline py-2.5"
                  >
                    <dt className="text-muted">{label}</dt>
                    <dd className="text-right">{value}</dd>
                  </div>
                ))}
              </dl>
              <a
                className="vy-link text-meta mt-4"
                href="https://internestrealty.com/en/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="vy-link-text">Visit internestrealty.com</span>
                <span aria-hidden="true" className="vy-link-arrow">
                  ↗
                </span>
                <span className="sr-only">, opens in a new tab</span>
              </a>
            </div>
          </article>
        </section>

        <section className="px-page pt-section">
          <div className="grid-12 gap-y-8">
            <h2 className="text-heading col-span-12 md:col-span-9 md:col-start-2">
              Who runs Voyager
            </h2>
            <div className="col-span-12 md:col-span-6 md:col-start-2">
              <p className="text-lead max-w-[38ch]">
                Voyager is run by a small team of experienced engineers and designers who have
                built and maintained business software for years.
              </p>
              <p className="text-lead text-muted mt-6 max-w-[38ch]">
                You work directly with the people building your product, from the first call to
                long after launch. No account managers in between and no hand-offs.
              </p>
            </div>
          </div>
        </section>
      </div>

      <ClosingCta />
    </main>
  );
}
