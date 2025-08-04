import React, { useEffect, useRef, useState } from 'react'
import { API } from '../utils/url';

function AdminAllProjects() {
  const [info, setInfo] = useState(null);
  useEffect(() => {
    getData();
  }, []);
  async function getData() {
    let fetchData = await fetch(API + "/all-projects");
    let json = await fetchData.json();
    setInfo(json.data[0]);
  }
  let title = useRef()
  let desc = useRef()
  function submitForm(e)
  {
   e.preventDefault()
   let ready=
   {
    title:title.current.value,
    description:desc.current.value
   } 
   fetch(API+ "/all-projects/666fe207faf59070189b5dc5",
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
    <div className='container'>
      <h1>Admin all projects section</h1>
      <form onSubmit={(e)=>submitForm(e)} className="form">
        <input ref={title} type="text" defaultValue={info?.title}/>
        <input ref={desc} type="text" defaultValue={info?.description}/>
        <button type='submit'>Update</button>
      </form>
    </div>
  )
}

export default AdminAllProjects
