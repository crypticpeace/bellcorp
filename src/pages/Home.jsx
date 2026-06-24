import { Link } from "react-router-dom";

const services = [
  { t: "Sourcing", d: "We find vetted factories and verify suppliers across China, then negotiate the best wholesale price for you." },
  { t: "Inspection", d: "Goods are quality- and quantity-checked at our China warehouse, with photos shared before anything ships." },
  { t: "Shipping & Customs", d: "Daily sea and air loading, with import clearance handled under our own IEC — no licence needed from you." },
  { t: "Door Delivery", d: "Duty paid, paperwork done. We deliver to your doorstep in India, like a local purchase, with a GST invoice." },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <svg
          className="absolute right-0 top-0 hidden h-full w-1/2 md:block"
          viewBox="0 0 600 500"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M650 -50 C 350 120, 300 250, -50 560" stroke="#E4004B" strokeWidth="3" fill="none" opacity="0.5" />
          <path d="M700 10 C 420 170, 360 300, 20 600" stroke="#5E2C91" strokeWidth="2" fill="none" opacity="0.25" />
        </svg>

        <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-16 md:pb-28 md:pt-24">
          <span className="inline-block rounded-full bg-[#FCE7EE] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand-magenta">
            China → India Imports
          </span>
          <h1 className="mt-5 max-w-2xl text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
            Door-to-door shipping, <span className="text-brand-violet">China to India.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-[#55506B] md:text-xl">
            Bellcorp International is your one-stop partner for sourcing, inspection,
            shipping and customs clearance — delivered straight to your door.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="rounded-full bg-brand-violet px-6 py-3 font-semibold text-white shadow-md transition hover:opacity-90">
              Get a free quote
            </Link>
            <Link to="/process" className="rounded-full border border-brand-violet px-6 py-3 font-semibold text-brand-violet transition hover:bg-brand-tint">
              See how it works
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-brand-violet">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-8 text-center text-white md:grid-cols-4">
          {[
            ["Daily", "Sea & air loading"],
            ["No IEC", "Needed from you"],
            ["Duty paid", "All-inclusive quotes"],
            ["Doorstep", "Delivery in India"],
          ].map(([a, b]) => (
            <div key={a}>
              <div className="text-2xl font-extrabold md:text-3xl">{a}</div>
              <div className="mt-1 text-xs opacity-80 md:text-sm">{b}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services preview */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex items-end justify-between gap-4">
          <header className="max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-magenta">What we do</span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">One partner, the whole journey</h2>
          </header>
          <Link to="/services" className="hidden whitespace-nowrap text-sm font-semibold text-brand-violet hover:opacity-70 sm:block">
            All services →
          </Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <div key={s.t} className="group rounded-2xl border border-[#EFE9F5] p-6 transition hover:shadow-lg">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-violet font-bold text-white">
                {s.t[0]}
              </div>
              <h3 className="text-lg font-bold">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#55506B]">{s.d}</p>
              <div className="mt-4 h-1 w-8 rounded-full bg-brand-magenta transition group-hover:w-14" />
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-tint">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-16 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Ready to import smarter?</h2>
            <p className="mt-2 max-w-lg text-[#55506B]">
              Tell us what you want to bring in from China and we&rsquo;ll send a clear, all-inclusive landed-cost quote.
            </p>
          </div>
          <Link to="/contact" className="rounded-full bg-brand-magenta px-6 py-3 font-semibold text-white shadow-md transition hover:opacity-90">
            Start your inquiry
          </Link>
        </div>
      </section>
    </div>
  );
}
