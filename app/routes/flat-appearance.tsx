import type { LinksFunction } from "react-router";
import flatSiteHref from "./flat-site.css?url";
import { SiteSkinProvider } from "@/components/site-skin";
import { siteSkin } from "@/components/site-skin-bundle";
import { AppearanceView, appearanceMeta } from "./appearance-view";

export const links: LinksFunction = () => [
  { rel: "stylesheet", href: flatSiteHref },
];

export const meta = appearanceMeta("/flat");

export default function FlatAppearanceRoute() {
  return (
    <SiteSkinProvider skin={siteSkin}>
      <AppearanceView />
    </SiteSkinProvider>
  );
}
