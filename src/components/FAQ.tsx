import { useState } from "react";
import { Plus } from "lucide-react";
import { faqs } from "../lib/data";
import { SectionHeader } from "./SectionHeader";
import { cn } from "../utils/cn";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="FAQ"
          title="Pertanyaan Umum"
          subtitle="Hal-hal yang sering ditanyakan sebelum order."
        />

        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className={cn(
                  "overflow-hidden rounded-2xl transition-colors",
                  isOpen ? "glass glow-border" : "glass"
                )}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                >
                  <span className="text-sm font-medium text-white sm:text-base">
                    {f.q}
                  </span>
                  <span
                    className={cn(
                      "grid h-7 w-7 flex-none place-items-center rounded-lg border border-white/10 bg-white/5 transition-transform duration-300",
                      isOpen && "rotate-45 bg-cyan-400/15 border-cyan-400/30"
                    )}
                  >
                    <Plus className="h-4 w-4 text-cyan-300" />
                  </span>
                </button>
                <div
                  className={cn(
                    "grid transition-all duration-300",
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-white/60">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
