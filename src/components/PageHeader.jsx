export default function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <section className="relative overflow-hidden border-b border-[#EFE9F5] bg-brand-tint">
      <svg
        className="absolute right-0 top-0 hidden h-full w-1/3 md:block"
        viewBox="0 0 400 300"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M450 -40 C 250 90, 220 180, -40 360" stroke="#E4004B" strokeWidth="2.5" fill="none" opacity="0.4" />
      </svg>
      <div className="relative mx-auto max-w-6xl px-5 py-14 md:py-16">
        {eyebrow && (
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-magenta">{eyebrow}</span>
        )}
        <h1 className="mt-2 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
          {title}
        </h1>
        {subtitle && <p className="mt-4 max-w-2xl text-[#55506B] md:text-lg">{subtitle}</p>}
      </div>
    </section>
  );
}
