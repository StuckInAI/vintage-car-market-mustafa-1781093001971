type VCCPLogoProps = { size?: number };

export default function VCCPLogo({ size = 40 }: VCCPLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer circle */}
      <circle cx="50" cy="50" r="48" stroke="#C9A84C" strokeWidth="3" fill="#0F0F1A" />
      {/* Inner decorative ring */}
      <circle cx="50" cy="50" r="42" stroke="#C9A84C44" strokeWidth="1" fill="none" />
      {/* Car silhouette */}
      <g transform="translate(15, 35)">
        {/* Body */}
        <path
          d="M8 20 L12 10 L22 6 L48 6 L58 10 L62 20 L62 26 L8 26 Z"
          fill="#C9A84C"
          opacity="0.9"
        />
        {/* Roof */}
        <path
          d="M18 10 L24 3 L46 3 L52 10 Z"
          fill="#C9A84C"
        />
        {/* Windows */}
        <path
          d="M20 9 L25 4 L38 4 L38 9 Z"
          fill="#0F0F1A"
          opacity="0.7"
        />
        <path
          d="M39 4 L45 4 L50 9 L39 9 Z"
          fill="#0F0F1A"
          opacity="0.7"
        />
        {/* Wheels */}
        <circle cx="18" cy="27" r="6" fill="#C9A84C" />
        <circle cx="18" cy="27" r="3" fill="#0F0F1A" />
        <circle cx="52" cy="27" r="6" fill="#C9A84C" />
        <circle cx="52" cy="27" r="3" fill="#0F0F1A" />
        {/* Headlight */}
        <ellipse cx="62" cy="17" rx="3" ry="2" fill="#E8C96D" />
        {/* Bumper line */}
        <line x1="8" y1="22" x2="62" y2="22" stroke="#E8C96D" strokeWidth="1" opacity="0.5" />
      </g>
      {/* Text V */}
      <text x="50" y="90" textAnchor="middle" fill="#C9A84C" fontSize="9" fontFamily="Georgia, serif" letterSpacing="3" fontWeight="bold">VCCP</text>
    </svg>
  );
}
