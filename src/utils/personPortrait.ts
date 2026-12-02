const ROMAN_NUMERAL_MULTI =
  /^(?:II|III|IV|V|VI|VII|VIII|IX|X|XI|XII|XIII|XIV|XV|XVI|XVII|XVIII|XIX|XX|XXI|XXII|XXIII)$/;

const IGNORED_PARTICLES = new Set([
  'of',
  'the',
  'de',
  'da',
  'di',
  'du',
  'del',
  'della',
  'la',
  'le',
  'von',
  'van',
  'bin',
  'ibn',
  'y',
  'and',
  'al',
]);

/**
 * Extracts 1 or 2 scholarly initials for a monogram fallback tile when no
 * historical portrait survives or an image fails to load.
 */
export function getPersonInitials(name: string): string {
  const cleaned = name
    .replace(/,/g, ' ')
    .replace(/\([^)]*\)/g, ' ')
    .trim();
  if (!cleaned) return '?';

  const rawTokens = cleaned.split(/\s+/).filter(Boolean);
  if (rawTokens.length === 0) return '?';

  // Drop a leading definite article ("The Buddha", "The Gracchi Brothers")
  const tokens =
    rawTokens.length > 1 && rawTokens[0].toLowerCase() === 'the'
      ? rawTokens.slice(1)
      : rawTokens;

  const firstToken = tokens[0];
  const meaningful = tokens.filter((tok, idx) => {
    const lower = tok.toLowerCase();
    if (idx > 0 && IGNORED_PARTICLES.has(lower)) return false;
    if (idx > 0 && ROMAN_NUMERAL_MULTI.test(tok)) return false;
    // Drop regnal numeral "I" except for East Asian given names like "Yi I"
    if (idx > 0 && tok === 'I' && firstToken !== 'Yi') return false;
    return true;
  });

  const usable = meaningful.length > 0 ? meaningful : tokens;
  const pickChar = (tok: string): string => {
    // For Arabic names like "al-Kamil" or "al-Rashid", use the root letter
    const stripped = tok.replace(/^al-/i, '');
    const match = stripped.match(/[\p{L}\p{N}]/u);
    return match ? match[0].toUpperCase() : tok.charAt(0).toUpperCase();
  };

  if (usable.length === 1) {
    return pickChar(usable[0]);
  }
  return `${pickChar(usable[0])}${pickChar(usable[usable.length - 1])}`;
}

const COMMONS_FILEPATH_PATTERN =
  /^https:\/\/commons\.wikimedia\.org\/wiki\/Special:FilePath\/[^?\s]+\?width=400$/;

/** Validates that a portrait URL is either null or the canonical Commons Special:FilePath form. */
export function isValidCommonsPortraitUrl(url: string | null): boolean {
  if (url === null) return true;
  return COMMONS_FILEPATH_PATTERN.test(url);
}
