import { ArrowUpRight } from "lucide-react";
import { portfolio, waLink } from "../lib/data";
import { SectionHeader } from "./SectionHeader";

export function Portfolio() {
  return (
    <section id="portfolio" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Portfolio"
          title="Karya yang Sudah Jadi"
          subtitle="Beberapa project pilihan yang pernah diselesaikan. Hasil nyata, bukan template."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.map((p) => (
            <a
              key={p.title}
              href={waLink(
                `Halo kak, aku lihat portfolio *${p.title}* di web dan tertarik bikin yang mirip. Bisa dibantu?`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="card-hover group relative overflow-hidden rounded-2xl glass p-1"
            >
              {/* Visual */}
              <div
                className={`relative h-44 overflow-hidden rounded-xl bg-gradient-to-br ${p.gradient}`}
              >
                <div className="absolute inset-0 bg-dots opacity-40" />
                {/* Mock UI */}
                <div className="absolute left-4 top-4 flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                </div>
                <div className="absolute inset-x-4 bottom-4 space-y-1.5">
                  <div className="h-2 w-2/3 rounded-full bg-white/30" />
                  <div className="h-2 w-1/2 rounded-full bg-white/20" />
                  <div className="h-6 w-1/3 rounded-md bg-white/40" />
                </div>
                {/* Hover icon */}
                <div className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-lg bg-white/10 opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                  <ArrowUpRight className="h-4 w-4 text-white" />
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium uppercase tracking-wider text-cyan-300">
                    {p.category}
                  </span>
                </div>
                <h3 className="mt-2 text-lg font-semibold text-white">
                  {p.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/55">
                  {p.desc}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[11px] font-mono text-white/60"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
