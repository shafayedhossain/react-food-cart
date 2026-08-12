import React, { use, useState } from 'react';
import SingleFood from '../SingleFood/SingleFood';
import Cart from '../Cart/Cart';
 import { ToastContainer, toast } from 'react-toastify';
const FoodSection = ({foodDataRes}) => {
    console.log(foodDataRes)
    const data = use(foodDataRes)
   const foods = data.meals
     console.log(foods);
     const [cart , setCart] =useState([]) 

     const addToCart = (foodData) =>{
         setCart([...cart, foodData])
     }

     const handleOrder =()=>{
        setCart([]);
       toast("Wow so easy!")
     }
    return (
        <div className='food-container-parent'>
            <div className='foods-container' style={{width: "75%"}}>
           {
            foods.map(food => <SingleFood addToCart={addToCart} food ={food}></SingleFood>)
           }
        </div>
      
        <div style={{backgroundColor:'cyan', width:"25%",textAlign:"center"}}>
     <h1>Cart</h1>
    <Cart cart={cart}></Cart>
    <button onClick={handleOrder}>Order</button>
 
        </div>
          <ToastContainer />
        </div>
    );
};

export default FoodSection;