import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "@/components/art/icons";
import { clinicStatus } from "@/lib/practice";
import { cn } from "@/lib/utils";

/**
 * Open or closed right now in Lahore, as a plain sentence with a sun or a moon beside it.
 * Updated after hydration so the server and first client render match.
 */
export function LiveStatus({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  const [status, setStatus] = useState<ReturnType<typeof clinicStatus> | null>(null);

  useEffect(() => {
    const update = () => setStatus(clinicStatus());
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);

  const Icon = status && !status.open ? MoonIcon : SunIcon;
  return (
    <p className={cn("flex items-center gap-2.5 text-lg tabular-nums", inverted ? "text-bg" : "text-fg", className)}>
      <Icon className="size-7" />
      {status ? (
        <span>
          <strong>{status.label}.</strong> {status.detail}.
        </span>
      ) : (
        <span>Open daily, 3:00 pm to 11:00 pm.</span>
      )}
    </p>
  );
}
