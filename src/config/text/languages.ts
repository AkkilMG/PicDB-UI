/**
 * Central registry of all supported languages.
 * Each entry has an ISO 639-1 code, English label, native label, and region grouping.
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
}

export const LANGUAGES: LanguageOption[] = [
  // ── Existing ──
  { code: "en",  label: "English",     native: "English",       region: "Europe" },
  { code: "es",  label: "Spanish",     native: "Español",       region: "Europe" },
  { code: "ru",  label: "Russian",     native: "Русский",       region: "Europe" },
  { code: "hi",  label: "Hindi",       native: "हिन्दी",          region: "South Asia" },
  // ── Europe ──
  { code: "de",  label: "German",      native: "Deutsch",       region: "Europe" },
  { code: "fr",  label: "French",      native: "Français",      region: "Europe" },
  { code: "it",  label: "Italian",     native: "Italiano",      region: "Europe" },
  { code: "pt",  label: "Portuguese",  native: "Português",     region: "Europe" },
  { code: "nl",  label: "Dutch",       native: "Nederlands",    region: "Europe" },
  { code: "fi",  label: "Finnish",     native: "Suomi",         region: "Europe" },
  { code: "mk",  label: "Macedonian",  native: "Македонски",    region: "Europe" },
  { code: "sq",  label: "Albanian",    native: "Shqip",         region: "Europe" },
  // ── East Asia ──
  { code: "ja",  label: "Japanese",    native: "日本語",          region: "East Asia" },
  { code: "zh",  label: "Chinese",     native: "中文",            region: "East Asia" },
  // ── Southeast Asia ──
  { code: "vi",  label: "Vietnamese",  native: "Tiếng Việt",    region: "Southeast Asia" },
  { code: "th",  label: "Thai",        native: "ภาษาไทย",        region: "Southeast Asia" },
  { code: "fil", label: "Filipino",    native: "Filipino",      region: "Southeast Asia" },
  { code: "id",  label: "Indonesian",  native: "Bahasa Indonesia", region: "Southeast Asia" },
  { code: "ms",  label: "Malay",       native: "Bahasa Melayu", region: "Southeast Asia" },
  // ── South Asia ──
  { code: "bn",  label: "Bangla",      native: "বাংলা",          region: "South Asia" },
  { code: "ta",  label: "Tamil",       native: "தமிழ்",         region: "South Asia" },
  { code: "te",  label: "Telugu",      native: "తెలుగు",          region: "South Asia" },
  { code: "kn",  label: "Kannada",     native: "ಕನ್ನಡ",          region: "South Asia" },
  { code: "ml",  label: "Malayalam",   native: "മലയാളം",        region: "South Asia" },
  { code: "mr",  label: "Marathi",     native: "मराठी",          region: "South Asia" },
  { code: "gu",  label: "Gujarati",    native: "ગુજરાતી",        region: "South Asia" },
  { code: "pa",  label: "Punjabi",     native: "ਪੰਜਾਬੀ",        region: "South Asia" },
  { code: "si",  label: "Sinhala",     native: "සිංහල",          region: "South Asia" },
  // ── Middle East ──
  { code: "ar",  label: "Arabic",      native: "العربية",         region: "Middle East" },
  { code: "fa",  label: "Persian",     native: "فارسی",          region: "Middle East" },
  { code: "he",  label: "Hebrew",      native: "עברית",          region: "Middle East" },
  { code: "ur",  label: "Urdu",        native: "اردو",           region: "Middle East" },
  { code: "tr",  label: "Turkish",     native: "Türkçe",        region: "Middle East" },
  // ── Africa ──
  { code: "ha",  label: "Hausa",       native: "Hausa",         region: "Africa" },
  { code: "yo",  label: "Yoruba",      native: "Yorùbá",        region: "Africa" },
  { code: "ig",  label: "Igbo",        native: "Igbo",          region: "Africa" },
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
