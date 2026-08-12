import React from 'react';
import navImg from "../assets/harvest-rice.jpg"

const Navbar = () => {
    return (
        <nav className='nav-container'>
        <div className='nav-left'>
        <img src={navImg} alt="" />
         <p>Meal hub</p>
      </div>
      <div className='nav-right'>
    <p>Home</p>
    <p>About</p>
    <p>Contact</p>
    <p>Order</p>
    <p>Blocks</p>
      </div>
      </nav>
    );
};

export default Navbar;