import React, { createContext, useContext, useState, useEffect } from 'react';
import { Lang, strings } from './i18n';

type Strings = typeof strings.en;

interface LangContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Strings;
}

const LangContext = createContext<LangContextValue>({
  lang: 'en',
  setLang: () => {},
  t: strings.en,
});

export const LangProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Lang>('en');

  useEffect(() => {
    document.documentElement.lang = lang === 'ur' ? 'ur' : 'en';
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
    document.body.style.fontFamily = lang === 'ur'
      ? '"Noto Nastaliq Urdu", "Plus Jakarta Sans", sans-serif'
      : '';
  }, [lang]);

  const t = strings[lang] as Strings;
  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
};

export function useLang() {
  return useContext(LangContext);
}
