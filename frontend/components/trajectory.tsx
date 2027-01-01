"use client";

import { useEffect, useRef, useState } from "react";

type Geometry = {
  width: number;
  height: number;
  path: string;
  signal: string;
  minLength: number;
};

export default function Trajectory() {
  const [geometry, setGeometry] = useState<Geometry | null>(null);
  const railRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;

      if (window.innerWidth < 768) {
        setGeometry(null);
        return;
      }

      const main = document.querySelector<HTMLElement>("[data-home-main]");
      const heading = document.querySelector<HTMLElement>('[data-trajectory="start"]');
      const probe = document.querySelector<HTMLElement>('[data-trajectory="probe"]');
      const loop = document.querySelector<HTMLElement>('[data-trajectory="loop"]');

      if (!main || !heading || !probe || !loop) return;

      const mainRect = main.getBoundingClientRect();
      const headingRect = heading.getBoundingClientRect();
      const probeRect = probe.getBoundingClientRect();
      const loopRect = loop.getBoundingClientRect();

      const width = window.innerWidth;
      const height = mainRect.height;
      const pageX =
        parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--page-x")) || 48;

      const startX = headingRect.left - mainRect.left + headingRect.width * 0.1626;
      const startY = headingRect.top - mainRect.top + headingRect.height + 52;

      const probeLeft = probeRect.left - mainRect.left;
      const probeTop = probeRect.top - mainRect.top;
      const endX = probeLeft - 6;
      const endY = probeTop + probeRect.height * 0.6;

      const dx = endX - startX;
      const dy = endY - startY;
      const signal = `M ${startX} ${startY} C ${startX + dx * 0.48} ${startY} ${
        startX + dx * 0.74
      } ${startY + dy * 0.24} ${endX} ${endY}`;

      const railX = pageX + 77;
      const r = 32;
      const loopLeft = loopRect.left - mainRect.left;
      const loopTop = loopRect.top - mainRect.top;
      const centerX = loopLeft + loopRect.width / 2;
      const centerY = loopTop + loopRect.height / 2;
      const rx = 93.5;
      const ry = 40;
      const joinX = centerX - rx;

      const endTurnY = height - 82;
      const bottomY = endTurnY + r;

      const path = [
        `M ${startX} ${startY}`,
        `H ${railX + r}`,
        `A ${r} ${r} 0 0 0 ${railX} ${startY + r}`,
        `V ${centerY - 96}`,
        `C ${railX} ${centerY - 48} ${joinX} ${centerY - 48} ${joinX} ${centerY}`,
        `A ${rx} ${ry} 0 0 0 ${joinX + rx * 2} ${centerY}`,
        `A ${rx} ${ry} 0 0 0 ${joinX} ${centerY}`,
        `C ${joinX} ${centerY + 48} ${railX} ${centerY + 48} ${railX} ${centerY + 96}`,
        `V ${endTurnY}`,
        `A ${r} ${r} 0 0 0 ${railX + r} ${bottomY}`,
        `H ${width + 120}`,
      ].join(" ");

      const minLength = Math.max(0, startX - (railX + r)) + (Math.PI * r) / 2;

      setGeometry({ width, height, path, signal, minLength });
    };

    const scheduleMeasure = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();

    const main = document.querySelector<HTMLElement>("[data-home-main]");
    const observer = main ? new ResizeObserver(scheduleMeasure) : null;
    if (main && observer) observer.observe(main);

    window.addEventListener("resize", scheduleMeasure);
    document.fonts?.ready.then(scheduleMeasure).catch(() => undefined);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("resize", scheduleMeasure);
    };
  }, []);

  useEffect(() => {
    if (!geometry) return;

    const rail = railRef.current;
    const dot = dotRef.current;
    if (!rail || !dot) return;

    const total = rail.getTotalLength();
    let frame = 0;

    const update = () => {
      frame = 0;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 1;
      const length = Math.min(
        total,
        geometry.minLength + (total - geometry.minLength) * progress,
      );

      rail.style.strokeDasharray = `${length}px ${total}px`;
      const point = rail.getPointAtLength(length);
      dot.setAttribute("cx", point.x.toFixed(2));
      dot.setAttribute("cy", point.y.toFixed(2));
      dot.style.visibility = "visible";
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
  }, [geometry]);

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute left-0 top-0 z-10 hidden overflow-visible md:block"
      width={geometry?.width ?? 0}
      height={geometry?.height ?? 0}
      viewBox={`0 0 ${geometry?.width ?? 0} ${geometry?.height ?? 0}`}
    >
      <defs>
        <linearGradient
          id="vy-rail-tone"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="0"
          y2={geometry?.height ?? 1}
        >
          <stop offset="0.9154615377838081" stopColor="#0b0b0b" />
          <stop offset="0.9417755497014711" stopColor="#eaeae7" />
        </linearGradient>
        <linearGradient id="vy-signal-tone" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#0b0b0b" stopOpacity="0.55" />
          <stop offset="0.55" stopColor="#0b0b0b" stopOpacity="0.45" />
          <stop offset="0.8" stopColor="#eaeae7" stopOpacity="0.75" />
        </linearGradient>
      </defs>

      {geometry ? (
        <>
          <path
            data-signal="true"
            className="vy-signal"
            d={geometry.signal}
            fill="none"
            stroke="url(#vy-signal-tone)"
            strokeWidth="1.2"
            strokeDasharray="2 7"
            strokeLinecap="round"
          />
          <path
            ref={railRef}
            data-rail="true"
            d={geometry.path}
            fill="none"
            stroke="url(#vy-rail-tone)"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle ref={dotRef} r="4" cx="0" cy="0" fill="currentColor" style={{ visibility: "hidden" }} />
        </>
      ) : null}
    </svg>
  );
}
