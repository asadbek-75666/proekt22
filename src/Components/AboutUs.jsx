import React, { useEffect, useState } from "react";
import { API } from "../utils/url";

function AboutUs() {
  const [about, setAbout] = useState(null);
  useEffect(() => {
    getData();
  }, []);
  async function getData() {
    let fetchData = await fetch(API + "/about-us");
    let json = await fetchData.json();
    setAbout(json.data[0]);
  }
  return (
    <div className="container aboutUs">
      <div className="aboutUs__content">
        <h2>{about?.title}</h2>
        <p>{about?.description}</p>
        <a href={about?.hyperlink}>LINK</a>
      </div>
      <div className="aboutUs__img">
        <img src={about?.imageLink} alt="" />
      </div>
    </div>
  );
}

export default AboutUs;
