import i18n from 'i18next';
import resources from './i18nResources.js';

const rawLang = window?.yt?.config_?.HL || navigator.language || 'en';
const detectedLang = resources[rawLang] ? rawLang : rawLang.replace(/(\-.*)/g, '');
InitI18next(detectedLang);

function InitI18next(lng) {
  i18n
    .init({
      lng,
      fallbackLng: 'en',
      resources,
      debug: false,
      interpolation: {
        escapeValue: false,
      }
    });
}
export default i18n;