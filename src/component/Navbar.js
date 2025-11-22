// import PropTypes from 'prop-types'
// import React, { Component } from "react";
import React from "react";
import { Link } from "react-router-dom";

// use for class based component 
// export class Navbar extends Component {

  // static propTypes = {};

  // replace to 
   const Navbar =()=> 
   {
  // render() {
    return (
      <>
        <nav className="navbar fixed-top  navbar-expand-lg bg-dark">
          <div className="container-fluid">
            <Link className="text-light navbar-brand" to="/">
              {/* PublicNews */}
              <img
                src="https://www.dthsat.com/images/Public-News-Logo.png"
                style={{ width: "100px", height: "35px" }}
                alt=""
              />
            </Link>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="/newsnavbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div
              className="collapse navbar-collapse"
              id="navbarSupportedContent"
            >
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <Link className="text-light nav-link active" style={{textTransform:"capitalize",fontWeight:"400"}} aria-current="page" to="/">
                    Home
                  </Link>
                </li>
   
                  <li className="nav-item"><Link className="text-light nav-link" style={{textTransform:"capitalize",fontWeight:"400"}} to="/">business</Link></li>
                  <li className="nav-item"><Link className="text-light nav-link" style={{textTransform:"capitalize",fontWeight:"400"}}  to="/entertainment">entertainment</Link></li>
                  <li className="nav-item"><Link className="text-light nav-link" style={{textTransform:"capitalize",fontWeight:"400"}}  to="/general">general</Link></li>
                  <li className="nav-item"><Link className="text-light nav-link" style={{textTransform:"capitalize",fontWeight:"400"}}  to="/health">health</Link></li>
                  <li className="nav-item"><Link className="text-light nav-link" style={{textTransform:"capitalize",fontWeight:"400"}}  to="/science">science</Link></li>
                  <li className="nav-item"><Link className="text-light nav-link" style={{textTransform:"capitalize",fontWeight:"400"}}  to="/sports">sports</Link></li>
                  <li className="nav-item"><Link className="text-light nav-link" style={{textTransform:"capitalize",fontWeight:"400"}}  to="/technology">technology</Link></li>
                  
                {/* <li className="nav-item dropdown">
                  <Link
                    className="nav-link dropdown-toggle text-light"
                    to="/"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    Dropdown
                  </Link>
                  <ul className="dropdown-menu">
                    <li>
                      <Link className=" dropdown-item" to="/">
                        business
                      </Link>
                    </li>
                    <li>
                      <Link className=" dropdown-item" to="/">
                        entertainment
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/">
                        general
                      </Link>
                    </li>
                    <li>
                      <Link className=" dropdown-item" to="/">
                        health
                      </Link>
                    </li>
                    <li>
                      <Link className=" dropdown-item" to="/">
                        science
                      </Link>
                    </li>
                    <li>
                      <Link className=" dropdown-item" to="/">
                        sports
                      </Link>
                    </li>
                    <li>
                      <Link className=" dropdown-item" to="/">
                        technology
                      </Link>
                    </li>
                    
                    <li>
                      <hr className="dropdown-divider" />
                    </li>
                    <li>
                      <Link className=" dropdown-item" to="/">
                        Coming Soon ...!
                      </Link>
                    </li>
                  </ul>
                </li> */}
                {/* <li className="nav-item">
                <Link className="text-light nav-link disabled">Disabled</Link>
              </li> */}
              </ul>
              {/* <form className="d-flex" role="search">
                <input
                  className="form-control me-2"
                  type="search"
                  placeholder="Search"
                  aria-label="Search"
                />
                <button className="btn btn-outline-success" type="submit">
                  Search
                </button>
              </form> */}
            </div>
          </div>
        </nav>
      </>
    );
  }


export default Navbar;
