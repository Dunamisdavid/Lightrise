export default function Wordmark({ className = '' }) {
  return (
    <span className={`relative inline-block whitespace-nowrap font-display font-black leading-none tracking-[.04em] ${className}`}>
      LIGHT
      <span className="relative text-gold">
        RISE
        <svg viewBox="0 0 24 24" aria-hidden="true" className="absolute -top-[.86em] left-1/2 h-[.9em] w-[.9em] -translate-x-1/2">
          <circle cx="12" cy="17" r="5.5" fill="#D4A852" />
          <g stroke="#D4A852" strokeWidth="2.2" strokeLinecap="round"><path d="M12 3.5v3.5M4.5 8l2.4 2.4M19.5 8l-2.4 2.4" /></g>
        </svg>
      </span>
    </span>
  );
}