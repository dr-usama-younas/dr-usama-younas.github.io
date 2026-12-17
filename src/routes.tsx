import type { ComponentType } from "react";
import type { Chrome } from "@/components/app/AppFrame";
import { Home } from "@/pages/Home";
import { About } from "@/pages/About";
import { Services } from "@/pages/Services";
import { Vaccination } from "@/pages/Vaccination";
import { Reviews } from "@/pages/Reviews";
import { Visit } from "@/pages/Visit";
import { Book } from "@/pages/Book";
import { Faq } from "@/pages/Faq";
import { Guides } from "@/pages/Guides";
import { Guide } from "@/pages/Guide";
import { Urdu } from "@/pages/Urdu";
import { parentGuides } from "@/lib/practice";

export type { Chrome };

/**
 * The route table: it drives the router, the prerender step (one HTML file per route)
 * and sitemap.xml. NotFound is handled separately (App.tsx) and becomes dist/404.html.
 */
export interface AppRoute {
  path: string;
  Component: ComponentType;
  paths?: string[];
  prerender?: boolean;
  chrome?: Chrome;
}

export const routes: AppRoute[] = [
  { path: "/", Component: Home },
  { path: "/about", Component: About },
  { path: "/services", Component: Services },
  { path: "/vaccination", Component: Vaccination },
  { path: "/reviews", Component: Reviews },
  { path: "/visit", Component: Visit },
  { path: "/book", Component: Book },
  { path: "/faq", Component: Faq },
  { path: "/guides", Component: Guides },
  { path: "/guides/:slug", Component: Guide, paths: parentGuides.map((guide) => `/guides/${guide.slug}`) },
  { path: "/ur", Component: Urdu },
];
