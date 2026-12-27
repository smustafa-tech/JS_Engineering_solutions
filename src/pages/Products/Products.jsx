import { useState } from "react";
import { Images } from "lucide-react";
import { products, productCategories } from "../../data/products";
import Footer from "../../components/Footer/Footer";
import styles from "./Products.module.css";

function ProductCard({ product }) {
  const [imageIndex, setImageIndex] = useState(0);

  return (
    <article className={styles.card}>
      <div className={styles.cardImage}>
        <img
          src={product.images[imageIndex].src}
          alt={`${product.name}, view ${imageIndex + 1}`}
          loading="lazy"
        />
        {product.images.length > 1 && (
          <span className={styles.viewCount}>{imageIndex + 1} / {product.images.length}</span>
        )}
      </div>

      <div className={styles.cardBody}>
        <span className={styles.cardCategory}>{product.category}</span>
        <h2>{product.name}</h2>

        {product.images.length > 1 ? (
          <div className={styles.imageSelector} aria-label={`Choose an image for ${product.name}`}>
            {product.images.map((image, index) => (
              <button
                type="button"
                key={image.src}
                className={`${styles.selectorButton} ${index === imageIndex ? styles.selectorActive : ""}`}
                onClick={() => setImageIndex(index)}
                aria-label={`Show ${product.name} image ${index + 1}`}
                aria-pressed={index === imageIndex}
              >
                <img src={image.src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        ) : (
          <span className={styles.singleImageLabel}><Images size={15} /> Single image</span>
        )}
      </div>
    </article>
  );
}

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = ["All", ...productCategories];
  const visibleProducts = activeCategory === "All"
    ? products
    : products.filter((product) => product.category === activeCategory);

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <span className={styles.kicker}>Precision-made tooling portfolio</span>
          <h1>Products &amp; Tooling</h1>
          <p>Browse grouped product images. Use the thumbnails on each card to switch views.</p>
        </div>
      </header>

      <main className={styles.content}>
        <div className={styles.filterBar} role="group" aria-label="Filter products by category">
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

        <div className={styles.grid}>
          {visibleProducts.map((product) => (
            <ProductCard product={product} key={product.id} />
          ))}
        </div>

        {visibleProducts.length === 0 && (
          <p className={styles.empty}>No products are available in this category.</p>
        )}
      </main>
      <Footer />
    </div>
  );
}
