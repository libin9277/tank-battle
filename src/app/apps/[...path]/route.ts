import { readFile, stat } from "fs/promises";
import { join } from "path";
import { NextRequest, NextResponse } from "next/server";
import { APPS_DIR, MIME_TYPES } from "@/lib/constants";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path: segments } = await params;
  const filePath = join(APPS_DIR, ...segments);

  // 安全检查：路径必须在 showcase-apps 内
  const normalized = filePath.replace(/\\/g, "/");
  if (!normalized.startsWith(APPS_DIR.replace(/\\/g, "/"))) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  try {
    const fileStat = await stat(filePath);
    if (fileStat.isDirectory()) {
      // 目录请求尝试返回 index.html
      const indexPath = join(filePath, "index.html");
      const indexContent = await readFile(indexPath);
      return new NextResponse(indexContent, {
        headers: { "Content-Type": "text/html" },
      });
    }

    const fileBuffer = await readFile(filePath);
    const ext = filePath.substring(filePath.lastIndexOf(".")).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";

    return new NextResponse(fileBuffer, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch {
    // SPA fallback：对 HTML 请求尝试返回应用根目录的 index.html
    const slug = segments[0];
    if (slug) {
      try {
        const fallbackPath = join(APPS_DIR, slug, "index.html");
        const fallbackContent = await readFile(fallbackPath);
        return new NextResponse(fallbackContent, {
          headers: { "Content-Type": "text/html" },
        });
      } catch {
        // fallback 也失败
      }
    }
    return new NextResponse("Not Found", { status: 404 });
  }
}
