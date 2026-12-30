/** Prefix a public asset path with the configured base path (GitHub Pages sub-folder support). */
export const asset = (path: string): string =>
  `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;
