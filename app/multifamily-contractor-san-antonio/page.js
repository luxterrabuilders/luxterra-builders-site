// app/multifamily-contractor-san-antonio/page.js
import "./multifamily.css";
import Image from "next/image";
import Breadcrumbs from "../components/Breadcrumbs";
import JsonLd from "../components/JsonLd";
import { faqPageSchema, serviceSchema } from "../lib/schema";

const FAQS = [
  {
    "q": "Do you build duplexes and small multifamily projects?",
    "a": "Yes. Luxterra can help with duplexes, small multifamily projects, ADUs, additions, and investment-focused residential construction."
  },
  {
    "q": "Can you help before I buy a lot or property?",
    "a": "Yes. Getting builder input early can help you understand rough construction costs, site challenges, utility needs, and whether the project is realistic."
  },
  {
    "q": "Do you work with investors?",
    "a": "Yes. We work with property owners and investors who care about budget clarity, schedule, durability, and long-term property performance."
  },
  {
    "q": "Can ADUs be part of a multifamily strategy?",
    "a": "In many cases, yes. ADUs and secondary units can add flexibility, family space, rental potential, or long-term value depending on the property and local rules."
  }
];


export const metadata = {
  alternates: { canonical: "/multifamily-contractor-san-antonio" },
  title: "Duplex & Multifamily Builder San Antonio",
  description:
    "Planning duplexes or small multifamily in San Antonio? Discuss your lot, unit count, construction budget and plans with Luxterra Builders.",
};

