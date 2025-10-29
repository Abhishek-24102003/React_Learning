import React from 'react'
import RightContentCard from './RightContentCard'

const RightContent = (props) => {
  
  return (
    <div id='right' className='h-full w-3/4 flex flex-nowrap gap-2 overflow-x-auto'>
      {props.user.map((el,idx) => {
        let { img, intro, btnname } = el;
        return <RightContentCard key={idx} img={img} intro={intro} btnname={btnname} id={idx+1} />
      })}
    </div>
  )
}

export default RightContent
