import type { LinksFunction } from "react-router";
import globalHref from "../global.css?url";
import { SiteSkinProvider } from "@/components/site-skin";
import { siteSkin } from "@/components/site-skin-bundle";
import { AppearanceView, appearanceMeta } from "./appearance-view";

export const links: LinksFunction = () => [
  { rel: "stylesheet", href: globalHref },
];

export const meta = appearanceMeta("");

export default function AppearanceRoute() {
  return (
    <SiteSkinProvider skin={siteSkin}>
      <AppearanceView />
    </SiteSkinProvider>
  );
}
