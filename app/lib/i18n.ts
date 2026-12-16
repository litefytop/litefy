import { defineI18n } from "fumadocs-core/i18n";

export const i18n = defineI18n({
  languages: ["en", "zh"],
  defaultLanguage: "en",
  parser: "dot",
  fallbackLanguage: "en",
});

export const siteDefaultLanguage = "zh";
