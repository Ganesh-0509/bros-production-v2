import { motion } from "framer-motion";
import { FaInstagram, FaYoutube, FaWhatsapp, FaLinkedin } from "react-icons/fa6";
import { useLocation, Link } from "react-router-dom";

const SOCIAL_LINKS = [
  { Icon: FaInstagram, href: "https://www.instagram.com/_bros_production", label: "Instagram" },
  { Icon: FaYoutube, href: "https://www.youtube.com/@brosproductionn", label: "YouTube" },
  { Icon: FaWhatsapp, href: "https://wa.me/919962947115", label: "WhatsApp" },
  { Icon: FaLinkedin, href: "https://www.linkedin.com/in/bros-production-310aa93b3", label: "LinkedIn" },
];

const VERTICALS = [
  { name: "Bros Production", href: "#production" },
  { name: "Digital Marketing", href: "#marketing" },
  { name: "Bros Clothing", href: "/clothing", isRoute: true },
  { name: "Bros Printora", href: "/printora", isRoute: true },
];

export default function Footer() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  return (
    <footer className="bg-studio-black border-t border-white/10 text-studio-cream pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pb-12 border-b border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Col */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-studio-emerald to-studio-emerald-dark flex items-center justify-center font-display font-extrabold text-studio-black text-sm">
                B
              </div>
              <span className="font-display text-2xl font-extrabold text-studio-cream tracking-tight">
                BROS Group
              </span>
            </div>
            <p className="text-studio-muted text-sm leading-relaxed max-w-sm mb-6">
              One Vision. Four Powerhouses. Film Production, Digital Growth, Fashion, and Media Printing under one roof.
            </p>
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-studio-muted hover:text-studio-emerald hover:border-studio-emerald transition-all"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Verticals Col */}
          <div className="md:col-span-4">
            <h4 className="font-mono text-xs text-studio-emerald uppercase tracking-wider mb-4 font-semibold">
              Company Verticals
            </h4>
            <ul className="space-y-2.5 font-body text-sm text-studio-muted">
              {VERTICALS.map((item) => (
                <li key={item.name}>
                  {item.isRoute ? (
                    <Link to={item.href} className="hover:text-studio-cream transition-colors">
                      {item.name}
                    </Link>
                  ) : (
                    <a href={item.href} className="hover:text-studio-cream transition-colors">
                      {item.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* HQ Location Col */}
          <div className="md:col-span-3">
            <h4 className="font-mono text-xs text-studio-emerald uppercase tracking-wider mb-4 font-semibold">
              Headquarters
            </h4>
            <p className="text-studio-muted text-sm leading-relaxed mb-2">
              Chennai, Tamil Nadu, India
            </p>
            <p className="font-mono text-xs text-studio-muted">
              brosproductionn@gmail.com
            </p>
            <p className="font-mono text-xs text-studio-muted mt-1">
              +91 99629 47115
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-studio-muted font-mono">
        <p>© {new Date().getFullYear()} BROS GROUP OF COMPANIES — ALL RIGHTS RESERVED</p>
        <p>ONE VISION. MULTIPLE CREATIONS.</p>
      </div>
    </footer>
  );
}
