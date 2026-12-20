import { useMemo } from "react";
import { useLanguage } from "@/i18n";

const LOCALE = { en: "en-US", tr: "tr-TR" } as const;

/** Numbers with a fixed count of decimals, so a figure does not change width. */
export function useFixed() {
  const { language } = useLanguage();
  return useMemo(() => {
    const fixed = (value: number, digits: number) =>
      new Intl.NumberFormat(LOCALE[language], {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
      }).format(value);
    return { fixed };
  }, [language]);
}
