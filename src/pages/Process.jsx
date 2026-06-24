import { useState } from "react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader.jsx";

const steps = [
  ["Agree the deal", "You finalise the product and price with your supplier, and ask them to deliver to our China warehouse."],
  ["Pay securely", "Pay the supplier via a secure Alibaba Trade Assurance link — or pay us when goods reach our India warehouse."],
  ["We inspect & ship", "We receive the goods, run a quality and quantity check, share photos, then ship by sea or air."],
  ["We clear customs", "We clear Indian customs under our own IEC and pay the applicable duty — no IEC or KYC needed from you."],
  ["Doorstep delivery", "You settle our freight and duty charges, and we deliver right to your door with a GST invoice."],
];

const faqs = [
  ["Do I need an Import-Export Code (IEC)?", "No. We import under our own IEC and deliver to you as a local sale within India, complete with a GST invoice."],
  ["How long does shipping take?", "By sea, typically 35–50 days depending on your city. By air, about 7–12 days."],
  ["Is there a minimum order quantity?", "No MOQ. Daily shipments let us consolidate your goods with our bulk cargo and pass on the savings."],
  ["What about customs duties and surprise costs?", "We guarantee the duty amount in advance and give all-inclusive, duty-paid quotes — no hidden charges."],
  ["Can you inspect goods before they ship?", "Yes. We run a random quality and quantity check at our China warehouse and share the results with photos."],
  ["Can you source a product I found online?", "Yes. Send a proforma invoice or product link and we'll quote a full landed cost to your door."],
];

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[#EFE9F5]">
      <button
        className="flex w-full items-center justify-between py-4 text-left"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="font-semibold">{q}</span>
        <span className="ml-4 text-xl font-bold text-brand-magenta">{open ? "–" : "+"}</span>
      </button>
      {open && <p className="pb-4 pr-8 text-sm leading-relaxed text-[#55506B]">{a}</p>}
    </div>
  );
}

export default function Process() {
  return (
    <div>
      <PageHeader
        eyebrow="How it works"
        title="Five steps to your door"
        subtitle="A simple, transparent process — you stay in control while we handle the heavy lifting on both sides."
      />

      <section className="mx-auto max-w-6xl px-5 py-16">
        <ol className="grid gap-8 md:grid-cols-5">
          {steps.map(([t, d], i) => (
            <li key={t}>
              <div className="text-3xl font-extrabold text-brand-magenta">{String(i + 1).padStart(2, "0")}</div>
              <h3 className="mt-2 font-bold">{t}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#55506B]">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-brand-tint">
        <div className="mx-auto max-w-3xl px-5 py-16">
          <h2 className="text-2xl font-extrabold tracking-tight">Frequently asked questions</h2>
          <div className="mt-6 rounded-2xl bg-white px-6">
            {faqs.map(([q, a]) => (
              <FaqItem key={q} q={q} a={a} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <p className="text-[#55506B]">Still have a question?</p>
            <Link to="/contact" className="mt-3 inline-block rounded-full bg-brand-violet px-6 py-3 font-semibold text-white transition hover:opacity-90">
              Ask us directly
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
