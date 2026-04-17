import React from 'react';
import './Contact.css';
import { TbFileLike } from "react-icons/tb";

function Contact() {
    return (
        <div id='contact'>
          <form action ="https://formspree.io/f/xkokrwye" method='POST' id='contactform'>
          <span id='logintitle'>Contact Page</span>
                <div className="list"> 
                <label htmlFor="name1">UserName</label>
                <input name="username" type="text" id='name1' placeholder='Enter your username' required />
                </div>
                <div className="list">
                <label htmlFor="email">Email</label>
                <input name="mail" type="text" id='email' placeholder='Enter your email' required />
                </div>
                 <div className="list">
                <label htmlFor="mess">Message</label>
                <textarea name="message" id='mess' placeholder='Enter your message' required ></textarea>
                </div>
                <button id='contactbtn'>Submit <TbFileLike /></button> 
                </form>  
        </div>
    );
}

export default Contact;