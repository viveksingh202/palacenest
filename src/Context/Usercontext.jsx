import React, { createContext, useState } from 'react';

export let DataContext = createContext();

function Usercontext({ children }) {
    let [title,setTitle] = useState("");
    let [addListing,setAddListing] = useState(false);
    let [addImage1,setAddImage1] = useState(null);
    let [addImage2,setAddImage2] = useState(null);
    let [addImage3,setAddImage3] = useState(null);
    let [addPrice,setAddPrice] = useState("");

    let value = {
        title,setTitle,
        addListing,setAddListing,
        addImage1,setAddImage1,
        addImage2,setAddImage2,
        addImage3,setAddImage3,
        addPrice,setAddPrice
    };

    return (
        <DataContext.Provider value={value}>
            {children}
        </DataContext.Provider>
    );
}

export default Usercontext;