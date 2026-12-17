import { appConfig } from "@/app.config";
import { getRouterBasename } from "@/lib/base";

/**
 * Public URLs of this site, for canonical tags, Open Graph, structured data and the sitemap.
 *
 * They include the base path, so the site works at the domain root (username.github.io) and under a
 * repository name (username.github.io/repo-name/) alike. GitHub Pages answers "/about" with a redirect to
 * "/about/", so the real address of a page there ends in a slash; set VITE_TRAILING_SLASH=true (the
 * GitHub workflow does) and every page URL is written in that final form.
 */
export const trailingSlash = import.meta.env.VITE_TRAILING_SLASH === "true";

/**
 * An in-app path as it should appear in a link. Where the host redirects "/about" to "/about/" (GitHub Pages),
 * the link is written as "/about/" so a click or a crawler goes straight there instead of through a redirect.
 */
export function routeHref(to: string): string {
  if (!trailingSlash) return to;
  const [, path = to, rest = ""] = /^([^?#]*)(.*)$/.exec(to) ?? [];
  if (path === "" || path.endsWith("/") || /\.[a-z0-9]+$/i.test(path)) return to;
  return `${path}/${rest}`;
}

export function publicUrl(path = "/"): string {
  const base = getRouterBasename();
  const [pathname = "", ...hash] = (path.startsWith("/") ? path : `/${path}`).split("#");
  const route = pathname.replace(/\/+$/, "");
  const isPage = !/\.[a-z0-9]+$/i.test(route);
  const tail = trailingSlash ? (isPage ? "/" : "") : route === "" && !base ? "/" : "";
  return `${appConfig.url}${base}${route}${tail}${hash.length ? `#${hash.join("#")}` : ""}`;
}
