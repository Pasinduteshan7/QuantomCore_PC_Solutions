import React from "react";

import "./Laptop.css";
import { useContext } from "react";

import { useCart } from "../context/CartContext";


 const Laptop = () => {
    const { addToCart } = useCart();
  const laptops = [
    { id: 1, 
      name: "MSI Katana 15 Gaming", 
      brand: "MSI", price: "LKR 285,000", 
      originalPrice: "LKR 320,000", 
      specs: "Intel i7-12700H, 16GB RAM, RTX 4060", 
      image:  "/images/images.jpg",
    
      discount: "11% OFF", 
      itemCode: "M4060", 
      category: "Gaming" },
    { id: 2, 
      name: "MSI Stealth 17 Studio", 
      brand: "MSI", 
      price: "LKR 420,000", 
      originalPrice: "LKR 465,000", 
      specs: "Intel i9-12900H, 32GB RAM, RTX 4070", 
      image: "/images/blk_sitewide_400x400.webp", 
      
      discount: "10% OFF", 
      itemCode: "M4070", 
      category: "Gaming" },
   
    {
      id: 3,
      name: "MSI Raider GE78 HX",
      brand: "MSI",
      price: "LKR 520,000",
      originalPrice: "LKR 580,000",
      specs: "Intel i9-13980HX, 32GB DDR5, RTX 4080",
      image: "/images/blk_sitewide_400x400.webp", 
      
      discount: "10% OFF",
      itemCode: "M4080",
      category: "Gaming"
    },
    
    {
      id: 4,
      name: "ASUS ROG Strix G15",
      brand: "ASUS ROG",
      price: "LKR 285,000",
      originalPrice: "LKR 320,000",
      specs: "AMD Ryzen 7 6800H, 16GB RAM, RTX 4060",
      image: "/images/d7ec1f7de89e80aefde7da3d55eabaf4.webp", 
     
      discount: "11% OFF",
      itemCode: "R4060",
      category: "Gaming"
    },
    {
      id: 5,
      name: "ASUS ROG Zephyrus G14",
      brand: "ASUS ROG",
      price: "LKR 365,000",
      originalPrice: "LKR 400,000",
      specs: "AMD Ryzen 9 6900HS, 16GB RAM, RTX 4070",
      image: "/images/images (6).jpg", 
     
      discount: "9% OFF",
      itemCode: "R4070",
      category: "Gaming"
    },
    {
      id: 6,
      name: "ASUS ROG Strix SCAR 17",
      brand: "ASUS ROG",
      price: "LKR 485,000",
      originalPrice: "LKR 540,000",
      specs: "Intel i9-12900H, 32GB RAM, RTX 4080",
      image: "/images/d7ec1f7de89e80aefde7da3d55eabaf4.webp", 
      
      discount: "10% OFF",
      itemCode: "R4080",
      category: "Gaming"
    },

    {
      id: 7,
      name: "HP Omen 16 Gaming",
      brand: "HP Omen",
      price: "LKR 275,000",
      originalPrice: "LKR 310,000",
      specs: "Intel i7-12700H, 16GB RAM, RTX 4060",
      image: "/images/images (6).jpg", 
     
      discount: "11% OFF",
      itemCode: "H4060",
      category: "Gaming"
    },
    {
      id: 8,
      name: "HP Victus 15 Gaming",
      brand: "HP Victus",
      price: "LKR 195,000",
      originalPrice: "LKR 220,000",
      specs: "AMD Ryzen 5 5600H, 16GB RAM, RTX 3050",
      image: "/images/images (6).jpg", 
      
      discount: "11% OFF",
      itemCode: "H3050",
      category: "Gaming"
    },
    {
      id: 9,
      name: "HP Omen 17 Pro",
      brand: "HP Omen",
      price: "LKR 385,000",
      originalPrice: "LKR 425,000",
      specs: "Intel i7-12700H, 32GB RAM, RTX 4070",
      image: "/images/images (6).jpg", 
     
      discount: "9% OFF",
      itemCode: "H4070",
      category: "Gaming"
    },
  
    {
      id: 10,
      name: "ASUS VivoBook 15",
      brand: "ASUS",
      price: "LKR 125,000",
      originalPrice: "LKR 140,000",
      specs: "Intel i5-1135G7, 8GB RAM, 512GB SSD",
      image: "/images/images (6).jpg", 
     
      discount: "11% OFF",
      itemCode: "A1135",
      category: "Business"
    },
    {
      id: 11,
      name: "ASUS ZenBook 14",
      brand: "ASUS",
      price: "LKR 185,000",
      originalPrice: "LKR 210,000",
      specs: "Intel i5-1235U, 16GB RAM, 512GB SSD",
      image: "/images/images (5).jpg", 

      discount: "12% OFF",
      itemCode: "A1235",
      category: "Ultrabook"
    },
    
    {
      id: 12,
      name: "Dell Latitude 5530",
      brand: "Dell",
      price: "LKR 165,000",
      originalPrice: "LKR 185,000",
      specs: "Intel i5-1235U, 16GB RAM, 512GB SSD",
      image: "/images/images (5).jpg",      
      discount: "11% OFF",
      itemCode: "D5530",
      category: "Business"
    },
    {
      id: 13,
      name: "HP EliteBook 850",
      brand: "HP",
      price: "LKR 195,000",
      originalPrice: "LKR 220,000",
      specs: "Intel i5-1235U, 16GB RAM, 512GB SSD",
      image: "/images/images (5).jpg",      
      discount: "11% OFF",
      itemCode: "H8500",
      category: "Business"
    },
    {
      id: 14,
      name: "Lenovo ThinkPad X1 Carbon",
      brand: "Lenovo",
      price: "LKR 285,000",
      originalPrice: "LKR 320,000",
      specs: "Intel i7-1255U, 16GB RAM, 1TB SSD",
      image: "/images/images (5).jpg",     
      discount: "11% OFF",
      itemCode: "L1255",
      category: "Business"
    },
    {
      id: 15,
      name: "Acer Aspire 5",
      brand: "Acer",
      price: "LKR 95,000",
      originalPrice: "LKR 110,000",
      specs: "Intel i3-1215U, 8GB RAM, 256GB SSD",
       image: "/images/images (5).jpg",
       discount: "14% OFF",
      itemCode: "C1215",
      category: "Budget"
    },
    {
      id: 16,
      name: "Lenovo IdeaPad 3",
      brand: "Lenovo",
      price: "LKR 75,000",
      originalPrice: "LKR 85,000",
      specs: "AMD Ryzen 3 5300U, 8GB RAM, 256GB SSD",
       image: "/images/images (5).jpg",
      discount: "12% OFF",
      itemCode: "L5300",
      category: "Budget"
    }
  ];

  const accessories = [
    { 
      id: 101, 
      name: "Gaming Laptop Backpack", 
      brand: "ASUS ROG", 
      price: "LKR 8,500", 
      originalPrice: "LKR 9,500", 
      specs: "17-inch laptop compartment, RGB lighting", 
       image: "/images/downloadd.jpg",
      discount: "11% OFF", 
      itemCode: "B1700", 
      category: "Bags" },
    { id: 102, name: "Professional Laptop Bag", brand: "HP", price: "LKR 6,500", originalPrice: "LKR 7,500", specs: "15.6-inch laptop sleeve, multiple pockets", image: "https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=500", available: true, discount: "13% OFF", itemCode: "B1560", category: "Bags" },
    
    {
      id: 103,
      name: "Adjustable Laptop Stand",
      brand: "Generic",
      price: "LKR 4,500",
      originalPrice: "LKR 5,000",
      specs: "Aluminum alloy, adjustable height",
      image: "/images/images (5).jpg",
      discount: "10% OFF",
      itemCode: "S4500",
      category: "Stands"
    },
    {
      id: 104,
      name: "Gaming Laptop Cooling Pad",
      brand: "Cooler Master",
      price: "LKR 7,500",
      originalPrice: "LKR 8,500",
      specs: "RGB fans, USB hub, adjustable speed",
      image: "/images/images (16).jpg",
      discount: "12% OFF",
      itemCode: "C7500",
      category: "Cooling"
    },
    
    {
      id: 105,
      name: "Portable SSD 1TB",
      brand: "Samsung T7",
      price: "LKR 22,000",
      originalPrice: "LKR 25,000",
      specs: "USB 3.2, 1050 MB/s read speed",
       image: "/images/images (1).jpg",
      discount: "12% OFF",
      itemCode: "T7100",
      category: "Storage"
    },
    {
      id: 106,
      name: "External HDD 2TB",
      brand: "WD Elements",
      price: "LKR 12,500",
      originalPrice: "LKR 14,000",
      specs: "USB 3.0, portable design",
       image: "/images/images (1).jpg",
      discount: "11% OFF",
      itemCode: "W2000",
      category: "Storage"
    },
   
    {
      id: 107,
      name: "Universal Laptop Charger",
      brand: "Generic",
      price: "LKR 5,500",
      originalPrice: "LKR 6,500",
      specs: "90W, multiple tips included",
       image: "/images/download (4).jpg",
      discount: "15% OFF",
      itemCode: "P9000",
      category: "Power"
    },
   
    
  ];

  const allProducts = [...laptops, ...accessories];
  const categories = ["All", "Gaming", "Business", "Ultrabook", "Budget", "Bags", "Stands", "Cooling", "Storage", "Power", "Memory"];

  return (
    <div className="laptops-page">
      <div className="container">
        <h1 className="page-title">Laptops</h1>
         <div className="category-buttons">
          {categories.map((cat) => (
            <button key={cat} className="category-btn">{cat}</button>
          ))}
        </div>
        <div className="product-grid">
          {laptops.map((product) => (
            <div key={product.id} className="product-card">
              <span className="badge discount">{product.discount}</span>
              <span className="badge category">{product.category}</span>
              <img src={product.image} alt={product.name} className="product-image" />
              <div className="product-info">
                <span className="brand">{product.brand}</span>
                <h3 className="product-name">{product.name}</h3>
                <p className="specs">{product.specs}</p>
                <p className="original-price">LKR {product.originalPrice}</p>
                <p className="price">LKR {product.price}</p>
                <p className="item-code">Item Code: {product.itemCode}</p>
              </div>
              <button
                onClick={() => addToCart(product)}
                className="Addtocart-btn"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Laptop;