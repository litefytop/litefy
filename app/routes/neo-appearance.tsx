import type { LinksFunction } from "react-router";
import neoSiteHref from "./neo-site.css?url";
import { SiteSkinProvider } from "@/components/site-skin";
import { siteSkin } from "@/components/site-skin-bundle";
import { AppearanceView, appearanceMeta } from "./appearance-view";

export const links: LinksFunction = () => [
  { rel: "stylesheet", href: neoSiteHref },
];

export const meta = appearanceMeta("/neo");

export default function NeoAppearanceRoute() {
  return (
    <SiteSkinProvider skin={siteSkin}>
      <AppearanceView />
    </SiteSkinProvider>
  );
}
