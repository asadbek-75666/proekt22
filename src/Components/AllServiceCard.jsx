import React, { useEffect, useState } from "react";
import { API } from "../utils/url";

function AllServiceCard() {
  const [info, setInfo] = useState(null);
  useEffect(() => {
    getData();
  }, []);
  async function getData() {
    let fetchData = await fetch(API + "/cards");
    let json = await fetchData.json();
    setInfo(json.data);
  }
  return (
    <div className="container allservicecard__wrapper">
      {info?.map((item) => {
        return (
          <div key={item._id} className="allservicecard">
            <img width={300} src={item.imageLink} alt="" />
            <h4>{item.title}</h4>
            <p>{item.description}</p>
          </div>
        );
      })}
    </div>
  );
}

export default AllServiceCard;
