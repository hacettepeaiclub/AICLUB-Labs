import { useMemo } from "react";
import { useLanguage } from "@/i18n";
import { numberFormat } from "@/lib/format";

const LOCALE = { en: "en-US", tr: "tr-TR" } as const;

/** Numbers with a fixed count of decimals, so a figure does not change width. */
export function useFixed() {
  const { language } = useLanguage();
  return useMemo(() => {
    const fixed = (value: number, digits: number) =>
      numberFormat(LOCALE[language], digits, digits).format(value);
    return { fixed };
  }, [language]);
}
