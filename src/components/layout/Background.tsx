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
      {/* static grain (no animation) — cheap */}
      <div
        className="absolute inset-0 opacity-[0.04]"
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
