// Base-aware path for files in public/ (the demo may be served from a sub-path, e.g. GitHub Pages).
export const asset = (p: string): string => {
  const base = import.meta.env.BASE_URL.endsWith("/") ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;
  return `${base}${p.replace(/^\/+/, "")}`;
};
