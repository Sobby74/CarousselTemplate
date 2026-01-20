import { useState } from "react";
import "./carousel3.css";

import img1 from "./assets/Car1.jpg";
import img2 from "./assets/Car2.jpg";
import img3 from "./assets/Car3.jpg";
import img4 from "./assets/Car4.jpg";
import img5 from "./assets/Car5.jpg";

const images = [img1, img2, img3, img4, img5];
export default function Carousel3() {
  const [index, setIndex] = useState(0);

  const next = () =>
    setIndex((i) => (i + 1) % images.length);

  const visible = [
    images[index],
    images[(index + 1) % images.length],
    images[(index + 2) % images.length],
  ];

  return (
    <div className="carousel3">
      <button onClick={next}>Next</button>

      <div className="images">
        {visible.map((src, i) => (
          <img key={i} src={src} />
        ))}
      </div>
    </div>
  );
}
