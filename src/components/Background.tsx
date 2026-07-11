export function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Base */}
      <div className="absolute inset-0 bg-[#05050a]" />

      {/* Animated gradient blobs */}
      <div className="absolute -top-32 -left-24 h-[42rem] w-[42rem] rounded-full bg-cyan-500/20 blur-[120px] animate-blob" />
      <div
        className="absolute top-1/3 -right-24 h-[38rem] w-[38rem] rounded-full bg-violet-600/20 blur-[120px] animate-blob"
        style={{ animationDelay: "4s" }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-[34rem] w-[34rem] rounded-full bg-fuchsia-500/15 blur-[120px] animate-blob"
        style={{ animationDelay: "8s" }}
      />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

      {/* Top vignette */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/40 to-transparent" />
      {/* Bottom vignette */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/60 to-transparent" />
    </div>
  );
}
