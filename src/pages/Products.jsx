import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader.jsx";

const categories = [
  "Furniture", "Cosmetic Products", "Toys", "Gift Items", "Stationery Items", "Handbags",
  "Medical Equipment", "Automotive Products", "Garments & Accessories", "Photography Goods",
  "Optical & Ophthalmic", "Computer Accessories", "Electrical Products", "Footwear",
  "Machinery & Parts", "Health Products", "Iron & Steel", "Chemicals",
  "Mobile & Accessories", "Hardware Products", "Plastic Products", "Kitchen Items",
];

const featured = ["Bluetooth Wireless Earphones", "Oximeter", "Oxygen Concentrator", "Android Smartwatch"];

export default function Products() {
  return (
    <div>
      <PageHeader
        eyebrow="Products"
        title="We import almost anything"
        subtitle="Across 15 years of trade we have handled goods in nearly every category. If it is made in China, we can bring it in."
      />

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-2xl font-extrabold tracking-tight">Categories we handle</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          {categories.map((p) => (
            <span key={p} className="rounded-full border border-[#EAE3F2] bg-white px-4 py-2 text-sm font-medium text-brand-ink">
              {p}
            </span>
          ))}
          <span className="rounded-full bg-brand-magenta px-4 py-2 text-sm font-semibold text-white">+ more</span>
        </div>

        <h2 className="mt-14 text-2xl font-extrabold tracking-tight">Featured products</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((f) => (
            <div key={f} className="rounded-2xl border border-[#EFE9F5] p-6 transition hover:shadow-lg">
              <div className="h-1 w-8 rounded-full bg-brand-magenta" />
              <h3 className="mt-3 font-bold">{f}</h3>
              <p className="mt-2 text-sm text-[#55506B]">Sourced, inspected and shipped with full compliance handled for you.</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-brand-tint p-8 text-center">
          <h3 className="text-xl font-extrabold tracking-tight">Looking for something specific?</h3>
          <p className="mx-auto mt-2 max-w-xl text-[#55506B]">
            Send us a product link or photo and we&rsquo;ll source it, quote a landed cost, and ship it to your door.
          </p>
          <Link to="/contact" className="mt-5 inline-block rounded-full bg-brand-violet px-6 py-3 font-semibold text-white transition hover:opacity-90">
            Request a product
          </Link>
        </div>
      </section>
    </div>
  );
}
