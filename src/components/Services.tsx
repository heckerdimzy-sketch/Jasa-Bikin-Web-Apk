import { ArrowRight, Check } from "lucide-react";
import { services, waLink } from "../lib/data";
import { SectionHeader } from "./SectionHeader";

export function Services() {
  return (
    <section id="services" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Layanan"
          title="Solusi Digital Lengkap"
          subtitle="Dari landing page sederhana sampai sistem kompleks — semua bisa dikerjakan."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = s.icon;
            const msg = `Halo kak Bydimzy 👋, aku tertarik dengan layanan *${s.title}*. Boleh jelaskan lebih detail?`;
            return (
              <div
                key={s.title}
                className="card-hover group relative overflow-hidden rounded-2xl glass p-6"
              >
                {/* Hover glow */}
                <div
                  className={`pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br ${s.color} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-30`}
                />

                {/* Icon */}
                <div
                  className={`relative grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ${s.color} shadow-lg`}
                >
                  <Icon className="h-6 w-6 text-white" strokeWidth={2} />
                </div>

                <h3 className="mt-5 text-lg font-semibold text-white">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">
                  {s.desc}
                </p>

                <ul className="mt-4 space-y-1.5">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs text-white/60">
                      <Check className="h-3.5 w-3.5 text-cyan-400" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-sm font-semibold text-white">
                    {s.price}
                  </span>
                  <a
                    href={waLink(msg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 transition-colors hover:text-cyan-200"
                  >
                    Pesan
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
