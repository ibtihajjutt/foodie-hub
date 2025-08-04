import React from "react";
import wws1 from "../assets/wws1.png";
import wws2 from "../assets/wws2.png";
import wws3 from "../assets/wws3.png";

const services = [
  {
    img: wws1,
    title: "One-Tap Ordering 📲",
    text: "Skip the hassle! With just one tap, your cravings are on their way to your doorstep!",
  },
  {
    img: wws2,
    title: "Flash-Speed Delivery ⚡",
    text: "We don’t just deliver food, we deliver happiness—hot & fresh, faster than ever!",
  },
  {
    img: wws3,
    title: "Five-Star Quality ⭐",
    text: "Every bite is a masterpiece! Only the best ingredients for an unforgettable experience.",
  },
];

const Wws = () => {
  return (
    <div className="w-full min-h-screen bg-gradient-to-r from-red-50 to-yellow-50 px-4 sm:px-6 lg:px-20 py-12 md:py-20 xl:py-24">
      <div className="mx-auto max-w-7xl text-center">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-red-600 uppercase font-poppins tracking-widest mb-3 animate fade-in">
          What we serve
        </h2>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-gray-900 font-poppins leading-tight mb-8 md:mb-12 lg:mb-16">
          Delicious Delivered, <br className="hidden sm:block"/>
          Just The Way You Love! &#127829;&#128640;
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
          {/* Service Cards */}
          {services.map((service, index) => (
            <div key={index} className="group rounded-xl relative p-4 sm:p-6 transition-transform duration-300">
              <div className="overflow-hidden">
                <img src={service.img} alt={service.title} className="w-full hover:rotate-7 h-49 sm:h-56 md:h-48 lg:56 xl:h-64 object-contain lg:object-cover transition-transform duration-300" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-gray-800">{service.title}</h3>
              <p className="mt-2 text-gray-600">{service.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Wws