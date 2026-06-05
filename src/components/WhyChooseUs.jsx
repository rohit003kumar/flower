import React from "react";
import {services} from "../data/services.js";


const WhyChooseUs = () => {
  return (
    <section className="py-16 px-4 bg-pink-50">
      <div className="max-w-7xl mx-auto px-4"></div>
      <h2 className="text-3xl font-bold text-center mb-3">Why Choose Us</h2>
      <p className="text-center text-gray-600 mb-10">We make every occasion special with fresh flowers and reliable service.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {services.map((service) => (
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition" key={service.id}>
            <div className="text-5xl mb-4">
              {service.icon}
            </div>
            <h3 className="text-xl font-semibold mb-2">
              {service.title}
            </h3>
            <p className="text-gray-600">
              {service.description}
              </p>
            </div>
        ))}
      </div>
    </section>
  )
}

export default WhyChooseUs













// import React from "react";
// import { services } from "../data/services";

// const WhyChooseUs = () => {
//   return (
//     <section className="py-16 px-4 bg-pink-50">
//       <div className="max-w-7xl mx-auto">
        
//         <h2 className="text-3xl font-bold text-center mb-3">
//           Why Choose Us
//         </h2>

//         <p className="text-center text-gray-600 mb-10">
//           We make every occasion special with fresh flowers and reliable service.
//         </p>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//           {services.map((item) => (
//             <div
//               key={item.id}
//               className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
//             >
//               <div className="text-5xl mb-4">
//                 {item.icon}
//               </div>

//               <h3 className="text-xl font-semibold mb-2">
//                 {item.title}
//               </h3>

//               <p className="text-gray-600">
//                 {item.description}
//               </p>
//             </div>
//           ))}
//         </div>

//       </div>
//     </section>
//   );
// };

// export default WhyChooseUs;