import { useState } from 'react'
import './App.css'
import Navbar from './Components/navbar'
import Footer from './Components/footer'
import Products from './Pages/allProducts'
import ProductDetails from './Pages/productDetail'
import Cart from './Pages/cart'
import Checkout from './Pages/checkout'
import Confirmation from './Pages/confirmation'
import NotFound from './Pages/notFound'

import { BrowserRouter, Routes, Route } from "react-router";

import CartProvider from './Context/cartContext'
import { ToastContainer, toast, Bounce } from "react-toastify";


function App() {

  return (
    <div>
      <BrowserRouter>

        <ToastContainer
          position="top-right"
          autoClose={1500}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="dark"
          transition={Bounce}
        />

        <CartProvider>
          <Navbar />
          <Routes>
            <Route path="/" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/confirm" element={<Confirmation />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
        </CartProvider>
      </BrowserRouter>

    </div>
  )
}

export default App
