const STORAGE_KEY = 'language';
const LANGUAGES = ['pt', 'en'];
const DEFAULT_LANGUAGE = 'pt';

// Storage can be blocked by the browser, and old visits may hold other values.
export function readLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return LANGUAGES.includes(saved) ? saved : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

export function saveLanguage(language) {
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // The choice still holds for this visit.
  }
}
