import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import en from "./en.json";
import ar from "./ar.json";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      ar: { translation: ar },
    },
    fallbackLng: "en",
    interpolation: { escapeValue: false },
    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
    },
  });

// RTL/LTR switch
i18n.on("languageChanged", (lng) => {
  const isArabic = lng === "ar";
  document.documentElement.lang = lng;
  document.documentElement.dir = isArabic ? "rtl" : "ltr";
});

export default i18n;
