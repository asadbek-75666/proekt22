import React, { useEffect, useState } from 'react'
import { API } from '../utils/url';

function Projects() {
    const [info, setInfo] = useState(null);
    useEffect(() => {
      getData();
    }, []);
    async function getData() {
      let fetchData = await fetch(API + "/projects");
      let json = await fetchData.json();
      setInfo(json.data);
    }
  return (
<div className="container projects">
    {info?.map((item)=>
        {
            return(   
            <img key={item._id} src={item.imageLink} alt="" />)
        })}
</div>
  )
}

export default Projects
