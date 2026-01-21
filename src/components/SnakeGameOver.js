import React from 'react'

function SnakeGameOver(props){
  // <h4>Score: {props.data.Score}%</h4>
  console.log('reached 1')
  return(
    <div>
      <h3>Game Over</h3>
      <button className='snakeModalButton' name="Well Done!" onClick={props.sendData} >DONE!
        </button>
    </div>
  )
}
export default SnakeGameOver
