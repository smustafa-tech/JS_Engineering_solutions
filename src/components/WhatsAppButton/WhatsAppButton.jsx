import { MessageCircle } from "lucide-react";
import { siteConfig } from "../../config/site";
import styles from "./WhatsAppButton.module.css";

export default function WhatsAppButton() {
  const message = encodeURIComponent("Hello, I would like to discuss an engineering or tooling requirement.");
  return (
    <a className={styles.button} href={`https://wa.me/${siteConfig.whatsappNumber}?text=${message}`} target="_blank" rel="noopener noreferrer" aria-label="Chat with JS Engineering Solutions on WhatsApp">
      <MessageCircle size={23} />
      <span>WhatsApp</span>
    </a>
  );
}
