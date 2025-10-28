import React from 'react';
import { Link } from 'react-router-dom';
import "./Footer.css";
const Footer = () => {
  return (
    <footer className="bg-black text-white py-10 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
        
        <div>
          <h2 className="text-red-400 font-bold mb-2">Quantum Core</h2>
          <p>Your trusted partner for PC solutions, laptops, and accessories.</p>
        </div>

        
        <div>
          <h2 className="text-red-400 font-bold mb-2">Products</h2>
          <ul className="space-y-1">
            <li>Laptops</li>
            <li>Computers</li>
            <li>Accessories</li>
          </ul>
        </div>

        <div>
          <h2 className="text-red-400 font-bold mb-2">Services</h2>
          <ul className="space-y-1">
            <li>Repair Services</li>
            <li>Installment Plans</li>
            <li>Payment Methods</li>
          </ul>
        </div>

     
        <div>
          <h2 className="text-red-400 font-bold mb-2">Contact</h2>
          <p className="mb-1">+94 714 576 576</p>
          <p>Online Store</p>
          <p>Contact Us</p>
        </div>
      </div>

     
      <div className="text-center text-xs text-gray-400 mt-10">
        © 2024 Quantum Core PC Solutions. All rights reserved.
      </div>
    </footer>
  );
};
export default Footer;

