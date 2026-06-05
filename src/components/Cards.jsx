import React from 'react'
import { categories } from '../data/categories.js'
import { useNavigate } from 'react-router-dom';

const Cards = () => {
 const navigate = useNavigate();

  return (
    <div className='py-12  bg-transparent'>
      <h1 className="text-2xl font-bold">Flowers</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 pt-6 ">

        {categories.map((category) => (

          <div key={category.id} onClick={() => navigate(`/categories/${category.slug}`)} className="bg-white overflow-hidden shadow-md hover:shadow-2xl transition duration-300 hover:-translate-y-2 rounded-tl-2xl rounded-tr-2xl" >
            {/* <div className="overflow-hidden">
              <img src={category.image} alt="" className="h-74 w-full object-cover hover:scale-110 transition duration-500" />
            </div>
            <div className='flex flex-col items-center gap-2 py-2 '>
              <p className="text-lg font-semibold text-gray-600 px-2 text-center">{category.name}</p>
            </div> */}
            <div className="relative overflow-hidden rounded-2xl group">
              <img
                src={category.image}
                alt={category.name}
                className="h-90 w-full object-cover group-hover:scale-105 transition duration-500"
              />

              <div className="absolute bottom-0 left-0 right-0 bg-black/40 backdrop-blur-sm py-3">
                <p className="text-center text-white font-semibold text-lg">
                  {category.name}
                </p>
              </div>
            </div>

          </div>
        ))}

      </div>
    </div>
  )
}

export default Cards

