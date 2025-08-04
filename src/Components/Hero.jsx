import React, { useEffect, useState } from "react";
import { API } from "../utils/url";
function Hero() {
  const [hero, setHero] = useState(null);
  useEffect(() => {
    getHero();
  }, []);

  async function getHero() {
    let fetchData = await fetch(API + "/headers");
    let json =await fetchData.json();
    setHero(json.data[0]);
  }
  console.log(hero);

  return (
    <section className="hero" style={{ backgroundImage: `url(${hero?.imageLink})` }}>
              <h4>{hero?.title}</h4>
      <h1>{hero?.description}</h1>
    </section>
  );
}

export default Hero;
