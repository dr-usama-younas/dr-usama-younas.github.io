import { useEffect, type ReactNode } from "react";
import { MobileActionBar } from "@/components/site/MobileActionBar";
import { Toaster } from "@/components/ui/toast";
import { TooltipProvider } from "@/components/ui/tooltip";
import { registerAgentTools } from "@/lib/agent-tools";
import { Immersive } from "@/components/motion/Immersive";
import { Footer } from "./Footer";
import { NavBar } from "./NavBar";
import { ScrollManager } from "./ScrollManager";
import { SkipLink } from "./SkipLink";

/** App shell: skip link, header, one <main id="main">, footer, the phone action bar, global providers. */
export function Layout({ children }: { children: ReactNode }) {
  useEffect(() => registerAgentTools(), []);
  return (
    <TooltipProvider>
      <div className="has-action-bar">
        <SkipLink />
        <NavBar />
        <main id="main" tabIndex={-1} className="min-h-[60dvh] focus:outline-none">
          {children}
        </main>
        <Footer />
      </div>
      <MobileActionBar />
      <Toaster />
      <ScrollManager />
      <Immersive />
    </TooltipProvider>
  );
}
