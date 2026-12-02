export default function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span className={`brand-mark ${className}`} aria-hidden="true">
      <svg viewBox="0 0 44 44" fill="none" role="presentation">
        <path d="M11 36V25.5C11 19.7 15.7 15 21.5 15H25C30.8 15 35.5 10.3 35.5 4.5" stroke="currentColor" strokeWidth="4.2" strokeLinecap="round" />
        <path d="M11 36V29.5C11 25.6 14.1 22.5 18 22.5H24.5C28.4 22.5 31.5 19.4 31.5 15.5V12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2.2 4" opacity=".8" />
        <circle cx="11" cy="36" r="3.2" fill="currentColor" />
      </svg>
    </span>
  );
}
