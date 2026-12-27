import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Award, Clock3, ShieldCheck, DraftingCompass, Factory, Gauge, Wrench } from "lucide-react";
import HeroCarousel from "../../components/HeroSection/HeroCarousel";
import Footer from "../../components/Footer/Footer";
import styles from "./Home.module.css";

import vmcImage from "../../../assets/v-1588-1000x1000-pwitmwxj.webp";
import millingImage from "../../../assets/horizontal milling machine-ayf7le4b.jpg";
import latheImage from "../../../assets/lathe machine-chdbuszo.jpg";
import pacmillImage from "../../../assets/pacmillingmachine-cjhxfzjm.jpg";
import edmImage from "../../../assets/edm(sparkonix)-dhkpmdms.jpg";

export default function Home() {
  const items = [
    { name: "LPDC Die – Cylinder Head", image: "/head_lamp_lpdc_1.png" },
    { name: "Alloy Wheel GDC Die", image: "/alloy_wheel_GDC_1.jpg" },
    { name: "Mounting Ring Casting", image: "/mounting_ring_casting_wt_22kg_1.jpg" },
    { name: "Hook Dies", image: "/hook_dies_1.png" },
    { name: "Precision Castings", image: "/castings_1.png" },
    { name: "Heavy Castings (11 kg)", image: "/castings_wt_11_kg_1.png" },
  ];

  const services = [
    { icon: DraftingCompass, title: "Tooling Design", text: "CAD/CAM workflows and component modeling." },
    { icon: Wrench, title: "Die Manufacturing", text: "GDC, LPDC dies and pattern tooling." },
    { icon: Factory, title: "Machining Support", text: "CNC, EDM, milling and turning support." },
    { icon: Gauge, title: "Trials & Production", text: "Tool trials and production support." },
  ];

  const applications = [
    "Cylinder heads and crankcases",
    "Alloy wheels and housings",
    "Manifolds and brackets",
    "Tanks, frames and castings",
  ];

  const machines = [
    { name: "VMC Machine", image: vmcImage, number: "01" },
    { name: "Horizontal Milling", image: millingImage, number: "02" },
    { name: "Lathe Machine", image: latheImage, number: "03" },
    { name: "Pacmill / M1TR", image: pacmillImage, number: "04" },
    { name: "EDM Machine", image: edmImage, number: "05" },
  ];

  return (
    <div className={styles.background}>
      <HeroCarousel />

      <main>
        <section className={styles.profileSection}>
          <div className={styles.profileGrid}>
            <div>
              <span className={styles.eyebrow}>About JS Engineering Solutions</span>
              <h1 className={styles.mainHeading}>
                Precision tooling engineered for production excellence
              </h1>
              <p className={styles.paragraph}>
                J.S. Engineering Solutions specializes in designing and manufacturing GDC and LPDC dies,
                patterns, moulds, and precision castings. We provide complete end-to-end tooling support—from
                concept and 3D modeling to simulation, machining, trials, and production approval.
              </p>
              <p className={styles.paragraph}>
                Backed by 20+ years of hands-on expertise, advanced CAD/CAM processes, CNC machining, and
                foundry knowledge, we deliver reliable solutions for cylinder heads, crankcases, alloy wheels,
                housings, manifolds, brackets, hooks, and complex engineering components.
              </p>
              <Link to="/about-us" className={styles.primaryAction}>
                Discover our expertise <ArrowRight size={18} />
              </Link>
            </div>

            <div className={styles.statsGrid}>
              <article className={styles.statCard}>
                <strong>20+</strong>
                <span>Years of expertise</span>
              </article>
              <article className={styles.statCard}>
                <strong>3–12</strong>
                <span>Weeks lead time</span>
              </article>
              <article className={styles.statCard}>
                <strong>End-to-end</strong>
                <span>Design to production</span>
              </article>
              <article className={styles.statCard}>
                <strong>GDC & LPDC</strong>
                <span>Tooling solutions</span>
              </article>
            </div>
          </div>

          <div className={styles.trustRow}>
            <div>
              <ShieldCheck />
              <span>
                <strong>Quality focused</strong>
                <small>Precision at every stage</small>
              </span>
            </div>
            <div>
              <Award />
              <span>
                <strong>20+ years</strong>
                <small>Industry experience</small>
              </span>
            </div>
            <div>
              <Clock3 />
              <span>
                <strong>Reliable delivery</strong>
                <small>Transparent timelines</small>
              </span>
            </div>
          </div>
        </section>

        <section className={styles.machineSection}>
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.eyebrow}>Advanced manufacturing facilities</span>
              <h2>Capabilities for accurate tooling and production</h2>
            </div>
            <Link to="/machinery" className={styles.secondaryAction}>
              View machines &amp; equipment <ArrowRight size={17} />
            </Link>
          </div>

          <div className={styles.machineShowcase} aria-label="Manufacturing machines">
            {machines.map((machine) => (
              <Link to="/machinery" className={styles.machineCard} key={machine.name}>
                <img src={machine.image} alt={machine.name} loading="lazy" />
                <span className={styles.machineIndex}>{machine.number}</span>
                <span className={styles.machineName}>{machine.name}<ArrowRight size={17} /></span>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.servicesSection}>
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.eyebrow}>Services &amp; Industries</span>
              <h2>Integrated engineering support</h2>
            </div>
          </div>

          <div className={styles.servicesGrid}>
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <article className={styles.serviceCard} key={service.title}>
                  <span className={styles.serviceNumber}>{String(index + 1).padStart(2, "0")}</span>
                  <Icon size={24} />
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </article>
              );
            })}
          </div>

          <div className={styles.applicationsRow}>
            <div>
              <span className={styles.applicationsLabel}>Industries &amp; component areas</span>
              <h3>Applications across our portfolio</h3>
            </div>
            <ul>
              {applications.map((application) => <li key={application}>{application}</li>)}
            </ul>
          </div>
        </section>

        <section className={styles.productSection}>
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.eyebrow}>Our work</span>
              <h2>Featured products & tooling</h2>
            </div>
            <Link to="/dies-gallery" className={styles.secondaryAction}>
              View all products <ArrowRight size={17} />
            </Link>
          </div>
          <div className={styles.galleryWrapper}>
            {items.map((item) => (
              <Link to="/dies-gallery" className={styles.card} key={item.name}>
                <img src={item.image} alt={item.name} className={styles.image} />
                <div className={styles.cardCaption}>
                  <h3>{item.name}</h3>
                  <ArrowRight size={18} />
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.ctaSection}>
          <div>
            <span>Have a tooling challenge?</span>
            <h2>Let&apos;s build the right solution together.</h2>
          </div>
          <Link to="/contact-us" className={styles.ctaButton}>
            Contact our team <ArrowRight size={18} />
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
