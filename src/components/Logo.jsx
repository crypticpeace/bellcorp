export default function Logo({ light = false }) {
  return (
    <div className="flex items-center gap-2">
      <svg width="36" height="36" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          d="M11 7h14c6 0 10 3.4 10 8.6 0 3.4-1.9 5.9-5 7 3.7 0.9 6 3.6 6 7.4C36 35.7 31.6 39 25 39H11V7z"
          fill="#5E2C91"
        />
        <path d="M18 14h6.5c2.4 0 3.9 1.1 3.9 3s-1.5 3-3.9 3H18v-6z" fill="#fff" />
        <path d="M18 26h7c2.6 0 4.2 1.2 4.2 3.2S27.6 32.4 25 32.4h-7V26z" fill="#fff" />
        <path d="M6 33 41 9c1 3.2-0.2 6.1-3.3 8.2L12 35.6c-2.6 1.8-4.8 0.7-6-2.6z" fill="#E4004B" />
        <path d="M41 9 33 13.6l3.4 1.1L41 9z" fill="#E4004B" />
      </svg>
      <span
        className={`text-lg font-extrabold leading-none tracking-tight ${light ? "text-white" : "text-brand-ink"}`}
      >
        Bellcorp
        <span
          className={`block text-[10px] font-semibold uppercase tracking-[0.25em] ${
            light ? "text-white/70" : "text-brand-magenta"
          }`}
        >
          International
        </span>
      </span>
    </div>
  );
}
