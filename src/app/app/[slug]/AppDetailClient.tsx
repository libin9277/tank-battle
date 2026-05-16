"use client";

import Link from "next/link";
import { useState } from "react";
import { ShowcaseApp } from "@/lib/types";
import IframePreview from "@/components/IframePreview";

export default function AppDetailClient({ app }: { app: ShowcaseApp }) {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div className="h-screen flex flex-col bg-neutral-50 dark:bg-neutral-950">
      {/* 顶部导航 */}
      <nav className="flex items-center justify-between px-4 py-3 bg-white border-b border-neutral-200 dark:bg-neutral-900 dark:border-neutral-800">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="text-sm">返回</span>
          </Link>
          <div className="w-px h-5 bg-neutral-200 dark:bg-neutral-700" />
          <h1 className="font-semibold text-neutral-900 dark:text-neutral-100">
            {app.name}
          </h1>
        </div>
        <button
          onClick={() => setShowInfo(!showInfo)}
          className="flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          应用信息
        </button>
      </nav>

      {/* 主内容 */}
      <div className="flex-1 flex overflow-hidden">
        {/* iframe 预览区 */}
        <div className="flex-1">
          <IframePreview url={app.entryUrl} />
        </div>

        {/* 侧边信息面板 */}
        {showInfo && (
          <div className="w-80 border-l border-neutral-200 bg-white p-6 overflow-y-auto dark:bg-neutral-900 dark:border-neutral-800">
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              {app.name}
            </h2>
            {app.description && (
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                {app.description}
              </p>
            )}
            {app.tags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {app.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-xs rounded-full bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
            <div className="mt-6 space-y-3 text-sm text-neutral-500 dark:text-neutral-400">
              <div className="flex justify-between">
                <span>标识</span>
                <span className="text-neutral-900 dark:text-neutral-200 font-mono">{app.slug}</span>
              </div>
              <div className="flex justify-between">
                <span>创建时间</span>
                <span className="text-neutral-900 dark:text-neutral-200">
                  {new Date(app.createdAt).toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span>更新时间</span>
                <span className="text-neutral-900 dark:text-neutral-200">
                  {new Date(app.updatedAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
