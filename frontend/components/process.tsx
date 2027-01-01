"use client";

import { useState } from "react";

const steps = [
  {
    title: "Discover",
    body: "We learn your business first: who will use the software, how they work today and which numbers matter. You get a written scope and an estimate before anything is built.",
  },
  {
    title: "Build",
    body: "Design and development run in short cycles. Every week or two you see working software, not slides, and your feedback shapes what comes next.",
  },
  {
    title: "Launch",
    body: "We test with real users and real data, move you over from the old system, train your team and go live with us on call.",
  },
  {
    title: "Long haul",
    body: "After launch we stay. Support, fixes and new features continue for years, on a plan that matches how much you need us.",
  },
];

export default function Process() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <ul className="col-span-12 border-b border-hairline md:col-span-6 md:col-start-7 md:mt-3">
      {steps.map((step, index) => {
        const isOpen = open === index;
        const buttonId = `process-button-${index}`;
        const panelId = `process-panel-${index}`;

        return (
          <li key={step.title} className="border-t border-hairline">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : index)}
                className="text-lead flex min-h-11 w-full items-center justify-between gap-6 py-5 text-left"
              >
                {step.title}
                <span
                  aria-hidden="true"
                  className={`relative size-3.5 shrink-0 transition-transform duration-500 ease-out-expo motion-reduce:transition-none ${
                    isOpen ? "rotate-45" : ""
                  }`}
                >
                  <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current" />
                  <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-current" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows] duration-[600ms] ease-out-expo motion-reduce:transition-none ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="text-muted max-w-[52ch] pb-6 pr-10">{step.body}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