export default function MultifamilyContractorSanAntonioPage() {
  return (
    <main className="multifamily-page">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Services", href: "/services" }, { name: "Multifamily Contractor", href: "/multifamily-contractor-san-antonio" }]} />

      {/* HERO */}
      <section className="multifamily-hero">
        <div className="multifamily-hero-copy">
          <p className="multifamily-kicker">San Antonio Multifamily Contractor</p>

          <h1>Duplex &amp; Small Multifamily Construction in San Antonio</h1>

          <p>
            Luxterra Builders helps investors, developers, and property owners
            plan and build duplexes, small multifamily projects, ADUs, additions,
            and income-focused residential construction across San Antonio and
            surrounding areas.
          </p>

          <div className="multifamily-actions">
            <a
              href="/quote?service=multifamily"
              className="multifamily-btn multifamily-btn-primary"
            >
              Review My Multifamily Project
            </a>
            <a
              href="tel:+12542902482"
              className="multifamily-btn multifamily-btn-secondary"
            >
              Call (254) 290-2482
            </a>
          </div>
        </div>

        <div className="multifamily-hero-image">
          <Image
            src="/multifamily-services-01.png"
            alt="Multifamily construction project in San Antonio by Luxterra Builders"
            width={1600}
            height={1066}
            sizes="(max-width: 900px) 100vw, 50vw"
            priority
          />
        </div>
      </section>

      {/* INTRO */}
      <section className="multifamily-section multifamily-two-column">
        <div>
          <p className="multifamily-section-label">Why Luxterra</p>
          <h2>Investment property construction needs clear numbers and clean execution.</h2>
        </div>

        <div className="multifamily-copy">
          <p>
            Multifamily construction is different from a one-off residential
            remodel. The layout, durability, cost control, timeline, utility
            planning, parking, and long-term maintenance all affect the return
            on the project.
          </p>
          <p>
            Luxterra Builders approaches multifamily projects like long-term
            assets. We help clarify the scope, budget, schedule, construction
            details, and trade coordination before the project gets expensive.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="multifamily-section">
        <div className="multifamily-section-header">
          <p className="multifamily-section-label">What we build</p>
          <h2>Small multifamily and investment-focused residential projects.</h2>
          <p>
            We help property owners and investors build practical, durable spaces
            designed for rental performance, resale value, and long-term use.
          </p>
        </div>

        <div className="multifamily-card-grid">
          <article className="multifamily-card">
            <h3>Duplexes & Small Multifamily</h3>
            <p>
              New duplexes, triplex-style layouts, small multifamily buildings,
              and income-focused residential construction.
            </p>
          </article>

          <article className="multifamily-card">
            <h3>ADUs & Secondary Units</h3>
            <p>
              Backyard guest houses, mother-in-law suites, rental units, and
              secondary living spaces that add property flexibility.
            </p>
          </article>

          <article className="multifamily-card">
            <h3>Additions & Conversions</h3>
            <p>
              Add square footage, convert underused space, or rework layouts to
              improve usability and long-term value.
            </p>
          </article>

          <article className="multifamily-card">
            <h3>Investor Build Planning</h3>
            <p>
              Early construction input for investors evaluating land, rental
              strategy, budgets, schedules, and build feasibility.
            </p>
          </article>
        </div>
      </section>

      {/* PROCESS */}
      <section className="multifamily-section multifamily-process-section">
        <div className="multifamily-section-header">
          <p className="multifamily-section-label">Our process</p>
          <h2>A practical process for investment-focused projects.</h2>
        </div>

        <div className="multifamily-process-grid">
          <div className="multifamily-process-step">
            <span>01</span>
            <h3>Project Review</h3>
            <p>
              We review your property, goals, budget range, rental strategy,
              schedule, and what type of multifamily project makes sense.
            </p>
          </div>

          <div className="multifamily-process-step">
            <span>02</span>
            <h3>Scope & Budget</h3>
            <p>
              We help clarify layout, structure, utilities, finishes, code needs,
              site requirements, and realistic construction pricing.
            </p>
          </div>

          <div className="multifamily-process-step">
            <span>03</span>
            <h3>Construction</h3>
            <p>
              Luxterra coordinates trades, scheduling, inspections, jobsite
              activity, communication, and quality control.
            </p>
          </div>

          <div className="multifamily-process-step">
            <span>04</span>
            <h3>Turnover</h3>
            <p>
              We complete punch list items, clean up the site, and help deliver a
              finished property ready for use, lease-up, or resale.
            </p>
          </div>
        </div>
      </section>

      {/* PROJECT PROOF */}
      <section className="multifamily-section multifamily-featured-project">
        <div className="multifamily-featured-copy">
          <p className="multifamily-section-label">Project proof</p>
          <h2>Kings Modern Residence: Custom home + ADU</h2>
          <p>
            A 1,358 sq ft custom home and a fully independent 433 sq ft ADU on
            one San Antonio lot, finished in 2024. The ADU is one bedroom and
            one full bathroom with its own kitchen and its own entrance. Both
            units operate as short-term rentals today.
          </p>
          <p className="multifamily-proof-note">
            To be clear about what this is: a single-family home with a detached
            ADU, not a duplex or a fourplex. We include it because the build
            question is the same one &mdash; two independent dwellings on one
            lot, two kitchens, two services, one set of approvals.
          </p>
          <a
            href="/projects/kings-modern-residence"
            className="multifamily-text-link"
          >
            View Kings Modern Residence →
          </a>
        </div>

        <div className="multifamily-featured-images">
          <Image
            src="/kings-32.jpg"
            alt="Interior of a 433 square foot ADU in San Antonio, sleeping area opening onto its own kitchen"
            width={1600}
            height={1066}
            sizes="(max-width: 900px) 100vw, 50vw"
          />
          <Image
            src="/kings-29.jpg"
            alt="ADU kitchen with white cabinetry, stainless range and a navy accent wall, San Antonio"
            width={1600}
            height={1066}
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        </div>
      </section>

      <section className="multifamily-section multifamily-intake">
        <div className="multifamily-section-header">
          <p className="multifamily-section-label">Before we price your project</p>
          <h2>What we need to give you a real number.</h2>
          <p>
            We can start a conversation with none of this. We can only price a
            project with most of it. If you have some and not the rest, send
            what you have &mdash; the gaps are usually the first thing worth
            talking about.
          </p>
        </div>

        <ul className="multifamily-intake-list">
          <li><strong>Property address or target area.</strong> Jurisdiction decides the review path, and that drives the schedule more than the building does.</li>
          <li><strong>Proposed unit count and approximate size.</strong> Even a rough number of units and square feet per unit.</li>
          <li><strong>Lot ownership.</strong> Owned, under contract, or still looking.</li>
          <li><strong>Available plans.</strong> A full set, a sketch, a floor plan off the internet, or nothing yet.</li>
          <li><strong>Construction budget.</strong> A range is fine. It tells us quickly whether the project you are describing and the number you have in mind line up.</li>
          <li><strong>Financing stage and desired start.</strong> Cash, approved construction loan, in application, or not started.</li>
        </ul>

        <p className="multifamily-intake-note">
          What we cannot tell you up front: whether your lot will be approved for
          the unit count you want, what the project will return, or a guaranteed
          price before anyone has seen the site. Zoning and platting are decided
          by the city, not by us, and any builder who promises you otherwise on a
          first call is guessing.
        </p>
      </section>

      {/* FAQ */}
      <section className="multifamily-section">
        <div className="multifamily-section-header">
          <p className="multifamily-section-label">FAQ</p>
          <h2>Common multifamily construction questions.</h2>
        </div>

        <div className="multifamily-faq-list">
          {FAQS.map((faq) => (
            <article key={faq.q}>
              <h3>{faq.q}</h3>
              <p>{faq.a}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="multifamily-final-cta">
        <div>
          <h2>Planning a multifamily or investment property project?</h2>
          <p>
            Tell us about the property, your rental or resale goals, budget
            range, and timeline. We’ll help you understand what is realistic and
            what needs to happen next.
          </p>
        </div>

        <div className="multifamily-actions">
          <a
            href="/quote?service=multifamily"
            className="multifamily-btn multifamily-btn-primary"
          >
            Review My Multifamily Project
          </a>
          <a
            href="tel:+12542902482"
            className="multifamily-btn multifamily-btn-secondary"
          >
            Call (254) 290-2482
          </a>
        </div>
      </section>

      <JsonLd data={faqPageSchema(FAQS)} />
      <JsonLd
        data={serviceSchema({
          name: "Duplex and Small Multifamily Construction",
          description: "Luxterra Builders helps investors and property owners build duplexes, small multifamily projects, ADUs, additions, and investment-focused residential projects in San Antonio.",
          path: "/multifamily-contractor-san-antonio",
        })}
      />
    </main>
  );
}
