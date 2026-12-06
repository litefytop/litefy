import type { LinksFunction } from "react-router";
import neonSiteHref from "./neon-site.css?url";
import { SiteSkinProvider } from "@/components/site-skin";
import { siteSkin } from "@/components/site-skin-bundle";
import { AppearanceView, appearanceMeta } from "./appearance-view";

export const links: LinksFunction = () => [
  { rel: "stylesheet", href: neonSiteHref },
];

export const meta = appearanceMeta("/neon");

export default function NeonAppearanceRoute() {
  return (
    <SiteSkinProvider skin={siteSkin}>
      <AppearanceView />
    </SiteSkinProvider>
  );
}
