type P = { className?: string };

const base = "h-6 w-6";
const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.3,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function LeafIcon({ className = base }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="M4 20c0-8 6-14 16-15 1 11-5 16-12 16H4z" />
      <path d="M4 20C8 16 12 13 18 10" />
    </svg>
  );
}

export function CupIcon({ className = base }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8z" />
      <path d="M17 9h1.5a2.5 2.5 0 0 1 0 5H17" />
      <path d="M7 2.5c.8 1 .8 1.8 0 2.8M11 2.5c.8 1 .8 1.8 0 2.8" />
    </svg>
  );
}

export function WheatIcon({ className = base }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="M12 21V9" />
      <path d="M12 9c-3 0-4-2-4-4 3 0 4 2 4 4zM12 9c3 0 4-2 4-4-3 0-4 2-4 4z" />
      <path d="M12 15c-3 0-4-2-4-4 3 0 4 2 4 4zM12 15c3 0 4-2 4-4-3 0-4 2-4 4z" />
    </svg>
  );
}

export function BarnIcon({ className = base }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="M3 10 12 4l9 6v10H3V10z" />
      <path d="M9 20v-6h6v6" />
      <path d="M3 13h18" />
    </svg>
  );
}

export function PlateIcon({ className = base }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
    </svg>
  );
}

export function StarIcon({ className = "h-4 w-4" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="m12 3 2.6 5.6 6.1.8-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.4l6.1-.8L12 3z" />
    </svg>
  );
}

export function PinIcon({ className = base }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function ClockIcon({ className = base }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function CarIcon({ className = base }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="M4 16v-3l2-5h12l2 5v3" />
      <path d="M3 16h18v3h-3v-3M6 19H3v-3" />
      <circle cx="7.5" cy="16.5" r="1.2" />
      <circle cx="16.5" cy="16.5" r="1.2" />
    </svg>
  );
}

export function PhoneIcon({ className = base }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="M5 4h4l1.5 4-2 1.5a12 12 0 0 0 6 6L16 13l4 1.5v4a1.5 1.5 0 0 1-1.7 1.5A16.5 16.5 0 0 1 3.5 5.7 1.5 1.5 0 0 1 5 4z" />
    </svg>
  );
}

export function UsersIcon({ className = base }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 19c0-3.3 2.7-5 6-5s6 1.7 6 5" />
      <path d="M16 6.5a3 3 0 0 1 0 5.5M17 14.5c2.4.5 4 2.1 4 4.5" />
    </svg>
  );
}