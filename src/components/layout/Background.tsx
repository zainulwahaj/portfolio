export function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute inset-0 opacity-90"
        style={{
          background:
            "radial-gradient(ellipse at 18% 16%, rgba(139,92,246,0.22), transparent 34%), radial-gradient(ellipse at 82% 22%, rgba(34,211,238,0.16), transparent 36%), radial-gradient(ellipse at 64% 86%, rgba(251,113,133,0.11), transparent 38%), linear-gradient(135deg, #101016 0%, #13131d 48%, #0c161a 100%)",
        }}
      />
      {/* base grid */}
      <div className="absolute inset-0 bg-grid mask-radial opacity-[0.7]" />
      {/* gradient orbs */}
      <div
        className="absolute -left-40 top-20 h-[520px] w-[520px] rounded-full opacity-35 blur-3xl animate-float-slow"
        style={{
          background:
            "radial-gradient(closest-side, rgba(139,92,246,0.62), transparent 72%)",
        }}
      />
      <div
        className="absolute right-[-10%] top-[40%] h-[620px] w-[620px] rounded-full opacity-30 blur-3xl animate-float-slow"
        style={{
          animationDelay: "-7s",
          background:
            "radial-gradient(closest-side, rgba(34,211,238,0.52), transparent 72%)",
        }}
      />
      <div
        className="absolute left-[20%] top-[110%] h-[520px] w-[520px] rounded-full opacity-26 blur-3xl animate-float-slow"
        style={{
          animationDelay: "-3.5s",
          background:
            "radial-gradient(closest-side, rgba(251,113,133,0.46), transparent 72%)",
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
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-ink/5 to-ink/55" />
    </div>
  );
}
