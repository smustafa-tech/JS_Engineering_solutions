import Footer from "../../components/Footer/Footer";
import EnquiryForm from "../../components/EnquiryForm/EnquiryForm";
import styles from "./Enquiry.module.css";

export default function Enquiry() {
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <span>For new projects and tooling requirements</span>
        <h1>Enquiry</h1>
        <p>A company should never have to search for how to contact us. Send a business quotation request with the relevant project details.</p>
      </header>
      <main className={styles.main}><EnquiryForm /></main>
      <Footer />
    </div>
  );
}
