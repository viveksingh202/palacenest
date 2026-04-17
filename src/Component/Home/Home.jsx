import React from 'react';    
import './Home.css';
import { useContext } from "react";
import { DataContext } from "../../Context/Usercontext";
import Card from '../Card/Card';
import house1 from '../../assets/air2.jpg';   
import house2 from '../../assets/air3.jpg';
import house3 from '../../assets/air4.jpg';
import farmhouse from '../../assets/house2.jpg';
import farmhouse1 from '../../assets/house3.jpg';
import farmhouse2 from '../../assets/house4.jpg';
import farmhouse3 from '../../assets/house5.jpg';
import farmhouse4 from '../../assets/house6.jpg';
import farmhouse5 from '../../assets/house7.jpg';
import farmhouse6 from '../../assets/house8.jpg';
import farmhouse7 from '../../assets/house9.jpg';
import farmhouse8 from '../../assets/house10.jpg';
import sky from '../../assets/house11.jpg';
import sky1 from '../../assets/house12.jpg';
import sky2 from '../../assets/house13.jpg';
import sky3 from '../../assets/house14.jpg';
import sky4 from '../../assets/house15.jpg';
import sky5 from '../../assets/house16.jpg';
import sky6 from '../../assets/house17.jpg';
import sky7 from '../../assets/house18.jpg';
import sky8 from '../../assets/house19.jpg';
import sky9 from '../../assets/house20.jpg';
import sky10 from '../../assets/house21.jpg';
import sky11 from '../../assets/house22.jpg';

function Home() {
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
            }=useContext(DataContext);
    return (
        <div id='home'> 
    
        <Card image1={house1} image2={house2} image3={house3} title={"2BHK Villa in Jhansi"} price={"3,500"} /> 

        <Card image1={farmhouse} image2={farmhouse1} image3={farmhouse2} title={"1BHK Farmhouse in Goa"} price={"6,000"} /> 

        <Card image1={farmhouse3} image2={farmhouse4} image3={farmhouse5} title={"2BHK Farmhouse in Manali"} price={"8,000"} />  

        <Card image1={farmhouse6} image2={farmhouse7} image3={farmhouse8} title={"3BHK Luxury Farmhouse in Jaipur"} price={"12,000"} /> 

        <Card image1={sky} image2={sky1} image3={sky2} title={"3BHK Modern Villa in Bangalore"} price={"15,000"} /> 

        <Card image1={sky3} image2={sky4} image3={sky5} title={"4BHK Premium Villa in Mumbai"} price={"20,000"} /> 

        <Card image1={sky6} image2={sky7} image3={sky8} title={"5BHK Luxury Villa in Delhi"} price={"25,000"} />

        <Card image1={sky9} image2={sky10} image3={sky11} title={"6BHK Ultra Luxury Villa in Udaipur"} price={"30,000"} />

        {addListing? <Card image1={URL.createObjectURL(addImage1)} image2={URL.createObjectURL(addImage2)} image3={URL.createObjectURL(addImage3)} title={title} price={addPrice} />:""}

        </div>
    )
}

export default Home;