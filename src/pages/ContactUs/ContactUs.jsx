import React, { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import Footer from "../../components/Footer/Footer";
import styles from "./ContactUs.module.css";

export default function ContactUs() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = `Website enquiry from ${formData.get("name")}`;
    const body = [
      `Name: ${formData.get("name")}`,
      `Phone: ${formData.get("phone")}`,
      `Email: ${formData.get("email")}`,
      `Service: ${formData.get("service") || "Not specified"}`,
      "",
      "Message:",
      formData.get("message"),
    ].join("\n");
    window.location.href = `mailto:info@jsenggsolutions.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  };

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
          <h1 className={styles.title}>Let&apos;s discuss your tooling requirements</h1>
          <p className={styles.subtitle}>Share your project details and our team will contact you.</p>
        </div>

        <div className={styles.contactGrid}>
          <aside className={styles.infoCard}>
            <h2>Contact Information</h2>
            <p>We are ready to help with dies, moulds, patterns, castings, and engineering support.</p>

            <div className={styles.infoList}>
              <a href="tel:+919960610379" className={styles.infoItem}>
                <span className={styles.iconBox}><Phone size={20} /></span>
                <span><small>Phone</small><strong>+91 9960610379</strong></span>
              </a>
              <a href="mailto:info@jsenggsolutions.com" className={styles.infoItem}>
                <span className={styles.iconBox}><Mail size={20} /></span>
                <span><small>Email</small><strong>info@jsenggsolutions.com</strong></span>
              </a>
              <div className={styles.infoItem}>
                <span className={styles.iconBox}><MapPin size={20} /></span>
                <span><small>Address</small><strong>Plot no-57/1/16/32, Block F2-MIDC, Pimpri, Pune-411018</strong></span>
              </div>
            </div>
          </aside>

          <form className={styles.formCard} onSubmit={handleSubmit}>
            <div className={styles.formRow}>
              <label>Full Name<input name="name" type="text" placeholder="Your name" required /></label>
              <label>Phone Number<input name="phone" type="tel" placeholder="+91 00000 00000" required /></label>
            </div>
            <label>Email Address<input name="email" type="email" placeholder="you@example.com" required /></label>
            <label>Service Required
              <select name="service" defaultValue="">
                <option value="" disabled>Select a service</option>
                <option>GDC Dies</option>
                <option>LPDC Dies</option>
                <option>Patterns</option>
                <option>Castings</option>
                <option>CAD/CAM Design</option>
              </select>
            </label>
            <label>Message<textarea name="message" rows="5" placeholder="Tell us about your requirement" required /></label>
            <button type="submit" className={styles.submitButton}><Send size={18} /> Send Message</button>
            {submitted && <p className={styles.successMessage}>Your email app should open with the enquiry ready to send. Please send it from your email app.</p>}
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}
