import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { TicketPicker } from "./TicketPicker";

export const metadata: Metadata = { title: "Tickets" };

export default function TicketsPage() {
  return (
    <>
      <Nav />
      <main id="main" className="flex-1 mx-auto max-w-6xl w-full px-5 sm:px-8 pt-12 pb-24">
        <h1 className="display text-7xl sm:text-8xl">Tickets</h1>
        <p className="mt-3 text-lg text-gray max-w-xl">
          Weekend passes cover all three days. Every ticket is mobile and
          transferable until August 1.
        </p>
        <TicketPicker />
      </main>
    </>
  );
}
