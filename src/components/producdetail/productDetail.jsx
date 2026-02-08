import './productDetail.css'
import Tag from "../../assets/Tag.png";
import Bag from "../../assets/Bag.png";
import { useCart } from '../../context/CartContext';
import { useState } from 'react';

const ProductDetail = ({ product }) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  return (
    <div className="productDetail">
      <div className="productImages">
        <img src={product.image} alt="Main product view" className="mainImage" />
      </div>
      
      <div className="productInfo">
        <h2>{product.name}</h2>
        
        <div className="priceTag">
          <img src={Tag} alt="Price tag" />
          <h3>${product.price}</h3>
        </div>
        
        <p>{product.description}</p>
        
        <div className="quantitySelector">
          <label>Quantity:</label>
          <div className="quantityControls">
            <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
            <span>{quantity}</span>
            <button onClick={() => setQuantity(quantity + 1)}>+</button>
          </div>
        </div>
        
        <div className="actionButtons">
          <button className="addToBag" onClick={handleAddToCart}>
            <img src={Bag} alt="Shopping bag" />
            Add to Bag
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
