import React from "react";

import Bannervideo from "../assets/Bannervideo.mp4";
import Bannerfood from "../assets/Bannerfood.png";
import BannerArrow from "../assets/BannerArrow.png";
import BannerClock from "../assets/BannerClock.png"; // If this is the correct name
import Bannersmall1 from "../assets/Bannersmall1.png";
import Bannersmall2 from "../assets/Bannersmall2.png";  
import Bannersmall3 from "../assets/Bannersmall3.png";
import FireIcon from "../assets/FireIcon.png";

const Banner = () => {
  const [showVideo, setShowVideo] = React.useState(false);

  return (
    <div className="bg-white pt-12 md:pt-24 min-h-[500px] flex flex-col lg:flex-row items-center ">
      {/* video Section */}
      {showVideo && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white p-4 md:p-8 rounded-lg w-full max-w-4xl relative">
            <button
              onClick={() => setShowVideo(false)}
              className="absoute top-8 right-0 text-2xl text-white">
              &times;
            </button>
            <div className="aspect-video">
              <iframe
                src={Bannervideo}
                title="Foodie Hub Introduction"
                className="rounded-lg"
                width="100%"
                height="100%"
                allow=" autoplay "
                allowFullScreen></iframe>
            </div>
          </div>
        </div>
      )}

      {/* left content */}
      <div className="w-full lg:flex-1 text-center lg:text-left ml-9">
        <h3 className="text-lg mt-8 md:text-xl lg:text-2xl font-comfortaa font-bold text-gray-600 mb-2 md:mb-3">
          Mane Dion Fuster
        </h3>
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-pacifico animate-slide-up font-extrabold  leading-tight mb4">
          Clam best Offer on <br />
          <span className="text-orange-500">Fast Food</span> &{" "}
          <br className="hidden md:block" />
          <span className="text-yellow-500">
            <img
              src={FireIcon}
              alt="Fire Icon"
              className="inline-block w-8 h-8 mr-2"
            />
            Restaurent
          </span>
        </h1>

        <p className="text-sm md:text-base lg:text-lg text-gray-600 mb-6">
          Our job is to fill your tummy with food{" "}
          <br className="hidden md:block" />
          and with fast and free delivery.
        </p>
        <div className=" flex items-center gap-2 md:gap-3  ">
          <button className="bg-red-500 text-white px-6 py-2 md:px-8 md:py-3 rounded-full hover:bg-red-600 hover:scale-110 shadow-lg relative">
            Get Started
          </button>
          <button
            className=" flex items-center gap-2 md:gap-3 group"
            onClick={() => setShowVideo(true)}>
            <span className="w-10 h-10 md:w-12 md:h-12 bg-red-500 rounded-full flex items-center justify-center transition group-hover:bg-red-600 group-hover:scale-110 shadow-lg relative">
              <span className="absolute insert-0 animate-ping rounded-full bg-red-400 opacity-75"></span>
              <span className="text-white text-lg">&#9654;</span>
            </span>

            <span className="text-gray-600 group-hover:text-red-500 font-semibold text-sm md:text-base ">
              Watch Video
            </span>
          </button>
        </div>

        <div className="flex flex-col md:flex-row items-center sm:items-center gap-4 mt-6 md:ml-50 lg:ml-0">
          <div className="flex space-x-3">
            <img
              src={Bannersmall1}
              alt="customer"
              className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-white shadow-md"
            />
            <img
              src={Bannersmall2}
              alt="customer"
              className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-white shadow-md"
            />
            <img
              src={Bannersmall3}
              alt="customer"
              className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-white shadow-md"
            />
          </div>
          <div>
            <p className="text-lg md:text-xl font-bold flex items-center ">
              <span className="text-yellow-500 mr-2">&#x2605;&#x205;</span>7.48k
            </p>
            <p className="text-gray-600 text-sm md:text-base">
              Our Happy Customers
            </p>
          </div>
        </div>
      </div>

      {/* right section*/}

       <div className="w-full lg:flex-1 relative max-w-sm sm:maw-w-md md:max-w-lg lg:max-w-none ">
             <div className="2elativ3 mb">
                <img src={Bannerfood}  alt="Banner Food" className="w-full h-auto object-cover transform -rotate-100 hover:-rotate-0 transition duration-500"/>
             </div>

             <div className='absolute ring-2 sm:-right-12 top-1/2 transform translate-1/2'>
               <div className='relative'>
                <img src={FireIcon} alt="Fire ICon" className="w-10 sm:w-12 md:w-14 mv-20 sm:mb-32 md:mb-40"/>
                 <img src={BannerArrow} alt="Banner Arrow"  className="w-12 sm:w-16 md:w-20 transform rotate-30" />
               </div>
             </div>
       </div> 




    </div>
  );
};

export default Banner;
