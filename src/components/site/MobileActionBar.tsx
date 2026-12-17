import { PhoneIcon, RequestIcon, WhatsAppIcon } from "@/components/art/icons";
import { Link } from "@/components/core/Link";
import { practice, whatsappUrl } from "@/lib/practice";

const item =
  "flex h-14 flex-row items-center justify-center gap-2 rounded-md text-base font-semibold leading-none transition-transform duration-(--duration-fast) ease-out active:scale-[0.97]";

/** Phone only: the three ways to reach the clinic, under the thumb on every page. */
export function MobileActionBar() {
  return (
    <nav aria-label="Reach the clinic" className="action-bar fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg px-3 pt-2 shadow-lg md:hidden">
      <ul className="grid grid-cols-[1fr_1.35fr_1fr] gap-2">
        <li>
          <a href={practice.phoneHref} className={`${item} border-2 border-line text-fg`}>
            <PhoneIcon className="size-6" />
            Call
          </a>
        </li>
        <li>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={`${item} bg-accent text-accent-fg`}>
            <WhatsAppIcon className="size-6" />
            WhatsApp
          </a>
        </li>
        <li>
          <Link to="/book" className={`${item} border-2 border-line text-fg`}>
            <RequestIcon className="size-6" />
            Book
          </Link>
        </li>
      </ul>
    </nav>
  );
}
