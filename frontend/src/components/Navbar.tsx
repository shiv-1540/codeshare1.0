import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './navabar.scss';

const Navbar=()=>{
    return(
       <nav className='navbar'>
          <Link to="/" >Landing</Link>
          <Link to="/signup" >SignUp</Link>
          <Link to="/login" >Login</Link>
          <Link to="/home" >Home</Link>
       </nav>
    ) 
}
export default Navbar;