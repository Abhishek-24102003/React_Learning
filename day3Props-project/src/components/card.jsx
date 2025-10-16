import React from 'react'
import { Bookmark } from 'lucide-react';
const Card = (props) => {
    console.log(props);
    
  return (
          <div className="card">
              <div className="top">
                  <div className="icon"><img src={props.logo} alt="" /></div>
                  <div className="save">Save <Bookmark size={15} /></div>
              </div>
              <div className="center">
                  <h3>{props.cname} <span>{props.postday} days ago</span></h3>
                  <h2>{props.title}</h2>
                  <div className='tags'>
                      <h4>{props.tag1}</h4>
                      <h4>{props.tag2}</h4>
                  </div>
                  
              </div>
              <div className="bottom">
                  <div className="blft">
                  <h3>${props.price}/hr</h3>
                  <h5>{props.loc}</h5>
                  </div>
                  <button>Apply now</button>
              </div>
          </div>
      
  )
}

export default Card
