import React from 'react';
import './Listing.css'; 
import { useContext } from 'react';
import { DataContext } from "../../Context/Usercontext";
import { IoMdAddCircleOutline } from "react-icons/io";
function Listing() {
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
       <div id='Listing'
        onSubmit={(e)=>{
            e.preventDefault();
            alert("Listing Added Successfully...");
            setAddListing(true);
    }}>
          
            <form action ="">
                    <span id='listingtitle'>Add Your Listing</span>
                    <div className="list"> 
                    <label htmlFor="title">Title</label>
                    
                    <input type="text" id='title' placeholder='Enter your listing title' required onChange={(e) => setTitle(e.target.value)} value={title} />
                    </div>
                    <div className="list">
                    <label htmlFor="des">Description</label>
                    <textarea id='des' placeholder='Enter your listing description' required ></textarea>
                    </div>
                    <div className="list">
                    <label htmlFor="img1">Image1</label> 
                    <input type="file" id='img1' placeholder='Enter image URL' required onChange={(e) => setAddImage1(e.target.files[0])} />
                    </div>
                     <div className="list">
                    <label htmlFor="img2">Image2</label> 
                    <input type="file" id='img2' placeholder='Enter image URL' required onChange={(e) => setAddImage2(e.target.files[0])}   />
                    </div>
                     <div className="list">
                    <label htmlFor="img3">Image3</label> 
                    <input type="file" id='img3' placeholder='Enter image URL' required onChange={(e) => setAddImage3(e.target.files[0])} />
                    </div>
                    <div className="list">
                    <label htmlFor="price">Price</label> 
                    <input type="text" id='price' placeholder='Enter your listing price' required onChange={(e) => setAddPrice(e.target.value)} />
                    </div>
                    <div className="list">
                    <label htmlFor="loc">Location</label> 
                    <input type="text" id='loc' placeholder='Enter your listing location' required  />
                    </div>
                    <button id='listingbtn'>Add<IoMdAddCircleOutline /></button> 
            </form>
        </div> 
        )

}

export default Listing; 
