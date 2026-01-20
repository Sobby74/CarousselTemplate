// Carousel.jsx
import { useCarousel } from "./useCarousel.js";
import "./carousel4.css";

import img1 from "./assets/Car1.jpg";
import img2 from "./assets/Car2.jpg";
import img3 from "./assets/Car3.jpg";
import img4 from "./assets/Car4.jpg";
import img5 from "./assets/Car5.jpg";

const images = [img1, img2, img3, img4, img5];

export default function Carousel4() {
  const {
    index,
    next,
    prev,
    onTouchStart,
    onTouchEnd,
    setIndex
  } = useCarousel(images.length, {
    autoplay: true,
    interval: 4500
  });

  return (
    <div
      className="carousel4"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {images.map((src, i) => (
        <img
          key={i}
          src={src}
          className={`slide ${i === index ? "active" : ""}`}
          alt=""
        />
      ))}

      <button className="nav left" onClick={prev}>‹</button>
      <button className="nav right" onClick={next}>›</button>

      <div className="dots">
        {images.map((_, i) => (
          <button
            key={i}
            className={i === index ? "active" : ""}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}

