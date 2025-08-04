import React from 'react'

function AdminTop() {
    let user = JSON.parse( localStorage.getItem("userr"))
    return (
    <div className='admintop'>
      <h1>Salom {user.username}</h1>
    </div>
  )
}

export default AdminTop
