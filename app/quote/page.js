// app/quote/page.js

import LeadForm from "../components/LeadForm";
import "./quote.css";

export const metadata = {
  title: "Construction Consultation in San Antonio",
  description:
    "Discuss your construction project, location, budget and timeline with Luxterra Builders. Request a consultation in San Antonio and nearby areas.",
  alternates: { canonical: "/quote" },
  openGraph: {
    title: "Construction Consultation in San Antonio | Luxterra Builders",
    description:
      "Share your plans, budget, or a rough idea. We'll tell you what's realistic to build in San Antonio and what it takes.",
    url: "/quote",
  },
};

export default function QuotePage() {
  return (
    <main className="quote-page">
      <section className="quote-hero">
        <div className="quote-inner">
          {/* LEFT: COPY */}
          <div className="quote-copy">
            <p className="quote-kicker">REQUEST A CONSULTATION</p>
            <h1>Let&apos;s review your project, site and budget.</h1>
            <p className="quote-intro">
              Tell us where you plan to build and what you have in mind. We&apos;ll
              follow up within one business day to discuss fit and next steps.
              No plans yet? You can still get started.
            </p>

            <ul className="quote-bullets">
              <li>Custom homes, ADUs, multifamily, commercial and industrial work across San Antonio.</li>
              <li>Clear budgets, and change orders priced before the work happens.</li>
              <li>You work directly with the builder, with weekly updates.</li>
            </ul>

            <p className="quote-note">
              Share a few details and we&apos;ll follow up within one business day. The
              more you can tell us about the site and the budget, the more useful our
              first answer will be.
            </p>

            <p className="quote-note">
              Don&apos;t own a lot yet? Say so below &mdash; we help people evaluate land
              before they buy, and it&apos;s far cheaper to find the problems then.
            </p>
          </div>

          {/* RIGHT: FORM */}
          <div className="quote-form-card">
            <LeadForm variant="full" sourcePage="/quote" />
          </div>
        </div>
      </section>
    </main>
  );
}
