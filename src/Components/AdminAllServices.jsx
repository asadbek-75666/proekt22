import React, { useEffect, useRef, useState } from "react";
import { API } from "../utils/url";

function AdminAllServices() {
  const [info, setInfo] = useState(null);
  useEffect(() => {
    getData();
  }, []);
  async function getData() {
    let fetchData = await fetch(API + "/all-services");
    let json = await fetchData.json();
    setInfo(json.data[0]);
  }
  let title = useRef();
  async function updateForm(e) {
    let ready = {
      title: title.current.value,
    };
    await fetch(API + "/all-services/666fe0d4580596affdff3001", {
      method: "PUT",
      headers: {
        "Content-type": "application/json",
      },
      body:JSON.stringify(ready)
    });
  }
  return (
    <div>
      <h1>Admin All Services</h1>
      <form onSubmit={(e) => updateForm(e)} className="form">
        <input ref={title} type="text" defaultValue={info?.title} />
        <button type="submit">UPDATE</button>
      </form>
    </div>
  );
}

export default AdminAllServices;
