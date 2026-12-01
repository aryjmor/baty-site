/**
 * BATY wordmark. Tight tracking overall, but the T–Y pair is opened so the two diagonals
 * meet without overlapping (a visible seam at large sizes). Solid colour, never alpha.
 */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`wm ${className}`} aria-label="BATY" role="img">
      <span aria-hidden="true">BA</span><span aria-hidden="true" className="wm-t">T</span><span aria-hidden="true">Y</span>
    </span>
  );
}
