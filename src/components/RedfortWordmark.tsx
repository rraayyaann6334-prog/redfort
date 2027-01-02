/**
 * Shared reusable REDFORT WOODWORKS wordmark matching the exact supplied
 * homepage SVG logo (transparent background, zero box).
 */
export function RedfortWordmark({
  variant = "dark",
  className = "h-9 w-auto",
}: {
  variant?: "dark" | "ivory";
  className?: string;
}) {
  const fill = variant === "ivory" ? "#F8EFE2" : "#211F1B";

  return (
    <svg
      viewBox="0 0 650 180"
      role="img"
      aria-label="REDFORT WOODWORKS"
      className={`block select-none pointer-events-none ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <text
        x="325"
        y="105"
        fontFamily="Times New Roman, serif"
        fontSize="94"
        letterSpacing="4"
        textAnchor="middle"
        fill={fill}
      >
        REDFORT
      </text>
      <text
        x="325"
        y="142"
        fontFamily="Arial, sans-serif"
        fontSize="17"
        letterSpacing="8"
        textAnchor="middle"
        fill={fill}
      >
        WOODWORKS
      </text>
    </svg>
  );
}
