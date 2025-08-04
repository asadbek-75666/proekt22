import React, { useEffect, useRef, useState } from "react";
import { API } from "../utils/url";

function AdminAboutUsNumber() {
  const [info, setInfo] = useState(null);
  const [id, setId] = useState("");
  const [selected, setSelected] = useState("");
  useEffect(() => {
    getData();
  }, []);
  async function getData() {
    let fetchData = await fetch(API + "/about-us_number");
    let json = await fetchData.json();
    setInfo(json.data);
  }
  let title = useRef();
  let numbers = useRef();
  let imageLink = useRef();
  let uptitle = useRef();
  let upnumbers = useRef();
  let upimageLink = useRef();
  let upForm = useRef();
  async function createNumbers(e) {
    e.preventDefault();
    let ready = 
    {
        title:title.current.value ,
        numbers:numbers.current.value,
        imageLink:imageLink.current.value,
    };
    await fetch (API +"/about-us_number", 
        {
            method:"POST",
            headers:
            {
                "Content-type":"application/json"
            },
            body:JSON.stringify(ready)
        })
  }
  function openForm (e)
  {
setId(e.target.id)
upForm.current.classList.add("showUptForm")
let tanlangan = info?.find((item)=>item._id === e.target.id)
setSelected(tanlangan)
  }
  async function UpdateNumbers(e) {
    e.preventDefault();
    let ready = 
    {
        title:uptitle.current.value ,
        numbers:upnumbers.current.value,
        imageLink:upimageLink.current.value,
    };
    await fetch (API +"/about-us_number/"+id, 
        {
            method:"PUT",
            headers:
            {
                "Content-type":"application/json"
            },
            body:JSON.stringify(ready)
        })
  }
  function DelCard(e) {
    fetch (API + "/about-us_numbers/"+e.target.id,
        {
            method:"DELETE"
        })
        e.target.parentElement.style.display="none"

  }

return(
    <div className="container wrapper">
      <div>
        <h1>Create</h1>
        <form onSubmit={(e) => createNumbers(e)} className="form">
          <input ref={title} type="text" placeholder="title" />
          <input ref={numbers} type="text" placeholder="numbers" />
          <input ref={imageLink} type="text" placeholder="imageLink" />
          <button type="submit">Create</button>
        </form>
      </div>
      <div>
      <div>
        <h1>Update</h1>
        <form ref={upForm} onSubmit={(e) => UpdateNumbers(e)} className="form uptForm" >
          <input ref={uptitle} type="text" defaultValue={selected?.title} />
          <input ref={upnumbers} type="text" defaultValue={selected?.numbers}  />
          <input ref={upimageLink} type="text" defaultValue={selected?.imageLink} />
          <button type="submit">Update</button>
        </form>
      </div>
      </div>
      <div className="grid">
        {info?.map((item) => {
          return (
            <div className="card" key={item._id}>
              <div>
                <img width={30} src={item.imageLink} alt="" />
                <h4>{item?.numbers}</h4>
              </div>
              <h3>{item?.title}</h3>
              <button id={item._id} onClick={(e)=>openForm(e)}>Update</button>
              <button id={item._id} onClick={(e)=>DelCard(e)}>Delete</button>
            </div>
          );
        })}
      </div>
    </div>
);
}

export default AdminAboutUsNumber;
