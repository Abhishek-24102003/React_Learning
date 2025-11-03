import React from 'react'

const App = () => {
  let userdata = {
    name: "Abhishek",
    age: 18,
    sub:["Math","Bio"]
  }
  localStorage.clear()
  localStorage.setItem("UserData", JSON.stringify(userdata));
  let getUserdata = JSON.parse(localStorage.getItem("UserData"))
  return (
    <div>
      {Object.entries(getUserdata)}
    </div>
  )
}

export default App
