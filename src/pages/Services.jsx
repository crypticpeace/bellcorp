import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader.jsx";

const services = [
  ["Step-by-step import process", "A guided path from first enquiry to final delivery, so first-time importers always know what happens next."],
  ["A-Z service", "Full-service importing: sourcing, consolidation, inspection, shipping, customs and doorstep delivery."],
  ["DDP shipments", "Delivered Duty Paid — we clear customs under our own IEC and pay the duty, so you receive goods like a local buy."],
  ["Inspection", "Random quality and quantity checks at our China warehouse, with photos and reports shared before shipping."],
  ["Sourcing", "We find and verify reliable suppliers, compare factories, and secure the best wholesale price."],
  ["Purchasing / buying", "We place orders, negotiate, pay suppliers securely, and consolidate items from multiple vendors."],
  ["Loading", "Full container, part container or air cargo — loaded and managed across China and India ports."],
  ["Custom clearance in China", "Export clearance and documentation handled so your goods leave China smoothly and on time."],
  ["Custom clearance in India", "Import clearance under our IEC, duty paid, with all paperwork and port inspections handled."],
  ["Goods clearance", "End-to-end clearance plus product permits where needed — ADC, WPC, BIS, FSSAI, Legal Metrology."],
  ["Visa services", "Visa assistance and trip planning for sourcing visits, with transport, stay and translation support."],
  ["Business setup in China", "Through our partners, help establishing or expanding your operations in China."],
];

export default function Services() {
  return (
    <div>
      <PageHeader
        eyebrow="Services"
        title="Everything you need to import from China"
        subtitle="From finding the right factory to delivering at your door — pick the full service or just the parts you need."
      />

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(([t, d], i) => (
            <div key={t} className="rounded-2xl border border-[#EFE9F5] p-6 transition hover:shadow-lg">
              <div className="text-sm font-bold text-brand-magenta">{String(i + 1).padStart(2, "0")}</div>
              <h3 className="mt-1 text-lg font-bold">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#55506B]">{d}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl bg-brand-violet px-6 py-8 text-white sm:flex-row sm:items-center">
          <p className="max-w-xl text-lg font-semibold">
            Not sure which services you need? Send us your product and we&rsquo;ll map the whole route for you.
          </p>
          <Link to="/contact" className="whitespace-nowrap rounded-full bg-white px-6 py-3 font-semibold text-brand-violet transition hover:opacity-90">
            Talk to us
          </Link>
        </div>
      </section>
    </div>
  );
}
