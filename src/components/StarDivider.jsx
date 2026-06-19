export default function StarDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px w-16 sm:w-28 bg-gradient-to-r from-transparent to-gold-500/60" />
      <svg width="16" height="16" viewBox="0 0 24 24" className="text-gold-500 shrink-0">
        <path
          fill="currentColor"
          d="M12 1 L14.5 9.2 L23 9.2 L16.2 14.3 L18.5 22.5 L12 17.4 L5.5 22.5 L7.8 14.3 L1 9.2 L9.5 9.2 Z"
          opacity="0.9"
        />
      </svg>
      <span className="h-px w-16 sm:w-28 bg-gradient-to-l from-transparent to-gold-500/60" />
    </div>
  )
}
