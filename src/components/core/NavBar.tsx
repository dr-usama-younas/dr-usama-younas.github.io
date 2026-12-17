import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router";
import { BrandMark } from "@/components/art/BrandMark";
import { MenuIcon, PhoneIcon } from "@/components/art/icons";
import { InstallApp } from "@/components/site/InstallApp";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { appConfig, type NavItem } from "@/app.config";
import { Container } from "./Container";
import { Link } from "./Link";
import { practice } from "@/lib/practice";
import { routeHref } from "@/lib/site-url";

function isInternal(to: string) {
  return to.startsWith("/");
}

function DesktopItem({ item }: { item: NavItem }) {
  const className =
    "relative inline-flex min-h-11 items-center px-1 text-base font-medium text-muted transition-colors duration-(--duration-fast) hover:text-fg aria-[current=page]:text-accent aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-1 aria-[current=page]:after:bottom-1.5 aria-[current=page]:after:h-0.5 aria-[current=page]:after:bg-accent";
  if (!isInternal(item.to)) {
    return (
      <Link to={item.to} className={className}>
        {item.label}
      </Link>
    );
  }
  return (
    <NavLink to={routeHref(item.to)} end={item.to === "/"} className={className}>
      {item.label}
    </NavLink>
  );
}

export function NavBar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/96 backdrop-blur-sm">
      <Container className="flex min-h-[4.5rem] items-center justify-between gap-4 py-2">
        <Link to="/" className="group flex min-h-11 items-center gap-3 text-fg" aria-label={`${appConfig.name}, home`}>
          <BrandMark className="size-11 shrink-0 transition-transform duration-(--duration-fast) ease-out group-hover:scale-105" />
          <span className="leading-tight">
            <span className="block font-display text-lg font-semibold tracking-tight whitespace-nowrap text-fg">{appConfig.name}</span>
            <span className="hidden text-xs font-medium whitespace-nowrap text-muted sm:block">Child specialist, Bahria Orchard</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-4 xl:gap-6">
            {appConfig.nav.map((item) => (
              <li key={item.to + item.label}>
                <DesktopItem item={item} />
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={practice.phoneHref}
            className="hidden min-h-11 items-center gap-2 whitespace-nowrap rounded-md px-3 text-sm font-medium tabular-nums text-fg transition-colors hover:bg-surface xl:inline-flex"
          >
            <PhoneIcon className="size-5 text-accent" />
            {practice.phone}
          </a>
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link to="/book">Book a visit</Link>
          </Button>

          <div className="lg:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" aria-label="Open menu">
                  <MenuIcon className="size-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <SheetHeader>
                  <SheetTitle>Menu</SheetTitle>
                  <SheetDescription className="sr-only">Clinic website pages</SheetDescription>
                </SheetHeader>
                <nav aria-label="Mobile" className="mt-4">
                  <ul className="flex flex-col gap-1">
                    {appConfig.nav.map((item) => (
                      <li key={item.to + item.label}>
                        {isInternal(item.to) ? (
                          <NavLink
                            to={routeHref(item.to)}
                            end={item.to === "/"}
                            className="flex min-h-11 items-center rounded-md px-3 text-base font-medium text-muted hover:bg-surface hover:text-fg aria-[current=page]:bg-accent-soft aria-[current=page]:text-accent"
                          >
                            {item.label}
                          </NavLink>
                        ) : (
                          <Link to={item.to} className="flex min-h-11 items-center rounded-md px-3 text-base font-medium text-muted hover:bg-surface hover:text-fg">
                            {item.label}
                          </Link>
                        )}
                      </li>
                    ))}
                    <li>
                      <Link to="/ur" className="flex min-h-11 items-center rounded-md px-3 text-base font-medium text-muted hover:bg-surface hover:text-fg">
                        <span lang="ur" className="font-urdu-short text-lg">اردو</span>
                      </Link>
                    </li>
                  </ul>
                </nav>
                <div className="mt-6 grid gap-3 border-t border-line pt-6">
                  <Button asChild size="lg">
                    <Link to="/book">Book a visit</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <a href={practice.phoneHref} className="tabular-nums">
                      <PhoneIcon /> {practice.phone}
                    </a>
                  </Button>
                </div>
                <InstallApp className="mt-3" />
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </Container>
    </header>
  );
}
