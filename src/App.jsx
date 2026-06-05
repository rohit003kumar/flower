import React from 'react'
import {Routes, Route} from "react-router-dom";
import Home from './pages/Home';
import About from './pages/About';
import Navbar from './components/Navbar';
import Order from './pages/Order';
import Contact from './pages/Contact';
import Service from './pages/Service';
import PageNotFound from './pages/PageNotFound';
import Footer from './components/Footer';
import CategoryPage from './pages/CategoryPage';
import ProductDetails from './pages/ProductDetails';

const App = () => {
  return (
    <>
    <Navbar/>
    <Routes>
      
      <Route path='/' element={<Home />} />
      <Route path='/about' element={<About />} />
      <Route path='/order' element={<Order />} />
      <Route path='/contact' element={<Contact />} />
      <Route path='/service' element={<Service/>} />
      <Route path='*' element={<PageNotFound />} />
      <Route path='/categories/:slug' element={<CategoryPage />} />
      <Route path="/products/:slug" element={<ProductDetails />} />

    </Routes>
    <Footer />
    </>

  )
;}

export default App