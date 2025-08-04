import React from 'react'
import { FaListAlt, FaQuoteLeft, FaUtensils, FaHome, FaSearch, FaShoppingCart, FaUser, FaTimes, FaBars } from "react-icons/fa";

const Navbar = () => {
  
  const [isopen, setIsOpen] = React.useState(false);

  const menuItems = [
    {icon:<FaHome/>, text:"Home"},
    {icon:<FaUtensils/>, text:"Service"},
    {icon:<FaListAlt/>, text:"Menu"},  
    {icon:<FaQuoteLeft/>, text:"Reviews"},
  ];

  return (

    <nav className='fixed top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-yellow-400 to-orange-500
    shadow-lg rounded-full px-3 sm:px-4 lg:px-8 py-1 md:py-2 w-[95%] md:w-[90%] max-w-7xl flex items-center justify-between backdrop-blur-md border border-white/20 z-50'>
      {/* Logo or Brand Name */}
      <div className='flex items-center space-x-2'>
        <div className='p-2 bg-white/20 rounded-full blackdrop-blur-md '>
          <FaUtensils className='text-xl text-white animate-pulse'/>
        </div>
        <h1 className='text-md font-pacifico lg:text-2xl md:text-sm font-bold text-black'>
          Foodie <span className='text-orange-800 ml-1'> Hub! </span>
        </h1>
      </div>


      {/* Menu centered Items */}
      <div className='hidden md:flex space-x-4 lg:space-x-8'>
        {menuItems.map((item, index)=>(
          <button key={index} className='flex items-center space-x-2 text-black hover:text-orange-600 transition-all duration-300 focus:outline-none'>
             <span className='text-md transition-transform group-hover:scale-125'>
              {item.icon}
             </span>
             <span className='text-md font-semibold md:text-sm group-hover:underline decoration-2 underline-offset-4'>
              {item.text}
             </span>
          </button>
        ))}
      </div>

      {/* Right Section*/}
      
      <div className='flex items-center space-x-3'>
        <div className='relative hidden md:block'>
          <input type="text" placeholder='Search......' className='w-28 md:w-32 lg:w-48 border border-gray-300 rounded-full py-1 pl-3 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition duration-300' />
          <FaSearch className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:scale110 transition-transform text-base'  />
        </div>

          {/* CART LOGIN*/}
        <button className='p-2 text-[10px] md:text-[10px]  bg-white/20 rounded-full hover:bg-white/30 transition-all focus:outline-none'>
         <FaShoppingCart className='text-sm text-white ' />
        </button>

        <button className='hidden sm:flex item-center 
        space-x-1 bg-gradient-to-br from-yellow-300
         to-orange-400 px-2 sm:px-1.5 md:px-o.5 lg:px-4
         py-2 rounded-full hover:shadow-lg hover:scale-105
         transition-all focus:outline-none 
         whitespace-nowrap' >
          <FaUser  className='text-sm  md:text-sm text-white'/>
          <span className='font-semibold text-[12px] sm:text-[12px] 
          md:text-sm lg:text-base '>
             Login
          </span>
        </button>

         {/* Mobile Toggle*/}

         <button onClick={ ()=> setIsOpen(!isopen)} aria-label='Toggle Menu' 
        className='md:hidden p-2 text-white hover:text-yellow-300 
        transition-all focus:outline-none`'>
               {isopen ? <FaTimes className='text-xl' /> : <FaBars className='text-xl' />}
         </button>
      </div>


         {/* Mobile Menu */}

         <div className={`md:hidden absolute top-15 left-0 right-0 bg-gradient-to-b from-red-500 to-orange-600 rounded-2xl shadow-xl mt-3 
          mx-12 transition-transform duration-300 px-2
          transform ${isopen ? 'opacity-100 visible scale-110 ' : 'opacity-0 invisible scale-95'}`}>
           <div className='p-4 space-y-2'>
            {menuItems.map((item, index)=>(
              <button key={index} className='w-full flex items-center space-x-3
               text-white hover:bg-white/20  py-2.5 rounded-xl transition-all focus:outline-none'>
                <span className='text-[14px]'>{item.icon}</span>
                <span className='text-sm'>{item.text}</span>
              </button>
            ))}
          </div>
          <div className='flex flex-col -space-y-2'>
            <div className='sm:hidden'>
            <div className='flex items-center bg-white/20 rounded-full px-3 w-full'>
            <input type="text" placeholder='Search......' className='w-full bg-transparent border-0 text-white my-1 flex-1 focus:outline-none text-sm' />
            <FaSearch className='text-white/80 ' />
            </div>
          </div>
          {/* BUTTON*/}
          <button className='w-full flex items-center sm:hidden 
               justify-center space-x-2 bg-gradient-to-br from-yellow-300 to-orange-400 px-4 py-2 my-4 rounded-full hover:shadow-lg transition-all focus:outline-none'>
         <FaUser className='text-white text-sm' />
          <span className='text-white font-semibold text-sm'>
              Login
              </span>
          </button>
          </div>
        </div>
      </nav>
  )
}

export default Navbar