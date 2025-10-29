import React from 'react'
import Navbar from './navbar'
import Content from './Content'

const page1 = (props) => {
  return (
      <div className='h-screen w-full'>
          <Navbar />
          <Content user={props.user} />
    </div>
  )
}

export default page1
