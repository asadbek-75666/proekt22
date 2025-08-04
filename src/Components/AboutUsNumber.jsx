import React, { useEffect, useState } from 'react'
import { API } from '../utils/url'

function AboutUsNumber() {
    const[info, setInfo]=useState(null)
    useEffect(()=>
        {
            getData()
        }, [])
    async function getData() {
        let fetchData = await fetch(API+ "/about-us_number")
        let json = await fetchData.json()
        setInfo(json.data)
    }
  return (
    <div className='container aboutNumber'>
        {info?.map((item)=>
            {
                return(
                    <div className="aboutCard" key={item._id}>
                    <div>
                        <img width={50} src={item?.imageLink} alt="" />
                        <h4>{item?.numbers}</h4>
                    </div>
                    <h2>{item?.title}</h2>
                          </div>
                )
            })}

    </div>
  )
}

export default AboutUsNumber
