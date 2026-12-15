import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Images, X } from "lucide-react";
import Footer from "../../components/Footer/Footer";
import styles from "./Gallery.module.css";

const assetImages = import.meta.glob("../../../assets/*.{jpg,jpeg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
});

const facilityImages = import.meta.glob("../../../general_assets/*.{jpg,jpeg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
});

const categoryFor = (fileName, source) => {
  const name = fileName.toLowerCase();
  if (name.includes("wheel")) return "Wheels";
  if (/die|mould|mold|manifold|holder|blade|fixture/.test(name)) return "Dies & Tooling";
  if (/casting|housing|head|tank|crank|ring|frame|swing|base|radiator|conductor|tube|sample|intake|turbo|bearing|connection/.test(name)) return "Castings & Components";
  if (/machine|milling|lathe|edm|floor|vibrant|cylinder/.test(name) || source === "facility") return "Machinery";
  return "Engineering Gallery";
};

const cleanFileName = (path) => path.split("/").pop().replace(/\.[^.]+$/, "");

const readableName = (slug) => slug
  .replace(/[-_]+/g, " ")
  .replace(/\b\w/g, (letter) => letter.toUpperCase())
  .replace(/\s+/g, " ")
  .trim();

const makeGalleryItems = () => {
  const entries = [
    ...Object.entries(assetImages).map(([path, image]) => ({ path, image, source: "asset" })),
    ...Object.entries(facilityImages).map(([path, image]) => ({ path, image, source: "facility" })),
  ];
  const groups = new Map();

  entries.forEach(({ path, image, source }) => {
    const fileName = cleanFileName(path);
    const isNumberedFacility = source === "facility" && /^\d+$/.test(fileName);
    const normalized = fileName
      .replace(/-[a-z0-9_-]{6,}$/i, "")
      .replace(/[_ -](?:view|3d|type)?[_ -]?\d+$/i, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const groupKey = isNumberedFacility ? `facility-${fileName}` : `${source}-${normalized}`;
    const category = categoryFor(fileName, source);

    if (!groups.has(groupKey)) {
      groups.set(groupKey, {
        id: groupKey,
        title: isNumberedFacility ? `Manufacturing Facility ${fileName}` : readableName(normalized),
        category,
        images: [],
      });
    }
    groups.get(groupKey).images.push({ image, label: readableName(fileName) });
  });

  return [...groups.values()]
    .map((item) => ({ ...item, images: item.images.sort((a, b) => a.label.localeCompare(b.label, undefined, { numeric: true })) }))
    .sort((a, b) => a.category.localeCompare(b.category) || a.title.localeCompare(b.title));
};

function GalleryCard({ item, onOpen }) {
  const [imageIndex, setImageIndex] = useState(0);
  const imageCount = item.images.length;
  const rotationTimer = useRef(null);

  const startPreview = () => {
    if (imageCount < 2 || rotationTimer.current !== null) return;
    rotationTimer.current = window.setInterval(() => {
      setImageIndex((index) => (index + 1) % imageCount);
    }, 1100);
  };

  const stopPreview = () => {
    if (rotationTimer.current !== null) {
      window.clearInterval(rotationTimer.current);
      rotationTimer.current = null;
    }
    setImageIndex(0);
  };

  return (
    <button
      type="button"
      className={styles.card}
      onClick={() => onOpen(item)}
      onMouseEnter={startPreview}
      onMouseLeave={stopPreview}
      onFocus={startPreview}
      onBlur={stopPreview}
      aria-label={`View ${item.title}${imageCount > 1 ? `, ${imageCount} views` : ""}`}
    >
      <span className={styles.cardImageWrap}>
        <img src={item.images[imageIndex].image} alt={item.title} className={styles.cardImage} loading="lazy" />
        {imageCount > 1 && <span className={styles.viewCount}>{imageCount} views</span>}
        <span className={styles.openHint}><Images size={17} /> View gallery</span>
      </span>
      <span className={styles.cardInfo}>
        <span className={styles.cardCategory}>{item.category}</span>
        <span className={styles.cardTitle}>{item.title}</span>
      </span>
    </button>
  );
}

export default function Gallery() {
  const items = useMemo(makeGalleryItems, []);
  const categories = ["All", ...new Set(items.map((item) => item.category))];
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState(null);
  const [activeImage, setActiveImage] = useState(0);

  const visibleItems = activeCategory === "All"
    ? items
    : items.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!selectedItem) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedItem(null);
      if (event.key === "ArrowRight") setActiveImage((index) => (index + 1) % selectedItem.images.length);
      if (event.key === "ArrowLeft") setActiveImage((index) => (index - 1 + selectedItem.images.length) % selectedItem.images.length);
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedItem]);

  const openItem = (item) => {
    setSelectedItem(item);
    setActiveImage(0);
  };

  const changeImage = (direction) => {
    setActiveImage((index) => (index + direction + selectedItem.images.length) % selectedItem.images.length);
  };

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>Explore our work</span>
          <h1>Engineering Gallery</h1>
          <p>Dies, castings, wheels, machinery and design views from our engineering portfolio.</p>
          <div className={styles.heroStats}>
            <span><strong>{items.length}</strong> projects</span>
            <span><strong>{categories.length - 1}</strong> collections</span>
            <span><strong>{items.reduce((sum, item) => sum + item.images.length, 0)}</strong> images</span>
          </div>
        </div>
      </header>

      <main className={styles.galleryMain}>
        <div className={styles.galleryToolbar}>
          <div>
            <span className={styles.eyebrow}>Browse by category</span>
            <h2>Our portfolio</h2>
          </div>
          <p>Select any project to see its available views.</p>
        </div>

        <div className={styles.filters} role="group" aria-label="Filter gallery by category">
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              className={`${styles.filterButton} ${activeCategory === category ? styles.filterActive : ""}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {visibleItems.length ? (
          <div className={styles.grid}>
            {visibleItems.map((item) => <GalleryCard item={item} onOpen={openItem} key={item.id} />)}
          </div>
        ) : (
          <p className={styles.emptyState}>No images found in this collection yet.</p>
        )}
      </main>

      {selectedItem && (
        <div className={styles.modalBackdrop} onMouseDown={(event) => event.target === event.currentTarget && setSelectedItem(null)}>
          <section className={styles.modal} role="dialog" aria-modal="true" aria-labelledby="gallery-modal-title">
            <header className={styles.modalHeader}>
              <div>
                <span className={styles.cardCategory}>{selectedItem.category}</span>
                <h2 id="gallery-modal-title">{selectedItem.title}</h2>
                <p>{selectedItem.images.length} image{selectedItem.images.length === 1 ? "" : "s"} / views</p>
              </div>
              <button type="button" className={styles.closeButton} onClick={() => setSelectedItem(null)} aria-label="Close gallery"><X /></button>
            </header>
            <div className={styles.viewer}>
              <img src={selectedItem.images[activeImage].image} alt={`${selectedItem.title} — ${selectedItem.images[activeImage].label}`} />
              {selectedItem.images.length > 1 && (
                <>
                  <button type="button" className={`${styles.viewerArrow} ${styles.previous}`} onClick={() => changeImage(-1)} aria-label="Previous image"><ArrowLeft /></button>
                  <button type="button" className={`${styles.viewerArrow} ${styles.next}`} onClick={() => changeImage(1)} aria-label="Next image"><ArrowRight /></button>
                </>
              )}
            </div>
            {selectedItem.images.length > 1 && (
              <div className={styles.thumbnails}>
                {selectedItem.images.map((image, index) => (
                  <button type="button" key={`${image.image}-${index}`} onClick={() => setActiveImage(index)} className={`${styles.thumbnail} ${activeImage === index ? styles.thumbnailActive : ""}`} aria-label={`Show view ${index + 1}`}>
                    <img src={image.image} alt="" />
                  </button>
                ))}
              </div>
            )}
            <p className={styles.modalDescription}>
              {selectedItem.category === "Machinery"
                ? "Facility and machine photos from our manufacturing setup."
                : `Project images and available views for this ${selectedItem.category.toLowerCase()} item.`}
            </p>
          </section>
        </div>
      )}
      <Footer />
    </div>
  );
}
