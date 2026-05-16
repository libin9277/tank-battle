import Link from "next/link";
import { getAllApps } from "@/lib/config";
import { notFound } from "next/navigation";
import AppDetailClient from "./AppDetailClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const apps = getAllApps();
  return apps.map((app) => ({ slug: app.slug }));
}

export default async function AppDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const apps = getAllApps();
  const app = apps.find((a) => a.slug === slug);

  if (!app) notFound();

  return <AppDetailClient app={app} />;
}
