import slide from '../../assets/slide.png';
import slide2 from '../../assets/slide2.jpg';
import slide3 from '../../assets/slide3.jpg';
import glasses from '../../assets/glasses.png'
import heart from '../../assets/heart.png'
import bag from '../../assets/Bag.png'
import './HomePage.css'
import { useState, useEffect } from 'react';
import popularData from '../data/popularData'; 
import ProductDetail from '../producdetail/productDetail';

const HomePage = () => {
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [currentSlide, setCurrentSlide] = useState(0);
    
    const slides = [slide, slide2, slide3];

    // Auto-slide every 3 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 3000);

        return () => clearInterval(interval);
    }, [slides.length]);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    return (
        <>
            <body className='homeBody'>
            <div className="slider-container">
                <button className="slider-btn prev-btn" onClick={prevSlide}>
                    &#10094;
                </button>
                
                <div className="slider-wrapper">
                    {slides.map((slideImg, index) => (
                        <img 
                            key={index}
                            className={`slide ${index === currentSlide ? 'active' : ''}`}
                            src={slideImg} 
                            alt={`Slide ${index + 1}`}
                        />
                    ))}
                </div>

                <button className="slider-btn next-btn" onClick={nextSlide}>
                    &#10095;
                </button>

                <div className="slider-dots">
                    {slides.map((_, index) => (
                        <span
                            key={index}
                            className={`dot ${index === currentSlide ? 'active' : ''}`}
                            onClick={() => goToSlide(index)}
                        ></span>
                    ))}
                </div>
            </div>

            <div>
                <h1 className='homeTitle'>Popular Collection</h1>
            </div>
            <div className='itemListBox'>
            {selectedProduct ? (
          <ProductDetail product={popularData.find(p => p.id === selectedProduct)} />
             )
               : (<>{popularData.map(product =>(
                    <div key={product.id} className="itemList">
                                    <div className="itemOption">
                                      <div className="heart"><img src={heart} alt="Heart icon" /></div>
                                      <div className="bag"><img src={bag} alt="Bag icon" /></div>
                                    </div>
                    
                                    <div className="itemImage">
                                      <img style={{width: "294px", height: '156px'}} src={product.image} alt={product.name} />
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

                ) )}</>)}
            </div>
            </body>
        </>
    )
}

export default HomePage