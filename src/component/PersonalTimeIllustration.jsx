export default function PersonalTimeIllustration() {
  return (
    <svg
      viewBox="0 0 320 280"
      className="w-full max-w-xs"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse cx="160" cy="265" rx="130" ry="10" fill="#DCE6F5" />

      {/* window frame */}
      <rect
        x="30"
        y="20"
        width="120"
        height="200"
        rx="4"
        fill="#EAF1FB"
        stroke="#0B3A82"
        strokeWidth="3"
      />
      <line x1="90" y1="20" x2="90" y2="220" stroke="#0B3A82" strokeWidth="2" />
      <line
        x1="30"
        y1="120"
        x2="150"
        y2="120"
        stroke="#0B3A82"
        strokeWidth="2"
      />

      {/* person with guitar sitting on ledge */}
      <rect x="20" y="150" width="140" height="14" rx="3" fill="#0B3A82" />
      <circle cx="70" cy="120" r="12" fill="#F2C6A0" />
      <path d="M55 138c2-10 8-16 15-16s13 6 15 16v18h-30z" fill="#2E63B8" />
      <ellipse
        cx="75"
        cy="150"
        rx="16"
        ry="10"
        fill="#7A4A2B"
        transform="rotate(20 75 150)"
      />
      <circle cx="86" cy="146" r="4" fill="#4A2E1B" />

      {/* plant left */}
      <rect x="18" y="60" width="16" height="18" rx="2" fill="#0B3A82" />
      <path d="M26 60c-4-14-14-18-14-18s2 14 14 18z" fill="#2E9E5B" />
      <path d="M26 60c4-16 16-20 16-20s-2 16-16 20z" fill="#3BB871" />

      {/* hanging plant right side of window */}
      <line
        x1="150"
        y1="20"
        x2="150"
        y2="45"
        stroke="#0B3A82"
        strokeWidth="1.5"
      />
      <path
        d="M150 45c-10 0-16 8-16 16s8 10 16 6c8 4 16-2 16-10s-6-12-16-12z"
        fill="#3BB871"
      />

      {/* second scene: mother and child */}
      <rect
        x="180"
        y="60"
        width="110"
        height="160"
        rx="4"
        fill="#F4F7FC"
        stroke="#0B3A82"
        strokeWidth="3"
      />
      <circle cx="235" cy="105" r="11" fill="#F2C6A0" />
      <path d="M220 122c2-9 7-14 15-14s13 5 15 14v50h-30z" fill="#1E3A5F" />
      <rect x="226" y="172" width="7" height="18" fill="#333" />
      <rect x="238" y="172" width="7" height="18" fill="#333" />

      <circle cx="258" cy="150" r="8" fill="#F2C6A0" />
      <path d="M249 163c1-6 5-9 9-9s8 3 9 9v20h-18z" fill="#E8A33D" />
      <rect x="252" y="183" width="5" height="12" fill="#333" />
      <rect x="260" y="183" width="5" height="12" fill="#333" />

      {/* sparkles */}
      <path
        d="M100 30l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"
        fill="#E8A33D"
        opacity="0.8"
      />
      <path
        d="M270 40l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"
        fill="#E8A33D"
        opacity="0.6"
      />
    </svg>
  );
}
