import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import zh from "./locales/zh.json";

const languageStorageKey = "at-the-edge-language";

function getStoredLanguage() {
  if (typeof window === "undefined") {
    return "en";
  }

  const storedLanguage = window.localStorage.getItem(languageStorageKey);
  return storedLanguage === "zh" ? "zh" : "en";
}

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    zh: { translation: zh },
  },
  lng: getStoredLanguage(),
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

i18n.on("languageChanged", (language) => {
  const nextLanguage = language === "zh" ? "zh" : "en";

  if (typeof document !== "undefined") {
    document.documentElement.lang = nextLanguage;
  }

  if (typeof window !== "undefined") {
    window.localStorage.setItem(languageStorageKey, nextLanguage);
  }
});

export default i18n;
