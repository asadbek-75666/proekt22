import React, { useEffect, useRef, useState } from 'react'
import { API } from '../utils/url';

function AdminService() {

      const [service, setService] = useState(null);
      useEffect(() => {
        getService();
      },[]);
      async function getService() {
        let fetchData = await fetch(API + "/services");
        let json = await fetchData.json();
        setService(json.data[0])
      }
      let nomi = useRef()
      let info = useRef()
      async function updateService(e) {
        e.preventDefault()
        let ready =
        {
            "title": nomi.current.value,
            "description": info.current.value,
        }
        await fetch(API+"/services/666fdd54e522b23994263bd9", {
method:"PUT",
headers:{
    "Content-type":"application/json"
},
body:JSON.stringify(ready)
})
      }       
  return (
    <div>
        <h1>admin service</h1>
    <form  onSubmit={(e)=>updateService(e)} className="form">
        <input type="text" defaultValue={service?.title}/>
        <input type="text" defaultValue={service?.description}/>
    <button type='submit'>Update</button>
      </form>
    </div>
  )
}

export default AdminService
