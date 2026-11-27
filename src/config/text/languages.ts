/**
 * Central registry of all supported languages.
 * Each entry has an ISO 639-1 code, English label, native label, region grouping, and flag.
 */

export type Lang =
  | "en" | "es" | "ru" | "hi"
  | "ja" | "pt" | "zh" | "ar" | "de" | "fil" | "vi"
  | "bn" | "kn" | "tr" | "id" | "ta" | "mr" | "te" | "ml"
  | "gu" | "pa" | "ha" | "yo" | "ig" | "mk" | "sq"
  | "ur" | "fa" | "he" | "nl" | "fi" | "it" | "fr"
  | "ms" | "th" | "si";

export const ALL_LANGS: Lang[] = [
  "en", "es", "ru", "hi",
  "ja", "pt", "zh", "ar", "de", "fil", "vi",
  "bn", "kn", "tr", "id", "ta", "mr", "te", "ml",
  "gu", "pa", "ha", "yo", "ig", "mk", "sq",
  "ur", "fa", "he", "nl", "fi", "it", "fr",
  "ms", "th", "si",
];

export const RTL_LANGS: ReadonlySet<string> = new Set(["ar", "ur", "fa", "he"]);

export function isRtl(lang: Lang | string): boolean {
  return RTL_LANGS.has(lang);
}

export interface LanguageOption {
  code: Lang;
  label: string;
  native: string;
  region: string;
  /** ISO 3166-1 alpha-2 country code for flagcdn.com */
  flag: string;
}

export const LANGUAGES: LanguageOption[] = [
  // ── Existing ──
  { code: "en",  label: "English",     native: "English",       region: "Europe",        flag: "gb" },
  { code: "es",  label: "Spanish",     native: "Español",       region: "Europe",        flag: "es" },
  { code: "ru",  label: "Russian",     native: "Русский",       region: "Europe",        flag: "ru" },
  { code: "hi",  label: "Hindi",       native: "हिन्दी",          region: "South Asia",    flag: "in" },
  // ── Europe ──
  { code: "de",  label: "German",      native: "Deutsch",       region: "Europe",        flag: "de" },
  { code: "fr",  label: "French",      native: "Français",      region: "Europe",        flag: "fr" },
  { code: "it",  label: "Italian",     native: "Italiano",      region: "Europe",        flag: "it" },
  { code: "pt",  label: "Portuguese",  native: "Português",     region: "Europe",        flag: "br" },
  { code: "nl",  label: "Dutch",       native: "Nederlands",    region: "Europe",        flag: "nl" },
  { code: "fi",  label: "Finnish",     native: "Suomi",         region: "Europe",        flag: "fi" },
  { code: "mk",  label: "Macedonian",  native: "Македонски",    region: "Europe",        flag: "mk" },
  { code: "sq",  label: "Albanian",    native: "Shqip",         region: "Europe",        flag: "al" },
  // ── East Asia ──
  { code: "ja",  label: "Japanese",    native: "日本語",          region: "East Asia",     flag: "jp" },
  { code: "zh",  label: "Chinese",     native: "中文",            region: "East Asia",     flag: "cn" },
  // ── Southeast Asia ──
  { code: "vi",  label: "Vietnamese",  native: "Tiếng Việt",    region: "Southeast Asia", flag: "vn" },
  { code: "th",  label: "Thai",        native: "ภาษาไทย",        region: "Southeast Asia", flag: "th" },
  { code: "fil", label: "Filipino",    native: "Filipino",      region: "Southeast Asia", flag: "ph" },
  { code: "id",  label: "Indonesian",  native: "Bahasa Indonesia", region: "Southeast Asia", flag: "id" },
  { code: "ms",  label: "Malay",       native: "Bahasa Melayu", region: "Southeast Asia", flag: "my" },
  // ── South Asia ──
  { code: "bn",  label: "Bangla",      native: "বাংলা",          region: "South Asia",    flag: "bd" },
  { code: "ta",  label: "Tamil",       native: "தமிழ்",         region: "South Asia",    flag: "in" },
  { code: "te",  label: "Telugu",      native: "తెలుగు",          region: "South Asia",    flag: "in" },
  { code: "kn",  label: "Kannada",     native: "ಕನ್ನಡ",          region: "South Asia",    flag: "in" },
  { code: "ml",  label: "Malayalam",   native: "മലയാളം",        region: "South Asia",    flag: "in" },
  { code: "mr",  label: "Marathi",     native: "मराठी",          region: "South Asia",    flag: "in" },
  { code: "gu",  label: "Gujarati",    native: "ગુજરાતી",        region: "South Asia",    flag: "in" },
  { code: "pa",  label: "Punjabi",     native: "ਪੰਜਾਬੀ",        region: "South Asia",    flag: "in" },
  { code: "si",  label: "Sinhala",     native: "සිංහල",          region: "South Asia",    flag: "lk" },
  // ── Middle East ──
  { code: "ar",  label: "Arabic",      native: "العربية",         region: "Middle East",   flag: "sa" },
  { code: "fa",  label: "Persian",     native: "فارسی",          region: "Middle East",   flag: "ir" },
  { code: "he",  label: "Hebrew",      native: "עברית",          region: "Middle East",   flag: "il" },
  { code: "ur",  label: "Urdu",        native: "اردو",           region: "Middle East",   flag: "pk" },
  { code: "tr",  label: "Turkish",     native: "Türkçe",        region: "Middle East",   flag: "tr" },
  // ── Africa ──
  { code: "ha",  label: "Hausa",       native: "Hausa",         region: "Africa",        flag: "ng" },
  { code: "yo",  label: "Yoruba",      native: "Yorùbá",        region: "Africa",        flag: "ng" },
  { code: "ig",  label: "Igbo",        native: "Igbo",          region: "Africa",        flag: "ng" },
];

/** Grouped by region for the language picker UI */
export function getLanguagesByRegion(): Record<string, LanguageOption[]> {
  const grouped: Record<string, LanguageOption[]> = {};
  for (const lang of LANGUAGES) {
    if (!grouped[lang.region]) grouped[lang.region] = [];
    grouped[lang.region].push(lang);
  }
  return grouped;
}

/** Build a flagcdn.com URL for a given country code */
export function flagUrl(flag: string, size?: number): string {
  // flagcdn.com PNG format: https://flagpedia.net/data/flags/w{width}/{code}.png
  // Use higher resolution for crisp display on retina screens
  const width = 160; // size ? Math.min(size * 2, 160) : 80;
  // https://flagpedia.net/data/flags/w580/ag.png
  return `https://flagpedia.net/data/flags/w${width}/${flag}.png`;
}
