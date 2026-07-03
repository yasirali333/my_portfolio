/**
 * Decorative dot-grid and hexagon line-art used behind the Hero photo panel,
 * matching a flat-illustration UI/UX-style hero (as opposed to blurred gradient blobs).
 * Purely ornamental — aria-hidden.
 */
export default function HeroDecor() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* dot grid, top-right of the photo panel */}
      <svg
        className="absolute top-10 right-6 md:right-10 w-24 h-24 opacity-80"
        viewBox="0 0 80 80"
      >
        {Array.from({ length: 6 }).map((_, row) =>
          Array.from({ length: 6 }).map((_, col) => (
            <circle
              key={`${row}-${col}`}
              cx={8 + col * 14}
              cy={8 + row * 14}
              r="2"
              className="fill-primary/50"
            />
          ))
        )}
      </svg>

      {/* hexagon outlines, layered behind the photo panel */}
      <svg
        className="absolute top-1/2 -translate-y-1/2 right-0 w-72 h-72 md:w-96 md:h-96 opacity-40"
        viewBox="0 0 200 200"
        fill="none"
      >
        <polygon
          points="100,10 175,55 175,145 100,190 25,145 25,55"
          stroke="currentColor"
          strokeWidth="1"
          className="text-primary/40"
        />
        <polygon
          points="100,40 148,68 148,132 100,160 52,132 52,68"
          stroke="currentColor"
          strokeWidth="1"
          className="text-secondary/30"
        />
      </svg>

      {/* small outline circle, lower-left accent */}
      <svg className="absolute bottom-16 left-6 w-10 h-10 opacity-70" viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="16" stroke="currentColor" strokeWidth="1.5" className="text-primary/60" fill="none" />
      </svg>

      {/* squiggle line, left side under the intro text */}
      <svg className="absolute bottom-28 left-4 w-16 h-6 opacity-50" viewBox="0 0 60 20" fill="none">
        <path
          d="M2 10 Q 10 2, 18 10 T 34 10 T 50 10 T 66 10"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-text-muted"
        />
      </svg>
    </div>
  );
}
