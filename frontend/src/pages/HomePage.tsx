import React, { useState } from 'react';
import Navbar from '../components/Navbar';

const HomePage=()=>{
    return(
       <div className='landpage'>
         <Navbar/>
         <p>Hii This is Home Page !!</p>
       </div>
    ) 
}
export default HomePage;