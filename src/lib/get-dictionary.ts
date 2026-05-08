import type { Locale } from "./i18n-config";
import en from "@/messages/en.json";
import zh from "@/messages/zh.json";

const dictionaries = { en, zh } as const;

export type Dictionary = typeof en;

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
