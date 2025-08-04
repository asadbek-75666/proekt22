import React, { useEffect, useRef, useState } from "react";
import { API } from "../utils/url";

function AdminHero() {
  const [hero, setHero] = useState(null);
  useEffect(() => {
    getHero();
  }, []);

  async function getHero() {
    let fetchData = await fetch(API + "/headers");
    let json = await fetchData.json();
    setHero(json.data[0]);
  }
  let nomi = useRef()
  let info = useRef()
  let rasm = useRef()
  async function updateHero(e)
  {
e.preventDefault()
let ready =
{
    title: nomi.current.value,
    description: info.current.value,
    imageLink: rasm.current.value,
}
await fetch (API + "/headers/666fd2a7047f1c41557d23f8",
    {
        method:"PUT",
headers:
{
    "Content-type":"application/json"
},
body:JSON.stringify(ready)
    })
  }
  return (
    <div>
      <form onSubmit={(e)=>updateHero(e)} className="form">
        <input ref={nomi} type="text" defaultValue={hero?.title} />
        <input ref={info} type="text" defaultValue={hero?.description} />
        <input ref={rasm} type="text" defaultValue={hero?.imageLink} />
        <button type="submit">Update</button>
      </form>
    </div>
  );
}

export default AdminHero;
