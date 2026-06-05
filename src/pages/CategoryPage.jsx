import React from 'react'
import {useState} from 'react';
import {useNavigate, useParams } from "react-router-dom";
import { products } from '../data/products.js';

const CategoryPage = () => {
  const navigate = useNavigate();
  const [likedProducts, setLikedProducts] = useState([]);

  const handleLike = (productId) => {
      setLikedProducts((prev) => 
        prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
      );
    };
    // if (likedProducts.includes(productId)) {
    //   setLikedProducts(likedProducts.filter(id => id !== productId));
    // } else {
    //   setLikedProducts([...likedProducts, productId]);
    // } 


  const { slug } = useParams();
  const filteredProducts = products.filter(
    product => product.categorySlug === slug
  );
 

  return (
    <section className="py-8 px-14">
      <div className="mx-auto ">
        <h1 className="text-2xl font-bold text-center capitalize">{slug}</h1>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <div className="border border-gray-200 rounded-2xl" key={product.id} onClick={() => navigate(`/products/${product.slug}`)}>
              <div className="relative overflow-hidden rounded-t-2xl">
                <img src={product.image} alt={product.name} className="w-full h-60 object-cover hover:scale-105 transition duration-300 rounded-t-2xl" />

                <i onClick={() => handleLike(product.id)} className={`absolute top-2 right-2 text-2xl ${likedProducts.includes(product.id) ? 'fa-solid fa-heart text-red-500' : 'fa-regular fa-heart'}`} ></i>
              </div>

              <div className="p-4">
                <h2 className="text-lg font-semibold">{product.name}</h2>
                <div className="flex gap-2 items-center">
                  <p className=" ">₹{product.price}</p>
                  <span className="text-sm line-through">₹{product.originalPrice}</span>
                  <p>{product.discount}% off</p>
                </div>

                <div className="flex gap-4">
                  <p>{product.rating}</p>
                  <p>{product.reviews} reviews</p>
                </div>
                <p>{product.delivery.estimatedTime}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>



  )
}

export default CategoryPage