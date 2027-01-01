"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LogoMark, Probe, SocialIcon, socialLinks } from "@/components/icons";

export default function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(!isHome);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    setMenuOpen(false);

    if (!isHome) {
      setScrolled(true);
      return;
    }

    let frame = 0;

    const update = () => {
      frame = 0;
      const hero = document.getElementById("hero");
      const navHeight =
        parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) || 72;
      const threshold = hero
        ? hero.offsetTop + hero.offsetHeight - navHeight
        : window.innerHeight - navHeight;
      setScrolled(window.scrollY >= threshold);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusFrame = requestAnimationFrame(() => firstMenuLinkRef.current?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const glass = !isHome || scrolled;

  const handleHomeClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isHome) return;
    event.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <header>
      <div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-[5px] w-px" />
      <a
        href="#main"
        className="text-meta fixed left-(--page-x) top-2 z-70 flex h-11 -translate-y-20 items-center bg-ink px-4 text-paper focus:translate-y-0"
      >
        Skip to content
      </a>

      <div
        className={`vy-bar text-meta fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,color,backdrop-filter] duration-300 ${
          menuOpen
            ? "menu-open border-hairline bg-ink backdrop-blur-xl"
            : glass
              ? "border-hairline bg-paper/80 backdrop-blur-xl"
              : "nav-top border-transparent bg-transparent"
        }`}
      >
        <nav aria-label="Primary" className="px-page relative flex h-(--nav-h) items-center justify-between">
          <Link
            aria-label="Voyager home page"
            className="vy-logo -ml-1 flex h-11 items-center gap-2.5 px-1 md:gap-3"
            href="/"
            onClick={handleHomeClick}
          >
            <LogoMark turn className="block size-[26px] shrink-0 md:size-[30px]" />
            <span className="text-[19px] font-medium leading-none md:text-[20px]">Voyager</span>
          </Link>

          <ul className="hidden items-center gap-9 md:flex">
            <li>
              <Link
                className="vy-nav-link flex h-11 items-center text-[16px] transition-colors duration-300"
                href="/#work"
              >
                <span className="vy-nav-label">Work</span>
              </Link>
            </li>
            <li>
              <Link
                aria-current={pathname === "/about" ? "page" : undefined}
                className="vy-nav-link flex h-11 items-center text-[16px] transition-colors duration-300"
                href="/about"
              >
                <span className="vy-nav-label">About</span>
              </Link>
            </li>
            <li>
              <Link
                aria-current={pathname === "/chat" ? "page" : undefined}
                className="vy-nav-cta flex h-11 items-center"
                href="/chat"
              >
                <span className="vy-pill">Let’s chat</span>
              </Link>
            </li>
            <li>
              <Link
                aria-current={pathname === "/contact" ? "page" : undefined}
                className="vy-nav-cta flex h-11 items-center"
                href="/contact"
              >
                <span className="vy-pill">Let’s talk</span>
              </Link>
            </li>
          </ul>

          <button
            ref={menuButtonRef}
            type="button"
            className="-mr-2 flex h-11 min-w-11 items-center justify-center px-2 text-[16px] font-medium md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </nav>
      </div>

      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`vy-menu invert-section px-page fixed inset-x-0 top-(--nav-h) bottom-0 z-40 isolate flex flex-col overflow-hidden md:hidden ${
          menuOpen ? "is-open" : ""
        }`}
      >
        <div aria-hidden="true" className="vy-field vy-menu-field">
          <div className="vy-blob b-blue" />
          <div className="vy-blob b-cream" />
        </div>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[26%] right-6 block text-paper"
        >
          <Probe className="w-[58px]" />
        </span>

        <ul className="flex flex-1 flex-col">
          {[
            { label: "Work", href: "/#work" },
            { label: "About", href: "/about" },
            { label: "Chat", href: "/chat" },
            { label: "Contact", href: "/contact" },
          ].map((item, index) => (
            <li key={item.href} className="relative flex flex-1 items-end overflow-clip">
              <Link
                ref={index === 0 ? firstMenuLinkRef : undefined}
                className="flex w-full items-center gap-[0.2em] pb-[0.14em] text-[clamp(3.5rem,16vw,5rem)] leading-none tracking-[-0.03em]"
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-hairline" />
            </li>
          ))}
        </ul>

        <div className="pt-6 pb-[calc(1.25rem+env(safe-area-inset-bottom))] text-[15px]">
          <ul className="-ml-[11px] flex">
            {socialLinks.map((social) => (
              <li key={social.name}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.aria}
                  className="flex size-11 items-center justify-center"
                >
                  <SocialIcon name={social.name} className="size-[22px]" />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-1 flex items-end justify-between gap-4">
            <div>
              <a className="underline-offset-4 hover:underline" href="mailto:voyagertalk@gmail.com">
                voyagertalk@gmail.com
              </a>
              <p className="text-muted mt-1">Mumbai, India</p>
            </div>
            <Link
              className="vy-link"
              href="/contact"
              onClick={() => setMenuOpen(false)}
            >
              <span className="vy-link-text">Start a project</span>
              <span aria-hidden="true" className="vy-link-arrow">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
