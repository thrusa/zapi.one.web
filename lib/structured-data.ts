import { appHref, getApp } from "@/lib/apps";
import { gameHref, getGame } from "@/lib/games";
import { siteUrl } from "@/lib/site";

// schema.org descriptions of the studio and what it makes, for search engines. Everything here
// comes from the catalogues or is already said on the page it describes.

const studioId = `${siteUrl}/#studio`;
const absolute = (path: string) => `${siteUrl}${path}`;

export const studioData = {
  "@graph": [
    {
      "@type": "Organization",
      "@id": studioId,
      name: "Zapi.One",
      legalName: "ZAPI PTY LTD",
      url: siteUrl,
      logo: absolute("/icon.png"),
      email: "hello@zapi.one",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Brisbane",
        addressRegion: "Queensland",
        addressCountry: "AU",
      },
    },
    {
      "@type": "WebSite",
      name: "Zapi.One",
      url: siteUrl,
      publisher: { "@id": studioId },
    },
  ],
};

export function gameData(slug: string) {
  const game = getGame(slug);
  if (!game) throw new Error(`No game called "${slug}" in lib/games.ts`);
  return {
    "@type": ["VideoGame", "MobileApplication"],
    name: game.name,
    description: game.longBlurb,
    url: absolute(gameHref(game)),
    image: [absolute(game.cover), absolute(game.icon)],
    genre: game.genre,
    applicationCategory: "GameApplication",
    operatingSystem: game.platform,
    publisher: { "@type": "Organization", "@id": studioId, name: "Zapi.One" },
    ...(game.appStore && { installUrl: game.appStore }),
  };
}

export function appData(slug: string) {
  const app = getApp(slug);
  if (!app) throw new Error(`No app called "${slug}" in lib/apps.ts`);
  return {
    "@type": "SoftwareApplication",
    name: app.name,
    description: app.longBlurb,
    url: absolute(appHref(app)),
    image: [absolute(app.cover), absolute(app.icon)],
    applicationCategory: "DeveloperApplication",
    operatingSystem: app.platform,
    softwareRequirements: app.requirements,
    publisher: { "@type": "Organization", "@id": studioId, name: "Zapi.One" },
    ...(app.appStore && { installUrl: app.appStore }),
  };
}
