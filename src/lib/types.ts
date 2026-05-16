export interface ShowcaseApp {
  slug: string;
  name: string;
  description: string;
  tags: string[];
  thumbnail: string;
  entryUrl: string;
  createdAt: string;
  updatedAt: string;
}

export interface ShowcaseConfig {
  apps: ShowcaseApp[];
}
