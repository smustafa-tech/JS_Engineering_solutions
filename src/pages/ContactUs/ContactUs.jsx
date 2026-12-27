import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import Footer from "../../components/Footer/Footer";
import { siteConfig } from "../../config/site";
import styles from "./ContactUs.module.css";

export default function ContactUs() {
  return (
    <div className={styles.background}>
      <section className={styles.pageHero}>
        <div className={styles.heroContent}>
          <span>Start a conversation</span>
          <h1>Contact JS Engineering Solutions</h1>
          <p>Talk to our team about dies, moulds, patterns, castings or complete tooling support.</p>
        </div>
      </section>

      <main className={styles.contactSection}>
        <div className={styles.headingWrap}>
          <span className={styles.eyebrow}>Get in touch</span>
          <h2 className={styles.title}>Talk directly with our team</h2>
          <p className={styles.subtitle}>For a structured business quotation request, use the dedicated enquiry form.</p>
        </div>

        <div className={styles.contactGrid}>
          <aside className={styles.infoCard}>
            <h2>Contact Information</h2>
            <p>We are ready to help with dies, moulds, patterns, castings, and engineering support.</p>

            <div className={styles.infoList}>
              <a href={`tel:${siteConfig.phoneDial}`} className={styles.infoItem}>
                <span className={styles.iconBox}><Phone size={20} /></span>
                <span><small>Phone</small><strong>{siteConfig.phoneDisplay}</strong></span>
              </a>
              <a href={`mailto:${siteConfig.email}`} className={styles.infoItem}>
                <span className={styles.iconBox}><Mail size={20} /></span>
                <span><small>Email</small><strong>{siteConfig.email}</strong></span>
              </a>
              <div className={styles.infoItem}>
                <span className={styles.iconBox}><MapPin size={20} /></span>
                <span><small>Address</small><strong>Plot no-57/1/16/32, Block F2-MIDC, Pimpri, Pune-411018</strong></span>
              </div>
            </div>
          </aside>

          <div className={styles.formCard}>
            <h2>Request a quotation</h2>
            <p>Include your company, preferred service and project details so we can direct your request appropriately.</p>
            <Link to="/enquiry" className={styles.submitButton}>Open Enquiry Form <ArrowRight size={18} /></Link>
            {siteConfig.mapQuery ? (
              <div className={styles.mapFrameWrap}>
                <iframe className={styles.mapFrame} title="JS Engineering Solutions location" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://maps.google.com/maps?q=${encodeURIComponent(siteConfig.mapQuery)}&z=${siteConfig.mapZoom}&hl=en&output=embed`} allowFullScreen />
                <a className={styles.directionButton} href={`https://www.google.com/maps?q=${encodeURIComponent(siteConfig.mapQuery)}&z=${siteConfig.mapZoom}&hl=en`} target="_blank" rel="noopener noreferrer">Open map <MapPin size={16} /></a>
              </div>
            ) : <p className={styles.mapPending}>Map pin is pending a verified Google Maps location or confirmed address.</p>}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
