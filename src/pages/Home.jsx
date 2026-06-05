import React, { useState } from 'react'
import { banners } from '../data/banners.js';
import Cards from '../components/Cards';
import FeaturedProduct from '../components/FeaturedProduct.jsx';
import WhyChooseUs from '../components/WhyChooseUs.jsx';
import Occasions from '../components/Occasions.jsx';
import Testimonials from '../components/Testimonials.jsx';
import Banner from '../components/HeroBanner.jsx';
import HeroBanner from '../components/HeroBanner.jsx';

const Home = () => {
  const [current, setCurrent] = useState(0);

  return (
    <div className='w-full px-4 sm:px-6 md:px-8'>
      <div className='mt-4 sm:mt-6 md:mt-10 '>
        <img
          src={banners[0].image}
          className="w-full h-auto lg:h-[60vh] rounded-lg shadow-lg"
          // className="w-full h-[20vh] sm:h-[30vh] md:h-[35vh] lg:h-[60vh] object-cover rounded-lg shadow-lg "
          alt="flower"
        />

      </div>
      {/* card section */}
      <Cards />

      {/* featured product section */}
      <FeaturedProduct />

    {/* services section or whychooseus */}
      <WhyChooseUs />

{/* occasions section */}
 <Occasions />

 {/* testimonials section */}
 <Testimonials />


 {/* banner */}
 {/* <Banner/> */}
 {/* <HeroBanner/> */}

    </div>


    // <div className="relative h-[800px] bg-gray-100 overflow-hidden ">

    //   {/* Truck Image */}
    //   <img
    //     src="https://media.istockphoto.com/id/538873956/photo/delivery-van.jpg?s=1024x1024&w=is&k=20&c=zlFwdV8LTiHx9PgRmwEF1KvUA0_kgeDHRK2VFQdxHJQ=" className='h-700'   // put your image in public folder
    //     className="absolute bottom-5 animate-truck"
    //   />

    // </div>

  )
}

export default Home










// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Pagination } from "swiper/modules";

// import "swiper/css";
// import "swiper/css/pagination";

// import img1 from "../assets/flower1.jpg";
// import img2 from "../assets/flower2.jpg";
// import img3 from "../assets/flower3.jpg";
// import img4 from "../assets/flower4.png";
// import img5 from "../assets/flower5.jpg";

// export default function Home() {
//   return (
//     <div className="w-full flex justify-center">
//       <Swiper
//         modules={[Autoplay, Pagination]}
//         autoplay={{
//           delay: 3000,
//           disableOnInteraction: false,
//         }}
//         pagination={{
//           clickable: true,
//         }}
//         loop={true}
//         className="w-[95vw] h-[60vh] rounded-lg"
//       >
//         <SwiperSlide>
//           <img src={img1} className="w-full h-full object-cover" alt="" />
//         </SwiperSlide>

//         <SwiperSlide>
//           <img src={img2} className="w-full h-full object-cover" alt="" />
//         </SwiperSlide>

//         <SwiperSlide>
//           <img src={img3} className="w-full h-full object-cover" alt="" />
//         </SwiperSlide>

//         <SwiperSlide>
//           <img src={img4} className="w-full h-full object-cover" alt="" />
//         </SwiperSlide>

//         <SwiperSlide>
//           <img src={img5} className="w-full h-full object-cover" alt="" />
//         </SwiperSlide>
//       </Swiper>
//     </div>
//   );
// }
