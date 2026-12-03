import Link from "next/link";
import { Nav } from "@/components/Nav";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main" className="flex-1 mx-auto max-w-6xl w-full px-5 sm:px-8 pt-16 pb-24">
        <h1 className="display text-7xl">Wrong stage.</h1>
        <p className="mt-4 text-lg text-gray">That page doesn&apos;t exist. Check the link, or head back to the lineup.</p>
        <Link href="/lineup" className="mt-8 inline-grid place-items-center h-13 px-6 bg-black text-amber font-bold">See the lineup</Link>
      </main>
    </>
  );
}
