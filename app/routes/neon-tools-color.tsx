import type { LinksFunction } from "react-router";
import neonSiteHref from "./neon-site.css?url";
import { SiteSkinProvider } from "@/components/site-skin";
import { siteSkin } from "@/components/site-skin-bundle";
import { ColorToolsView, toolsColorMeta } from "./tools-color-view";

export const links: LinksFunction = () => [
  { rel: "stylesheet", href: neonSiteHref },
];

export const meta = toolsColorMeta("/neon");

export default function NeonToolsColorRoute() {
  return (
    <SiteSkinProvider skin={siteSkin}>
      <ColorToolsView />
    </SiteSkinProvider>
  );
}
