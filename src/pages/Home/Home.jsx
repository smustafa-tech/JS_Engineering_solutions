import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Award, Clock3, ShieldCheck, X } from "lucide-react";
import HeroCarousel from "../../components/HeroSection/HeroCarousel";
import Footer from "../../components/Footer/Footer";
import Sercices from "../../components/Features/Services/Services";
import styles from "./Home.module.css";

const machineImageModules = import.meta.glob("../../../general_assets/*.{jpeg,jpg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
});

export default function Home() {
  const [selectedMachine, setSelectedMachine] = useState(null);
  const hoverTimer = useRef(null);

  useEffect(() => {
    if (!selectedMachine) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setSelectedMachine(null);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [selectedMachine]);

  useEffect(() => () => {
    if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
  }, []);

  const machineImages = Object.entries(machineImageModules)
    .sort(([pathA], [pathB]) => {
      const numberA = Number(pathA.match(/(\d+)\.jpeg$/)?.[1] ?? 999);
      const numberB = Number(pathB.match(/(\d+)\.jpeg$/)?.[1] ?? 999);
      return numberA - numberB;
    })
    .map(([, image]) => image);

  const infiniteMachineImages = [...machineImages, ...machineImages];

  const items = [
    { name: "LPDC Die – Cylinder Head", image: "/head_lamp_lpdc_1.png" },
    { name: "Alloy Wheel GDC Die", image: "/alloy_wheel_GDC_1.jpg" },
    { name: "Mounting Ring Casting", image: "/mounting_ring_casting_wt_22kg_1.jpg" },
    { name: "Hook Dies", image: "/hook_dies_1.png" },
    { name: "Precision Castings", image: "/castings_1.png" },
    { name: "Heavy Castings (11 kg)", image: "/castings_wt_11_kg_1.png" },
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
                <strong>100%</strong>
                <span>End-to-end support</span>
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

        {machineImages.length > 0 && (
          <section className={styles.machineSection}>
            <div className={styles.sectionHeading}>
              <div>
                <span className={styles.eyebrow}>Our facilities</span>
                <h2>Machines & manufacturing technology</h2>
              </div>
              <Link to="/machinery" className={styles.secondaryAction}>
                View machinery <ArrowRight size={17} />
              </Link>
            </div>
            <div className={styles.machineViewport}>
              <div className={styles.machineTrack}>
                {infiniteMachineImages.map((image, index) => (
                  <button
                    type="button"
                    className={styles.machineCard}
                    key={`${image}-${index}`}
                    aria-label={`View manufacturing machine ${index + 1} full size`}
                    onMouseEnter={() => {
                      if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
                      hoverTimer.current = window.setTimeout(() => setSelectedMachine(image), 450);
                    }}
                    onMouseLeave={() => {
                      if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
                    }}
                    onClick={() => setSelectedMachine(image)}
                  >
                    <img src={image} alt={`Manufacturing machine ${index + 1}`} />
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        <Sercices />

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

      {selectedMachine && (
        <div
          className={styles.machineModalBackdrop}
          role="presentation"
          onMouseDown={(event) => event.target === event.currentTarget && setSelectedMachine(null)}
        >
          <section className={styles.machineModal} role="dialog" aria-modal="true" aria-label="Full size machine image">
            <button
              type="button"
              className={styles.machineModalClose}
              onClick={() => setSelectedMachine(null)}
              aria-label="Close full size image"
            >
              <X size={22} />
            </button>
            <img src={selectedMachine} alt="Full size manufacturing machine" />
          </section>
        </div>
      )}

      <Footer />
    </div>
  );
}
