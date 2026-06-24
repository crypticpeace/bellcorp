import { useState } from "react";
import PageHeader from "../components/PageHeader.jsx";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", contact: "", product: "", message: "" });

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    // Demo only: no backend wired yet. Replace with your form handler / email service.
    setSent(true);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Contact"
        title="Get a free, all-inclusive quote"
        subtitle="Tell us what you want to import. We reply within one business day with a clear landed-cost quote."
      />

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-10 md:grid-cols-2">
          {/* Details */}
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight">Talk to Bellcorp</h2>
            <p className="mt-3 leading-relaxed text-[#55506B]">
              Reach us by email or WhatsApp, or drop your details in the form and our team will
              get back to you with next steps.
            </p>
            <dl className="mt-8 space-y-4 text-sm">
              <div className="flex gap-3">
                <dt className="w-28 font-semibold text-brand-ink">Email</dt>
                <dd className="text-[#55506B]">[info@bellcorp-international.com]</dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-28 font-semibold text-brand-ink">Phone / WhatsApp</dt>
                <dd className="text-[#55506B]">[+91 00000 00000]</dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-28 font-semibold text-brand-ink">India office</dt>
                <dd className="text-[#55506B]">[Full India office address]</dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-28 font-semibold text-brand-ink">China office</dt>
                <dd className="text-[#55506B]">[Full China office address]</dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-28 font-semibold text-brand-ink">Hours</dt>
                <dd className="text-[#55506B]">[10:00 AM – 10:00 PM]</dd>
              </div>
            </dl>
          </div>

          {/* Form */}
          <div className="rounded-2xl border border-[#EFE9F5] p-6 shadow-sm">
            {sent ? (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-magenta text-2xl text-white">
                  ✓
                </div>
                <h3 className="mt-4 text-lg font-bold">Thanks — we&rsquo;ve got your details</h3>
                <p className="mt-2 text-sm text-[#55506B]">
                  This is a demo form. Wire it to your email or WhatsApp service to receive live inquiries.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-5 rounded-full border border-brand-violet px-5 py-2 text-sm font-semibold text-brand-violet"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={submit}>
                <h3 className="text-lg font-bold">Get a quote</h3>
                <div className="mt-4 space-y-3">
                  <input
                    required
                    value={form.name}
                    onChange={update("name")}
                    placeholder="Your name"
                    className="w-full rounded-lg border border-[#E5DEEF] px-3 py-2.5 text-sm outline-none focus:border-brand-violet"
                  />
                  <input
                    required
                    value={form.contact}
                    onChange={update("contact")}
                    placeholder="Email or WhatsApp number"
                    className="w-full rounded-lg border border-[#E5DEEF] px-3 py-2.5 text-sm outline-none focus:border-brand-violet"
                  />
                  <input
                    value={form.product}
                    onChange={update("product")}
                    placeholder="What do you want to import?"
                    className="w-full rounded-lg border border-[#E5DEEF] px-3 py-2.5 text-sm outline-none focus:border-brand-violet"
                  />
                  <textarea
                    value={form.message}
                    onChange={update("message")}
                    rows={4}
                    placeholder="Quantity, target price, destination city…"
                    className="w-full rounded-lg border border-[#E5DEEF] px-3 py-2.5 text-sm outline-none focus:border-brand-violet"
                  />
                </div>
                <button className="mt-4 w-full rounded-lg bg-brand-magenta py-3 font-semibold text-white transition hover:opacity-90">
                  Send inquiry
                </button>
                <p className="mt-2 text-center text-xs text-[#8A84A0]">We reply within one business day.</p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
