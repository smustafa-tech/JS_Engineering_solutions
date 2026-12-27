import React from "react";
import Footer from "../../components/Footer/Footer";
import styles from "./DiesGallery.module.css";

const assetModules = import.meta.glob("../../../assets/**/*.{jpg,jpeg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
});

const formatName = (path) => {
  const fileName = path.split("/").pop().replace(/\.[^.]+$/, "");
  return fileName
    .replace(/[ -_]?[a-z0-9]{6,}$/i, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
    .replace(/\s+/g, " ")
    .trim();
};

export default function DiesGallery() {
  const dies = Object.entries(assetModules)
    .filter(([path]) => path.toLowerCase().includes("die") || path.toLowerCase().includes("manifold"))
    .map(([path, image]) => ({
      name: formatName(path),
      image,
    }));

  return (
    <div className={styles.background}>
      <section className={styles.pageHero}>
        <div className={styles.heroContent}>
          <span>Products & tooling solutions</span>
          <h1>Dies & Tooling Products</h1>
          <p>Explore precision dies, manifolds and tooling solutions engineered for reliable industrial production.</p>
        </div>
      </section>

      <section className={styles.gallerySection}>
        <div className={styles.sectionHeading}>
          <span>Product gallery</span>
          <h2>Precision tooling portfolio</h2>
        </div>
        <div className={styles.galleryGrid}>
          {dies.map((die) => (
            <article className={styles.dieCard} key={die.name}>
              <img src={die.image} alt={die.name} className={styles.dieImage} />
              <h2 className={styles.dieName}>{die.name}</h2>
            </article>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
