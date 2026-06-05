import React from 'react'
import { testimonials } from '../data/testimonials';

const Testimonials = () => {
    return (
        <section className="py-16 bg-black my-8">
            <div className="max-w-7xl mx-auto px-4">
                <h2 className="text-3xl font-bold text-center text-white mb-3">Testimonials</h2>
                <p className="text-center text-gray-300 mb-8">Here's what our customers have to say about us.</p>

                <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ">
                    
                    {testimonials.map((testimonial) => (
                
                        <div className="bg-gray-100 p-10 h-64 " key={testimonial.id}>
                            <div className="border border-gray-500  w-18 h-18 mx-auto mb-4  ">
                                <img src={testimonial.image} alt={testimonial.name} className="w-18 h-18 rounded-xl mx-auto mb-4" />
                            </div>
                            <div className="text-center">
                                <h3 className="">{testimonial.rating}</h3>
                                <p></p>
                            </div>
                            <p className=" text-center text-gray-600 italic mb-4">"{testimonial.review}"</p>
                            <h3 className="text-center text-lg font-bold text-gray-800">{testimonial.name}</h3>
                        </div>
                      
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Testimonials