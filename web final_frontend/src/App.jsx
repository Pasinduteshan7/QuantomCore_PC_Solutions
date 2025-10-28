import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './pages/Header'; 
import Footer from './pages/Footer';
import Home from './pages/Home';
import Cart  from './pages/Cart';
import Laptop  from './pages/Laptop';
import  Computers  from './pages/Computers';
import  Login  from './pages/Login';
import { CartProvider } from "./context/CartContext";
import Register from './pages/Register';

import './App.css'




function App() {
  const [count, setCount] = useState(0)

  return (
    <CartProvider>
   <Router>
        <div className="min-h-screen bg-white"> 
         <Header />
         <main>
          <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/laptop" element={<Laptop />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/computers" element={<Computers />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/Register" element={<Register />} />
            </Routes>


         </main>

        <Footer />
        </div>
        </Router>
        </CartProvider>
  )
}

export default App
