// app/projects/industrial-lab/page.js
import "../project.css";
import Image from "next/image";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata = {
  alternates: { canonical: "/projects/industrial-lab" },
  title: "Advanced Industrial Lab Build-Out",
  description:
    "High-performance industrial lab and flex space build-out with durable finishes, organized circulation, and equipment-ready infrastructure.",
};

const PHOTOS = [
  { src: "/industrial-01.jpg", alt: "Industrial lab and flex building at dusk, San Antonio, with a two-storey glazed office corner", w: 2000, h: 1332, group: "The building" },
  { src: "/industrial-06.jpg", alt: "Corner entry of the industrial building at dusk, offices lit above the warehouse", w: 2000, h: 1333, group: "The building" },
  { src: "/christian-hernandez-dietrich-lab.jpg", alt: "Christian Hernandez outside the completed industrial and lab build-out at dusk, San Antonio", w: 2000, h: 1333, group: "The building" },
  { src: "/industrial-02.jpg", alt: "Cleanroom corridor with glazed partitions and sealed flooring", w: 2000, h: 1333, group: "Lab and cleanroom" },
  { src: "/industrial-13.jpg", alt: "White corridor serving the cleanroom suites, with sealed floor and fire protection", w: 2000, h: 1333, group: "Lab and cleanroom" },
  { src: "/industrial-03.jpg", alt: "Lab workstations under linear lighting with built-in benching", w: 2000, h: 1333, group: "Lab and cleanroom" },
  { src: "/industrial-07.jpg", alt: "Analytical lab with bench runs and overhead extraction arms", w: 2000, h: 1333, group: "Lab and cleanroom" },
  { src: "/industrial-08.jpg", alt: "Instrument lab with a gas cylinder rack and bench-mounted equipment", w: 2000, h: 1333, group: "Lab and cleanroom" },
  { src: "/industrial-09.jpg", alt: "Fume hoods alongside an emergency eyewash and safety shower station", w: 2000, h: 1333, group: "Lab and cleanroom" },
  { src: "/industrial-04.jpg", alt: "Run of fume hoods with chemical storage cabinetry", w: 2000, h: 1331, group: "Lab and cleanroom" },
  { src: "/industrial-10.jpg", alt: "Fume hood bay with laboratory cabinetry and bench storage", w: 2000, h: 1333, group: "Lab and cleanroom" },
  { src: "/industrial-14.jpg", alt: "Lab space with process equipment and an overhead extraction arm", w: 2000, h: 1333, group: "Lab and cleanroom" },
  { src: "/industrial-11.jpg", alt: "Clean production room with stainless process and packaging equipment", w: 2000, h: 1333, group: "Production and structure" },
  { src: "/industrial-05.jpg", alt: "Production line with conveyor and bagging equipment in the warehouse", w: 2000, h: 1332, group: "Production and structure" },
  { src: "/industrial-12.jpg", alt: "Structural steel mezzanine and stair inside the warehouse volume", w: 2000, h: 1333, group: "Production and structure" },
];

const GROUPS = ["The building", "Lab and cleanroom", "Production and structure"];

export default function IndustrialLabPage() {
  return (
    <main className="project-detail-page">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Projects", href: "/projects" }, { name: "Advanced Industrial Lab", href: "/projects/industrial-lab" }]} />

      <div className="project-detail-inner">
        {/* HERO */}
        <header className="project-detail-hero">
          <p className="project-detail-label">Industrial</p>
          <h1 className="project-detail-title">Advanced Industrial Lab</h1>
          <p className="project-detail-location">San Antonio, TX</p>

          <p className="project-detail-intro">
            High-performance industrial lab with durable finishes, organized
            circulation, and equipment-ready infrastructure.
          </p>

          <div className="project-detail-meta">
            <div>
              <span className="project-detail-meta-label">Project type</span>
              <span className="project-detail-meta-value">
                Industrial lab &amp; flex space
              </span>
            </div>
            <div>
              <span className="project-detail-meta-label">Scope</span>
              <span className="project-detail-meta-value">
                Layout rework, finishes, utilities, inspections
              </span>
            </div>
          </div>
        </header>

        {/* STORY */}
        <section className="project-detail-story">
          <h2 className="project-detail-heading">
            Built to work hard every day.
          </h2>
          <p>
            The industrial lab was designed for a client who needed a clean,
            efficient space that could handle heavy daily use, strict safety
            standards, and future equipment upgrades.
          </p>
          <ul className="project-detail-bullets">
            <li>Reconfigured floor plan for clear circulation.</li>
            <li>Durable walls, floors, and finishes for heavy use.</li>
            <li>Integrated power, data, and mechanical runs.</li>
            <li>Code-compliant life safety and ventilation.</li>
          </ul>
        </section>

        {/* GALLERY */}
        {GROUPS.map((group) => (
          <section className="project-detail-gallery" key={group}>
            <h2 className="project-detail-heading">{group}</h2>
            <div className="project-detail-gallery-grid">
              {PHOTOS.filter((photo) => photo.group === group).map((photo) => (
                <figure key={photo.src} className="project-detail-gallery-item">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.w}
                    height={photo.h}
                    sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                  />
                </figure>
              ))}
            </div>
          </section>
        ))}

        {/* CTA */}
        <section className="project-detail-cta">
          <div className="project-detail-cta-inner">
            <h2>Planning an industrial or lab build-out?</h2>
            <p>
              Whether it&apos;s a new facility or a retrofit, we can help you
              plan a layout, schedule, and budget that meets your operational
              needs and passes inspection the first time.
            </p>
            <div className="project-detail-cta-actions">
              <a href="/quote?service=industrial" className="lp-btn lp-btn-primary">
                Discuss My Build-Out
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

