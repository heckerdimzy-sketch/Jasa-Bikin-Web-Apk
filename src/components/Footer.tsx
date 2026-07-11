import { Terminal, MessageCircle, Mail, MapPin } from "lucide-react";
import { waLink, DEFAULT_WA_MSG, WHATSAPP_NUMBER } from "../lib/data";

const navLinks = [
  { href: "#services", label: "Layanan" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#pricing", label: "Harga" },
  { href: "#process", label: "Proses" },
  { href: "#faq", label: "FAQ" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-2.5">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-cyan-400 via-violet-500 to-fuchsia-500">
                <Terminal className="h-5 w-5 text-white" strokeWidth={2.5} />
              </div>
              <div className="leading-tight">
                <div className="font-semibold text-white">
                  Bydimzy<span className="text-cyan-400">.dev</span>
                </div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-white/40">
                  Jasa Coding
                </div>
              </div>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/55">
              Jasa pembuatan website, aplikasi mobile, bot, dan sistem custom.
              Dikerjakan profesional, tepat waktu, dan bergaransi.
            </p>

            <a
              href={waLink(DEFAULT_WA_MSG)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-green-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 transition-all hover:scale-[1.03]"
            >
              <MessageCircle className="h-4 w-4" />
              Hubungi via WhatsApp
            </a>
          </div>

          {/* Nav */}
          <div>
            <h4 className="text-sm font-semibold text-white">Navigasi</h4>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-white/55 transition-colors hover:text-cyan-300"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white">Kontak</h4>
            <ul className="mt-4 space-y-3 text-sm text-white/55">
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 text-cyan-400" />
                <a
                  href={waLink(DEFAULT_WA_MSG)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-cyan-300"
                >
                  {WHATSAPP_NUMBER}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-cyan-400" />
                <span>bydimzy.dev@gmail.com</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-cyan-400" />
                <span>Indonesia · Remote Worldwide</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Bydimzy.dev · All rights reserved.
          </p>
          <p className="text-xs text-white/40">
            Dibuat dengan <span className="text-cyan-400">♥</span> & kopi.
          </p>
        </div>
      </div>
    </footer>
  );
}
