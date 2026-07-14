import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { MotionConfig } from "framer-motion";
import { CustomCursor } from "@/components/chrome/CustomCursor";
import { LoadingScreen } from "@/components/chrome/LoadingScreen";

// Space Grotesk (display), Inter (body), IBM Plex Mono (labels/data) —
// matches the editing-suite identity used across the rest of the brand.
// `display: "swap"` avoids invisible text while fonts load (perf + a11y).
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nanospark.studio"),
  title: {
    default: "NanoSpark AI Studio — AI Commercials, Cut Like Film",
    template: "%s — NanoSpark AI Studio",
  },
  description:
    "NanoSpark AI Studio produces AI-generated commercials for brands who need premium video, fast — scripted, shot, and cut entirely with AI, directed by humans.",
  keywords: [
    "AI commercial studio",
    "AI video ads",
    "AI generated commercials",
    "NanoSpark AI Studio",
    "AI video production",
  ],
  openGraph: {
    title: "NanoSpark AI Studio",
    description: "AI-generated commercials, directed like film.",
    type: "website",
  },
  robots: { index: true, follow: true },
  // Update once real icon assets exist — see CONTENT_GUIDE.md
  icons: { icon: "/favicon.ico" },
};

// Sets the browser chrome (address bar / status bar) color on mobile to
// match the site background, so there's no flash of white around the edges.
export const viewport: Viewport = {
  themeColor: "#0B0B0B",
  width: "device-width",
  initialScale: 1,
};

// Structured data so search engines (and AI answer engines) understand
// NanoSpark as an organization, not just a page of text. Update the
// fields below once real contact details / social links exist.
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "NanoSpark AI Studio",
  url: "https://nanospark.studio",
  description:
    "AI-generated commercial production studio — scripting, generation, and editing done entirely with AI.",
  email: "hello@nanospark.studio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${plexMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="grain bg-canvas text-ink font-body antialiased">
        {/* Visually hidden until focused — lets keyboard users skip the
           nav and hero entrance animation and jump straight to content. */}
        <a
          href="#main"
          className="fixed left-4 top-4 z-[300] -translate-y-24 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-canvas transition-transform duration-300 focus:translate-y-0"
        >
          Skip to content
        </a>
        {/*
          MotionConfig reducedMotion="user" makes every Framer Motion
          animation site-wide respect the OS-level "reduce motion"
          accessibility setting automatically — required for a11y,
          and can't be done with CSS alone since Framer animates via
          direct style updates, not CSS transitions.
        */}
        <MotionConfig reducedMotion="user">
          <LoadingScreen />
          <CustomCursor />
          {children}
        </MotionConfig>
      </body>
    </html>
  );
}
