import React, { useContext } from 'react';
import './Houses.css';   
import { DataContext } from "../../Context/Usercontext";
import Card from '../Card/Card';

import house1 from '../../assets/air2.jpg';   
import house2 from '../../assets/air3.jpg';
import house3 from '../../assets/air4.jpg';

import farmhouse3 from '../../assets/house5.jpg';
import farmhouse4 from '../../assets/house6.jpg';
import farmhouse5 from '../../assets/house7.jpg';

import farmhouse6 from '../../assets/house8.jpg';
import farmhouse7 from '../../assets/house9.jpg';
import farmhouse8 from '../../assets/house10.jpg';

import sky9 from '../../assets/house20.jpg';
import sky10 from '../../assets/house21.jpg';
import sky11 from '../../assets/house22.jpg';

function Houses() {
    let {
        title,
        setTitle,
        addListing,
        setAddListing,
        addImage1,  
        setAddImage1,
        addImage2,
        setAddImage2,
        addImage3,
        setAddImage3,
        addPrice,
        setAddPrice
    } = useContext(DataContext);

    return (
        <div id='houses'>
           
            <Card image1={farmhouse3} image2={farmhouse4} image3={farmhouse5} title={"2BHK Farmhouse in Manali"} price={"8,000"} /> 
            <Card image1={farmhouse6} image2={farmhouse7} image3={farmhouse8} title={"3BHK Luxury Farmhouse in Jaipur"} price={"12,000"} />
            <Card image1={sky9} image2={sky10} image3={sky11} title={"6BHK Ultra Luxury Villa in Udaipur"} price={"30,000"} />
             <Card image1={house1} image2={house2} image3={house3} title={"2BHK Villa in Jhansi"} price={"3,500"} />
        </div>
    );
}

export default Houses;