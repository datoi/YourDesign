import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';
import './Cart.css';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="cartPage">
        <div className="emptyCart">
          <h2>Your Cart is Empty</h2>
          <p>Add some products to get started!</p>
          <button onClick={() => navigate('/products')} className="shopNowBtn">
            Shop Now
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cartPage">
      <div className="cartContainer">
        <h1 className="cartTitle">Shopping Cart</h1>
        
        <div className="cartContent">
          <div className="cartItemsSection">
            {cartItems.map((item) => (
              <div key={item.id} className="cartItem">
                <div className="cartItemImage">
                  <img src={item.image} alt={item.name} />
                </div>
                
                <div className="cartItemDetails">
                  <h3 className="cartItemName">{item.name}</h3>
                  <p className="cartItemDescription">{item.description}</p>
                  <p className="cartItemPrice">${item.price.toFixed(2)}</p>
                </div>
                
                <div className="cartItemActions">
                  <div className="quantityControl">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="quantityBtn"
                    >
                      -
                    </button>
                    <span className="quantityDisplay">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="quantityBtn"
                    >
                      +
                    </button>
                  </div>
                  
                  <p className="cartItemSubtotal">
                    Subtotal: ${(item.price * item.quantity).toFixed(2)}
                  </p>
                  
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="removeBtn"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="cartSummary">
            <h2>Order Summary</h2>
            
            <div className="summaryRow">
              <span>Items:</span>
              <span>{cartItems.reduce((total, item) => total + item.quantity, 0)}</span>
            </div>
            
            <div className="summaryRow">
              <span>Subtotal:</span>
              <span>${getCartTotal().toFixed(2)}</span>
            </div>
            
            <div className="summaryRow">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            
            <div className="summaryDivider"></div>
            
            <div className="summaryRow totalRow">
              <span>Total:</span>
              <span>${getCartTotal().toFixed(2)}</span>
            </div>
            
            <button className="checkoutBtn">
              Proceed to Checkout
            </button>
            
            <button onClick={clearCart} className="clearCartBtn">
              Clear Cart
            </button>
            
            <button onClick={() => navigate('/products')} className="continueShoppingBtn">
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
