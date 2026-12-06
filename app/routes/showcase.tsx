"use client";

import type { LinksFunction } from "react-router";
import { Navigate, useParams } from "react-router";
import globalHref from "../global.css?url";
import { siteDefaultLanguage } from "@/lib/i18n";

/* The default lane has no showcase — the custom style has no fixed identity to
   tour. The file keeps the path alive and sends every slug home. */
export const links: LinksFunction = () => [{ rel: "stylesheet", href: globalHref }];

export default function ShowcaseRoute() {
  const { lang = siteDefaultLanguage } = useParams<{ lang?: string }>();
  return <Navigate to={`/${lang === "zh" ? "zh" : "en"}`} replace />;
}
