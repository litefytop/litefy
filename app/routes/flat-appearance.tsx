import { Navigate, useParams } from "react-router";
import { siteDefaultLanguage } from "@/lib/i18n";

/* The theme editor lives on the default route only — preset lanes redirect. */
export default function FlatAppearanceRoute() {
  const { lang = siteDefaultLanguage } = useParams<{ lang?: string }>();
  return <Navigate to={`/${lang === "zh" ? "zh" : "en"}/tools/appearance`} replace />;
}
