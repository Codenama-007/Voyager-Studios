"use client";

import type { CSSProperties } from "react";
import { useEffect } from "react";
import { Probe } from "@/components/icons";

const desktopBands = [
  { left: 0, width: 15 },
  { left: 15, width: 19 },
  { left: 34, width: 14 },
  { left: 48, width: 20 },
  { left: 68, width: 16 },
  { left: 84, width: 16 },
];

const mobileBands = [
  { left: 0, width: 22 },
  { left: 22, width: 30 },
  { left: 52, width: 24 },
  { left: 76, width: 24 },
];

const wordPaths = [
  "M36 36L322.5 709L609 36",
  "M1040.3 262.9A245.5 245.5 0 1 0 794.8 688.1A245.5 245.5 0 1 0 1040.3 262.9",
  "M1265 242L1494.5 709",
  "M1724 242L1386.4 929",
  "M2247 475.5A215 245.5 0 1 0 1817 475.5A215 245.5 0 1 0 2247 475.5",
  "M2247 242L2247 709",
  "M2851 475.5A215 245.5 0 1 0 2421 475.5A215 245.5 0 1 0 2851 475.5",
  "M2851 242L2851 765A215 164 0 0 1 2428.3 807.4",
  "M3025 475.5L3475 475.5A225 245.5 0 1 0 3422.4 633.3",
  "M3648 242L3648 709",
  "M3648 400C3648 285 3718 242 3838 242",
];

export default function Intro() {
  useEffect(() => {
    const root = document.documentElement;
    const phase = root.dataset.intro;

    if (phase !== "play" && phase !== "reveal") return;

    root.dataset.intro = "play";

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      root.dataset.intro = "done";
      try {
        sessionStorage.setItem("voyager-intro-seen", "1");
      } catch {
        // Storage can be unavailable in privacy modes.
      }
      window.dispatchEvent(new Event("voyager:intro-done"));
      return;
    }

    const revealTimer = window.setTimeout(() => {
      root.dataset.intro = "reveal";
      window.dispatchEvent(new Event("voyager:intro-reveal"));
    }, 1300);

    const doneTimer = window.setTimeout(() => {
      root.dataset.intro = "done";
      try {
        sessionStorage.setItem("voyager-intro-seen", "1");
      } catch {
        // Storage can be unavailable in privacy modes.
      }
      window.dispatchEvent(new Event("voyager:intro-done"));
    }, 2650);

    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  return (
    <>
      <noscript>
        <style>{`.vy-intro-layer{display:none!important}`}</style>
      </noscript>

      <div
        aria-hidden="true"
        className="vy-intro-layer fixed inset-0 z-80 text-paper"
        style={
          {
            "--lock-w": 6.56,
            "--word-x": 1.36,
            "--word-w": 5.2,
            "--word-h": 1.2953020134228188,
            "--mark-box": 1.3284642716146862,
            "--mark-in": 0.16423213580734305,
          } as CSSProperties
        }
      >
        {desktopBands.map((band, index) => (
          <div
            key={`desktop-${band.left}`}
            data-band="true"
            className="vy-intro-band absolute top-0 hidden overflow-hidden bg-ink md:block"
            style={
              {
                left: `${band.left}%`,
                width: `calc(${band.width}% + 1px)`,
                "--bidx": index,
              } as CSSProperties
            }
          >
            <div
              className="vy-intro-field"
              style={{ left: `-${band.left}vw`, width: "100vw" }}
            />
            <div className="vy-intro-edge" />
          </div>
        ))}

        {mobileBands.map((band, index) => (
          <div
            key={`mobile-${band.left}`}
            data-band="true"
            className="vy-intro-band absolute top-0 overflow-hidden bg-ink md:hidden"
            style={
              {
                left: `${band.left}%`,
                width: `calc(${band.width}% + 1px)`,
                "--bidx": index,
              } as CSSProperties
            }
          >
            <div
              className="vy-intro-field"
              style={{ left: `-${band.left}vw`, width: "100vw" }}
            />
            <div className="vy-intro-edge" />
          </div>
        ))}

        <svg
          data-word="true"
          viewBox="0 0 3874 965"
          className="vy-intro-word overflow-visible"
          style={{ visibility: "hidden" }}
        >
          {wordPaths.map((d) => (
            <path
              key={d}
              d={d}
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="72"
            />
          ))}
        </svg>

        <div
          data-intro-probe="true"
          className="absolute right-[12vw] top-[14vh] md:right-[18vw] md:top-[16vh]"
        >
          <Probe ping={false} className="w-[46px] opacity-90 md:w-[60px]" />
        </div>

        <div data-labels="true" className="absolute inset-x-0 bottom-0">
          <div className="vy-intro-labels px-page flex items-end justify-between pb-[calc(var(--page-x)+env(safe-area-inset-bottom))] text-[15px] leading-tight">
            <span>Voyager</span>
            <span>Mumbai, India</span>
          </div>
        </div>
      </div>
    </>
  );
}
