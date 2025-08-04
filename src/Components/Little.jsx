import React, { useEffect, useState } from 'react'
import { API } from '../utils/url'
function Little() {
    const [ter, setTer]= useState(null)
    useEffect(()=>
        {
            getHero()
        },[])
    async function getHero() {
        let fetchData = await fetch(API + "/services")
    let json = await fetchData.json()
    setTer(json.data[0]);
    }
  return (
    <section className='little'>
      <h4>{ter?.title}</h4>
      <h1>{ter?.description}</h1>
    </section>
  )
}

export default Little
