/**
 * "Install as an app". Chrome and Edge announce that the site can be installed with a
 * `beforeinstallprompt` event, which can arrive before the page has drawn, so it is caught here at
 * start-up and handed to whichever button asks. Safari on iPhone and iPad has no such event: it is
 * installed from the Share menu, so the button explains the two taps instead.
 */
interface InstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export type InstallMode = "none" | "prompt" | "ios";

let waiting: InstallPromptEvent | null = null;
let installed = false;
const listeners = new Set<() => void>();
const tell = () => listeners.forEach((listener) => listener());

if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    waiting = event as InstallPromptEvent;
    tell();
  });
  window.addEventListener("appinstalled", () => {
    waiting = null;
    installed = true;
    tell();
  });
}

export function subscribeInstall(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function runningAsApp(): boolean {
  return window.matchMedia("(display-mode: standalone)").matches || window.matchMedia("(display-mode: minimal-ui)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
}

function onApple(): boolean {
  const ua = navigator.userAgent;
  return /iPhone|iPad|iPod/.test(ua) || (ua.includes("Macintosh") && navigator.maxTouchPoints > 1);
}

/** What the install button should do right now. Call in an effect: it reads the browser. */
export function installMode(): InstallMode {
  if (installed || runningAsApp()) return "none";
  if (waiting) return "prompt";
  return onApple() ? "ios" : "none";
}

export async function askToInstall(): Promise<void> {
  const event = waiting;
  if (!event) return;
  await event.prompt();
  await event.userChoice;
  /* An install prompt can be used once. */
  waiting = null;
  tell();
}
