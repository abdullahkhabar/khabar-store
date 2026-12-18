
export type StoreApp = {
  id: string;
  slug: string;
  name: string;
  kind: "game" | "app";
  category: string;
  developer: string;
  version: string;
  size_label: string;
  min_android: string;
  description: string;
  icon_url: string | null;
  screenshots: string[];
  apk_path: string | null;
  downloads: number;
  featured: boolean;
  published: boolean;
  created_at: string;
};
