"use client";

import Link from "next/link";
import { ShowcaseApp } from "@/lib/types";

interface AppCardProps {
  app: ShowcaseApp;
  index: number;
}

export default function AppCard({ app, index }: AppCardProps) {
  return (
    <Link href={`/app/${app.slug}`} className="cursor-pointer group block">
      <div
        className="animate-fade-up rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-0.5"
        style={{ animationDelay: `${index * 80}ms` }}
      >
        {/* 缩略图 */}
        <div className="aspect-[16/10] bg-[var(--card-hover)] relative overflow-hidden">
          {app.thumbnail ? (
            <img
              src={app.thumbnail}
              alt={app.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-16 h-16 rounded-2xl bg-[var(--primary)]/10 flex items-center justify-center">
                <svg className="w-8 h-8 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          )}
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-[var(--primary)]/0 group-hover:bg-[var(--primary)]/5 transition-colors duration-300" />
        </div>

        {/* 信息 */}
        <div className="p-5">
          <h3 className="font-semibold text-[var(--foreground)] group-hover:text-[var(--primary)] transition-colors duration-200">
            {app.name}
          </h3>
          {app.description && (
            <p className="mt-1.5 text-sm text-[var(--muted)] line-clamp-2 leading-relaxed">
              {app.description}
            </p>
          )}
          {app.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {app.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-[var(--primary)]/8 text-[var(--primary)]"
                >
                  {tag}
                </span>
              ))}
              {app.tags.length > 3 && (
                <span className="px-2 py-0.5 text-xs text-[var(--muted)]">
                  +{app.tags.length - 3}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
