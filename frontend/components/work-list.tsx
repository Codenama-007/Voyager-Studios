"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

const projects = [
  {
    title: "Ceragres",
    description: "Building materials retail, Quebec, Canada",
    year: "2026",
    url: "https://www.ceragres.ca/",
    image: "/projects/ceragres.png",
    width: 2880,
    height: 1556,
  },
  {
    title: "Internest Realty",
    description: "International property brokerage, Hungary",
    year: "2026",
    url: "https://internestrealty.com/en/",
    image: "/projects/internest-realty.png",
    width: 2880,
    height: 1552,
  },
];

export default function WorkList() {
  const [active, setActive] = useState<number | null>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const previewRef = useRef<HTMLDivElement>(null);

  const track = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    setPointer({ x: event.clientX, y: event.clientY });
  };

  return (
    <>
      <ul
        data-work-list="true"
        className="grid-12 mt-10 md:mt-16"
        onPointerMove={track}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") setActive(null);
        }}
      >
        {projects.map((project, index) => (
          <li
            key={project.title}
            className="col-span-12 border-t border-hairline last:border-b md:col-span-11 md:col-start-2"
          >
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              data-work-row={index}
              className="work-row group grid grid-cols-[1fr_auto] items-end gap-x-6 py-6 md:py-8"
              onPointerEnter={(event) => {
                if (event.pointerType !== "mouse") return;
                setActive(index);
                setPointer({ x: event.clientX, y: event.clientY });
              }}
            >
              <span>
                <span className="work-title text-heading block">
                  {project.title}
                </span>
                <span className="text-meta text-muted mt-2 block">{project.description}</span>
                <span className="sr-only">, opens in a new tab</span>
              </span>
              <span className="text-title tabular-nums">{project.year}</span>
              <span className="col-span-2 mt-6 block md:hidden">
                <Image
                  alt=""
                  loading="lazy"
                  width={project.width}
                  height={project.height}
                  className="h-auto w-full"
                  sizes="calc(100vw - 32px)"
                  src={project.image}
                />
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div className="grid-12 mt-10 md:mt-14">
        <div className="col-span-12 md:col-start-2">
          <div className="relative w-fit max-md:ml-5">
            <Link className="vy-link" data-trajectory="loop" href="/contact">
              <span className="vy-link-text">Start a project</span>
              <span aria-hidden="true" className="vy-link-arrow">
                →
              </span>
            </Link>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-3 inset-y-0 md:hidden"
            >
              <svg
                viewBox="0 0 100 40"
                preserveAspectRatio="none"
                className="absolute inset-0 size-full overflow-visible"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M80 5 C 46 0, 5 5, 3 20 C 1 35, 42 39, 72 37 C 95 35, 100 21, 95 12 C 91 5, 79 2, 60 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div
        ref={previewRef}
        aria-hidden="true"
        className="work-preview pointer-events-none fixed left-0 top-0 z-30 aspect-[1.85] w-[clamp(280px,24vw,420px)] overflow-hidden bg-hairline"
        style={{
          transform: `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%)`,
          visibility: active === null ? "hidden" : "visible",
        }}
      >
        {projects.map((project, index) => (
          <Image
            key={project.title}
            alt=""
            loading="lazy"
            width={project.width}
            height={project.height}
            className={`absolute inset-0 size-full object-cover object-top transition-[opacity,filter] duration-700 ease-out-power3 ${
              active === index ? "opacity-100 grayscale-0" : "opacity-0 grayscale"
            }`}
            sizes="420px"
            src={project.image}
          />
        ))}
      </div>
    </>
  );
}
