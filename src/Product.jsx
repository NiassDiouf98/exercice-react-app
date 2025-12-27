import React, { useState } from "react";
import './Product.css';


function Product({ name, price, description }) {
const [count, setCount] = useState(0);
  return (
    <div className="product-card">
      <h2 className="product-name">{name}</h2>
      <p className="product-description">{description}</p>
      <p className="product-price">Price: ${price}</p>
      <button onClick={() => setCount(count + 1)}>Incrémenter</button>
      <h3>Compteur { count }</h3>
      <button onClick={() => setCount(count - 1)}>Décrementer</button>
    </div>
  );
}

export default Product;