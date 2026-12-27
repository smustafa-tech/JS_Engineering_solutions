import React from "react";
import { Link } from "react-router-dom";
import {
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import logo from "/sj_logo.png";
import { siteConfig } from "../../config/site";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerGlow} />
      <div className={styles.footerContainer}>
        <div className={styles.footerGrid}>
          <div className={styles.brandColumn}>
            <h4 className={styles.footerBrand}>
              <span className={styles.brandBadge}>
                <img src={logo} alt="JS Engineering Solutions" />
              </span>
              <span>
                <b>JS</b> Engineering Solutions
              </span>
            </h4>
            <p className={styles.footerTextSmall}>
              Precision GDC & LPDC dies, moulds, patterns, castings and complete
              engineering solutions.
            </p>
          </div>

          <div className={styles.footerColumns}>
            <div>
              <h5 className={styles.footerHeading}>Quick Links</h5>
              <ul className={styles.footerList}>
                <li>
                  <Link to="/" className={styles.footerLink}>
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about-us" className={styles.footerLink}>
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/machinery" className={styles.footerLink}>
                    Machinery
                  </Link>
                </li>
                
                <li>
                  <Link to="/dies-gallery" className={styles.footerLink}>
                    Products & Tooling
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className={styles.footerLink}>
                    Our Projects
                  </Link>
                </li>
                <li>
                  <Link to="/enquiry" className={styles.footerLink}>Enquiry</Link>
                </li>
                <li>
                  <Link to="/contact-us" className={styles.footerLink}>
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h5 className={styles.footerHeading}>Contact</h5>
              <div className={styles.contactList}>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className={styles.contactItem}
                >
                  <span className={styles.contactIcon}>
                    <Mail />
                  </span>
                  <span>{siteConfig.email}</span>
                </a>
                <a
                  href={`tel:${siteConfig.phoneDial}`}
                  className={styles.contactItem}
                >
                  <span className={styles.contactIcon}>
                    <Phone />
                  </span>
                  <span>{siteConfig.phoneDisplay}</span>
                </a>
                <div className={styles.contactItem}>
                  <span className={styles.contactIcon}>
                    <MapPin />
                  </span>
                  <span>
                    Plot no-57/1/16/32, Block F2-MIDC, Pimpri, Pune-411018
                  </span>
                </div>
              </div>

              <div className={styles.socialMediaLinks}>
                {siteConfig.instagramUrl ? (
                  <a href={siteConfig.instagramUrl} className={`${styles.socialMediaLink} ${styles.instagram}`} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram /></a>
                ) : <span className={styles.contactItem} title="Add the confirmed Instagram profile URL in site configuration"><Instagram /> Instagram profile pending</span>}
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}`}
                  className={`${styles.socialMediaLink} ${styles.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                >
                  <MessageCircle />
                </a>
              </div>
            </div>

            {siteConfig.mapQuery && <div className={styles.mapSection}>
              <h5 className={styles.footerHeading}>Our Location</h5>
              <div className={styles.mapFrameWrap}>
                <iframe className={styles.mapFrame} title="JS Engineering Solutions location" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://maps.google.com/maps?q=${encodeURIComponent(siteConfig.mapQuery)}&z=${siteConfig.mapZoom}&hl=en&output=embed`} allowFullScreen />
                <a className={styles.directionButton} href={`https://www.google.com/maps?q=${encodeURIComponent(siteConfig.mapQuery)}&z=${siteConfig.mapZoom}&hl=en`} target="_blank" rel="noopener noreferrer">Get Directions <MapPin size={16} /></a>
              </div>
            </div>}
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>&copy; 2026 JS Engineering Solutions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
