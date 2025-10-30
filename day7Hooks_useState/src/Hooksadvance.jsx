import React, { useState } from 'react'

const Hooksadvance = () => {
const [num, setNum] = useState({uname:"Abhi",age:18})
    return (
      <div>
        <h1>{num.uname}, {num.age}</h1>
        <button onClick={() => {
         
         setNum(num=>({...num,uname:"Raja"}))
          
        }}>Click me</button>
      </div>
    )
}

export default Hooksadvance
