import type { LinksFunction } from "react-router";
import flatSiteHref from "./flat-site.css?url";
import { SiteSkinProvider } from "@/components/site-skin";
import { siteSkin } from "@/components/site-skin-bundle";
import { ColorToolsView, toolsColorMeta } from "./tools-color-view";

export const links: LinksFunction = () => [
  { rel: "stylesheet", href: flatSiteHref },
];

export const meta = toolsColorMeta("/flat");

export default function FlatToolsColorRoute() {
  return (
    <SiteSkinProvider skin={siteSkin}>
      <ColorToolsView />
    </SiteSkinProvider>
  );
}
