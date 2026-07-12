import Link from "next/link";
import { Compass, Mail, Phone, MapPin } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { APP_NAME, APP_TAGLINE } from "@/lib/constants";
import { FacebookIcon, InstagramIcon, TwitterIcon, YoutubeIcon } from "@/components/icons/SocialIcons";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/tours", label: "Explore Tours" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const supportLinks = [
  { href: "/faq", label: "FAQ" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/privacy#terms", label: "Terms of Service" },
];

const socialLinks = [
  { href: "https://facebook.com", label: "Facebook", icon: FacebookIcon },
  { href: "https://instagram.com", label: "Instagram", icon: InstagramIcon },
  { href: "https://twitter.com", label: "Twitter", icon: TwitterIcon },
  { href: "https://youtube.com", label: "YouTube", icon: YoutubeIcon },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <Container className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 text-white">
            <Compass size={24} />
            <span className="text-lg font-bold">{APP_NAME}</span>
          </div>
          <p className="mt-3 text-sm text-slate-400">{APP_TAGLINE}</p>
          <div className="mt-5 flex gap-3">
            {socialLinks.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex size-9 items-center justify-center rounded-full bg-slate-800 text-slate-300 transition-colors hover:bg-teal-700 hover:text-white"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">Quick Links</h3>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-slate-400 hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">Support</h3>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            {supportLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="text-slate-400 hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">Contact Us</h3>
          <ul className="mt-4 flex flex-col gap-3 text-sm text-slate-400">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-teal-500" />
              <span>142 Harbor View Road, Cox&apos;s Bazar, Bangladesh</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="shrink-0 text-teal-500" />
              <a href="tel:+8801234567890" className="hover:text-white">
                +880 123-456-7890
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="shrink-0 text-teal-500" />
              <a href="mailto:hello@wanderly.com" className="hover:text-white">
                hello@wanderly.com
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-slate-800 py-5">
        <Container className="flex flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {APP_NAME}. All rights reserved.</p>
          <p>Built with Next.js, TypeScript &amp; MongoDB.</p>
        </Container>
      </div>
    </footer>
  );
}
