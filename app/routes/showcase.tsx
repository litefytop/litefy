import type { LinksFunction, MetaFunction } from "react-router";
import { Navigate, useParams } from "react-router";
import globalHref from "../global.css?url";
import { SiteSkinProvider } from "@/components/site-skin";
import { siteSkin } from "@/components/site-skin-bundle";
import { CUSTOM_STYLE_SLUG } from "@/lib/style-templates";
import { AppearanceView, appearanceMeta } from "./appearance-view";

export const links: LinksFunction = () => [{ rel: "stylesheet", href: globalHref }];

export const meta: MetaFunction = appearanceMeta();

export default function ShowcaseRoute() {
  const { lang = "en", slug } = useParams<{ lang?: string; slug?: string }>();
  if (slug === CUSTOM_STYLE_SLUG) {
    return (
      <SiteSkinProvider skin={siteSkin}>
        <AppearanceView />
      </SiteSkinProvider>
    );
  }
  return <Navigate to={`/${lang === "zh" ? "zh" : "en"}`} replace />;
}
