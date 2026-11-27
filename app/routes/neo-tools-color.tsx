import type { LinksFunction } from "react-router";
import neoSiteHref from "./neo-site.css?url";
import { SiteSkinProvider } from "@/components/site-skin";
import { siteSkin } from "@/components/site-skin-bundle";
import { ColorToolsView, toolsColorMeta } from "./tools-color-view";

export const links: LinksFunction = () => [
  { rel: "stylesheet", href: neoSiteHref },
];

export const meta = toolsColorMeta("/neo");

export default function NeoToolsColorRoute() {
  return (
    <SiteSkinProvider skin={siteSkin}>
      <ColorToolsView />
    </SiteSkinProvider>
  );
}
