import PageHeader from "../components/PageHeader.jsx";

const values = [
  ["Client focus", "We treat clients as partners — maximising profit through smart sourcing and fast delivery."],
  ["Accountability", "Accountability to one another and to our clients is the foundation of everything we do."],
  ["Integrity", "We work with the highest levels of trust, honesty and ethical standards."],
  ["Teamwork", "We support and respect our people to keep a positive, reliable environment."],
  ["Continuous improvement", "We invest in ongoing learning, compliance and safety awareness."],
  ["Communication", "We listen carefully to clarify needs and stay responsive at every step."],
];

export default function About() {
  return (
    <div>
      <PageHeader
        eyebrow="About us"
        title="Bridging China's factories and India's market"
        subtitle="Bellcorp International handles everything needed to import any product from China to anywhere in India — and beyond."
      />

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight">Who we are</h2>
            <p className="mt-3 leading-relaxed text-[#55506B]">
              Bellcorp International is a group of companies serving importers across India with
              end-to-end sourcing, inspection, shipping and customs clearance from China. Our teams
              on both sides of the route make importing feel as simple as buying from next door.
            </p>
            <p className="mt-3 leading-relaxed text-[#55506B]">
              Founded in <span className="font-semibold text-brand-ink">[FOUNDED YEAR]</span>, with a team of
              <span className="font-semibold text-brand-ink"> [NUMBER]+</span> professionals across China and India,
              we operate offices in <span className="font-semibold text-brand-ink">[INDIA CITIES]</span> and
              <span className="font-semibold text-brand-ink"> [CHINA CITIES]</span>.
            </p>
          </div>
          <div className="space-y-6">
            <div className="rounded-2xl border border-[#EFE9F5] p-6">
              <h3 className="font-bold text-brand-violet">Our mission</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#55506B]">
                To give clients a hassle-free import business at the best, most competitive prices,
                in the shortest possible timeframe.
              </p>
            </div>
            <div className="rounded-2xl border border-[#EFE9F5] p-6">
              <h3 className="font-bold text-brand-violet">Our vision</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#55506B]">
                To be the most trusted single-window gateway between Chinese manufacturers and
                importers worldwide — known for reliability, transparency and speed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-tint">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="text-2xl font-extrabold tracking-tight">Our core values</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map(([t, d]) => (
              <div key={t} className="rounded-2xl bg-white p-6 shadow-sm">
                <div className="h-1 w-8 rounded-full bg-brand-magenta" />
                <h3 className="mt-3 font-bold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#55506B]">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
