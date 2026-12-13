export default function ToothIcon({ className = "", gradient = false }) {
  return (
    <svg
      viewBox="0 0 100 120"
      className={className}
      fill={gradient ? "url(#toothGrad)" : "currentColor"}
      aria-hidden="true"
    >
      {gradient && (
        <defs>
          <linearGradient id="toothGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5eead4" />
            <stop offset="1" stopColor="#0f9b8e" />
          </linearGradient>
        </defs>
      )}
      <path d="M50 14C40 6 22 6 14 20C6 34 12 52 20 66C26 78 26 96 32 108C36 116 44 114 46 102C48 92 49 86 50 86C51 86 52 92 54 102C56 114 64 116 68 108C74 96 74 78 80 66C88 52 94 34 86 20C78 6 60 6 50 14Z" />
    </svg>
  );
}
