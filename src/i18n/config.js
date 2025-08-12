import i18n from "i18next"
import { initReactI18next } from "react-i18next"
import LanguageDetector from "i18next-browser-languagedetector"
import enTranslations from "./translations/en.json"
import arTranslations from "./translations/ar.json"
import { updatePrimeReactLocale } from './primeReactLocale'

const resources = {
  en: {
    translation: enTranslations
  },
  ar: {
    translation: arTranslations
  }
}

// Initialize PrimeReact locale based on detected language
const detectedLanguage = localStorage.getItem('i18nextLng') || 'en'
updatePrimeReactLocale(detectedLanguage)

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    debug: false,
    interpolation: {
      escapeValue: false,
    },
    supportedLngs: ["en", "ar"],
    load: "languageOnly",
    detection: {
      order: ["localStorage", "querystring", "navigator"],
      lookupQuerystring: "lng",
      lookupLocalStorage: "i18nextLng",
      caches: ["localStorage"]
    },
    react: {
      useSuspense: true
    }
  })

// Update PrimeReact locale when language changes
i18n.on('languageChanged', (lng) => {
  updatePrimeReactLocale(lng)
})

export default i18n
