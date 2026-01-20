import { useState } from "react";

import "./App.css";
import Carousel from "./Carousel";
import Carousel2 from "./Carousel2";
import Carousel3 from "./Carousel3";
import Carousel4 from "./Carousel4";
import Carousel5 from "./Carousel5";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="card" >
        <h1>Carousel 1</h1>
        <Carousel />
        <br></br>
        <h1>Carousel 2</h1>
        <Carousel2 />
        <br></br>
        <h1>Carousel 3</h1>
        <Carousel3 />
        <br></br>
        <h1>Carousel 4</h1>
        <Carousel4 />
        <br></br>
        <h1>Carousel 5</h1>
        <Carousel5 />
      </div>
    </>
  );
}

export default App;
