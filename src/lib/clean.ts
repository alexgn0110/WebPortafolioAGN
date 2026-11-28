/** Accent marks left over after splitting letters, e.g. "é" → "e" + "´". */
const DIACRITICS = /\p{Mn}/gu;

/**
 * Prepares text for search: lowercase, no accents, no extra spaces.
 * So "Contácto" and "contacto" find the same result.
 */
export const normalize = (text: string): string =>
  text.normalize('NFD').replace(DIACRITICS, '').toLowerCase().trim();

/**
 * Cleans what the user typed in the contact form:
 * removes extra spaces, and for emails also removes inner spaces and lowercases it.
 */
export const cleanField = (name: string, value: string): string => {
  const collapsed = value.replace(/[ \t]+/g, ' ').trim();
  return name === 'email' ? collapsed.replace(/\s/g, '').toLowerCase() : collapsed;
};
