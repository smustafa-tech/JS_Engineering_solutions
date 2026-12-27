import { useState } from "react";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { siteConfig } from "../../config/site";
import styles from "./EnquiryForm.module.css";

const serviceOptions = ["GDC Dies", "LPDC Dies", "Patterns & Core Boxes", "Castings", "Machining & Tool-room Support", "Other Engineering Requirement"];

export default function EnquiryForm() {
  const [notice, setNotice] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = `Business quotation request — ${formData.get("company")}`;
    const body = [
      `Company: ${formData.get("company")}`,
      `Contact person: ${formData.get("contact")}`,
      `Business email: ${formData.get("email")}`,
      `Phone: ${formData.get("phone") || "Not provided"}`,
      `Service required: ${formData.get("service")}`,
      "",
      "Project details:",
      formData.get("details"),
    ].join("\n");
    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setNotice("Your email app should open with the quotation request filled in. The request is not sent until you send it from that app.");
  };

  return (
    <div className={styles.layout}>
      <aside className={styles.intro}>
        <span className={styles.kicker}>Start a project conversation</span>
        <h2>Tell us what you’re building.</h2>
        <p>Share the requirement, component or tooling scope. We’ll use the details to prepare a focused follow-up.</p>
        <div className={styles.contactLinks}>
          <a href={`mailto:${siteConfig.email}`}><Mail size={18} />{siteConfig.email}</a>
          <a href={`tel:${siteConfig.phoneDial}`}><Phone size={18} />{siteConfig.phoneDisplay}</a>
        </div>
      </aside>
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.formHeading}><span>Quotation request</span><h2>Request a Business Quotation</h2><p>Fields marked required help us route your enquiry.</p></div>
        <div className={styles.fields}>
          <label>Company Name<input name="company" autoComplete="organization" placeholder="Enter company name" required /></label>
          <label>Contact Person<input name="contact" autoComplete="name" placeholder="Your name" required /></label>
          <label>Business Email<input name="email" type="email" autoComplete="email" placeholder="name@company.com" required /></label>
          <label>Phone Number <span className={styles.optional}>Optional</span><input name="phone" type="tel" autoComplete="tel" placeholder="Country code + number" /></label>
          <label className={styles.full}>Service Required<select name="service" defaultValue="" required><option value="" disabled>Select engineering service</option>{serviceOptions.map((option) => <option key={option}>{option}</option>)}</select></label>
          <label className={styles.full}>Project Details<textarea name="details" rows="5" placeholder="Briefly describe your project requirements, component, material or expected timeline…" required /></label>
        </div>
        <button className={styles.submit} type="submit">Prepare enquiry email <ArrowRight size={17} /></button>
        {notice && <p className={styles.notice} role="status">{notice}</p>}
        <p className={styles.privacy}>This form uses your device’s email application; it does not submit data to a server.</p>
      </form>
    </div>
  );
}
