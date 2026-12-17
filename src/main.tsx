import "./index.css";
import { mount } from "./lib/mount";
import { appConfig } from "./app.config";
import "./lib/install";

document.documentElement.lang = appConfig.lang;
document.documentElement.dir = appConfig.dir;

const container = document.getElementById("root");
if (!container) throw new Error("#root element not found in index.html");

mount(container);

/* Offline support and installability. Only in the built site, never in the dev server. */
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    const base = import.meta.env.BASE_URL.endsWith("/") ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;
    navigator.serviceWorker.register(`${base}sw.js`, { scope: base }).catch(() => {
      /* the site works the same without it */
    });
  });
}
