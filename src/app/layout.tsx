import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/big-shoulders-display";
import "@fontsource-variable/instrument-sans";
import { SavedProvider } from "@/lib/saved";
import { ConceptBanner } from "@/components/ConceptBanner";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Crossfade Festival 2027 | Hip-hop and R&B, August 13 to 15",
    template: "%s | Crossfade Festival",
  },
  description:
    "Three days of hip-hop, R&B and soul on three stages at Riverside Commons. (Concept project.)",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 bg-cobalt text-white px-3 py-2 z-50"
        >
          Skip to content
        </a>
        <ConceptBanner />
        <SavedProvider>
          <div className="flex-1 flex flex-col">{children}</div>
        </SavedProvider>
        <footer className="bg-black text-white">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 py-12 grid gap-8 sm:grid-cols-[1fr_auto]">
            <div>
              <p className="display text-5xl text-amber">Crossfade</p>
              <p className="mt-3 text-white/70 max-w-md text-sm">
                Crossfade is a fictional festival and every artist on this site
                is made up. This is a concept project for a web development
                portfolio; no tickets are sold.
              </p>
            </div>
            <nav className="flex sm:flex-col gap-4 sm:gap-2 text-sm sm:text-right">
              <Link href="/lineup" className="hover:text-amber">Lineup</Link>
              <Link href="/schedule" className="hover:text-amber">Schedule</Link>
              <Link href="/tickets" className="hover:text-amber">Tickets</Link>
              <Link href="/info" className="hover:text-amber">Info</Link>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
