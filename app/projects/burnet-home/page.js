// app/projects/burnet-home/page.js

import Image from "next/image";
import Breadcrumbs from "../../components/Breadcrumbs";
import "../project.css"; // was missing: Next only bundles CSS a route imports, so this page rendered unstyled

export const metadata = {
  alternates: { canonical: "/projects/burnet-home" },
  title: "Burnet Rooftop Residence – Concept",
  description:
    "A design concept from Luxterra Builders: a custom home with a rooftop deck and indoor-outdoor living, shown in 3D renderings and available to build on your lot.",
};

export default function BurnetRooftopResidencePage() {
  return (
    <main className="project-detail-page">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Projects", href: "/projects" }, { name: "Burnet Rooftop Residence", href: "/projects/burnet-home" }]} />

      <div className="project-detail-inner">
        {/* HERO */}
        <section className="project-detail-hero">
          <p className="lp-section-label">Design Concept &middot; Renderings</p>
          <h1 className="lp-section-title">Burnet Rooftop Residence</h1>
          <p className="lp-section-sub">
            A custom home design with a dedicated rooftop deck and
            indoor&ndash;outdoor living, developed in 3D so every space can be
            seen before construction starts.
          </p>
          <p className="project-detail-notice">
            <strong>These images are 3D renderings, not photographs.</strong>{" "}
            This home has not been built yet &mdash; it is a design planned for 814
            Burnet Street, one block from Dignowity Park, and one we can build on
            your lot or adapt to another site. For photographs of
            completed work, see{" "}
            <a href="/projects/dignowity-hill-historic-renovation">the Dignowity Hill renovation</a> or{" "}
            <a href="/projects/kings-modern-residence">Kings Modern Residence</a>.
          </p>

          <div className="project-detail-meta">
            <div className="project-detail-meta-item">
              <span className="project-detail-meta-label">Project type</span>
              <span className="project-detail-meta-value">
                Custom home + rooftop deck
              </span>
            </div>
            <div className="project-detail-meta-item">
              <span className="project-detail-meta-label">Location</span>
              <span className="project-detail-meta-value">
                814 Burnet Street, San Antonio
              </span>
            </div>
            <div className="project-detail-meta-item">
              <span className="project-detail-meta-label">Scope</span>
              <span className="project-detail-meta-value">
                Ground-up build, structural coordination, interior finishes
              </span>
            </div>
          </div>
        </section>

        {/* STORY / COPY */}
        <section className="project-detail-copy">
          <div className="project-detail-copy-inner">
            <div className="project-detail-copy-main">
              <h2>Planned in 3D, built for real life.</h2>
              <p>
                This rooftop residence was designed for a client who wanted a
                modern home that works every day—and shows off during evenings
                and weekends. We used 3D modeling and renderings to dial in
                views, natural light, and circulation before any concrete was
                poured.
              </p>
              <p>
                The main level centers around an open kitchen, living, and
                dining area that flows to the exterior. Upstairs, a dedicated
                rooftop deck gives space for entertaining, sunsets, and long-term
                flexibility as the neighborhood grows.
              </p>
            </div>

            <div className="project-detail-copy-list">
              <h3>What the design package covers</h3>
              <ul>
                <li>
                  Full 3D design package with exterior and interior renderings.
                </li>
                <li>
                  Custom floor plan laid out for rooftop access and outdoor
                  living.
                </li>
                <li>
                  Structural coordination to support the rooftop deck and views.
                </li>
                <li>
                  Finish selections that balance modern design and durability.
                </li>
                <li>
                  Turn-key management from permitting through final inspection.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* GALLERY */}
        <section className="project-detail-gallery">
          <h2 className="project-detail-gallery-title">Project visuals</h2>
          <div className="project-detail-gallery-grid">
            {/* 01 */}
            <figure className="project-detail-gallery-item">
              <div className="project-detail-image-wrap">
                <Image
                  src="/burnet-01.jpg"
                  alt="Burnet Rooftop Residence – front elevation"
                  width={1600}
                  height={2000}
                  sizes="(max-width: 900px) 100vw, 50vw"
                />
              </div>
              <figcaption>Front elevation of the Burnet Rooftop Residence.</figcaption>
            </figure>

            {/* 02 */}
            <figure className="project-detail-gallery-item">
              <div className="project-detail-image-wrap">
                <Image
                  src="/burnet-02.jpg"
                  alt="Rear yard and outdoor space"
                  width={1600}
                  height={2000}
                  sizes="(max-width: 900px) 100vw, 50vw"
                />
              </div>
              <figcaption>
                Rear yard and outdoor space designed for everyday use.
              </figcaption>
            </figure>

            {/* 03 – rooftop */}
            <figure className="project-detail-gallery-item">
              <div className="project-detail-image-wrap">
                <Image
                  src="/burnet-03.jpg"
                  alt="Rooftop deck 3D rendering"
                  width={1600}
                  height={2000}
                  sizes="(max-width: 900px) 100vw, 50vw"
                />
              </div>
              <figcaption>
                3D view of the rooftop deck and guardrail layout.
              </figcaption>
            </figure>

            {/* 04 – living / kitchen */}
            <figure className="project-detail-gallery-item">
              <div className="project-detail-image-wrap">
                <Image
                  src="/burnet-04.jpg"
                  alt="Living and kitchen 3D view"
                  width={2000}
                  height={1600}
                  sizes="(max-width: 900px) 100vw, 50vw"
                />
              </div>
              <figcaption>
                Open-concept living and kitchen with sightlines toward the roof deck.
              </figcaption>
            </figure>

            {/* 05 – primary suite */}
            <figure className="project-detail-gallery-item">
              <div className="project-detail-image-wrap">
                <Image
                  src="/burnet-05.jpg"
                  alt="Primary suite rendering"
                  width={2000}
                  height={1600}
                  sizes="(max-width: 900px) 100vw, 50vw"
                />
              </div>
              <figcaption>
                Primary suite render showing finishes and natural light.
              </figcaption>
            </figure>

            {/* 06 – plans */}
            <figure className="project-detail-gallery-item">
              <div className="project-detail-image-wrap">
                <Image
                  src="/burnet-06.jpg"
                  alt="Floor plan / 3D diagram"
                  width={2000}
                  height={1600}
                  sizes="(max-width: 900px) 100vw, 50vw"
                />
              </div>
              <figcaption>
                3D plan view used to coordinate structure, stairs, and rooftop access.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* CTA */}
        <section className="project-detail-cta">
          <div className="project-detail-cta-inner">
            <div>
              <h2>Thinking about a custom home with a rooftop deck?</h2>
              <p>
                We can walk you through feasibility, design options, and budget,
                and build from 3D concepts to final inspection.
              </p>
            </div>
            <div className="project-detail-cta-actions">
              <a href="/quote" className="lp-btn lp-btn-primary">
                Request a Free Consultation
              </a>
              <a href="tel:+12542902482" className="lp-phone">
                Call (254) 290-2482
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

