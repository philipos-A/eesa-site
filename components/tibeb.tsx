import { useId } from "react";

// A tibeb band: the woven border on Habesha cloth, drawn as a repeating SVG pattern in flag colors.
// Geometric approximation for decoration, not a reproduction of a specific weave.
export function Tibeb({ className = "", height = 20 }: { className?: string; height?: number }) {
  const id = useId().replace(/:/g, "");

  return (
    <svg aria-hidden className={`block w-full ${className}`} height={height} preserveAspectRatio="none">
      <defs>
        <pattern id={id} width={height * 2} height={height} patternUnits="userSpaceOnUse" viewBox="0 0 40 20" preserveAspectRatio="none">
          <rect width="40" height="2" fill="var(--t-red)" />
          <rect y="18" width="40" height="2" fill="var(--t-red)" />
          <polygon points="10,10 20,3 30,10 20,17" fill="var(--t-green)" />
          <polygon points="14,10 20,6 26,10 20,14" fill="var(--t-yellow)" />
          <polygon points="18,10 20,8.5 22,10 20,11.5" fill="var(--t-blue)" />
          <polygon points="0,4 5,10 0,16" fill="var(--t-red)" />
          <polygon points="40,4 35,10 40,16" fill="var(--t-red)" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
