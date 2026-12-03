import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { LineupGrid } from "./LineupGrid";

export const metadata: Metadata = { title: "Lineup" };

export default function LineupPage() {
  return (
    <>
      <Nav />
      <main id="main" className="flex-1 mx-auto max-w-6xl w-full px-5 sm:px-8 pt-12 pb-24">
        <h1 className="display text-7xl sm:text-8xl">Lineup</h1>
        <p className="mt-3 text-lg text-gray max-w-xl">
          33 sets across three days. Tap an artist for their set time, and save
          the ones you don&apos;t want to miss.
        </p>
        <LineupGrid />
      </main>
    </>
  );
}
