import React from 'react'

const Card = (props) => {
  return (
      <div className='card'>
      <img src="https://images.unsplash.com/photo-1760441114242-81cd0a9ff510?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxOXx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=900" alt="" />
          <h3>{ props.uname}</h3>
          <p>I am a beginner developer</p>
          <button>View Profile</button>
    </div>
  )
}

export default Card
