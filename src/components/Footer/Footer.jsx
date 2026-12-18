import React from "react";
import { Link } from "react-router-dom";
import {
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  X as XIcon,
} from "lucide-react";
import logo from "/sj_logo.png";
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
                  <Link to="/cad-cam-designs" className={styles.footerLink}>
                    CAD-CAM Designs
                  </Link>
                </li>
                <li>
                  <Link to="/dies-gallery" className={styles.footerLink}>
                    Products & Tooling
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className={styles.footerLink}>
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link to="/contact-us" className={styles.footerLink}>
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h5 className={styles.footerHeading}>Contact</h5>
              <div className={styles.contactList}>
                <a
                  href="mailto:info@jsenggsolutions.com"
                  className={styles.contactItem}
                >
                  <span className={styles.contactIcon}>
                    <Mail />
                  </span>
                  <span>info@jsenggsolutions.com</span>
                </a>
                <a
                  href="tel:+919960610379"
                  className={styles.contactItem}
                >
                  <span className={styles.contactIcon}>
                    <Phone />
                  </span>
                  <span>+91 9960610379</span>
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
                <a
                  href="https://www.instagram.com/"
                  className={`${styles.socialMediaLink} ${styles.instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <Instagram />
                </a>
                <a
                  href="https://wa.me/919960610379"
                  className={`${styles.socialMediaLink} ${styles.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                >
                  <MessageCircle />
                </a>
                <a
                  href="https://x.com/"
                  className={`${styles.socialMediaLink} ${styles.xSocial}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                >
                  <XIcon />
                </a>
              </div>
            </div>

            <div className={styles.mapSection}>
              <h5 className={styles.footerHeading}>Our Location</h5>
              <div className={styles.mapFrameWrap}>
                <iframe
                  className={styles.mapFrame}
                  title="JS Engineering Solutions location"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://maps.google.com/maps?q=18.6414993%2C73.8239099&z=17&hl=en&output=embed"
                  allowFullScreen
                />
                <a
                  className={styles.directionButton}
                  href="https://www.google.com/maps?q=18.6414993,73.8239099&z=17&hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get Directions <MapPin size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>&copy; 2026 JS Engineering Solutions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
