import { readFileSync, writeFileSync } from "fs";
import { ShowcaseApp, ShowcaseConfig } from "./types";
import { CONFIG_PATH } from "./constants";

export function readConfig(): ShowcaseConfig {
  const raw = readFileSync(CONFIG_PATH, "utf-8");
  return JSON.parse(raw);
}

export function writeConfig(config: ShowcaseConfig): void {
  writeFileSync(CONFIG_PATH, JSON.stringify(config, null, 2), "utf-8");
}

export function getAllApps(): ShowcaseApp[] {
  return readConfig().apps;
}

export function getAppBySlug(slug: string): ShowcaseApp | undefined {
  return readConfig().apps.find((app) => app.slug === slug);
}

export function addApp(app: ShowcaseApp): void {
  const config = readConfig();
  config.apps.push(app);
  writeConfig(config);
}

export function updateApp(slug: string, updates: Partial<ShowcaseApp>): ShowcaseApp | null {
  const config = readConfig();
  const index = config.apps.findIndex((app) => app.slug === slug);
  if (index === -1) return null;
  config.apps[index] = { ...config.apps[index], ...updates, updatedAt: new Date().toISOString() };
  writeConfig(config);
  return config.apps[index];
}

export function deleteApp(slug: string): boolean {
  const config = readConfig();
  const index = config.apps.findIndex((app) => app.slug === slug);
  if (index === -1) return false;
  config.apps.splice(index, 1);
  writeConfig(config);
  return true;
}

export function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9一-鿿]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 50);
}
