import React, { useEffect, useState } from "react";
import { API } from "../utils/url";

function AllProjects() {
  const [info, setInfo] = useState(null);
  useEffect(() => {
    getData();
  }, []);
  async function getData() {
    let fetchData = await fetch(API + "/all-projects");
    let json = await fetchData.json();
    setInfo(json.data[0]);
  }
  return (
    <div>
      <div className="container">
        <h2>{info?.title}</h2>
        <p>{info?.description}</p>
      </div>
    </div>
  );
}

export default AllProjects;
