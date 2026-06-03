import 'bootstrap/dist/css/bootstrap.min.css';
import Header from "./components/Header";
import Footer from './components/footer';
import Home from './pages/Home';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import About from './pages/About';
import Contact from './pages/contact';
import Login from './pages/Login';
import Register from './pages/Register';
import Products from './pages/products';
import ProductDetails from './pages/ProductDetails';
import PageNotFound from './pages/PageNotFound';
import { useState } from 'react';
import Cart from './pages/Cart';

function App(){
  const products = [
    {
      id: 1,
      name: "CHANEL PERFUME",
      description: "Chanel perfumes are iconic fragrances that embody elegance, sophistication, and timeless luxury, each crafted with high-quality ingredients to create distinct olfactory experiences.",
      price: 1000000,
      image: "https://i.pinimg.com/736x/30/68/43/3068433c5201f7e45675002f77c6dba4.jpg"
    },

    {
      id: 2,
      name: "DIOR LIP OIL",
      description: "DIOR lip oil is a luxurious skincare product that hydrates and nourishes the lips, leaving them soft and supple.",
      price: 1000000,
      image: "https://i.pinimg.com/736x/a5/ca/75/a5ca75ccd5eaedfa6bb7d9a4a2120473.jpg"
    },

    {
      id:3,
      name: "DIOR PERFUME",
      description: "DIOR perfumes are iconic fragrances that embody elegance, sophistication, and timeless luxury, each crafted with high-quality ingredients to create distinct olfactory experiences.",
      price: 3000000,
      image: "https://i.pinimg.com/1200x/45/b4/34/45b4342d5f6e45ce4a0085569ee6fe12.jpg"
    }

  ];

  const [cart, setCart] = useState([]);
  return (

    <>


    <BrowserRouter>

    <Header/>
    <Routes>
      
     <Route path="/" element={<Home products={products}/>}/>
     <Route path="/about" element={<About/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/products" element={<Products products={products} />}/>
      <Route path="/viewmore/:id" element={<ProductDetails products={products} cart={cart} setCart={setCart} />}/> 
      <Route path="/cart" element={<Cart cart={cart}  setCart={setCart}/>} />




    </Routes>
    
    <Footer/>
   
    </BrowserRouter>

    </>

  )

}

export default App;