import React, { useEffect, useState } from 'react'
import ServiceCard from './ServiceCard'
import { API } from '../utils/url'
function ServicWrapper() {
  const [liv, setLiv]= useState(null)
  useEffect(()=>
    {
      getData()
    })
  async function getData() {
    let fetchData = await fetch(API + "/content-services")
    let json = await fetchData.json()
    let threeElement = liv?.slice(0,3)
    
    setLiv(json.data)
  }
  return (
    <div className='service__wrapper'>
{liv?.map((item)=>
  {
    return(
      <ServiceCard  key={item._id} rasm={item.imageLink} title={item.title} info={item.description}/>
    )
  })}
    </div>
  )
}

export default ServicWrapper
