import React, { useEffect, useRef, useState } from "react";
import { API } from "../utils/url";
import { UNSAFE_getSingleFetchDataStrategy } from "react-router-dom";

function AdminAllServiceCard() {
  const [selected, setSelected] = useState({});
  const [id, setId] = useState("");
  const [info, setInfo] = useState(null);
  useEffect(() => {
    getData();
  }, []);
  async function getData() {
    let fetchData = await fetch(API +"/cards");
    let json = await fetchData.json();
    setInfo(json.data);
  }
  let title = useRef()
  let desc = useRef()
  let image = useRef()
  let uptitle = useRef()
  let updesc = useRef()
  let upimage = useRef()
  let upForm = useRef()
  async function  createData(e) {
    e.preventDefault()
    let ready = 
    {
        title:title.current.value,
        description:desc.current.value,
        referal:"referal",
        imageLink:image.current.value
    }
    await fetch(API + "/cards",
        {
            method:"POST",
            headers:
            {
                "Content-type":"application/json"
            },
            body:JSON.stringify(ready)
        })
  }
  function openForm(e)
  {
    setId(e.target.id)
    upForm.current.classList.add("showUptForm")
    let tanlangan = info?.find((item)=>item._id === e.target.id)
    setSelected(tanlangan)
  }
  async function UpdateData(e) {
        e.preventDefault()
        let ready = 
        {
            title:uptitle.current.value,
            description:updesc.current.value,
            referal:"referal",
            imageLink:upimage.current.value
        }
        await fetch(API + "/cards/"+id,
            {
                method:"PUT",
                headers:
                {
                    "Content-type":"application/json"
                },
                body:JSON.stringify(ready)
            })
  }
  async function  deleteCard(e) {
    await fetch(API + "/cards/"+e.target.id,
        {
            method:"DELETE"
        })
        e.target.parentElement.style.display="none"
  }
  return (
    <div className="container wrapper" >
      <div>
        <h1>CREATE</h1>
        <form onSubmit={(e)=>createData(e)} className="form">
            <input ref={title} type="text" placeholder="title"/>
            <input ref={desc} type="text" placeholder="description"/>
            <input ref={image}  type="text" placeholder="imageLink"/>
            <button type="submit">Create</button>
        </form>
      </div>
      <div>
        <h1>UPDATE</h1>
        <form ref={upForm} onSubmit={(e)=>UpdateData(e)} className="form uptForm">
            <input ref={uptitle} type="text" defaultValue={selected?.title}/>
            <input ref={updesc} type="text" defaultValue={selected?.description}/>
            <input ref={upimage}  type="text"  defaultValue={selected?.imageLink}/>
            <button type="submit">Update</button>
        </form>
      </div>
<div className="grid">
    {info?.map((item)=>
        {
            return(
            <div className="card" key={item._id}>
            <img width={50} src={item.imageLink} alt=""/>
            <h4>{item.title}</h4>
            <p>{item.description}</p>
            <button id={item._id} onClick={(e)=>openForm(e)}>UPDATE</button>
            <button id={item._id} onClick={(e)=>deleteCard(e)}>DELETE</button>
        </div>
            )
        })}
</div>

    </div>
  );
}

export default AdminAllServiceCard;
