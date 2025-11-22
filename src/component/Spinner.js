// import React, { Component } from 'react';
import React from "react";
import Lodder from "./assets/img/loading.gif";

// export class Spinner extends Component {
  const Spinner = () =>
  {
  // render() {
    return (
      <div className="text-center" style={{width:"100%",height:"400px",display:"flex",justifyContent:"center",placeItems:"center"}}>
        <img src={Lodder} alt="Lodder" style={{width:"50px",height:"10px"}} />

      </div>
    )
  }


export default Spinner