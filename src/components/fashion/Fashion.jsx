import fashionData from "../data/fashionData"
import './Fashion.css';
import heart from "../../assets/heart.png";
import bag from "../../assets/Bag.png";



const Fashion = () => {
    
    
    return(
    <div>
        {fashionData.map(product => (
              <div key={product.id} className="itemList">
                <div className="itemOption">
                  <div className="heart"><img src={heart} alt="Heart icon" /></div>
                  <div className="bag"><img src={bag} alt="Bag icon" /></div>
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
            </div>
    )
}


export default Fashion