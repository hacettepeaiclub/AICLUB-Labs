import { useMemo } from "react";
import { useLanguage } from "@/i18n";
import { numberFormat } from "./format";

/**
 * Numbers in the reader's language, for a lab that settles its own digits.
 *
 * `decimal` takes a number already written with a point and gives it the
 * language's separator; `formatNumber` rounds, groups and writes one.
 */
export function useNumberFormat(): {
  decimal: (text: string) => string;
  formatNumber: (value: number, digits: number) => string;
} {
  const { language } = useLanguage();
  return useMemo(() => {
    const locale = language === "tr" ? "tr-TR" : "en-US";
    return {
      decimal: (text: string) => (language === "tr" ? text.replace(".", ",") : text),
      formatNumber: (value: number, digits: number) => numberFormat(locale, digits).format(value),
    };
  }, [language]);
}
