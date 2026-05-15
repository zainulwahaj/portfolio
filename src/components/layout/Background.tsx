export function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* base grid */}
      <div className="absolute inset-0 bg-grid mask-radial opacity-[0.55]" />
      {/* gradient orbs */}
      <div
        className="absolute -left-40 top-20 h-[420px] w-[420px] rounded-full opacity-30 blur-3xl animate-float-slow"
        style={{
          background:
            "radial-gradient(closest-side, rgba(139,92,246,0.55), transparent 70%)",
        }}
      />
      <div
        className="absolute right-[-10%] top-[40%] h-[520px] w-[520px] rounded-full opacity-25 blur-3xl animate-float-slow"
        style={{
          animationDelay: "-7s",
          background:
            "radial-gradient(closest-side, rgba(34,211,238,0.45), transparent 70%)",
        }}
      />
      <div
        className="absolute left-[20%] top-[110%] h-[420px] w-[420px] rounded-full opacity-20 blur-3xl animate-float-slow"
        style={{
          animationDelay: "-3.5s",
          background:
            "radial-gradient(closest-side, rgba(251,113,133,0.40), transparent 70%)",
        }}
      />
      {/* grain */}
      <div
        className="absolute inset-0 opacity-[0.04] animate-grain"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/><feColorMatrix type='matrix' values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.7 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
          backgroundSize: "200px 200px",
        }}
      />
      {/* vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink" />
    </div>
  );
}
