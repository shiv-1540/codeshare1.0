import React, { useState } from 'react';
import './LoginPage.scss'
import Navbar from '../components/Navbar';

const SignUpPage=()=>{
   const [name,setName]=useState("");
   const [username,setUsername]=useState("");
   const [email,setEmail]=useState("");
   const [password,setPassword]=useState("");
   const [error,setError]=useState("");

  const handleLogin=async (event: { preventDefault: () => void; })=>{
     event.preventDefault();
      if(!name){
        setError("Please enter password!");
        return ;
      }
      if(!email){
        setError("Please enter password!");
        return ;
      }
      if(!username){
        setError("Please enter username!");
        return ;
      }
      if(!password){
        setError("Please enter password!");
        return ;
      }
     
      console.log("SignUp Sucessfull with name:-",name," Username:-",username," Password:- ",password," email:- ",email);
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
            <h2>App SignUp</h2>
            <form onSubmit={handleLogin}>
                 <div className="form-group">
                     <label htmlFor="Name">Name</label>
                     <input type="text" value={name} onChange={(e)=>setName(e.target.value)} required/>
                 </div>
                 <div className="form-group">
                      <label htmlFor="Email">Email</label>
                      <input type="email" value={email} onChange={(e)=> setEmail(e.target.value)} required/>
                 </div>
                 <div className="form-group">
                     <label htmlFor="username">UserName</label>
                     <input type="text" value={username} onChange={(e)=>setUsername(e.target.value)} required/>
                 </div>
                 <div className="form-group">
                      <label htmlFor="password">Password</label>
                      <input type="password" value={password} onChange={(e)=> setPassword(e.target.value)} required/>
                 </div>
                 <button type='submit'>SignUp</button>
                 {error && <p className='error-message'>{error}</p>}
            </form>
       </div>
    ) 
}
export default SignUpPage;