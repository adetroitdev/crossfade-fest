"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/lineup", label: "Lineup" },
  { href: "/schedule", label: "Schedule" },
  { href: "/info", label: "Info" },
];

export function Nav({ onAmber = false }: { onAmber?: boolean }) {
  const pathname = usePathname();
  return (
    <header className={onAmber ? "bg-amber" : "bg-black text-white"}>
      <div className="mx-auto max-w-6xl px-4 sm:px-8 h-16 flex items-center justify-between gap-2">
        <Link href="/" className="display text-2xl sm:text-3xl">
          Crossfade
        </Link>
        <nav className="flex items-center sm:gap-3 text-sm font-semibold">
          {items.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              aria-current={pathname.startsWith(i.href) ? "page" : undefined}
              className="px-1.5 sm:px-3 h-9 grid place-items-center underline-offset-[6px] decoration-2 hover:underline aria-[current=page]:underline"
            >
              {i.label}
            </Link>
          ))}
          <Link
            href="/tickets"
            className={`ml-1 px-2.5 sm:px-4 h-9 grid place-items-center font-bold ${
              onAmber ? "bg-black text-amber" : "bg-amber text-black"
            }`}
          >
            Tickets
          </Link>
        </nav>
      </div>
    </header>
  );
}
