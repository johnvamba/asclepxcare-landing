// Prefix for files in /public. Plain <img> tags don't get Next's basePath,
// so this is needed when the site is served from a sub-path (GitHub Pages).
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const asset = (path: string) => `${basePath}${path}`;
