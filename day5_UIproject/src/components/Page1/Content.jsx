import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Content = (props) => {
  return (
    <div className=' py-10 px-16 flex w-full gap-10 h-[90vh]'>
          <LeftContent />
          <RightContent user={props.user} />
    </div>
  )
}

export default Content
