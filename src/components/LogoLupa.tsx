export default function LogoLupa({
  className = "h-8 w-auto",
  lineColor = "#4A2044",
}: {
  className?: string;
  lineColor?: string;
}) {
  return (
    <svg viewBox="0 0 26 36" className={className} aria-hidden="true">
      <line x1="13" y1="23" x2="13" y2="33" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <circle cx="13" cy="13" r="12" fill="currentColor" />
      <path
        d="M5.5 13H9l2.5-5 3.5 10 2.5-5h3"
        fill="none"
        stroke={lineColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
