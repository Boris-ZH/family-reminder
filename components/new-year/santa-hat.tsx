export default function SantaHat({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 40"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="ny-santa-red" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fb7185" />
          <stop offset="0.55" stopColor="#ef4444" />
          <stop offset="1" stopColor="#b91c1c" />
        </linearGradient>
        <linearGradient id="ny-santa-fur" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e2e8f0" />
        </linearGradient>
      </defs>

      {/* Конус шапки с загнутым кончиком */}
      <path
        d="M11 30.5 C12 18.5 21 9.5 31 7.5 C36.8 6.3 42.6 8.6 43.2 13.2 C43.7 17 40.4 18.6 37.2 17.1 C33.8 15.5 30 17.4 27.4 21 C25.2 24.2 24 27.4 24 30.5 Z"
        fill="url(#ny-santa-red)"
        stroke="#991b1b"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />

      {/* Блик на ткани */}
      <path
        d="M14.5 27.5 C15.6 18.8 21.8 12 29.6 9.6"
        fill="none"
        stroke="rgba(255, 255, 255, 0.45)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Помпон */}
      <circle cx="42.2" cy="14.6" r="4.1" fill="url(#ny-santa-fur)" stroke="#cbd5e1" strokeWidth="0.8" />

      {/* Меховая опушка */}
      <path
        d="M5.6 30.4 C13 27.4 26 27.4 33.4 30.4 C35 31.1 34.6 34.6 32 35.1 C23.5 36.6 14 36.6 8 34.6 C5 33.6 4.6 31.2 5.6 30.4 Z"
        fill="url(#ny-santa-fur)"
        stroke="#cbd5e1"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
    </svg>
  )
}
