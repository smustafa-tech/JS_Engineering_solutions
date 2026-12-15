import React from "react";
import styles from "./ServiceCard.module.css";

export default function ServiceCard({ icon: Icon, title, description }) {
  return (
    <div className={styles.card}>
      <div className={styles.iconBox}>
        <Icon size={32} />
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
    </div>
  );
}
