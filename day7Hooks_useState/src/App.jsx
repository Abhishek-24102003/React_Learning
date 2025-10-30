import React, { useState } from 'react'
import Hooksadvance from './Hooksadvance'

const App = () => {
  const [num, setNum] = useState(0)
  return (
    <div>
      <h1>{num }</h1>
      <button onClick={() => {
        setNum(num=>(num+1))
      }}>Click me</button>
    </div>
  )
}

export default App
