import React, { useEffect, useState } from 'react'
import { API } from '../utils/url';

function Videos() {
        const [info, setInfo] = useState(null);
    useEffect(() => {
      getData();
    }, []);
    async function getData() {
      let fetchData = await fetch(API + "/videos");
      let json = await fetchData.json();
      setInfo(json.data[0]);
    }
  return (
    <div className='container video' style={{backgroundImage:`url(${info?.imageLink})`}}>
      <h2>{info?.title}</h2>
      <p>{info?.description}</p>
    </div>
  )
}

export default Videos