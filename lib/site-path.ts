export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const siteOrigin = process.env.SITE_URL ?? "http://localhost:3000";

export function sitePath(path: string) {
  return basePath + path;
}
