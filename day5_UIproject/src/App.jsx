import React, { use } from 'react'
import Page1 from './components/Page1/page1'
import Page2 from './components/Page2/Page2'
const App = () => {
  const user = [
    {
      img: "https://images.unsplash.com/photo-1602233158242-3ba0ac4d2167?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z2lybHxlbnwwfDF8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900",
      intro: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci voluptas numquam laudantium vero? Odit, totam.",
      btnname:"Satisfied"
    }, {
      img: "https://images.unsplash.com/photo-1679560307941-3a8af87a5c16?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEwfHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=900",
      intro: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci voluptas numquam laudantium vero? Odit, totam.",
      btnname:"Underserved"
    }, {
      img: "https://images.unsplash.com/photo-1616769364512-1e50e8266907?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDYzfHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=900",
      intro: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci voluptas numquam laudantium vero? Odit, totam.",
      btnname:"Under Banked"
    },
    {
      img: "https://images.unsplash.com/photo-1602233158242-3ba0ac4d2167?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z2lybHxlbnwwfDF8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900",
      intro: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci voluptas numquam laudantium vero? Odit, totam.",
      btnname:"Satisfied"
    }, {
      img: "https://images.unsplash.com/photo-1679560307941-3a8af87a5c16?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEwfHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=900",
      intro: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci voluptas numquam laudantium vero? Odit, totam.",
      btnname:"Underserved"
    }, {
      img: "https://images.unsplash.com/photo-1616769364512-1e50e8266907?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDYzfHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=900",
      intro: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci voluptas numquam laudantium vero? Odit, totam.",
      btnname:"Under Banked"
    }
  ]
  return (
    <div>
      <Page1 user={user} />
      <Page2 />
    </div>
  )
}

export default App
