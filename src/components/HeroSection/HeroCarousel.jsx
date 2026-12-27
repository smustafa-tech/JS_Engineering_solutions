import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./HeroCarousel.module.css";

const slides = [
  {
    id: 1,
    title: "Alloy Wheel GDC",
    image1: "/alloy_wheel_4W_GDC_2.png",
  },
  {
    id: 2,
    title: "Castings",
    image1: "/castings_1.png",
  },
  {
    id: 3,
    title: "Castings WT 11kg",
    image1: "/castings_wt_11_kg_1.png",
  },
  {
    id: 4,
    title: "Head Lamp LPDC",
    image1: "/head_lamp_lpdc_1.png",
  },
  {
    id: 5,
    title: "Hook Dies",
    image1: "/hook_dies_1.png",
  },
];

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className={styles.carouselWrapper}>
      <div className={styles.heroCopy}>
        <span className={styles.eyebrow}>JS Engineering Solutions · Pune</span>
        <p className={styles.slideLabel}>{slides[currentSlide].title}</p>
        <h1>Tooling precision for production confidence.</h1>
        <p className={styles.description}>GDC &amp; LPDC dies, patterns, castings and machining support—from project planning through trials and production approval.</p>
        <div className={styles.actions}>
          <Link to="/enquiry" className={styles.primaryAction}>Request a quotation</Link>
          <Link to="/dies-gallery" className={styles.secondaryAction}>Explore products</Link>
        </div>
        <div className={styles.dotsWrapper} aria-label="Featured project slides">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`Show ${slide.title}`}
              aria-pressed={index === currentSlide}
              onClick={() => setCurrentSlide(index)}
              className={`${styles.dot} ${index === currentSlide ? styles.dotActive : ""}`}
            />
          ))}
        </div>
      </div>
      <div className={styles.slidesWrapper} aria-live="polite">
        {slides.map((slide, index) => (
          <img
            key={slide.id}
            src={slide.image1}
            alt={slide.title}
            className={`${styles.image} ${index === currentSlide ? styles.imageActive : ""}`}
            loading={index === 0 ? "eager" : "lazy"}
            aria-hidden={index !== currentSlide}
          />
        ))}
      </div>
      <button
        type="button"
        aria-label="Previous featured project"
        onClick={prevSlide}
        className={`${styles.arrow} ${styles.leftArrow}`}
      >
        <ChevronLeft size={26} />
      </button>

      <button
        type="button"
        aria-label="Next featured project"
        onClick={nextSlide}
        className={`${styles.arrow} ${styles.rightArrow}`}
      >
        <ChevronRight size={26} />
      </button>
    </div>
  );
}
