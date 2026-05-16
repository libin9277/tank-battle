"use client";

import { useState, useRef } from "react";

type Viewport = "desktop" | "tablet" | "mobile";

const VIEWPORT_SIZES: Record<Viewport, { width: string; label: string }> = {
  desktop: { width: "100%", label: "桌面" },
  tablet: { width: "768px", label: "平板" },
  mobile: { width: "375px", label: "手机" },
};

interface IframePreviewProps {
  url: string;
}

export default function IframePreview({ url }: IframePreviewProps) {
  const [viewport, setViewport] = useState<Viewport>("desktop");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [loading, setLoading] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <div
      ref={containerRef}
      className="flex flex-col h-full bg-neutral-100 dark:bg-neutral-900"
    >
      {/* 工具栏 */}
      <div className="flex items-center justify-between px-4 py-2 bg-white border-b border-neutral-200 dark:bg-neutral-800 dark:border-neutral-700">
        <div className="flex items-center gap-1">
          {(Object.keys(VIEWPORT_SIZES) as Viewport[]).map((vp) => (
            <button
              key={vp}
              onClick={() => setViewport(vp)}
              className={`px-3 py-1.5 text-xs rounded-md transition-colors ${
                viewport === vp
                  ? "bg-blue-600 text-white"
                  : "text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-700"
              }`}
            >
              {VIEWPORT_SIZES[vp].label}
            </button>
          ))}
        </div>
        <button
          onClick={toggleFullscreen}
          className="p-1.5 rounded-md text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-700 transition-colors"
          title="全屏"
        >
          {isFullscreen ? (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 9L4 4m0 0v4m0-4h4m7 5l5-5m0 0v4m0-4h-4m-7 7l-5 5m0 0v-4m0 4h4m7-5l5 5m0 0v-4m0 4h-4" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
          )}
        </button>
      </div>

      {/* iframe 容器 */}
      <div className="flex-1 flex justify-center p-4 overflow-auto">
        <div
          className="relative bg-white rounded-lg shadow-sm overflow-hidden transition-all duration-300"
          style={{
            width: VIEWPORT_SIZES[viewport].width,
            height: "100%",
            maxHeight: isFullscreen ? "100%" : "calc(100vh - 200px)",
          }}
        >
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center bg-white dark:bg-neutral-800 z-10">
              <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
            </div>
          )}
          <iframe
            src={url}
            className="w-full h-full border-0"
            onLoad={() => setLoading(false)}
            title="应用预览"
          />
        </div>
      </div>
    </div>
  );
}
