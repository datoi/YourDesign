import Login from "./components/login/Login.jsx";
import {BrowserRouter, Route, Routes} from "react-router-dom";
import HomePage from "./components/homepage/HomePage.jsx";
import './components/login/Login.css'
import Header from "./components/header/Header.jsx";
import Footer from "./components/footer/Footer.jsx";
import './App.css'
import AboutUs from "./components/aboutus/AboutUs.jsx";
import Products from "./components/products/Products.jsx";
import Contact from "./contact/Contact.jsx";
import Cart from "./components/cart/Cart.jsx";
import { CartProvider } from "./context/CartContext.jsx";



function App() {


    return (
        <CartProvider>
            <BrowserRouter>
                <Header/>
                <Routes>
                    <Route path='/' element={<HomePage/>}/>
                    <Route path='/login' element={<Login/>}/>
                    <Route path='/About' element={<AboutUs/>}/>
                    <Route path='/products' element={<Products/>}/>
                    <Route path="/contact" element={<Contact />}/>
                    <Route path="/cart" element={<Cart />}/>
                </Routes>
                <Footer/>
            </BrowserRouter>
        </CartProvider>
    )
}
export default App