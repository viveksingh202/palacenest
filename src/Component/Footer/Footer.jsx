import React from 'react';
import './Footer.css';
import { Link } from 'react-router-dom';

function Footer() {     
    return (
        <div id='footer'>
          <div className='footerstop'>
            <div className='box1'>
                <span id='contact1'>Contact Us</span>
                    <span>+911234567890</span>
                    <span>abc12345@gmail.com</span>
                    <span>Address,city,state,pincode</span>       
            </div>
            <div className='box2'>
                <span id='services'>Our Services</span>
                    <span>Home</span>
                    <span>Add Listing</span>
                    <span>Rent</span>
            </div>
            <div className='box3'>
                <span id='Quick'>Quick Link</span>
                    <span>Knowledge Base</span>
                    <span>FAQ</span>
                    <span>Contact</span>
            </div>
            <div className='box4'>
                <span id='logo'>Private Property Rental</span>
                   <Link to={'/Contact'}> <button>Contact Us</button></Link>
            </div>  
          </div>
          <div className='footerbottom'>
            <span>Privacy Policy</span>
            <span>Terms and Conditions</span>
            <span>Copyright @ 2024 Private Property Rental</span>
          </div>

        </div>
    );
}

export default Footer;