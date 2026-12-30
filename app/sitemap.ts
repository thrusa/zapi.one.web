import type { MetadataRoute } from "next";

import { appHref, apps } from "@/lib/apps";
import { gameHref, games } from "@/lib/games";
import { siteUrl } from "@/lib/site";

// Built from the catalogues, so a new game or app is listed as soon as it is added there. Every
// game has a privacy page, and every app has a privacy and a support page.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/games",
    ...games.flatMap((game) => [gameHref(game), `${gameHref(game)}/privacy`]),
    "/apps",
    ...apps.flatMap((app) => [appHref(app), `${appHref(app)}/support`, `${appHref(app)}/privacy`]),
  ];
  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
