import React, { useEffect, useRef, useState } from 'react'
import { API } from '../utils/url'
import { useNavigate } from 'react-router-dom'

function RegisterPage() {
  let navigate = useNavigate()
  const [allUsers, SetAllUsers] = useState(null)
useEffect(()=>
  {
    getUsers()
  },[])
async function getUsers() {
  let fetchUsers = await fetch (API + "/users")
  let json = await fetchUsers.json()
  SetAllUsers(json.data)
}



  let ism =useRef()
  let tel =useRef()
  let pochta =useRef()
  let parol =useRef()
async function handleSubmit(e) {
  e.preventDefault()
  let ready =
  {
    "username": ism.current.value,
    "phone_number": tel.current.value,
    "email": pochta.current.value,
    "password": parol.current.value,
    "imageLink": "https://picsum.photos/100/100",
  };
  let findedUser = allUsers?.filter((item)=>item.email === pochta.current.value) 
 console.log(findedUser);
 if(findedUser.length ===0)
  {
    await fetch(API+ "/users", 
      {
        method:"POST",
        headers:
        {
          "Content-type":"application/json"
        },
        body:JSON.stringify(ready)
      })
      alert("siz muvoffaqiyatli ro'yhatdan otdingiz")
      navigate("/login")
  }else
  {
    alert ("bu email avval foydalanilgan !")
  }
}
  return (
    <div className='register'>
      <h1>Register</h1>
<form onSubmit={(e)=> handleSubmit(e)} className='form'>
  <input ref={ism} type="text" placeholder='username'/>
  <input ref={tel} type="number" placeholder='+998973417500'/>
  <input ref={pochta} type="text" placeholder='example@gmail.com'/>
  <input ref={parol} type="text" placeholder='password'/>
<button type="submit">Register</button>
</form>
    </div>
  )
}

export default RegisterPage
