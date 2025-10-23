import React from "react";
import "./ProductGrid.css";

export default function ProductGrid() {
  const products = [
    { id: 1, name: "bunny", image: "/images/bag1.jpg" },
    { id: 2, name: "school bag", image: "/images/bag.jpg"},
    { id: 3, name: "name tag", image: "/images/bag3.jpg"},
    { id: 4, name: "mini purse", image: "/images/bag4.jpg"},
    { id: 5, name: "old fashion purse ", image: "/images/bag5.jpg"},
    { id: 6, name: "carry bag", image: "/images/bag6.jpg"},
  ];

  return (
    <div className="product-grid">
      {products.map((product) => (
        <div className="product-card" key={product.id}>
          <div className="product-image-container">
            <img src={product.image} alt={product.name} />
            <div className="wishlist-icon">♡</div>
          </div>
          <div className="product-info">
            <div className="product-title">{product.name}</div>
            <div className="product-login">
              <a href="#">Sign in</a> or Create an account to see pricing
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}