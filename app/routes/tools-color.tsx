import type { LinksFunction } from "react-router";
import globalHref from "../global.css?url";
import { SiteSkinProvider } from "@/components/site-skin";
import { siteSkin } from "@/components/site-skin-bundle";
import { ColorToolsView, toolsColorMeta } from "./tools-color-view";

export const links: LinksFunction = () => [
  { rel: "stylesheet", href: globalHref },
];

export const meta = toolsColorMeta("");

export default function ToolsColorRoute() {
  return (
    <SiteSkinProvider skin={siteSkin}>
      <ColorToolsView />
    </SiteSkinProvider>
  );
}
