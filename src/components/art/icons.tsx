/*
 * The clinic's own icon set, drawn on a 24 grid with a 1.9 round stroke. `Duo` icons carry a soft
 * sunshine shape slightly off the linework, like a two-colour print, which is the house style.
 * Every icon is decorative: the words beside it carry the meaning.
 */
import type { ReactNode, SVGProps } from "react";
import { cn } from "@/lib/utils";

type IconProps = SVGProps<SVGSVGElement>;

function Line({ className, children, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-5 shrink-0", className)}
      {...props}
    >
      {children}
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <Line {...props}>
      <path d="M6.2 3.6c.7-.5 1.7-.4 2.2.3l2 2.8c.4.6.4 1.4-.1 1.9L9 10.200c1.100 2.300 2.800 4 5 5.1l1.600-1.400c.5-.4 1.300-.5 1.900-.1l2.8 1.9c.7.5.8 1.500.3 2.200-1.100 1.500-2.600 2.500-4.400 2.300C9.700 19.600 4.500 14.400 3.800 7.900c-.2-1.800.8-3.200 2.4-4.3Z" />
    </Line>
  );
}

/* The official WhatsApp mark (path from Simple Icons, CC0), so the button is recognised at a glance. */
export function WhatsAppIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cn("size-5 shrink-0", className)} {...props}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

export function RequestIcon(props: IconProps) {
  return (
    <Line {...props}>
      <path d="M6.5 5h11A2.500 2.500 0 0 1 20 7.500v10a2.500 2.500 0 0 1-2.500 2.500h-11A2.500 2.500 0 0 1 4 17.500v-10A2.500 2.500 0 0 1 6.500 5Z" />
      <path d="M8.500 3v3.500M15.500 3v3.500M4 10h16" />
      <path d="M12 17.200c-1.800-1.100-2.900-2.100-2.900-3.300 0-.8.600-1.400 1.400-1.400.6 0 1.200.4 1.500.9.300-.5.900-.9 1.500-.9.8 0 1.400.6 1.400 1.400 0 1.200-1.100 2.200-2.9 3.300Z" fill="currentColor" stroke="none" />
    </Line>
  );
}

export function PinIcon(props: IconProps) {
  return (
    <Line {...props}>
      <path d="M12 21.200c4.200-4.300 6.6-7.6 6.6-11A6.600 6.600 0 0 0 5.400 10.200c0 3.400 2.4 6.700 6.6 11Z" />
      <path d="M12 12.700c-1.900-1.200-2.800-2.1-2.8-3.200 0-.8.6-1.5 1.4-1.5.6 0 1.1.4 1.4.9.3-.5.8-.9 1.400-.9.8 0 1.4.7 1.4 1.500 0 1.100-.9 2-2.8 3.2Z" fill="currentColor" stroke="none" />
    </Line>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <Line {...props}>
      <path d="M4 7h16M4 12h11M4 17h16" />
    </Line>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <Line {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </Line>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <Line {...props}>
      <path d="M12 5v14M5 12h14" />
    </Line>
  );
}

/** A polio drop: the bullet used for vaccines. */
export function DropIcon(props: IconProps) {
  return (
    <Line {...props}>
      <path d="M12 3.200c3.200 4.100 6 7.4 6 11a6 6 0 0 1-12 0c0-3.600 2.800-6.9 6-11Z" className="fill-sun" />
      <path d="M9 14.400a3 3 0 0 0 2.400 2.9" />
    </Line>
  );
}

export function SunIcon(props: IconProps) {
  return (
    <Line {...props}>
      <circle cx="12" cy="12" r="4.2" className="fill-sun" />
      <path d="M12 2.800v2M12 19.200v2M2.800 12h2M19.200 12h2M5.500 5.500l1.4 1.4M17.100 17.100l1.4 1.4M18.500 5.500l-1.4 1.4M6.900 17.100l-1.4 1.4" />
    </Line>
  );
}

export function MoonIcon(props: IconProps) {
  return (
    <Line {...props}>
      <path d="M19.500 14.800A8 8 0 0 1 9.200 4.500a8 8 0 1 0 10.300 10.300Z" className="fill-sun" />
    </Line>
  );
}

/** A phone with an arrow coming down into it: "put this on your phone". */
export function InstallIcon(props: IconProps) {
  return (
    <Line {...props}>
      <path d="M8.500 3h7A2 2 0 0 1 17.500 5v14a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
      <path d="M12 7.500v6.200M9.400 11.200l2.600 2.600 2.600-2.600M10.500 17.500h3" />
    </Line>
  );
}

/** The share button of iPhone and iPad: a tray with an arrow leaving it. */
export function ShareIcon(props: IconProps) {
  return (
    <Line {...props}>
      <path d="M12 3.500v11M8.500 7L12 3.500 15.500 7" />
      <path d="M7.500 10.500H7A2 2 0 0 0 5 12.500v6A2 2 0 0 0 7 20.500h10a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-.500" />
    </Line>
  );
}
