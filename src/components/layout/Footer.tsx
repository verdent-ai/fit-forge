import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

const productLinks = ['Features', 'Pricing', 'Demo', 'Integrations'];
const companyLinks = ['About', 'Blog', 'Careers', 'Contact'];
const resourceLinks = ['Documentation', 'Help Center', 'Community', 'API Reference'];
const legalLinks = ['Privacy Policy', 'Terms of Service', 'Cookie Policy'];

const linkColumns = [
  { heading: 'Product', links: productLinks },
  { heading: 'Company', links: companyLinks },
  { heading: 'Resources', links: resourceLinks },
  { heading: 'Legal', links: legalLinks },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-6">
          {/* ── Brand column ── */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 w-fit">
              <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-lg shadow-cool select-none">
                ⚡
              </span>
              <span className="font-semibold text-lg tracking-tight font-display text-white">
                Fit<span className="text-violet-400">Forge</span>
              </span>
            </Link>

            {/* Tagline */}
            <p className="text-sm leading-relaxed text-slate-400 max-w-[260px]">
              The all-in-one platform for modern fitness studios.
            </p>

            {/* Contact info */}
            <ul className="flex flex-col gap-2.5 text-sm">
              <li>
                <a
                  href="mailto:hello@fitforge.app"
                  className="flex items-center gap-2 hover:text-violet-400 transition-colors duration-200"
                >
                  <Mail size={15} className="shrink-0 text-violet-500" />
                  hello@fitforge.app
                </a>
              </li>
              <li>
                <a
                  href="tel:+18005550123"
                  className="flex items-center gap-2 hover:text-violet-400 transition-colors duration-200"
                >
                  <Phone size={15} className="shrink-0 text-violet-500" />
                  +1 (800) 555-0123
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={15} className="shrink-0 text-violet-500" />
                San Francisco, CA 94107
              </li>
            </ul>
          </div>

          {/* ── Link columns ── */}
          {linkColumns.map((col) => (
            <div key={col.heading} className="flex flex-col gap-4">
              <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-300">
                {col.heading}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((label) => (
                  <li key={label}>
                    <a
                      href="#"
                      className="text-sm text-slate-400 hover:text-violet-400 transition-colors duration-200"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── Bottom bar ── */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} FitForge, Inc. All rights reserved.</p>
          <p>Made with 💪 for fitness professionals</p>
        </div>
      </div>
    </footer>
  );
}
