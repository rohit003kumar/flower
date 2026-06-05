import React from 'react'

const Footer = () => {
  return (
    <footer className="py-10">
      <div className="w-full  ">
        <div className="flex justify-around gap-2 bg-gray-100 py-10" >

          <div className="w-1/4 px-2">
            <div className="flex items-center gap-2 mb-2">
              <img
                width="34"
                height="34"
                src="https://img.icons8.com/external-justicon-lineal-justicon/64/external-hand-shake-woman-day-justicon-lineal-justicon.png"
                alt=""
              />
              <h3 className="font-bold sm:text-lg md:text-xl lg:text-2xl">25K</h3>
            </div>
            <p className="text-sm">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </p>
          </div>

          <div className="w-1/4 sm:px-2 md:px-4 lg:px-6">
            <div className="flex items-center gap-2 mb-2">
              <img
                width="34"
                height="34"
                src="https://img.icons8.com/emoji/48/slightly-smiling-face.png"
                alt=""
              />
              <h3 className="font-bold text sm:text-lg md:text-xl lg:text-2xl">25K</h3>
            </div>
            <p className="text-sm">
              Happy customers served across multiple locations.
            </p>
          </div>

          <div className="w-1/4 sm:px-2 md:px-4 lg:px-6">
            <div className="flex items-center gap-2 mb-2">
              <img
                width="30"
                height="30"
                src="https://img.icons8.com/material-sharp/24/internet.png"
                alt=""
              />
              <h3 className="font-bold text sm:text-lg md:text-xl lg:text-2xl">45K</h3>
            </div>
            <p className="text-sm">
              Reach out anytime for support and inquiries.
            </p>
          </div>

        </div>

       
       <div className="">
        <h3>RkFlower</h3>
        <ul>
          <li>Home</li>
          <li>About Us</li>
          <li>Services</li>
          <li>Contact Us</li>
        </ul>
       </div>

      </div>
    </footer>
  )
}

export default Footer