import Link from "next/link";
import { NAV_LINKS, SITE_PHILOSOPHY } from "@/lib/constants";
import { NewsletterForm } from "./NewsletterForm";
import { InstagramIcon, FacebookIcon, XIcon } from "./SocialIcons";

export function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-bg-elevated">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <p className="font-luxury text-2xl tracking-wide">AROGYVAN</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
              {SITE_PHILOSOPHY}
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="text-cream/50 hover:text-gold"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="text-cream/50 hover:text-gold"
              >
                <FacebookIcon />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="text-cream/50 hover:text-gold"
              >
                <XIcon />
              </a>
            </div>
          </div>

          <div>
            <p className="mb-4 text-xs tracking-[0.2em] text-cream/40 uppercase">
              Rituals
            </p>
            <ul className="space-y-3 text-sm text-cream/65">
              {NAV_LINKS.filter((l) => l.href.startsWith("/products")).map(
                (link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-gold">
                      {link.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs tracking-[0.2em] text-cream/40 uppercase">
              Company
            </p>
            <ul className="space-y-3 text-sm text-cream/65">
              <li>
                <Link href="/about" className="hover:text-gold">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-gold">
                  Shop All
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="hover:text-gold">
                  Checkout
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs tracking-[0.2em] text-cream/40 uppercase">
              Stay in ritual
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 text-xs text-cream/40 md:flex-row">
          <p>© {new Date().getFullYear()} AROGYVAN. All rights reserved.</p>
          <p>Wellness &amp; Naturally</p>
        </div>
      </div>
    </footer>
  );
}
