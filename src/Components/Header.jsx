import React from 'react'
import { NavLink } from 'react-router-dom'

function Header() {
  return (
    <header className='header'>
        <div className="container">
      <ul className='header__ul'>
        <li><NavLink to="/register">REGISTER</NavLink></li>
        <li><NavLink to="/login">LOGIN</NavLink></li>
        <li><NavLink to="/">HOME</NavLink></li>
      </ul>
      </div>
    </header>
  )
}

export default Header
