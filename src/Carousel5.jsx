import { useEffect, useState } from "react";
import "./carousel5.css";

import img1 from "./assets/Car1.jpg";
import img2 from "./assets/Car2.jpg";
import img3 from "./assets/Car3.jpg";
import img4 from "./assets/Car4.jpg";
import img5 from "./assets/Car5.jpg";

const images = [img1, img2, img3, img4, img5];

export default function Carousel5() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  const visible = [
    images[index],
    images[(index + 1) % images.length],
    images[(index + 2) % images.length],
  ];

  return (
    <div className="carousel5">
      <div className="track5">
        {visible.map((src, i) => (
          <img key={i} src={src} />
        ))}
      </div>
    </div>
  );
}
