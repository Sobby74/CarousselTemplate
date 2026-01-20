import { useState } from "react";
import "./carousel2.css";

import img1 from "./assets/Car1.jpg";
import img2 from "./assets/Car2.jpg";
import img3 from "./assets/Car3.jpg";
import img4 from "./assets/Car4.jpg";
import img5 from "./assets/Car5.jpg";

const images = [img1, img2, img3, img4, img5];

export default function Carousel2() {
  const [index, setIndex] = useState(0);

  return (
    <div className="carousel2">
      <div
        className="track"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {images.map((src, i) => (
          <img key={i} src={src} />
        ))}
      </div>

      <div className="controls">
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
