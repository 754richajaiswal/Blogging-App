import React from 'react'
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
        <div className="navbar-container">
            <h2 className="logo">BlogSpace</h2>

            <div className="nav-links">
               <Link to="/getall"> 
               <button className="nav-btn">
                    Home
                </button></Link>
               <Link to="/create"> <button className="nav-btn">
                    Create Post
                </button></Link>
            </div>
        </div>
    </nav>
  )
}

export default Navbar;
