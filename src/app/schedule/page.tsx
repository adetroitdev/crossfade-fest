import type { Metadata } from "next";
import { Suspense } from "react";
import { Nav } from "@/components/Nav";
import { Timetable } from "./Timetable";

export const metadata: Metadata = { title: "Schedule" };

export default function SchedulePage() {
  return (
    <>
      <Nav />
      <main id="main" className="flex-1 mx-auto max-w-6xl w-full px-5 sm:px-8 pt-12 pb-24">
        <h1 className="display text-7xl sm:text-8xl">Schedule</h1>
        <p className="mt-3 text-lg text-gray max-w-xl">
          Star the sets you want to see. We&apos;ll keep them on this device and
          warn you when two of them overlap.
        </p>
        <Suspense fallback={<p className="mt-8 text-gray">Loading the schedule…</p>}>
          <Timetable />
        </Suspense>
      </main>
    </>
  );
}
