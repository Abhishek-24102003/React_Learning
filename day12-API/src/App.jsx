import React, { useState } from 'react'
import axios from 'axios';
const App = () => {
  // fetch:---
  // const getdata = async () => {
  //   const respo = await fetch('https://jsonplaceholder.typicode.com/users')
  //   const data = await respo.json();
  //  console.log(data);
   
  // }
  // getdata()

  // Axios----
  async function usingAxios() {
    const response = await axios("https://jsonplaceholder.typicode.com/users");
    console.log(response.data
    );
    
    setData(response.data);
  }
  const [data, setData] = useState([])
  return (
    <div>
      <button onClick={usingAxios}>Get Data</button>
      {data.map((ev,idx) => {
        return <h1 key={idx}>{ev.name}</h1>
     })}
    </div>
  )
}

export default App
