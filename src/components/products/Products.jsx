import './Product.css';
import downArrow from '../../assets/DownArrow.png';
import { useState } from "react";
import heart from "../../assets/heart.png";
import bag from "../../assets/Bag.png";
import ProductDetail from '../producdetail/productDetail';
import productsData from '../data/productsData';
import fashionData from '../data/fashionData';
import classicData from '../data/classicData';
import retroData from '../data/retroData';
import computerVisionData from '../data/computerVisionData';
import { useCart } from '../../context/CartContext';

const Products = () => {
  const [selectedProduct, setSelectedProduct] = useState(null)
  const { addToCart } = useCart();

const [category, setCategory] = useState('default');  
  const categoryDataMap = {
  default: productsData,
  fashion: fashionData,
  classic: classicData,
  retro: retroData,
  computerVision: computerVisionData,
};
  
const handleCategoryClick = (cat) => {
  setSelectedProduct(null);
  setCategory(cat);
};
const currentData = categoryDataMap[category] || productsData;
  return (
    <div className='productBody'>
      <nav className='listNav'>
        <div className='listBarBox'>
          
          <li className={`barOption ${category === 'default' ? 'selected' : ''}`} onClick={() => handleCategoryClick('default')}>All</li>
          <li className={`barOption ${category === 'fashion' ? 'selected' : ''}`} onClick={() => handleCategoryClick('fashion')}>Fashion</li>
          <li className={`barOption ${category === 'classic' ? 'selected' : ''}`} onClick={() => handleCategoryClick('classic')}>Classic</li>
          <li className={`barOption ${category === 'retro' ? 'selected' : ''}`}onClick={() => handleCategoryClick('retro')}>Retro</li>
          <li className={`barOption ${category === 'computerVision' ? 'selected' : ''}`} onClick={() => handleCategoryClick('computerVision')}>Computer/Vision</li> 
          
        </div>
      </nav>

      <div className='itemListBox'>
        {selectedProduct ? (
          <ProductDetail product={currentData.find(p => p.id === selectedProduct)} />
        ) : (
          <>
            {currentData.map(product => (
              <div key={product.id} className="itemList">
                <div className="itemOption">
                  <div className="heart"><img src={heart} alt="Heart icon" /></div>
                  <div className="bag" onClick={() => addToCart(product)}>
                    <img src={bag} alt="Bag icon" />
                  </div>
                </div>

                <div className="itemImage">
                  <img style={{width: "294px", height: '156px'}}src={product.image} alt={product.name} />
                </div>

                <div className="itemInfo">
                  <div className="itemPriceBox">
                    <h3 className="itemPrice">${product.price}</h3>
                  </div>
                  <div className="itemDescriptionBoxx">
                    <p className="itemDescription">{product.name}</p>
                  </div>
                  <div className="itemButtonBox">
                    <button onClick={() => setSelectedProduct(product.id)} className="itemButton">
                      Shop Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
};

export default Products;