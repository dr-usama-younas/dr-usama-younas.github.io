import { Container } from "@/components/core/Container";
import { Link } from "@/components/core/Link";
import { Seo } from "@/components/core/Seo";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/vaccination", label: "Vaccination" },
  { to: "/guides", label: "Parent guides" },
  { to: "/visit", label: "Address and hours" },
];

export function NotFound() {
  return (
    <>
      <Seo title="Page not found" description="The page you were looking for does not exist. Find the clinic's services, vaccination schedule and address here." noindex />
      <section className="bg-surface">
        <Container className="flex min-h-[60dvh] flex-col justify-center py-20">
          <h1 className="max-w-2xl font-display text-5xl font-bold tracking-[-0.03em] text-fg">This page is not here</h1>
          <p className="mt-4 max-w-xl text-lg text-muted">
            The link may be old or mistyped. The clinic is still in Block C, Bahria Orchard, open every day from 3 pm to 11 pm.
          </p>
          <ul className="mt-8 flex flex-wrap gap-3">
            {links.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="inline-flex min-h-11 items-center rounded-md border border-line bg-bg px-4 text-base font-medium text-fg hover:border-accent/45">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
