import React from 'react'

const App = () => {
  function btnclicked(val) {
    console.log(val);
    
  }
  return (
    <div>
      <input onChange={(ev) => {
        btnclicked(ev.target.value)
      }}></input>
    </div>
  )
}

export default App
