import React, { useEffect, useState } from "react";
import { API } from "../utils/url";
import ServicWrapper from "./ServicWrapper";

function Services() {
  const [service, setService] = useState(null);
  useEffect(() => {
    getService();
  });
  async function getService() {
    let fetchData = await fetch(API + "/services");
    let json = await fetchData.json();
    setService(json.data[0])
  }
  return (
    <section className="service">
      <div className="container">
      <h2>{service?.title}</h2>
      <p>{service?.description}</p>      
       <ServicWrapper/>
      </div>
    </section>
  );
}

export default Services;
