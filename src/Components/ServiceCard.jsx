import React from 'react'

function ServiceCard({rasm, title,info}) {
    
  return (
    <div className='service__card'> 
      <img src={rasm} alt="" />
      <div>
        <h4>{title}</h4>
        <span>{info}</span>
      </div>
    </div>
  )
}

export default ServiceCard
