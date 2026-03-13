import React from 'react'

function CategoryCard({ name, image, onClick }) {
  return (
    <div 
      className='group flex-shrink-0 cursor-pointer flex flex-col items-center gap-3 transition-all duration-500' 
      onClick={onClick}
    >
      {/* Circle Image Container */}
      <div className='relative w-24 h-24 md:w-36 md:h-36 rounded-full overflow-hidden border-4 border-white shadow-[0_8px_25px_rgba(0,0,0,0.08)] group-hover:shadow-[0_15px_35px_rgba(255,77,45,0.2)] group-hover:-translate-y-2 transition-all duration-500'>
        
        {/* Subtle Overlay on Hover */}
        <div className='absolute inset-0 bg-gradient-to-b from-transparent to-[#8B0000]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10' />
        
        <img 
          src={image} 
          alt={name} 
          className='w-full h-full object-cover transform scale-100 group-hover:scale-115 transition-transform duration-700'
        />

        {/* Shine Effect Animation */}
        <div className='absolute inset-0 bg-gradient-to-tr from-white/0 via-white/30 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-20' />
      </div>

      {/* Label Styling */}
      <div className='relative'>
        <span className='text-xs md:text-sm font-black text-gray-700 group-hover:text-[#8B0000] tracking-widest uppercase transition-colors duration-300'>
          {name}
        </span>
        
        {/* Underline Indicator */}
        <div className='absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-1 bg-[#ff4d2d] rounded-full group-hover:w-full transition-all duration-500' />
      </div>
    </div>
  )
}

export default CategoryCard