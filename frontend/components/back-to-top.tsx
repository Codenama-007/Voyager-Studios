"use client";

import { Probe } from "@/components/icons";

export default function BackToTop() {
  const scrollToTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={scrollToTop}
      className="group flex h-11 min-w-11 items-center justify-end text-paper"
    >
      <span className="block h-auto w-9 transition-transform duration-400 ease-out-expo group-hover:-translate-y-1 group-hover:-rotate-6 group-focus-visible:-translate-y-1 group-focus-visible:-rotate-6 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 motion-reduce:group-hover:rotate-0 md:w-11">
        <Probe className="w-full" ping={false} />
      </span>
    </button>
  );
}
