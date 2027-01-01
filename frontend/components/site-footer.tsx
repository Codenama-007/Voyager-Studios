import Link from "next/link";
import Clock from "@/components/clock";
import BackToTop from "@/components/back-to-top";
import { LogoMark, SocialIcon, socialLinks } from "@/components/icons";

export default function SiteFooter() {
  return (
    <footer className="invert-section relative isolate overflow-hidden px-page pt-16 md:pt-24">
      <div aria-hidden="true" className="vy-field vy-foot-field" />

      <div className="grid-12 gap-y-12">
        <div className="col-span-12 md:col-span-10 md:col-start-2 lg:col-span-5 lg:col-start-2">
          <LogoMark className="block size-7 md:size-8" />
          <p className="text-title mt-5 max-w-[13ch] md:mt-6">We go the distance with you.</p>
        </div>

        <div className="text-meta col-span-12 grid grid-cols-2 content-start gap-x-(--gutter) gap-y-8 sm:grid-cols-[repeat(3,auto)] sm:justify-between md:col-span-10 md:col-start-2 lg:col-span-5 lg:col-start-7 lg:pt-1">
          <div className="col-span-2 sm:col-span-1">
            <p className="text-muted">Email</p>
            <a
              href="mailto:voyagertalk@gmail.com"
              className="mt-1 flex min-h-11 w-fit items-center underline-offset-4 hover:underline can-hover:mt-3 can-hover:min-h-0"
            >
              voyagertalk@gmail.com
            </a>
          </div>

          <div>
            <p className="text-muted">Studio</p>
            <p className="mt-3">Mumbai, India</p>
            <Clock />
          </div>

          <nav aria-label="Footer">
            <p className="text-muted">Pages</p>
            <ul className="mt-1 can-hover:mt-3 can-hover:space-y-1">
              <li>
                <Link
                  className="flex min-h-11 w-fit items-center underline-offset-4 hover:underline can-hover:min-h-0"
                  href="/#work"
                >
                  Work
                </Link>
              </li>
              <li>
                <Link
                  className="flex min-h-11 w-fit items-center underline-offset-4 hover:underline can-hover:min-h-0"
                  href="/about"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  className="flex min-h-11 w-fit items-center underline-offset-4 hover:underline can-hover:min-h-0"
                  href="/contact"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      <div className="grid-12 mt-16 md:mt-24">
        <div className="col-span-12 md:col-span-10 md:col-start-2">
          <h2 className="text-meta text-muted">Follow Voyager</h2>
          <ul className="mt-4 grid grid-cols-2 border-r border-b border-hairline lg:grid-cols-4">
            {socialLinks.map((social) => (
              <li key={social.name} className="border-t border-l border-hairline">
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.aria}
                  className="social-card group flex h-full min-h-32 flex-col justify-between gap-8 p-4 transition-colors duration-300 focus-visible:bg-signal sm:p-5 can-hover:hover:bg-signal md:min-h-44 md:p-6"
                >
                  <span className="flex items-start justify-between">
                    <SocialIcon name={social.name} />
                    <span
                      aria-hidden="true"
                      className="text-lead text-muted transition duration-300 can-hover:group-hover:-translate-y-1 can-hover:group-hover:translate-x-1 can-hover:group-hover:text-paper"
                    >
                      ↗
                    </span>
                  </span>
                  <span>
                    <span className="text-lead block">{social.label}</span>
                    <span className="text-meta text-muted mt-1 block transition-colors duration-300 can-hover:group-hover:text-paper">
                      {social.handle}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid-12 mt-14 md:mt-20">
        <div className="text-meta text-muted col-span-12 flex items-center justify-between gap-x-6 border-t border-hairline py-2 md:col-span-10 md:col-start-2">
          <span>© 2026 Voyager</span>
          <BackToTop />
        </div>
      </div>

      <div aria-hidden="true" className="@container mt-8 select-none md:mt-12">
        <p className="vy-foot-word flex justify-center whitespace-nowrap font-sans text-[30cqw] font-medium leading-none tracking-tighter">
          Voyager
        </p>
      </div>
    </footer>
  );
}
