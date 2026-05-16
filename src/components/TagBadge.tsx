"use client";

interface TagBadgeProps {
  tag: string;
  active?: boolean;
  onClick?: () => void;
}

export default function TagBadge({ tag, active, onClick }: TagBadgeProps) {
  return (
    <button
      onClick={onClick}
      className={`cursor-pointer px-4 py-1.5 text-sm font-medium rounded-lg transition-all duration-200 ${
        active
          ? "bg-[var(--primary)] text-white shadow-sm shadow-[var(--primary)]/20"
          : "bg-[var(--surface)] text-[var(--muted)] border border-[var(--border)] hover:border-[var(--primary)]/30 hover:text-[var(--foreground)]"
      }`}
    >
      {tag}
    </button>
  );
}
