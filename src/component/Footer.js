// import React, { Component } from 'react';
import React from 'react';

// export class Footer extends Component {
  const Footer = () =>
  {
  const currrentYear = new Date().getFullYear();
  // render() {
    return (
      <div className='container-fluid bg-dark text-center ' >
        <div className="row">
            <div className="col-md-12 " style={{height:"50px",display:"flex",placeItems:"center",justifyContent:"center",color:"white"}} >
                <span className=''>&copy; COPYRIGHT {currrentYear} ALL RIGHTS RESERVED DEVELOPED BY ANENDRA SENGAR</span>
            </div>
        </div>
      </div>
    )
  }
// }

export default Footer