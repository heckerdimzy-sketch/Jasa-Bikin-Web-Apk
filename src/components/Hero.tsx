import { ArrowRight, MessageCircle, Sparkles, Check } from "lucide-react";
import { waLink, DEFAULT_WA_MSG, stats } from "../lib/data";

function CodeWindow() {
  return (
    <div className="glass glow-border rounded-2xl shadow-2xl shadow-black/50 animate-float">
      {/* Title bar */}
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-red-400/80" />
        <span className="h-3 w-3 rounded-full bg-amber-400/80" />
        <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
        <span className="ml-3 font-mono text-xs text-white/40">bydimzy.config.ts</span>
        <span className="ml-auto text-[10px] text-emerald-400">● live</span>
      </div>

      {/* Code */}
      <pre className="overflow-x-auto p-5 text-[12.5px] leading-relaxed font-mono">
        <code>
          <span className="text-violet-400">const</span>{" "}
          <span className="text-cyan-300">bydimzy</span>{" "}
          <span className="text-white/60">=</span>{" "}
          <span className="text-violet-400">{"{"}</span>
          {"\n"}
          {"  "}
          <span className="text-sky-300">name</span>
          <span className="text-white/60">:</span>{" "}
          <span className="text-emerald-300">"Bydimzy Dev"</span>
          <span className="text-white/60">,</span>
          {"\n"}
          {"  "}
          <span className="text-sky-300">role</span>
          <span className="text-white/60">:</span>{" "}
          <span className="text-emerald-300">"Full-stack Developer"</span>
          <span className="text-white/60">,</span>
          {"\n"}
          {"  "}
          <span className="text-sky-300">skills</span>
          <span className="text-white/60">:</span>{" "}
          <span className="text-violet-400">[</span>
          <span className="text-emerald-300">"React"</span>
          <span className="text-white/60">,</span>{" "}
          <span className="text-emerald-300">"Node"</span>
          <span className="text-white/60">,</span>{" "}
          <span className="text-emerald-300">"Mobile"</span>
          <span className="text-violet-400">]</span>
          <span className="text-white/60">,</span>
          {"\n"}
          {"  "}
          <span className="text-sky-300">available</span>
          <span className="text-white/60">:</span>{" "}
          <span className="text-amber-300">true</span>
          <span className="text-white/60">,</span>
          {"\n"}
          {"  "}
          <span className="text-sky-300">order</span>
          <span className="text-white/60">:</span>{" "}
          <span className="text-violet-400">async</span>{" "}
          <span className="text-white/60">() =&gt; {"{"}</span>
          {"\n"}
          {"    "}
          <span className="text-violet-400">await</span>{" "}
          <span className="text-cyan-300">whatsapp</span>
          <span className="text-white/60">(</span>
          <span className="text-emerald-300">"628567220710"</span>
          <span className="text-white/60">);</span>
          {"\n"}
          {"  "}
          <span className="text-white/60">{"}"}</span>
          <span className="text-white/60">,</span>
          {"\n"}
          <span className="text-violet-400">{"}"}</span>
          <span className="animate-blink text-cyan-300">▋</span>
        </code>
      </pre>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-white/10 px-4 py-2.5 text-[11px] text-white/40">
        <span className="font-mono">TypeScript · UTF-8</span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Ready to ship
        </span>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left */}
          <div className="animate-fade-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-medium text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" />
              Menerima jasa coding · Online 24/7
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
              Wujudkan
              <br />
              <span className="text-gradient">Ide Digital</span>
              <br />
              Kamu Bersama{" "}
              <span className="relative inline-block">
                <span className="text-gradient">Bydimzy</span>
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 300 12"
                  fill="none"
                >
                  <path
                    d="M2 8C60 3 130 3 298 6"
                    stroke="url(#g)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="g" x1="0" y1="0" x2="300" y2="0">
                      <stop stopColor="#22d3ee" />
                      <stop offset="0.5" stopColor="#a855f7" />
                      <stop offset="1" stopColor="#ec4899" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
              Jasa pembuatan website, aplikasi mobile, bot, dan sistem custom
              dengan kualitas premium tapi harga ramah kantong. Dikerjakan
              profesional, tepat waktu, dan bergaransi.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={waLink(DEFAULT_WA_MSG)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-green-500 px-6 py-3.5 font-semibold text-white shadow-lg shadow-emerald-500/30 transition-all hover:shadow-emerald-500/50 hover:scale-[1.03]"
              >
                <MessageCircle className="h-5 w-5" />
                Pesan via WhatsApp
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-xl glass px-6 py-3.5 font-semibold text-white transition-all hover:bg-white/10"
              >
                Lihat Layanan
              </a>
            </div>

            {/* Trust points */}
            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/60">
              {["Konsultasi gratis", "Garansi bug fix", "Source code full", "DP 50% dulu"].map(
                (t) => (
                  <li key={t} className="flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-cyan-400" />
                    {t}
                  </li>
                )
              )}
            </ul>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-4 gap-3 border-t border-white/10 pt-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="text-xl font-bold text-white sm:text-2xl">
                    <span className="text-gradient">{s.value}</span>
                  </div>
                  <div className="mt-0.5 text-[11px] text-white/50 sm:text-xs">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - code window */}
          <div className="relative animate-fade-up" style={{ animationDelay: "0.2s" }}>
            {/* Glow behind */}
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-cyan-500/20 via-violet-500/20 to-fuchsia-500/20 blur-2xl" />

            <div className="relative">
              <CodeWindow />

              {/* Floating badges */}
              <div className="absolute -left-6 top-1/4 hidden animate-float sm:block" style={{ animationDelay: "1s" }}>
                <div className="glass rounded-xl px-3 py-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-white/80">Online sekarang</span>
                  </div>
                </div>
              </div>

              <div className="absolute -right-4 bottom-10 hidden animate-float sm:block" style={{ animationDelay: "2s" }}>
                <div className="glass rounded-xl px-3 py-2">
                  <div className="text-[10px] text-white/50">Response time</div>
                  <div className="text-sm font-semibold text-cyan-300">~ 5 menit</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
