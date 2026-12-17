import { useEffect, useState } from "react";
import { InstallIcon, ShareIcon } from "@/components/art/icons";
import { Button } from "@/components/ui/button";
import { askToInstall, installMode, subscribeInstall, type InstallMode } from "@/lib/install";
import { cn } from "@/lib/utils";

/**
 * "Install the app". Shown only where it can work: a button on browsers that can install the site,
 * two plain steps on iPhone and iPad, and nothing once it is already running as an app. It draws
 * nothing until the browser has been asked, so the saved page and the first screen always match.
 */
export function InstallApp({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  const [mode, setMode] = useState<InstallMode>("none");
  const [steps, setSteps] = useState(false);

  useEffect(() => {
    const sync = () => setMode(installMode());
    sync();
    return subscribeInstall(sync);
  }, []);

  if (mode === "none") return null;
  const dark = tone === "dark";
  const label = mode === "prompt" ? "Install the app" : "Add to home screen";

  return (
    <div className={className}>
      {dark ? (
        <button
          type="button"
          onClick={() => (mode === "prompt" ? void askToInstall() : setSteps((open) => !open))}
          aria-expanded={mode === "ios" ? steps : undefined}
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md border border-bg/30 px-4 text-base font-medium text-bg transition-colors hover:border-bg/70 hover:bg-bg/10"
        >
          <InstallIcon /> {label}
        </button>
      ) : (
        <Button
          variant="outline"
          size="lg"
          className="w-full"
          onClick={() => (mode === "prompt" ? void askToInstall() : setSteps((open) => !open))}
          aria-expanded={mode === "ios" ? steps : undefined}
        >
          <InstallIcon /> {label}
        </Button>
      )}
      {mode === "ios" && steps ? (
        <p className={cn("mt-3 max-w-[40ch] text-base leading-relaxed", dark ? "text-bg/85" : "text-fg")}>
          Tap <ShareIcon className="inline size-5 align-text-bottom" /> <strong>Share</strong> in Safari, then <strong>Add to Home Screen</strong>.
        </p>
      ) : (
        <p className={cn("mt-2 max-w-[40ch] text-sm", dark ? "text-bg/75" : "text-muted")}>
          Opens from your home screen like an app. The address, hours and phone number still open without internet.
        </p>
      )}
    </div>
  );
}
