import React, { useEffect, useRef, useState } from 'react'
import { API } from '../utils/url'
import { useNavigate } from 'react-router-dom'

function LoginPage() {
  let navigate = useNavigate()
  let pochta = useRef()
  let parol = useRef()
  const [allUsers, SetAllUsers]= useState(null)
  useEffect(()=>
    {
getUsers()
    },[])
  async function getUsers() {
    let fetchUsers =await fetch(API + "/users")
    let json =await fetchUsers.json()
    SetAllUsers(json.data)
  }
  function handleSubmit(e)
  {
    e.preventDefault()
let selectedUser= allUsers?.filter((item)=>item.email ===pochta.current.value)
if(selectedUser.length === 0)
{
  alert("email xato kiritildi")
}else
{
  if(selectedUser[0].password === parol.current.value)
    {
      localStorage.setItem("userr", JSON.stringify(selectedUser[0]))
alert ("siz tizimdasiz")
navigate(`/admin/${selectedUser[0]._id}`)

    }else
    {
      alert("password xato kiritildi")
    }
}
  }
  return (
    <div className='register'>
      <h1>Login</h1>
      <form onSubmit={(e)=>handleSubmit(e)} className='form'>
        <input ref={pochta} type="text" placeholder='email'/>
        <input ref={parol} type="text" placeholder='password'/>
  <button type="submit">Login</button>
      </form>
    </div>
  )
}

export default LoginPage
