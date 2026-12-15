import React from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  Zap,
  Award,
  TrendingUp,
  Users,
  ArrowRight,
} from "lucide-react";
import Footer from "../../components/Footer/Footer";
import styles from "./AboutUs.module.css";

const machineImages = import.meta.glob(
  "../../../general_assets/*.{jpeg,jpg,png,webp}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

export default function AboutUs() {
  const images = Object.values(machineImages);

  const features = [
    {
      icon: CheckCircle2,
      title: "Premium Quality",
      text: "Precision-engineered GDC and LPDC dies, moulds, patterns, and tooling built with strict quality control and long-term reliability in mind.",
    },
    {
      icon: Zap,
      title: "Complete Engineering Support",
      text: "From CAD/CAM modelling and methoding to CNC machining, trials, corrections, and production approval—all delivered under one roof.",
    },
    {
      icon: Award,
      title: "20+ Years of Expertise",
      text: "Two decades of practical knowledge across cylinder heads, crankcases, housings, manifolds, alloy wheels, brackets, and complex industrial components.",
    },
    {
      icon: TrendingUp,
      title: "Efficient & Reliable Delivery",
      text: "Organized project execution and transparent communication help us maintain dependable timelines ranging from 3 to 15 weeks.",
    },
    {
      icon: Users,
      title: "Customer-Centric Partnership",
      text: "We understand each production challenge and collaborate closely to create customized tooling that reduces rework and improves productivity.",
    },
  ];

  return (
    <div className={styles.background}>
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>
            About JS Engineering Solutions
          </span>
          <h1>
            Engineering precision.
            <br />
            Delivering confidence.
          </h1>
          <p>
            We are a specialist tooling and manufacturing partner delivering
            dependable GDC, LPDC, patterns, moulds, dies, and precision engineering
            solutions for demanding industries.
          </p>
          <Link to="/contact-us" className={styles.heroButton}>
            Discuss a project <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <main>
        <section className={styles.storySection}>
          <div className={styles.storyGrid}>
            <div className={styles.imageCollage}>
              {images.slice(0, 3).map((image, index) => (
                <img
                  key={image}
                  src={image}
                  alt={`JS Engineering machine and facility ${index + 1}`}
                  className={styles[`collageImage${index + 1}`]}
                />
              ))}
              <div className={styles.experienceBadge}>
                <strong>20+</strong>
                <span>Years of<br />experience</span>
              </div>
            </div>

            <div className={styles.storyContent}>
              <span className={styles.eyebrow}>Who we are</span>
              <h2>A trusted partner for precision tooling</h2>
              <p>
                J.S. Engineering Solutions combines hands-on manufacturing expertise
                with modern design and process capability. Our team supports
                customers from the earliest concept stage through tool design,
                machining, testing, trial approval, and production readiness.
              </p>
              <p>
                With advanced CAD/CAM workflows, CNC machinery, foundry knowledge,
                and an experienced tool-room team, we help improve accuracy,
                component performance, tooling life, and production efficiency.
              </p>
              <div className={styles.highlightList}>
                <span>✓ GDC & LPDC tooling</span>
                <span>✓ CAD/CAM design & simulation</span>
                <span>✓ Machining & prototype support</span>
                <span>✓ Trial and production assistance</span>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.statsSection}>
          <div><strong>20+</strong><span>Years of experience</span></div>
          <div><strong>GDC / LPDC</strong><span>Specialist tooling</span></div>
          <div><strong>3–15</strong><span>Week project delivery</span></div>
          <div><strong>End-to-End</strong><span>Design to production</span></div>
        </section>

        <section className={styles.featuresSection}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>Why choose us</span>
            <h2>Built for quality. Driven by reliability.</h2>
            <p>
              Every project is approached with technical depth, process discipline,
              and a commitment to customer success.
            </p>
          </div>

          <div className={styles.featuresGrid}>
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article className={styles.featureItem} key={feature.title}>
                  <div className={styles.featureIcon}>
                    <Icon size={28} />
                  </div>
                  <h3 className={styles.featureTitle}>{feature.title}</h3>
                  <p className={styles.featureText}>{feature.text}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className={styles.ctaSection}>
          <div>
            <span>Ready to manufacture with confidence?</span>
            <h2>
              Let&apos;s turn your engineering requirement into a production-ready
              solution.
            </h2>
          </div>
          <Link to="/contact-us" className={styles.ctaButton}>
            Contact us <ArrowRight size={18} />
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
