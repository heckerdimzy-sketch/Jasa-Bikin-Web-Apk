import { MessageCircle, ArrowRight, Phone } from "lucide-react";
import { waLink, DEFAULT_WA_MSG, WHATSAPP_NUMBER } from "../lib/data";

export function CTA() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl glass glow-border p-10 sm:p-16 text-center">
          {/* Background glow */}
          <div className="pointer-events-none absolute -top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 right-10 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-medium text-cyan-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Online · Siap balas chat kamu
            </span>

            <h2 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Siap Wujudkan
              <br />
              <span className="text-gradient">Project Kamu?</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-base text-white/60 sm:text-lg">
              Chat sekarang, konsultasi gratis. Dapatkan estimasi harga &
              timeline dalam hitungan menit.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <a
                href={waLink(DEFAULT_WA_MSG)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-green-500 px-7 py-4 text-base font-semibold text-white shadow-lg shadow-emerald-500/30 transition-all hover:shadow-emerald-500/50 hover:scale-[1.03] animate-glow"
              >
                <MessageCircle className="h-5 w-5" />
                Chat WhatsApp Sekarang
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href={`tel:+${WHATSAPP_NUMBER}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl glass px-7 py-4 text-base font-semibold text-white transition-all hover:bg-white/10"
              >
                <Phone className="h-5 w-5" />
                {WHATSAPP_NUMBER}
              </a>
            </div>

            <p className="mt-6 text-xs text-white/40">
              Rata-rata dibalas dalam 5 menit · Buka 24 jam
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
