import { Check, Star } from "lucide-react";
import { pricing, waLink } from "../lib/data";
import { SectionHeader } from "./SectionHeader";
import { cn } from "../utils/cn";

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Harga"
          title="Pricing Transparan"
          subtitle="Pilih paket sesuai kebutuhan. Konsultasi dulu gratis, gak ada biaya tersembunyi."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {pricing.map((p) => {
            const msg = `Halo kak Bydimzy 👋, aku mau pilih paket *${p.name}* (${p.price}). Boleh langsung dibantu?`;
            return (
              <div
                key={p.name}
                className={cn(
                  "relative flex flex-col rounded-3xl p-8 transition-transform duration-300 hover:-translate-y-1",
                  p.highlight
                    ? "glass glow-border shadow-2xl shadow-violet-500/20 lg:scale-105"
                    : "glass"
                )}
              >
                {p.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-lg">
                      <Star className="h-3 w-3 fill-white" />
                      Populer
                    </div>
                  </div>
                )}

                <h3 className="text-lg font-semibold text-white">{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">
                  {p.desc}
                </p>

                <div className="mt-6 flex items-end gap-1">
                  {p.price !== "Custom" && (
                    <span className="text-sm font-medium text-white/50">Rp</span>
                  )}
                  <span
                    className={cn(
                      "text-4xl font-extrabold tracking-tight",
                      p.highlight ? "text-gradient" : "text-white"
                    )}
                  >
                    {p.price}
                  </span>
                  <span className="mb-1 text-sm text-white/40">{p.period}</span>
                </div>

                <ul className="mt-6 space-y-2.5 flex-1">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-white/70">
                      <span className="mt-0.5 grid h-4 w-4 flex-none place-items-center rounded-full bg-cyan-400/15">
                        <Check className="h-3 w-3 text-cyan-400" strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href={waLink(msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "mt-8 inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold transition-all",
                    p.highlight
                      ? "bg-gradient-to-r from-cyan-400 to-violet-500 text-white shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 hover:scale-[1.02]"
                      : "glass text-white hover:bg-white/10"
                  )}
                >
                  {p.cta}
                </a>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm text-white/40">
          Butuh custom paket?{" "}
          <a
            href={waLink("Halo kak, aku mau custom paket project. Bisa konsultasi dulu?")}
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-300 underline-offset-2 hover:underline"
          >
            Chat di sini
          </a>
        </p>
      </div>
    </section>
  );
}
