import React from 'react'
import { Link } from 'react-router-dom'
import style from './navbar.module.css'

function Navbar() {
  return (
    <div className={style.list}>

    <Link to='/'>About us</Link>
      <Link to='/subtraction'>Subscription policy</Link>
        <Link to='/pizza'>pizza</Link>
          <Link to='/pasta'>pasta</Link>
            <Link to='/cake'>cake</Link>
    </div>
  )
}

export default Navbar