// BrandMark.jsx – Refined geometric heart and ECG rhythm cardiology emblem
export default function BrandMark({ size = 34, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="chandraHeartGrad" x1="4" y1="6" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#005b94" />
          <stop offset="100%" stopColor="#097c7c" />
        </linearGradient>
      </defs>
      {/* Tasteful clinical heart outline */}
      <path
        d="M20 34.2C20 34.2 6.5 25.4 6.5 15.6C6.5 11.2 9.9 7.8 14.2 7.8C16.8 7.8 19 9.1 20 11.1C21 9.1 23.2 7.8 25.8 7.8C30.1 7.8 33.5 11.2 33.5 15.6C33.5 25.4 20 34.2 20 34.2Z"
        fill="url(#chandraHeartGrad)"
        fillOpacity="0.1"
        stroke="url(#chandraHeartGrad)"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      {/* Precision integrated ECG pulse waveform */}
      <path
        d="M9.5 18.8H14.6L16.8 14.3L19.4 24.2L22.1 15.8L24.1 18.8H30.5"
        stroke="#005b94"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Warm gold arterial node highlight */}
      <circle cx="22.1" cy="15.8" r="1.65" fill="#b8821c" />
    </svg>
  );
}
