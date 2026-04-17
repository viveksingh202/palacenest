import React from 'react';
import './Card.css'; 

function Card({ image1, image2, image3, title, price }) {
    return (
        <div className='card'>     
            <div className='images'>
                <img src={image1} alt="img1" />
                <img src={image2} alt="img2" />
                <img src={image3} alt="img3" />
            </div>
            <span className='cardspan1'>{title}</span>
            <span className='cardspan2'>₹ {price} / Month </span>
        </div>
    );
}

export default Card;