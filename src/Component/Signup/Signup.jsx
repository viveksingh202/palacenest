import React from 'react'
import './Signup.css'; 
import { MdOutlinePersonAddAlt1 } from "react-icons/md"; 
function Signup() {
    return (
        <div id='signup'
         onSubmit={(e)=>{
           
            alert("SignupSuccessfully...");
         }}
        >
             <form action ="">
            <span id='signuptitle'>Signup Page</span>
                <div className="list"> 
                <label htmlFor="name">UserName</label>
                <input type="text" id='username' placeholder='Enter your username' required />
                </div>
                <div className="list">
                <label htmlFor="email">Email</label>
                <input type="text" id='email' placeholder='Enter your email' required />
                </div>
                <div className="list">
                <label htmlFor="pass1">Password</label> 
                <input type="password" id='pass1' placeholder='Enter your password' required />
                </div>
                <div className="list">
                <label htmlFor="conpass1">Confirm Password</label> 
                <input type="password" id='conpass1' placeholder='Confirm your password' required />
                </div>
                <button id='signupbtn'>Signup </button> 
            </form>
        </div>
       
    );

}  
export default Signup; 
