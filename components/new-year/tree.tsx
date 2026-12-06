export default function NewYearTree({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="ny-tree-green" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#4ade80" />
          <stop offset="0.55" stopColor="#22c55e" />
          <stop offset="1" stopColor="#15803d" />
        </linearGradient>
        <linearGradient id="ny-star-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fef08a" />
          <stop offset="1" stopColor="#f59e0b" />
        </linearGradient>
      </defs>

      {/* Ствол */}
      <rect x="21" y="39" width="6" height="6.5" rx="2" fill="#92400e" />

      {/* Силуэт ёлки */}
      <path
        d="M24 10 L32.5 21 H29.5 L37 31 H33 L41.5 41 H6.5 L15 31 H11 L18.5 21 H15.5 Z"
        fill="url(#ny-tree-green)"
        stroke="#14532d"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />

      {/* Снег на ветках */}
      <path
        d="M15.5 21 H32.5 M11 31 H37 M6.5 41 H41.5"
        stroke="rgba(240, 253, 244, 0.55)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Игрушки */}
      <circle cx="19" cy="35" r="1.7" fill="#fef08a" className="ny-light" />
      <circle cx="27.5" cy="33" r="1.5" fill="#fca5a5" className="ny-light" style={{ animationDelay: '0.4s' }} />
      <circle cx="31.5" cy="36.5" r="1.4" fill="#bae6fd" className="ny-light" style={{ animationDelay: '0.9s' }} />
      <circle cx="21" cy="26" r="1.5" fill="#bae6fd" className="ny-light" style={{ animationDelay: '1.3s' }} />
      <circle cx="27" cy="24.5" r="1.4" fill="#fef08a" className="ny-light" style={{ animationDelay: '0.2s' }} />

      {/* Звезда */}
      <path
        d="M24 1.1 L25.38 4.4 L28.95 4.69 L26.23 7.03 L27.06 10.51 L24 8.65 L20.94 10.51 L21.77 7.03 L19.05 4.69 L22.62 4.4 Z"
        fill="url(#ny-star-gold)"
        stroke="#d97706"
        strokeWidth="0.7"
        strokeLinejoin="round"
      />
    </svg>
  )
}
