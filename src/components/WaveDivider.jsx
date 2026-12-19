/**
 * Decorative SVG wave divider used to create smooth, clean water-inspired
 * transitions between sections.
 */
export default function WaveDivider({
  fill = '#FFFFFF',
  className = '',
  flip = false,
}) {
  return (
    <div
      className={`pointer-events-none w-full overflow-hidden leading-none ${
        flip ? 'rotate-180' : ''
      } ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative block h-10 w-full sm:h-14 md:h-20"
        preserveAspectRatio="none"
      >
        <path
          d="M0 32L48 37.3C96 43 192 53 288 58.7C384 64 480 64 576 53.3C672 43 768 21 864 16C960 11 1056 21 1152 32C1248 43 1344 53 1392 58.7L1440 64V90H1392C1344 90 1248 90 1152 90C1056 90 960 90 864 90C768 90 672 90 576 90C480 90 384 90 288 90C192 90 96 90 48 90H0V32Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
