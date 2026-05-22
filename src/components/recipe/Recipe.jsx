import React from 'react'
import style from './recipe.module.css'
function Recipe(props) {
  return (
    <div children={`${style.recipes}`}>
        <h2>{props.recipes.publisher}</h2>

    </div>
  )
}

export default Recipe