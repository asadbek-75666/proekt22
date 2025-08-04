import React, { useEffect, useReducer, useRef, useState } from "react";
import { API } from "../utils/url";
function AdminServiceCard() {
  const [ignore, forceUpdate] = useReducer((x)=>x+1, 0);
  const [data, setData] = useState(null);
  const [tanlangan, setTanlangan] = useState(null);
  const [id, setId] = useState("");
  useEffect(() => {
    getData();
  },[ignore]);
  async function getData() {
    let fetchData = await fetch(API + "/content-services");
    let json = await fetchData.json();
    let threeElement = data?.slice(0, 3);
    console.log(threeElement);

    setData(json.data);
  }
  let title = useRef(null);
  let description = useRef(null);
  let imageLink = useRef(null);
  let uptitle = useRef(null);
  let updescription = useRef(null);
  let upimageLink = useRef(null);
  async function createServiceCard(e) {
    e.preventDefault();
    let ready = {
      title: title.current.value,
      description: description.current.value,
      imageLink: imageLink.current.value,
    };
    await fetch(API + "/content-services", {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(ready),
    });
  // forceUpdate()
  }
  async function updateServiceCard(e) 
  {
    e.preventDefault();
    let ready = {
      title: uptitle.current.value,
      description: updescription.current.value,
      imageLink: upimageLink.current.value,
    };
     await fetch(API + "/content-services/"+id, {
      method: "PUT",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(ready),
      
    });
    // forceUpdate()
  }
  let uptForm = useRef();
   function openUpdateForm(e) {
    setId(e.target.id);
    uptForm.current.classList.add("showUptForm");
    let selectedCard = data?.find((item) => item._id === e.target.id);
    setTanlangan(selectedCard);
  }
async function deleteCard (e)
{
   await fetch (API + "/content-services/"+e.target.id,
    {
      method:"DELETE"
    })
    // forceUpdate()
}
  return (
    <div className="container wrapper">
      <div>
        <h1>Create</h1>
        <form onSubmit={(e) => createServiceCard(e)} className="form">
          <input ref={title} type="text" placeholder="title" />
          <input ref={description} type="text" placeholder="description" />
          <input ref={imageLink} type="text" placeholder="ImageLink" />
          <button type="submit">Create</button>
        </form>
      </div>
      <div>
        <h1>Update</h1>
        <form
          onSubmit={(e) => updateServiceCard(e)}
          ref={uptForm}
          className="form uptForm"
        >
          <input ref={uptitle} type="text" defaultValue={tanlangan?.title} />
          <input
            ref={updescription}
            type="text"
            defaultValue={tanlangan?.description}
          />
          <input
            ref={upimageLink}
            type="text"
            defaultValue={tanlangan?.imageLink}
           />
          <button type="submit">Update</button>
        </form>
      </div>
      <div className="grid">
        {data?.map((item) => {
          return (
            <div key={item._id} className="card">
              <img width={50} src={item.imageLink} alt="" />
              <h4>{item.title}</h4>
              <button onClick={(e) => openUpdateForm(e)} id={item._id}>
                UPDATE
              </button>
              <button onClick={(e)=> deleteCard(e) } id={item._id}>DElAYTE</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AdminServiceCard;
