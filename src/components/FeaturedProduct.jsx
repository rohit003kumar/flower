import React from 'react'
import { products } from '../data/products';

const FeaturedProduct = () => {
  return (
    <section className='my-4'>
      <h2 className='text-2xl font-bold mb-4'>Featured Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product) => {
          return (
            <div className="">
              <div className="" >
                <img src={product.image} alt={product.name} className="w-full h-64 object-cover" />
              </div>
              <div className="">
                <h3>{product.name}</h3>
                <p><span>₹</span>{product.price}</p>
                <p>{product.rating} <i className="fas fa-star"></i></p>
                <button className="border ">Add To Cart</button>
              </div>
            </div>
          )
        })
        }
      </div>
    </section>
  )
}

export default FeaturedProduct

