import React from "react";
import Footer from "../../Footer/Footer";
import styles from "./Designs.module.css";

import holderDie from "../../../../assets/holder-die-cnilfqkv.jpg";
import bladeDieOne from "../../../../assets/blade_die_1-d2d4t_kr.png";
import bladeDieTwo from "../../../../assets/blade_die_2-cqddv3zc.png";
import manifoldOne from "../../../../assets/manifold_1-dbvjtv3q.png";
import manifoldTwo from "../../../../assets/manifold_2-6xsut_s8.png";
import manifoldThree from "../../../../assets/manifold_3-bjpmajlb.png";
import machiningFixture from "../../../../assets/machining_fixture-davugwkj.png";
import cadOne from "../../../../assets/floor_1-d9nde7se.png";
import cadTwo from "../../../../assets/floor_2-ds1duojd.png";

export default function Designs() {
  const designs = [
    { name: "Holder Die", image: holderDie },
    { name: "Blade Die - View 1", image: bladeDieOne },
    { name: "Blade Die - View 2", image: bladeDieTwo },
    { name: "Manifold - View 1", image: manifoldOne },
    { name: "Manifold - View 2", image: manifoldTwo },
    { name: "Manifold - View 3", image: manifoldThree },
    { name: "Machining Fixture", image: machiningFixture },
    { name: "CAD/CAM Design 1", image: cadOne },
    { name: "CAD/CAM Design 2", image: cadTwo },
  ];

  return (
    <div className={styles.background}>
      <section className={styles.pageHero}>
        <div className={styles.heroContent}>
          <span>Design & engineering</span>
          <h1>CAD / CAM Designs</h1>
          <p>
            Precision 3D modelling, tooling design, machining fixtures and
            production-ready methoding.
          </p>
        </div>
      </section>

      <section className={styles.designsSection}>
        <div className={styles.sectionHeading}>
          <span>Our design portfolio</span>
          <h2>Engineered for accuracy and performance</h2>
        </div>
        <div className={styles.designGrid}>
          {designs.map((design) => (
            <article className={styles.designCard} key={design.name}>
              <img
                src={design.image}
                alt={design.name}
                className={styles.designImage}
              />
              <h3 className={styles.designName}>{design.name}</h3>
            </article>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
