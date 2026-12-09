import {
  i18n,
  LOCALE_STORAGE_KEY,
  normalizeLocale,
  SUPPORTED_LOCALES
} from "../translation/index.js";

/**
 * Application-level internationalization service.
 * It can be used inside and outside Vue components.
 */
export const i18nService = {
  /**
   * @param {string} key
   * @param {Record<string, unknown>|unknown} [values]
   * @returns {string}
   */
  trans(key, values) {
    return i18n.global.t(key, values);
  },

  /**
   * @returns {string}
   */
  getLocale() {
    return i18n.global.locale.value;
  },

  /**
   * @param {string} locale
   * @returns {string}
   */
  setLocale(locale) {
    const normalizedLocale = normalizeLocale(locale);
    if (!normalizedLocale || !SUPPORTED_LOCALES.includes(normalizedLocale)) {
      throw new Error(`Locale is not supported: ${locale}`);
    }

    i18n.global.locale.value = normalizedLocale;
    persistLocale(normalizedLocale);
    return normalizedLocale;
  },

  /**
   * @param {string} key
   * @param {string} [locale]
   * @returns {boolean}
   */
  has(key, locale) {
    return i18n.global.te(key, locale);
  },

  /**
   * @param {number} value
   * @param {string} [format]
   * @returns {string}
   */
  number(value, format = "decimal") {
    return i18n.global.n(value, format);
  },

  /**
   * @param {number} value
   * @returns {string}
   */
  currency(value) {
    return i18n.global.n(value, "currency");
  },

  /**
   * @param {Date|number} value
   * @param {string} [format]
   * @returns {string}
   */
  date(value, format = "date") {
    return i18n.global.d(value, format);
  },

  /**
   * Registers the service for Options API components.
   * It intentionally exposes both the complete service and a short $trans alias.
   *
   * @param {import('vue').App} app
   */
  install(app) {
    app.config.globalProperties.$i18nService = this;
    app.config.globalProperties.$trans = this.trans.bind(this);
  }
};

function persistLocale(locale) {
  try {
    globalThis.localStorage?.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Storage can be unavailable in private browsing or non-browser tests.
  }
}
