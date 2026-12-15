// Simplified house-and-monogram mark. Replace with a traced vector of the real logo when it's ready.
export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
    >
      <path d="M4 23 L24 6 L44 23" />
      <path d="M33 13.5 V7 H38.5 V18" />
      <path d="M9 19 V43 H39 V19" />
      <path d="M16 25 V37 M16 25 H20 a3 3 0 0 1 0 6 H16 M16 31 H20.5 a3 3 0 0 1 0 6 H16 M28 25 V37 M34 25 V37 M28 31 H34" />
    </svg>
  );
}
