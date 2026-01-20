// Carousel.jsx
import img1 from "./assets/Car1.jpg";
import img2 from "./assets/Car2.jpg";
import img3 from "./assets/Car3.jpg";
import img4 from "./assets/Car4.jpg";
import img5 from "./assets/Car5.jpg";

const images = [img1, img2, img3, img4, img5];

import { useState } from "react";
import "./carousel.css";

export default function Carousel() {
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  const next = () =>
    setIndex((i) => (i === images.length - 1 ? 0 : i + 1));

  return (
    <div className="carousel">
      <button onClick={prev}>‹</button>

      <img src={images[index]} alt="" />

      <button onClick={next}>›</button>
    </div>
  );
}
