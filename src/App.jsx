import React, { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import Header from './Components/Header/Header';
import Footer from './Components/Footer/Footer';

import HomePage from './Pages/HomePage/HomePage';
import ProductsPage from './Pages/ProductsPage/ProductsPage';
import ProductDetailPage from './Pages/ProductDetailPage/ProductDetailPage';
import CartPage from './Pages/CartPage/CartPage';

function App() {
  const [cart,setCart]=useState([]);

const addtocart=(products)=>{
  setCart([...cart,products])
};

const removecart=(index)=>{
  const newcart=[...cart];
  newcart.splice(index,1);
  setCart(newcart);
};

  return (
    <BrowserRouter>
      <Header countcart={cart.length}/>

      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/products' element={<ProductsPage addtocart={addtocart}/>}/>
        <Route path='/products/:id' element={<ProductDetailPage/>}/>
        <Route path='/cart' element={<CartPage cart={cart} removecart={removecart}/>}/>
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
