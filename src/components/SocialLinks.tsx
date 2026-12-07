import { IconFacebook, IconInstagram, IconX } from "@/components/icons";
import { SITE } from "@/data/site";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: SITE.social.instagram, label: "Instagram", Icon: IconInstagram },
  { href: SITE.social.x, label: "X (Twitter)", Icon: IconX },
  { href: SITE.social.facebook, label: "Facebook", Icon: IconFacebook },
];

/** Sitenin her yerinde aynı görünen sosyal medya bağlantıları */
export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {LINKS.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            className="social-icon"
            target="_blank"
            rel="noopener noreferrer me"
            aria-label={`Ya Olmasaydı ${label}`}
            title={label}
          >
            <Icon className="size-3.5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
