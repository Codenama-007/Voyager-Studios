import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  variable: "--font-inter",
  weight: "100 900",
  style: "normal",
  display: "swap",
  fallback: ["Inter Fallback", "Helvetica Neue", "Arial", "sans-serif"],
});

const siteDescription =
  "Custom CRMs, HRMS, billing systems, mobile apps, AI-integrated apps and websites, built by a Mumbai studio that stays with your software long after launch.";

const introScript = `(function(){try{var d=document.documentElement;var p=location.pathname;var seen=false;try{seen=sessionStorage.getItem('voyager-intro-seen')==='1'}catch(e){}var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;var isHome=p==='/'||p==='/index.html';if(isHome&&!seen&&!reduce){d.setAttribute('data-intro','play');}else{d.setAttribute('data-intro','done');}}catch(e){try{document.documentElement.setAttribute('data-intro','done')}catch(_){}}})();`;

export const metadata: Metadata = {
  metadataBase: new URL("https://www.voyagerstudio.in"),
  title: "Voyager software studio",
  description: siteDescription,
  applicationName: "Voyager",
  authors: [{ name: "Voyager", url: "https://www.voyagerstudio.in" }],
  creator: "Voyager",
  publisher: "Voyager",
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Voyager software studio",
    description: siteDescription,
    url: "https://www.voyagerstudio.in",
    siteName: "Voyager",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Voyager software studio",
    description: siteDescription,
    images: ["/opengraph-image.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#eaeae7",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <SiteHeader />
        <div id="main" tabIndex={-1} className="outline-none">
          {children}
        </div>
        <SiteFooter />
        <div aria-hidden="true" className="vy-grain" />
      </body>
    </html>
  );
}
