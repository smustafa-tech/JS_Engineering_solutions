import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./HeroCarousel.module.css";

const slides = [
  {
    id: 1,
    title: "Alloy Wheel GDC",
    image1: "/alloy_wheel_4W_GDC_2.png",
    image2: "/alloy_wheel_GDC_1.jpg",
  },
  {
    id: 2,
    title: "Castings",
    image1: "/castings_1.png",
    image2: "/castings_2.png",
  },
  {
    id: 3,
    title: "Castings WT 11kg",
    image1: "/castings_wt_11_kg_1.png",
    image2: "/castings_wt_11_kg_2.png",
  },
  {
    id: 4,
    title: "Head Lamp LPDC",
    image1: "/head_lamp_lpdc_1.png",
    image2: "/head_lamp_lpdc_2.png",
  },
  {
    id: 5,
    title: "Hook Dies",
    image1: "/hook_dies_1.png",
    image2: "/hook_dies_2.png",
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
      {/* Pattern Layer */}
      <div className={styles.patternLayer}></div>

      {/* Title Label */}
      <div className={styles.labelWrapper}>
        <div className={styles.label}>
          {slides[currentSlide].title.toUpperCase()}
        </div>
      </div>

      {/* Slides */}
      <div className={styles.slidesWrapper}>
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`${styles.slide} ${
              index === currentSlide ? styles.active : ""
            }`}
          >
            <img
              src={slide.image1}
              alt={slide.title}
              className={styles.image}
            />
            <img
              src={slide.image2}
              alt={slide.title}
              className={styles.image}
            />
          </div>
        ))}
      </div>

      {/* Navigation Dots */}
      <div className={styles.dotsWrapper}>
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`${styles.dot} ${
              index === currentSlide ? styles.dotActive : ""
            }`}
          />
        ))}
      </div>

      {/* Arrows */}
      <button
        onClick={prevSlide}
        className={`${styles.arrow} ${styles.leftArrow}`}
      >
        <ChevronLeft size={26} />
      </button>

      <button
        onClick={nextSlide}
        className={`${styles.arrow} ${styles.rightArrow}`}
      >
        <ChevronRight size={26} />
      </button>
    </div>
  );
}
