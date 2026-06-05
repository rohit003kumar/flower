import React from 'react'
import { useParams } from "react-router-dom";
import { products } from '../data/products';
const ProductDetails = () => {

    const { slug } = useParams();

    return (
        <div className="py-12 px-18">
            <div className="mx-auto">
                <div className="">
                    {products.filter(product => product.slug === slug).map(filteredProduct => (
                        <div key={filteredProduct.id} className="flex gap-8 ">

                            <div className="w-2/3 flex gap-5">
                                <div className="flex flex-col gap-5">
                                    {filteredProduct.images.map((image, index) => (
                                        <img key={index} src={image} alt={`${filteredProduct.name} ${index + 1}`} className="w-20 h-20 object-cover rounded-lg cursor-pointer " />
                                    ))}
                                </div>

                                <div className="flex-1">
                                    <img src={filteredProduct.image} alt={filteredProduct.name} className="w-full h-[500px] object-cover rounded-lg" />
                                </div>
                            </div>

                            <div className="w-1/2">
                                <h1 className="text-3xl font-bold ">{filteredProduct.name}</h1>
                                <div className="flex gap-4 items-center mt-4">
                                    <p><span>₹</span>{filteredProduct.price}</p>
                                    <p><span>₹</span>{filteredProduct.originalPrice}</p>
                                    <p>{filteredProduct.discount}<span>% off</span></p>
                                </div>
                                <p>{filteredProduct.rating}</p>
                            </div>


                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default ProductDetails