import { process } from "../lib/data";
import { SectionHeader } from "./SectionHeader";

export function Process() {
  return (
    <section id="process" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Alur Kerja"
          title="5 Langkah Simple"
          subtitle="Dari chat pertama sampai project jadi. Gak ribet, transparan, dan terukur."
        />

        <div className="relative mt-16">
          {/* Connecting line */}
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent lg:block" />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {process.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.step} className="relative">
                  <div className="relative z-10 mx-auto grid h-14 w-14 place-items-center rounded-2xl glass glow-border">
                    <Icon className="h-6 w-6 text-cyan-300" strokeWidth={1.8} />
                    <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 text-[10px] font-bold text-white">
                      {p.step}
                    </span>
                  </div>
                  <h3 className="mt-4 text-center text-base font-semibold text-white">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-center text-sm leading-relaxed text-white/55">
                    {p.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
