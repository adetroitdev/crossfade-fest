"use client";

import { Star } from "lucide-react";
import { useSaved } from "@/lib/saved";

export function SaveButton({
  id,
  name,
  compact = false,
  className = "",
}: {
  id: string;
  name: string;
  compact?: boolean;
  className?: string;
}) {
  const { has, toggle } = useSaved();
  const saved = has(id);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        toggle(id);
      }}
      aria-pressed={saved}
      aria-label={compact ? `${saved ? "Remove" : "Save"} ${name}` : undefined}
      className={`inline-flex items-center gap-1.5 font-semibold ${className}`}
    >
      <Star className={`size-4 ${saved ? "fill-current" : ""}`} aria-hidden />
      {!compact && (saved ? "Saved" : "Save set")}
    </button>
  );
}
