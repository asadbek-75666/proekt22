import React, { useEffect, useRef, useState } from "react";
import { API } from "../utils/url";

function AdminProjects() {
    const [info, setInfo] = useState(null);
    const [id, setId] = useState("");
    const [selected, setSelected] = useState({});
  useEffect(() => {
    getData();
  }, []);
  async function getData() {
    let fetchData = await fetch(API + "/projects");
    let json = await fetchData.json();
    setInfo(json.data);
  }
  let uptForm = useRef()
  function openUpForm(e)
  {
setId(e.target.id)
uptForm.current.classList.add("showUptForm")
let tanlangan = info?.find((item)=>item._id === e.target.id)
setSelected(tanlangan)
  }
  let photo = useRef();
  let upphoto = useRef();
  function createProject(e) {
    e.preventDefault()
    let tayyor = {
      title: "",
      imageLink: photo.current.value,
    };
    fetch(API + "/projects", {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(tayyor),
    });
  }
  function updateProject(e) {
    let tayyor = {
      title: "",
      imageLink: upphoto.current.value,
    };
    fetch(API + "/projects/"+id, {
      method: "PUT",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(tayyor),
    });
  }
  function deletePro(e)
  {
    fetch (API + "/projects/"+e.target.id,
        {
            mathod:"DELETE"
        })
  }
  return (
    <div className="wrapper container">
      <div>
        <form onSubmit={(e) => createProject(e)} className="form">
          <input ref={photo} type="text" placeholder="photo" />
          <button type="submit">Create</button>
        </form>
      </div>
      <div>
        <form ref={uptForm} onSubmit={(e) => updateProject(e)} className="form uptForm">
          <input ref={upphoto} type="text" defaultValue={selected?.imageLink} />
          <button type="submit">Update</button>
        </form>
      </div>
      <div className="grid">
        {info?.map((item) => {
          return (
            <div className="card">
              <img width={50} src={item.imageLink} alt="" />
              <button id="item._id" onClick={(e)=>openUpForm(e)}>Update</button>
              <button id="item._id" onClick={(e)=>deletePro(e)}>Delete</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AdminProjects;
