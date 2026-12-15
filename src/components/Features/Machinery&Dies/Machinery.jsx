import React from "react";
import Footer from "../../Footer/Footer";
import MachineTable from "../MachineTable/MachineTable";
import styles from "./Machinery.module.css";

import vmcImage from "../../../../assets/v-1588-1000x1000-pwitmwxj.webp";
import millingImage from "../../../../assets/horizontal milling machine-ayf7le4b.jpg";
import latheImage from "../../../../assets/lathe machine-chdbuszo.jpg";
import pacmillImage from "../../../../assets/pacmillingmachine-cjhxfzjm.jpg";
import edmImage from "../../../../assets/edm(sparkonix)-dhkpmdms.jpg";

export default function Machinery() {
  const machines = [
    { name: "VMC Machine", image: vmcImage },
    { name: "Horizontal Milling Machine", image: millingImage },
    { name: "Lathe Machine", image: latheImage },
    { name: "M1TR / Pacmill Machine", image: pacmillImage },
    { name: "EDM Machine", image: edmImage },
  ];

  return (
    <div className={styles.background}>
      <section className={styles.pageHero}>
        <div className={styles.heroContent}>
          <span>Advanced manufacturing facilities</span>
          <h1>Machinery & Equipment</h1>
          <p>
            Modern CNC, EDM, milling, turning and inspection capabilities
            supporting accurate tooling and production.
          </p>
        </div>
      </section>

      <section className={styles.gallerySection}>
        <div className={styles.sectionHeading}>
          <span>Our equipment</span>
          <h2>Precision manufacturing technology</h2>
        </div>
        <div className={styles.galleryGrid}>
          {machines.map((machine) => (
            <article className={styles.machineCard} key={machine.name}>
              <img
                src={machine.image}
                alt={machine.name}
                className={styles.machineImage}
              />
              <h3 className={styles.machineName}>{machine.name}</h3>
            </article>
          ))}
        </div>
      </section>

      <MachineTable />
      <Footer />
    </div>
  );
}
