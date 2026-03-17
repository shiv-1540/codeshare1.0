import React, { useState } from 'react';
import './LoginPage.scss'
import Navbar from '../components/Navbar';

const LoginPage=()=>{
   const [username,setUsername]=useState("");
   const [password,setPassword]=useState("");
   const [error,setError]=useState("");

  const handleLogin=async (event: { preventDefault: () => void; })=>{
     event.preventDefault();
      if(!username || !password){
        setError("Please enter both username & password !");
        return ;
      }
      console.log("Login Sucessfull with username:-",username," Password:- ",password);
      try{

      }
      catch (err){
        setError("An error ocuured please try again");
        console.log(err);
      }
    }
    return(

       <div className='logincontainer'>
            <Navbar/>
            <h2>App Login</h2>
            <form onSubmit={handleLogin}>
                 <div className="form-group">
                     <label htmlFor="username">UserName</label>
                     <input type="text" value={username} onChange={(e)=>setUsername(e.target.value)} required/>
                 </div>
                 <div className="form-group">
                      <label htmlFor="password">Password</label>
                      <input type="password" value={password} onChange={(e)=> setPassword(e.target.value)} required/>
                 </div>
                 <button type='submit'>Login</button>
                 {error && <p className='error-message'>{error}</p>}
            </form>
       </div>
    ) 
}
export default LoginPage;