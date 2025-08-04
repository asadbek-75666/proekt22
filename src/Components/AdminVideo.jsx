import React, { useEffect, useRef, useState } from 'react'
import { API } from '../utils/url';

function AdminVideo() {
            const [info, setInfo] = useState(null);
        useEffect(() => {
          getData();
        }, []);
        async function getData() {
          let fetchData = await fetch(API + "/videos");
          let json = await fetchData.json();
          setInfo(json.data[0]);
        }
        let title = useRef()
        let desc = useRef()
        let image = useRef()
        function updateForm(e)
        {
            e.preventDefault()
            let ready ={
            title:title.current.value,
            description:desc.current.value,
            video:"video",
            imageLink:image.current.value
            }
            fetch(API + "/videos/666fe661a627cdbe6cae528d",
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
    <div className='fero'>
        <h1>Admin form videos section</h1>
      <form onSubmit={(e)=>updateForm(e)} className="form">
        <input ref={image} type="text" defaultValue={info?.imageLink}/>
        <input ref={title} type="text" defaultValue={info?.title}/>
        <input ref={desc} type="text" defaultValue={info?.description}/>
        <button type="submit">Update</button>
      </form>
    </div>
  )
}

export default AdminVideo
