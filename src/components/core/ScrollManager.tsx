import { useEffect, useRef } from "react";
import { useLocation } from "react-router";
import { trailingSlash } from "@/lib/site-url";

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

/** Scrolls to the top on route changes and to the target on hash links, and keeps the address in its final form. Renders nothing. */
export function ScrollManager() {
  const { pathname, hash } = useLocation();
  const first = useRef(true);

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(safeDecode(hash.slice(1)));
      if (target) {
        target.scrollIntoView();
        first.current = false;
        return;
      }
    }
    if (first.current) {
      first.current = false; // initial load: leave the browser's own scroll restoration alone
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);

  // The router writes the home address of a sub-path site without its slash ("/repo"). Where the host serves
  // the slash form ("/repo/"), keep the address bar in that form so a reload does not take a redirect.
  useEffect(() => {
    if (!trailingSlash) return;
    const { pathname: shown, search, hash: fragment } = window.location;
    if (shown.endsWith("/") || /\.[a-z0-9]+$/i.test(shown)) return;
    window.history.replaceState(window.history.state, "", `${shown}/${search}${fragment}`);
  }, [pathname, hash]);

  return null;
}
