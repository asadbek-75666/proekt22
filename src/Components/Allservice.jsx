import React, { use, useEffect, useState } from 'react'
import { API } from '../utils/url'

function Allservice() {
    const[info, setInfo]= useState(null)
    useEffect(()=>
        {
getData()
        },[])
    async function  getData() {
       let fetchData = await fetch(API + "/all-services")
       let json =await fetchData.json()
setInfo(json.data[0])
    }
  return (
    <div className='container'>
        <h2>{info?.title}</h2>
      
    </div>
  )
}

export default Allservice
