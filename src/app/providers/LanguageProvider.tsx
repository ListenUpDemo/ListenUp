import { createContext, useContext, useEffect } from "react";
import type { ReactNode } from "react";
import { useLocalStorage } from "../../hooks/useLocalStorage";

type Language = "vi" | "en";

const LanguageContext = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
} | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [savedLanguage, setLanguage] = useLocalStorage<Language>(
    "listenup.language",
    "vi",
  );
  const language = savedLanguage === "en" ? "en" : "vi";
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export type Translate = (vi: string, en: string) => string;
const english: Translate = (_vi, en) => en;
const vietnamese: Translate = (vi) => vi;

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("LanguageProvider is missing");
  return {
    ...context,
    t: context.language === "en" ? english : vietnamese,
  };
}
