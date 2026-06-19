// Echoes the dome + crescent finial in the Baraqah logo.
// Sits on top of category and product cards as a "roofline".
export default function DomeCap({ className = '' }) {
  return (
    <svg
      viewBox="0 0 200 56"
      className={className}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {/* dome */}
      <path
        d="M0 56 C 0 16, 48 0, 100 0 C 152 0, 200 16, 200 56 Z"
        fill="currentColor"
        className="text-ink-800 group-hover:text-ink-700 transition-colors duration-300"
      />
      <path
        d="M0 56 C 0 16, 48 0, 100 0 C 152 0, 200 16, 200 56"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-gold-500/70"
      />
      {/* finial */}
      <line x1="100" y1="0" x2="100" y2="-10" stroke="currentColor" strokeWidth="1.5" className="text-gold-500/70" />
      <circle cx="100" cy="-13" r="3" fill="currentColor" className="text-gold-400" />
    </svg>
  )
}
