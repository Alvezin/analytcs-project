import { createI18n } from "vue-i18n";

export const SUPPORTED_LOCALES = Object.freeze(["pt-BR", "en-US"]);
export const DEFAULT_LOCALE = "pt-BR";
export const LOCALE_STORAGE_KEY = "rota-flow.locale";

const translationFiles = import.meta.glob("./**/*.json", {
  eager: true,
  import: "default"
});

/**
 * Creates the Vue I18n messages object from the translation folder structure.
 *
 * Example:
 * ./pt-BR/dashboard/kpis.json → messages["pt-BR"].dashboard.kpis
 * ./pt-BR/common/index.json → messages["pt-BR"].common
 *
 * @param {Record<string, Record<string, unknown>>} files
 * @returns {Record<string, Record<string, unknown>>}
 */
export function createMessages(files = translationFiles) {
  const messages = Object.fromEntries(
    SUPPORTED_LOCALES.map((locale) => [locale, {}])
  );

  for (const [path, content] of Object.entries(files)) {
    const [, locale, context, fileName] = path.match(
      /^\.\/([^/]+)\/([^/]+)\/([^/]+)\.json$/
    ) ?? [];

    if (!locale || !context || !fileName || !messages[locale]) continue;

    messages[locale][context] ??= {};

    if (fileName === "index") {
      messages[locale][context] = content;
    } else {
      messages[locale][context][fileName] = content;
    }
  }

  return messages;
}

/**
 * @returns {string}
 */
export function getInitialLocale() {
  const storedLocale = readStoredLocale();
  if (storedLocale) return storedLocale;

  const browserLocale = globalThis.navigator?.language;
  return normalizeLocale(browserLocale) ?? DEFAULT_LOCALE;
}

/**
 * @param {string|undefined} locale
 * @returns {string|undefined}
 */
export function normalizeLocale(locale) {
  if (!locale) return undefined;
  if (SUPPORTED_LOCALES.includes(locale)) return locale;

  const language = locale.split("-")[0].toLowerCase();
  return SUPPORTED_LOCALES.find((supportedLocale) => (
    supportedLocale.split("-")[0].toLowerCase() === language
  ));
}

function readStoredLocale() {
  try {
    return normalizeLocale(globalThis.localStorage?.getItem(LOCALE_STORAGE_KEY));
  } catch {
    return undefined;
  }
}

export const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale: getInitialLocale(),
  fallbackLocale: "en-US",
  messages: createMessages(),
  numberFormats: {
    "pt-BR": {
      decimal: { style: "decimal", minimumFractionDigits: 2 },
      currency: { style: "currency", currency: "USD" },
      percent: { style: "percent", maximumFractionDigits: 1 }
    },
    "en-US": {
      decimal: { style: "decimal", minimumFractionDigits: 2 },
      currency: { style: "currency", currency: "USD" },
      percent: { style: "percent", maximumFractionDigits: 1 }
    }
  },
  datetimeFormats: {
    "pt-BR": {
      date: { day: "2-digit", month: "2-digit", year: "numeric" },
      dateTime: {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }
    },
    "en-US": {
      date: { day: "2-digit", month: "2-digit", year: "numeric" },
      dateTime: {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }
    }
  }
});
