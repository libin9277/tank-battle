import { NextRequest, NextResponse } from "next/server";
import { getAllApps, addApp } from "@/lib/config";
import { generateSlug } from "@/lib/config";
import { ShowcaseApp } from "@/lib/types";

export async function GET() {
  const apps = getAllApps();
  return NextResponse.json({ apps });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, description, tags, thumbnail } = body;

  if (!name) {
    return NextResponse.json({ error: "name is required" }, { status: 400 });
  }

  const slug = body.slug || generateSlug(name);
  const now = new Date().toISOString();

  const app: ShowcaseApp = {
    slug,
    name,
    description: description || "",
    tags: tags || [],
    thumbnail: thumbnail || "",
    entryUrl: `/apps/${slug}/index.html`,
    createdAt: now,
    updatedAt: now,
  };

  addApp(app);
  return NextResponse.json({ app }, { status: 201 });
}
