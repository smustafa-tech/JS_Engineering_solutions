import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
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
    .replace(/\b\w/g, (l) => l.toUpperCase())
    .replace(/\s+/g, " ")
    .trim();
};

const CATEGORIES = [
  { key: "all",      label: "All Products" },
  { key: "gdc",      label: "GDC Dies" },
  { key: "lpdc",     label: "LPDC Dies" },
  { key: "forging",  label: "Forging Dies" },
  { key: "rubber",   label: "Rubber Moulds" },
  { key: "patterns", label: "Patterns" },
  { key: "castings", label: "Castings" },
];

// Map each category key to path keywords
const CATEGORY_KEYWORDS = {
  gdc:      ["alloy_wheel", "manifold", "y_type", "cam_carrier", "dicore", "swing_arm", "housing", "floor", "blade_die", "holder"],
  lpdc:     ["lpdc", "head_lamp", "shell_in", "crank_case", "bed_plate", "bearing_frame", "mounting_ring"],
  forging:  ["hook", "connection", "casting_connect"],
  rubber:   ["rubber", "seal"],
  patterns: ["pattern", "sample_parts", "machining_fixture"],
  castings: ["cst_wt", "casting_tube", "conductor", "upper_tank", "bottom_tank", "base_box", "ct_base", "cac_tank", "radiator", "vibrant"],
};

function getCategory(path) {
  const p = path.toLowerCase();
  for (const [key, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    if (keywords.some((kw) => p.includes(kw))) return key;
  }
  return "gdc"; // default bucket
}

export default function DiesGallery() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [modal, setModal] = useState(null); // { index, items }

  const activeCategory = searchParams.get("category") || "all";

  const allItems = Object.entries(assetModules).map(([path, image]) => ({
    name: formatName(path),
    image,
    category: getCategory(path),
  }));

  const filtered =
    activeCategory === "all"
      ? allItems
      : allItems.filter((item) => item.category === activeCategory);

  // Close modal on Escape
  useEffect(() => {
    if (!modal) return;
    const onKey = (e) => {
      if (e.key === "Escape") setModal(null);
      if (e.key === "ArrowRight") setModal((m) => ({ ...m, index: (m.index + 1) % m.items.length }));
      if (e.key === "ArrowLeft")  setModal((m) => ({ ...m, index: (m.index - 1 + m.items.length) % m.items.length }));
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [modal]);

  const openModal = (index) => setModal({ index, items: filtered });
  const prev = () => setModal((m) => ({ ...m, index: (m.index - 1 + m.items.length) % m.items.length }));
  const next = () => setModal((m) => ({ ...m, index: (m.index + 1) % m.items.length }));

  const activeLabel = CATEGORIES.find((c) => c.key === activeCategory)?.label || "All Products";

  return (
    <div className={styles.background}>
      {/* Hero */}
      <section className={styles.pageHero}>
        <div className={styles.heroContent}>
          <span>Products & tooling solutions</span>
          <h1>Dies & Tooling Products</h1>
          <p>Explore precision dies, manifolds and tooling solutions engineered for reliable industrial production.</p>
        </div>
      </section>

      {/* Gallery */}
      <section className={styles.gallerySection}>
        <div className={styles.sectionHeading}>
          <span>Product gallery</span>
          <h2>Precision tooling portfolio</h2>
        </div>

        {/* Category Filter Tabs */}
        <div className={styles.filterBar}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              className={`${styles.filterBtn} ${activeCategory === cat.key ? styles.filterBtnActive : ""}`}
              onClick={() =>
                cat.key === "all"
                  ? setSearchParams({})
                  : setSearchParams({ category: cat.key })
              }
            >
              {cat.label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className={styles.emptyState}>
            <p>No products found in <strong>{activeLabel}</strong> category yet.</p>
            <button className={styles.filterBtn} onClick={() => setSearchParams({})}>View All Products</button>
          </div>
        ) : (
          <div className={styles.galleryGrid}>
            {filtered.map((item, index) => (
              <article
                className={styles.dieCard}
                key={`${item.name}-${index}`}
                onClick={() => openModal(index)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && openModal(index)}
                aria-label={`View ${item.name}`}
              >
                <div className={styles.imageWrap}>
                  <img src={item.image} alt={item.name} className={styles.dieImage} />
                  <div className={styles.zoomHint}>
                    <ZoomIn size={16} /> View
                  </div>
                </div>
                <h3 className={styles.dieName}>{item.name}</h3>
              </article>
            ))}
          </div>
        )}
      </section>

      <Footer />

      {/* Modal Lightbox */}
      {modal && (
        <div
          className={styles.modalBackdrop}
          onMouseDown={(e) => e.target === e.currentTarget && setModal(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className={styles.modalBox}>
            {/* Header */}
            <div className={styles.modalHeader}>
              <div>
                <p className={styles.modalCounter}>{modal.index + 1} / {modal.items.length}</p>
                <h3 className={styles.modalTitle}>{modal.items[modal.index].name}</h3>
              </div>
              <button className={styles.modalClose} onClick={() => setModal(null)} aria-label="Close">
                <X size={20} />
              </button>
            </div>

            {/* Image */}
            <div className={styles.modalViewer}>
              <img
                src={modal.items[modal.index].image}
                alt={modal.items[modal.index].name}
              />
              <button className={`${styles.modalArrow} ${styles.modalPrev}`} onClick={prev} aria-label="Previous">
                <ChevronLeft size={22} />
              </button>
              <button className={`${styles.modalArrow} ${styles.modalNext}`} onClick={next} aria-label="Next">
                <ChevronRight size={22} />
              </button>
            </div>

            {/* Thumbnails */}
            <div className={styles.modalThumbs}>
              {modal.items.map((item, i) => (
                <button
                  key={i}
                  className={`${styles.modalThumb} ${i === modal.index ? styles.modalThumbActive : ""}`}
                  onClick={() => setModal((m) => ({ ...m, index: i }))}
                >
                  <img src={item.image} alt={item.name} />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
