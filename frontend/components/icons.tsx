import type { CSSProperties } from "react";

type ProbeProps = {
  className?: string;
  ping?: boolean;
  pingClassName?: string;
  opacityClassName?: string;
  tilt?: string;
};

export function Probe({
  className = "w-[clamp(56px,5vw,84px)]",
  ping = true,
  pingClassName = "absolute left-[38%] top-[38%] -ml-3 -mt-3 block size-6 rounded-full border border-current opacity-0",
  opacityClassName = "",
  tilt = "-14deg",
}: ProbeProps) {
  const style = { "--r": tilt } as CSSProperties;

  return (
    <span aria-hidden="true" className="relative block text-paper">
      {ping ? <span className={`vy-ping ${pingClassName}`} /> : null}
      <svg
        viewBox="0 0 48 28"
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
        className={`vy-float relative block h-auto ${opacityClassName} ${className}`}
        style={style}
      >
        <path d="M19.5 3.6h1v6.4h-1z" />
        <circle cx="20" cy="3.2" r="1.3" />
        <path d="M9 10a11 3.2 0 0 1 22 0a11 3.2 0 0 1 -22 0z" />
        <path d="M9.4 11.3a11 3.2 0 0 0 21.2 0q-5.3 5.3 -10.6 5.3t-10.6 -5.3z" />
        <path d="M19 16h2v2h-2z" />
        <path d="M16.2 17.6h7.6l1.2 1.6v2.6l-1.2 1.6h-7.6l-1.2 -1.6v-2.6z" />
        <path d="M24.6 19.1l21.6 -5.6" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" />
        <path d="M15.4 21.2l-8.6 3" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
        <path d="M2.2 22.6l4.4 -1.2l1.2 3.8l-4.4 1.2z" />
      </svg>
    </span>
  );
}

export function LogoMark({
  className = "block size-[26px] shrink-0 md:size-[30px]",
  turn = false,
}: {
  className?: string;
  turn?: boolean;
}) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false" className={className}>
      <g className={turn ? "vy-logo-turn" : undefined}>
        <circle
          cx="50"
          cy="50"
          r="34"
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray="170 43.6"
        />
        <circle cx="77.5" cy="29.1" r="6.5" fill="currentColor" />
      </g>
    </svg>
  );
}

export function SocialIcon({ name, className = "size-7 md:size-8" }: { name: "instagram" | "linkedin" | "x" | "facebook"; className?: string }) {
  if (name === "instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={className}>
        <rect x="2" y="2" width="20" height="20" rx="6" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4.6" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.6" cy="6.4" r="1.4" />
      </svg>
    );
  }

  if (name === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={className}>
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
      </svg>
    );
  }

  if (name === "x") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={className}>
        <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={className}>
      <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />
    </svg>
  );
}

export const socialLinks = [
  {
    name: "instagram" as const,
    label: "Instagram",
    handle: "@voyager.software",
    href: "https://www.instagram.com/voyager.software/",
    aria: "Voyager on Instagram",
  },
  {
    name: "linkedin" as const,
    label: "LinkedIn",
    handle: "voyager1977",
    href: "https://www.linkedin.com/company/voyager1977/",
    aria: "Voyager on LinkedIn",
  },
  {
    name: "x" as const,
    label: "X",
    handle: "@voyager_studio_",
    href: "https://x.com/voyager_studio_",
    aria: "Voyager on X",
  },
  {
    name: "facebook" as const,
    label: "Facebook",
    handle: "Voyager",
    href: "https://www.facebook.com/profile.php?id=61597232747092",
    aria: "Voyager on Facebook",
  },
];
