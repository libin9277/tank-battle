"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { ShowcaseApp } from "@/lib/types";
import AppCard from "@/components/AppCard";
import SearchBar from "@/components/SearchBar";
import TagBadge from "@/components/TagBadge";

export default function Home() {
  const [apps, setApps] = useState<ShowcaseApp[]>([]);
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/apps")
      .then((res) => res.json())
      .then((data) => {
        setApps(data.apps || []);
        setLoading(false);
      });
  }, []);

  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    apps.forEach((app) => app.tags.forEach((tag) => tagSet.add(tag)));
    return Array.from(tagSet).sort();
  }, [apps]);

  const filteredApps = useMemo(() => {
    return apps.filter((app) => {
      const matchSearch =
        !search ||
        app.name.toLowerCase().includes(search.toLowerCase()) ||
        app.description.toLowerCase().includes(search.toLowerCase());
      const matchTag = !activeTag || app.tags.includes(activeTag);
      return matchSearch && matchTag;
    });
  }, [apps, search, activeTag]);

  return (
    <div className="min-h-screen bg-[var(--background)] relative bg-grid bg-glow">
      {/* 导航栏 */}
      <header className="sticky top-0 z-10 bg-[var(--background)]/80 backdrop-blur-xl border-b border-[var(--border)]">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 cursor-pointer">
            <div className="w-9 h-9 rounded-xl bg-[var(--primary)] flex items-center justify-center text-white font-bold text-sm">
              A
            </div>
            <h1 className="text-xl font-bold tracking-tight">
              AIXM
            </h1>
          </Link>
          <nav className="flex items-center gap-2">
            <Link
              href="/admin"
              className="cursor-pointer px-4 py-2 text-sm font-medium rounded-xl border border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--foreground)]/20 transition-all duration-200"
            >
              管理应用
            </Link>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        {/* Hero 区域 */}
        <div className="animate-fade-up mb-10">
          <h2 className="text-3xl font-bold tracking-tight">
            应用展示
          </h2>
          <p className="mt-2 text-[var(--muted)] text-lg">
            在线预览和体验本地部署的 Web 应用
          </p>
        </div>

        {/* 搜索与筛选 */}
        <div className="animate-fade-up space-y-4 mb-8" style={{ animationDelay: "100ms" }}>
          <SearchBar value={search} onChange={setSearch} />
          {allTags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              <TagBadge
                tag="全部"
                active={activeTag === null}
                onClick={() => setActiveTag(null)}
              />
              {allTags.map((tag) => (
                <TagBadge
                  key={tag}
                  tag={tag}
                  active={activeTag === tag}
                  onClick={() =>
                    setActiveTag(activeTag === tag ? null : tag)
                  }
                />
              ))}
            </div>
          )}
        </div>

        {/* 应用列表 */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-2xl border border-[var(--border)] overflow-hidden animate-pulse"
              >
                <div className="aspect-[16/10] bg-[var(--card-hover)]" />
                <div className="p-5 space-y-3">
                  <div className="h-5 bg-[var(--card-hover)] rounded-lg w-2/3" />
                  <div className="h-4 bg-[var(--card-hover)] rounded-lg w-full" />
                  <div className="h-4 bg-[var(--card-hover)] rounded-lg w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredApps.length === 0 ? (
          <div className="animate-fade-up text-center py-24">
            <div className="w-20 h-20 mx-auto rounded-2xl bg-[var(--primary)]/10 flex items-center justify-center mb-5">
              <svg className="w-10 h-10 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
            </div>
            <p className="text-lg font-medium text-[var(--foreground)]">
              {apps.length === 0 ? "还没有添加应用" : "没有匹配的应用"}
            </p>
            <p className="mt-1 text-[var(--muted)]">
              {apps.length === 0
                ? "前往管理页面添加你的第一个应用"
                : "尝试更换搜索关键词或标签"}
            </p>
            {apps.length === 0 && (
              <Link
                href="/admin"
                className="cursor-pointer inline-flex items-center gap-2 mt-6 px-6 py-2.5 bg-[var(--primary)] text-white rounded-xl font-medium hover:bg-[var(--primary-hover)] transition-colors duration-200"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                添加第一个应用
              </Link>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredApps.map((app, i) => (
              <AppCard key={app.slug} app={app} index={i} />
            ))}
          </div>
        )}
      </main>

      {/* 页脚 */}
      <footer className="border-t border-[var(--border)] mt-auto">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between text-sm text-[var(--muted)]">
          <span>AIXM - 本地应用展示平台</span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            本地运行中
          </span>
        </div>
      </footer>
    </div>
  );
}
