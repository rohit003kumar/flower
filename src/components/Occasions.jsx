import React from 'react'
import { occasions } from '../data/occasions';
const Occasions = () => {
    return (
        <section className="py-16 ">
            <div className="max-w-8xl mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-3">Occasions</h2>
                <p className="text-center text-gray-600 mb-10">Fresh flowers, beautiful arrangements, and reliable delivery for every occasion.</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {occasions.map((occasion) => (
                        <div className="bg-green-50 p-6 rounded-xl shadow hover:bg-green-100 hover:shadow-lg transition" key={occasion.id}>
                            <div className="text-5xl flex justify-center mb-4">
                                {occasion.icon}
                            </div>
                            <h3 className="text-xl font-semibold mb-2 text-center">
                                {occasion.name}
                            </h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Occasions