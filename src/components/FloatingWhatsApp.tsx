import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { waLink, DEFAULT_WA_MSG } from "../lib/data";
import { cn } from "../utils/cn";

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);
  const [pulse, setPulse] = useState(true);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setPulse(false), 6000);
    return () => clearTimeout(t);
  }, []);

  return (
    <a
      href={waLink(DEFAULT_WA_MSG)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "fixed bottom-5 right-5 z-50 flex items-center gap-2 transition-all duration-500",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-8 opacity-0"
      )}
    >
      {/* Tooltip */}
      <span className="hidden rounded-xl glass px-3 py-2 text-xs font-medium text-white shadow-lg sm:block">
        Chat sekarang 👋
      </span>

      {/* Button */}
      <span className="relative grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-emerald-400 to-green-500 shadow-lg shadow-emerald-500/40 transition-transform hover:scale-110">
        <span
          className={cn(
            "absolute inset-0 rounded-full bg-emerald-400/40",
            pulse && "animate-ping"
          )}
        />
        <MessageCircle className="relative h-6 w-6 text-white" />
      </span>
    </a>
  );
}
