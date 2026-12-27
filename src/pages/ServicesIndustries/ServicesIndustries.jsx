import { ArrowRight, Boxes, DraftingCompass, Factory, Gauge, Wrench } from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "../../components/Footer/Footer";
import styles from "./ServicesIndustries.module.css";

const services = [
  { icon: DraftingCompass, title: "Tooling design & methoding", text: "CAD/CAM workflows, component modeling and methoding support for casting tools." },
  { icon: Wrench, title: "GDC & LPDC die manufacturing", text: "Gravity and low-pressure die tooling, patterns and core boxes for production requirements." },
  { icon: Factory, title: "Machining & tool-room support", text: "CNC machining, EDM, milling and turning capabilities backed by the listed shop equipment." },
  { icon: Gauge, title: "Trials, corrections & production support", text: "Tool trials, correction loops and support through production approval." },
  { icon: Boxes, title: "Precision castings & prototypes", text: "Support for cast components and prototype requirements across the product types shown in the portfolio." },
];

const applications = [
  "Cylinder heads and crankcases",
  "Alloy wheels and cast housings",
  "Manifolds, brackets and connection components",
  "Tanks, frames and other engineered castings",
];

export default function ServicesIndustries() {
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <span>Engineering support from concept to shop floor</span>
          <h1>Services &amp; Applications</h1>
          <p>One connected team for tooling, machining, trials and casting support.</p>
        </div>
      </header>
      <main className={styles.content}>
        <section aria-labelledby="service-heading">
          <div className={styles.heading}><span>What we do</span><h2 id="service-heading">Integrated engineering services</h2></div>
          <div className={styles.serviceGrid}>
            {services.map((service, index) => (
              <article className={styles.serviceCard} key={service.title}>
                <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
                <span className={styles.icon}><service.icon size={23} /></span>
                <h3>{service.title}</h3><p>{service.text}</p>
              </article>
            ))}
          </div>
        </section>
        <section className={styles.applications} aria-labelledby="applications-heading">
          <div><span>Industries &amp; component areas</span><h2 id="applications-heading">Applications reflected in our portfolio</h2><p>These are component families visible in the company’s existing project and tooling assets—not a claim of specific customers or certifications.</p></div>
          <ul>{applications.map((application) => <li key={application}><span>↗</span>{application}</li>)}</ul>
        </section>
        <Link to="/enquiry" className={styles.cta}>Discuss a requirement <ArrowRight size={18} /></Link>
      </main>
      <Footer />
    </div>
  );
}
