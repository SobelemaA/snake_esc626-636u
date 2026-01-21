import React from 'react'

function Instructions(props){
  return(
    <div>
    <h3>Collect apples to make the snake grow</h3>
    <h3>Watch out though! Don't hit the walls or go back on yourself</h3>
    <h3>Use the arrow keys to move around</h3>
      <h4>Food Count: {props.data.foodCount}</h4>
      <h4>Spell Count: {props.data.correct}</h4>
      <h5>Total Questions: {props.data.questionCount}</h5>
      <h5>Score: {props.data.Score}</h5>
    </div>
  )
}
export default Instructions
