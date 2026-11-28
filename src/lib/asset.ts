/**
 * Builds the full URL of a file in /public (images, CV).
 * Needed because the site lives in a sub-folder: /WebPortafolioAGN/.
 */
export const asset = (path: string): string =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
