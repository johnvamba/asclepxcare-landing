// AsclepXCare mark + wordmark (same drawing as the app's BrandLogo.vue).
export function BrandMark({ size = 30, className }: { size?: number; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" focusable="false">
      <rect x="8" y="8" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 3.5v9M3.5 8h9M40 3.5v9M35.5 8h9M8 35.5v9M3.5 40h9M40 35.5v9M35.5 40h9" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M24 12v24" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <path className="brand-x" d="M16 16l16 16M32 16L16 32" fill="none" strokeWidth="3.5" />
    </svg>
  );
}

export function BrandLogo({ inverse = false, size = 30 }: { inverse?: boolean; size?: number }) {
  return (
    <a href="#top" className={`brand${inverse ? " brand-inverse" : ""}`} aria-label="AsclepXCare, back to top">
      <BrandMark size={size} />
      <span className="brand-word" aria-hidden="true">
        Asclep<b>X</b>Care
      </span>
    </a>
  );
}
