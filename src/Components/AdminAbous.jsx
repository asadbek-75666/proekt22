import React, { useEffect, useRef, useState } from 'react'
import { API } from '../utils/url'

function AdminAbous() {
        const[about, setAbout]= useState(null)
        useEffect(()=>
            {
                getData()
            },[])
        async function getData() {
            let fetchData = await fetch (API+"/about-us")
            let json = await fetchData.json()
            setAbout(json.data[0])
        }
        let nomi = useRef()
        let desc = useRef()
        let hyper = useRef()
        let image = useRef()
        async function handleSubmit(e) {
            e.preventDefault()
            let ready= 
            {
title:nomi.current.value,
description:desc.current.value,
hyperlink:hyper.current.value,
imageLink:image.current.value
            }
            await fetch(API +"/about-us/668f98c9751155477f6d485e", 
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
    <div>
        <h1>Admin About US</h1>
      <form onSubmit={(e)=>handleSubmit(e)} className='form'>
        <input ref={nomi} type="text" defaultValue={about?.title}/>
        <input ref={desc} type="text" defaultValue={about?.description}/>
        <input ref={hyper} type="text" defaultValue={about?.hyperlink}/>
        <input ref={image} type="text" defaultValue={about?.imageLink}/>
        
        <button type="submit">Update</button>
      </form>
    </div>
  )
}

export default AdminAbous
