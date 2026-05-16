"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ShowcaseApp } from "@/lib/types";

export default function AdminPage() {
  const [apps, setApps] = useState<ShowcaseApp[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingApp, setEditingApp] = useState<ShowcaseApp | null>(null);
  const [showForm, setShowForm] = useState(false);

  // 表单状态
  const [formName, setFormName] = useState("");
  const [formSlug, setFormSlug] = useState("");
  const [formDesc, setFormDesc] = useState("");
  const [formTags, setFormTags] = useState("");
  const [formThumbnail, setFormThumbnail] = useState("");

  const fetchApps = useCallback(async () => {
    const res = await fetch("/api/apps");
    const data = await res.json();
    setApps(data.apps || []);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchApps();
  }, [fetchApps]);

  const resetForm = () => {
    setFormName("");
    setFormSlug("");
    setFormDesc("");
    setFormTags("");
    setFormThumbnail("");
    setEditingApp(null);
    setShowForm(false);
  };

  const openAddForm = () => {
    resetForm();
    setShowForm(true);
  };

  const openEditForm = (app: ShowcaseApp) => {
    setFormName(app.name);
    setFormSlug(app.slug);
    setFormDesc(app.description);
    setFormTags(app.tags.join(", "));
    setFormThumbnail(app.thumbnail);
    setEditingApp(app);
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const body = {
      name: formName,
      slug: formSlug || undefined,
      description: formDesc,
      tags: formTags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      thumbnail: formThumbnail,
    };

    if (editingApp) {
      await fetch(`/api/apps/${editingApp.slug}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
    } else {
      await fetch("/api/apps", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
    }

    resetForm();
    fetchApps();
  };

  const handleDelete = async (slug: string) => {
    if (!confirm(`确定要删除 ${slug} 吗？`)) return;
    await fetch(`/api/apps/${slug}`, { method: "DELETE" });
    fetchApps();
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-neutral-200 dark:bg-neutral-900/80 dark:border-neutral-800">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-1.5 text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span className="text-sm">返回首页</span>
            </Link>
            <div className="w-px h-5 bg-neutral-200 dark:bg-neutral-700" />
            <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
              管理应用
            </h1>
          </div>
          <button
            onClick={openAddForm}
            className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
          >
            添加应用
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* 提示信息 */}
        <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-sm text-blue-700 dark:text-blue-300">
          <strong>使用说明：</strong>将应用的构建产物放到{" "}
          <code className="px-1 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded text-xs">
            showcase-apps/{'{slug}'}/
          </code>{" "}
          目录下，然后在这里添加应用配置。确保目录下有{" "}
          <code className="px-1 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded text-xs">
            index.html
          </code>{" "}
          文件。
        </div>

        {/* 应用列表 */}
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 bg-neutral-200 dark:bg-neutral-800 rounded-lg animate-pulse" />
            ))}
          </div>
        ) : apps.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-neutral-500 dark:text-neutral-400">
              还没有添加应用，点击上方按钮添加第一个
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {apps.map((app) => (
              <div
                key={app.slug}
                className="flex items-center justify-between p-4 bg-white rounded-lg border border-neutral-200 dark:bg-neutral-900 dark:border-neutral-800"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center overflow-hidden">
                    {app.thumbnail ? (
                      <img src={app.thumbnail} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <svg className="w-5 h-5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    )}
                  </div>
                  <div>
                    <div className="font-medium text-neutral-900 dark:text-neutral-100">
                      {app.name}
                    </div>
                    <div className="text-sm text-neutral-500 dark:text-neutral-400">
                      {app.slug} {app.tags.length > 0 && `· ${app.tags.join(", ")}`}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/app/${app.slug}`}
                    className="px-3 py-1.5 text-sm text-blue-600 hover:bg-blue-50 rounded-md transition-colors dark:text-blue-400 dark:hover:bg-blue-900/20"
                  >
                    预览
                  </Link>
                  <button
                    onClick={() => openEditForm(app)}
                    className="px-3 py-1.5 text-sm text-neutral-600 hover:bg-neutral-100 rounded-md transition-colors dark:text-neutral-400 dark:hover:bg-neutral-800"
                  >
                    编辑
                  </button>
                  <button
                    onClick={() => handleDelete(app.slug)}
                    className="px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 rounded-md transition-colors dark:text-red-400 dark:hover:bg-red-900/20"
                  >
                    删除
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* 添加/编辑弹窗 */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-lg bg-white rounded-xl shadow-xl dark:bg-neutral-900">
            <div className="flex items-center justify-between p-6 border-b border-neutral-200 dark:border-neutral-800">
              <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                {editingApp ? "编辑应用" : "添加应用"}
              </h2>
              <button
                onClick={resetForm}
                className="p-1 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                  应用名称 *
                </label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  required
                  className="w-full px-3 py-2 rounded-lg border border-neutral-200 bg-white text-neutral-900 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-neutral-800 dark:border-neutral-700 dark:text-neutral-100"
                  placeholder="我的应用"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                  Slug（唯一标识，留空自动生成）
                </label>
                <input
                  type="text"
                  value={formSlug}
                  onChange={(e) => setFormSlug(e.target.value)}
                  disabled={!!editingApp}
                  className="w-full px-3 py-2 rounded-lg border border-neutral-200 bg-white text-neutral-900 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 dark:bg-neutral-800 dark:border-neutral-700 dark:text-neutral-100"
                  placeholder="my-app"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                  描述
                </label>
                <textarea
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 rounded-lg border border-neutral-200 bg-white text-neutral-900 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-neutral-800 dark:border-neutral-700 dark:text-neutral-100"
                  placeholder="应用描述..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                  标签（逗号分隔）
                </label>
                <input
                  type="text"
                  value={formTags}
                  onChange={(e) => setFormTags(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-neutral-200 bg-white text-neutral-900 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-neutral-800 dark:border-neutral-700 dark:text-neutral-100"
                  placeholder="react, demo, ui"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                  缩略图路径
                </label>
                <input
                  type="text"
                  value={formThumbnail}
                  onChange={(e) => setFormThumbnail(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-neutral-200 bg-white text-neutral-900 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-neutral-800 dark:border-neutral-700 dark:text-neutral-100"
                  placeholder="/thumbnails/my-app.png"
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2 text-sm text-neutral-600 hover:bg-neutral-100 rounded-lg transition-colors dark:text-neutral-400 dark:hover:bg-neutral-800"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {editingApp ? "保存" : "添加"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
