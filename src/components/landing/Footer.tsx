import { SITE } from "@/lib/constants";

const footerLinks = [
  {
    title: "Prodotto",
    links: [
      { label: "Modelli card", href: "#modelli" },
      { label: "Sezioni extra", href: "#sezioni" },
      { label: "Player page", href: "#player-page" },
    ],
  },
  {
    title: "Supporto",
    links: [
      { label: "FAQ", href: "#faq" },
      { label: "Contatti", href: `mailto:${SITE.email}` },
    ],
  },
  {
    title: "Legale",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Termini", href: "/termini" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="font-display text-xl font-black tracking-tighter text-white">
              {SITE.name}
            </a>
            <p className="mt-3 max-w-xs text-sm text-white/40">
              {SITE.description}
            </p>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-white/60">
                {group.title}
              </h4>
              <ul className="flex flex-col gap-2">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/40 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} {SITE.name}. Tutti i diritti riservati.
          </p>
          <p className="text-xs text-white/20">
            Made for athletes who want to stand out.
          </p>
        </div>
      </div>
    </footer>
  );
}
